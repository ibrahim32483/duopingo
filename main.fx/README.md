# IbraLearn

## Run locally

Start the website and its email-verification API with Node.js 20 or newer:

```sh
node server.js
```

The site is served on port 3000 by default. To send real verification emails,
configure these environment variables before starting the server:

- `RESEND_API_KEY`: API key from Resend.
- `EMAIL_FROM`: sender address on a domain verified in Resend, for example
  `IbraLearn <hello@example.com>`.

Keep API keys in the host's secret/environment-variable settings. Never put
them in browser JavaScript, HTML, or committed files. Without both settings,
the server reports that email delivery is unavailable and does not create an
account.

Verification codes expire after ten minutes, allow five attempts, and can be
requested once per minute for an email address. A single server process also
limits requests from each IP address.

Accounts and learning progress remain stored in that browser, as before. The
verification-code state is held in server memory and is cleared if the server
restarts.
