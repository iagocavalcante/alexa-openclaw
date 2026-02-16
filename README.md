# Alexa + OpenClaw Integration

Connect your Alexa assistant to OpenClaw for voice-controlled AI assistance.

## Features

- 🎙️ Voice control - Talk to OpenClaw through Alexa
- 🔔 Notifications - Get reminders and alerts via Alexa
- 🤖 AI Powered - Leverage OpenClaw's capabilities through voice
- 🔒 Secure - Validates Alexa application IDs and sanitizes input

## Quick Start

1. **Deploy to AWS**:
   ```bash
   npm install
   npm run deploy
   ```

2. **Copy the AlexaEndpoint** from the output

3. **Create Alexa Skill**:
   - Go to [Alexa Developer Console](https://developer.amazon.com/alexa/console/ask)
   - Create a new Custom Skill
   - Set the Endpoint to your deployed URL

## Configuration

Set these environment variables:

| Variable | Description |
|----------|-------------|
| `ALEXA_APP_ID` | Your Alexa Skill Application ID (recommended) |
| `OPENCLAW_URL` | Your OpenClaw gateway URL |
| `API_KEY` | Optional API key for authentication |

## Sample Intents

```json
{
  "intents": [
    {
      "name": "AskOpenClaw",
      "slots": [{"name": "question", "type": "AMAZON.SearchQuery"}],
      "samples": ["ask {question}", "tell {question}"]
    },
    {
      "name": "GetStatus",
      "samples": ["what is my status", "how are you"]
    }
  ]
}
```

## Examples

- "Alexa, ask OpenClaw what's on my schedule"
- "Alexa, ask OpenClaw to check my notifications"
- "Alexa, ask OpenClaw to remind me to call mom"

## Security

See [SECURITY.md](SECURITY.md) for security guidelines.

## License

MIT License - see [LICENSE](LICENSE)

## Contributing

Contributions welcome! See [CONTRIBUTING.md](CONTRIBUTING.md)
