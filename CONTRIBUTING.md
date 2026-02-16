# Contributing to Alexa OpenClaw

Thank you for your interest in contributing!

## Development Setup

1. Clone the repo
2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure AWS credentials:
   ```bash
   aws configure
   ```

4. Set environment variables:
   ```bash
   cp .env.example .env
   # Edit .env with your values
   ```

## Available Scripts

- `npm run dev` - Start local development
- `npm run build` - Build the project
- `npm run deploy` - Deploy to AWS
- `npm run remove` - Remove the stack from AWS

## Project Structure

```
alexa-openclaw/
├── src/
│   ├── alexa.handler.ts   # Main Alexa intent handler
│   └── types.ts          # TypeScript types for Alexa requests
├── stacks/
│   └── AlexaStack.ts     # SST stack definition
├── sst.config.ts         # SST configuration
└── README.md             # Project documentation
```

## Creating an Alexa Skill

1. Deploy this project: `npm run deploy`
2. Copy the `AlexaEndpoint` from the output
3. Go to [Alexa Developer Console](https://developer.amazon.com/alexa/console/ask)
4. Create a new Custom Skill
5. Paste the endpoint URL
6. Add intents from the README

## Submitting Changes

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a Pull Request

## Coding Standards

- Use TypeScript with strict mode
- Follow existing code style
- Add tests for new features
- Update documentation as needed

## Security

See [SECURITY.md](SECURITY.md) for security guidelines.

## Questions?

Open an issue for questions about contributing.
