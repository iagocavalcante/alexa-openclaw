import type { AlexaIntentRequest, AlexaResponse } from "./types";

// Security: Validate Alexa application ID
const ALEXA_APP_ID = process.env.ALEXA_APP_ID || "";

export async function handler(event: AlexaIntentRequest): Promise<AlexaResponse> {
  // Security: Verify application ID
  if (ALEXA_APP_ID && event.session.application.applicationId !== ALEXA_APP_ID) {
    console.error("Invalid application ID:", event.session.application.applicationId);
    return buildResponse("Sorry, something went wrong.", true);
  }

  const intentName = event.request.intent?.name;
  const slots = event.request.intent?.slots;

  console.log("Received Alexa request:", intentName, slots);

  switch (intentName) {
    case "AskOpenClaw":
      return handleAskOpenClaw(event);
    case "GetStatus":
      return handleGetStatus(event);
    case "AMAZON.StopIntent":
    case "AMAZON.CancelIntent":
      return buildResponse("Goodbye! Talk to you soon.");
    default:
      return buildResponse("I'm not sure how to help with that. Try asking me about your tasks or reminders.");
  }
}

async function handleAskOpenClaw(event: AlexaIntentRequest): Promise<AlexaResponse> {
  const slots = event.request.intent?.slots;
  const question = slots?.question?.value;
  
  // Input validation: Check if question exists and is reasonable length
  if (!question || question.length > 500) {
    return buildResponse("What would you like to ask?");
  }

  // Sanitize input - remove potentially dangerous characters
  const sanitizedQuestion = question
    .replace(/[<>]/g, "") // Remove angle brackets
    .replace(/javascript:/gi, "") // Remove potential JS injection
    .trim();

  try {
    const openclawUrl = process.env.OPENCLAW_URL;
    if (!openclawUrl) {
      console.error("OPENCLAW_URL not configured");
      return buildResponse("Sorry, my assistant isn't configured properly.");
    }

    const response = await fetch(openclawUrl + "/ask", {
      method: "POST",
      headers: { 
        "Content-Type": "application/json",
        // Add authentication header if needed
        "Authorization": `Bearer ${process.env.API_KEY || ""}`
      },
      body: JSON.stringify({ 
        message: sanitizedQuestion,
        user: "alexa",
        source: "alexa-skill"
      }),
    });

    if (!response.ok) {
      console.error("OpenClaw API error:", response.status);
      return buildResponse("Sorry, my assistant couldn't respond right now.");
    }

    const data = await response.json();
    const reply = data.reply || data.message || "I got a response but couldn't understand it.";
    
    // Truncate response if too long for Alexa (max 8000 chars)
    const truncatedReply = reply.length > 8000 ? reply.substring(0, 7797) + "..." : reply;
    
    return buildResponse(truncatedReply);
  } catch (error) {
    console.error("Error calling OpenClaw:", error);
    return buildResponse("Sorry, I couldn't reach my assistant right now.");
  }
}

async function handleGetStatus(event: AlexaIntentRequest): Promise<AlexaResponse> {
  return buildResponse("Your assistant is running. You can ask me about your tasks, reminders, or have me check your notifications.");
}

function buildResponse(outputSpeech: string, shouldEndSession = true): AlexaResponse {
  return {
    version: "1.0",
    response: {
      outputSpeech: {
        type: "PlainText",
        text: outputSpeech,
      },
      shouldEndSession,
    },
  };
}
