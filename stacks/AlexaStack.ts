import { Function, Queue, StackContext } from "sst";

export function API({ stack }: StackContext) {
  // Queue for processing Alexa requests
  const alexaQueue = new Queue(stack, "AlexaQueue", {
    consumer: "src/alexa.consumer",
  });

  // API endpoint for Alexa skill webhook
  const alexaFunction = new Function(stack, "AlexaHandler", {
    handler: "src/alexa.handler",
    url: true,
    environment: {
      TELEGRAM_CHAT_ID: process.env.TELEGRAM_CHAT_ID || "",
      OPENCLAW_URL: process.env.OPENCLAW_URL || "",
    },
  });

  stack.addOutputs({
    AlexaEndpoint: alexaFunction.url,
  });
}
