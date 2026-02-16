import { AlexaStack } from "./stacks/AlexaStack";

export default {
  config() {
    return {
      name: "alexa-openclaw",
      region: "us-east-1",
    };
  },
  stacks() {
    return [AlexaStack];
  },
} satisfies SSTConfig;
