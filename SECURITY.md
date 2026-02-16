# Security Policy

## Supported Versions

| Version | Supported          |
| ------- | ------------------ |
| 1.0.x   | :white_check_mark: |

## Reporting Security Vulnerabilities

If you discover a security vulnerability, please send an email to the maintainer instead of opening a public issue.

## Security Considerations

### API Security

This project handles requests from Alexa and communicates with OpenClaw. Consider the following:

1. **Validate Alexa Application ID**
   - The Alexa request includes an `applicationId`. Verify this matches your skill's ID
   - Add in handler:
   ```typescript
   const ALEXA_APP_ID = process.env.ALEXA_APP_ID;
   if (event.session.application.applicationId !== ALEXA_APP_ID) {
     throw new Error("Invalid application ID");
   }
   ```

2. **Rate Limiting**
   - Implement rate limiting to prevent abuse
   - AWS API Gateway provides built-in throttling

3. **Input Validation**
   - Always validate and sanitize user input
   - Use TypeScript strict mode
   - Validate slots before processing

4. **Environment Variables**
   - Never commit secrets to git
   - Use AWS Secrets Manager for sensitive data
   - Add `.env` to `.gitignore`

5. **HTTPS Only**
   - Always use HTTPS in production
   - Redirect HTTP to HTTPS

6. **CORS Configuration**
   - Configure CORS to only allow your Alexa skill domain

## Best Practices

- Keep dependencies updated
- Run security scans regularly
- Follow AWS Well-Architected Framework
- Use IAM roles with least privilege
- Enable CloudTrail logging
- Set up AWS WAF for protection

## Adding Security Scanning

Add to your CI/CD pipeline:

```yaml
# GitHub Actions example
- name: Run security scan
  run: |
    npm audit --audit-level=high
    npx snyk test
```
