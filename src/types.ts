export interface AlexaRequest {
  version: string;
  session: {
    new: boolean;
    sessionId: string;
    application: {
      applicationId: string;
    };
    user: {
      userId: string;
      permissions?: {
        consentToken?: string;
      };
    };
  };
  request: {
    type: "LaunchRequest" | "IntentRequest" | "SessionEndedRequest";
    requestId: string;
    timestamp: string;
    locale: string;
    intent?: AlexaIntent;
  };
}

export interface AlexaIntent {
  name: string;
  confirmationStatus: "NONE" | "CONFIRMED" | "DENIED";
  slots?: Record<string, AlexaSlot>;
}

export interface AlexaSlot {
  name: string;
  value: string;
  confirmationStatus: "NONE" | "CONFIRMED" | "DENIED";
  resolutions?: {
    resolutionsPerAuthority: Array<{
      authority: string;
      status: {
        code: string;
      };
      values?: Array<{
        value: {
          name: string;
          id: string;
        };
      }>;
    }>;
  };
}

export type AlexaIntentRequest = AlexaRequest & {
  request: {
    type: "IntentRequest";
    intent: AlexaIntent;
  };
};

export interface AlexaResponse {
  version: string;
  response: {
    outputSpeech?: {
      type: "PlainText" | "SSML";
      text?: string;
      ssml?: string;
    };
    card?: {
      type: "Simple" | "LinkAccount";
      title?: string;
      content?: string;
    };
    shouldEndSession: boolean;
  };
  sessionAttributes?: Record<string, unknown>;
}
