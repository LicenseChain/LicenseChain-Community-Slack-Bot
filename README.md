# LicenseChain Slack Bot

A self-hosted Slack bot that lets your customers check licenses, find checkout links, and open support tickets, and lets you manage the licenses of one [LicenseChain](https://www.licensechain.app) app.

## Requirements

- Node.js 24 or later
- A LicenseChain account on the Pro plan or higher
- A bot API key for the app this bot should manage. On the [API Keys](https://dashboard.licensechain.app/api-keys) page of the LicenseChain Dashboard, choose the app under **Bot API key** and select **Create bot key**

## Setup

1. At [api.slack.com/apps](https://api.slack.com/apps), create an app **From a manifest** and paste `slack-manifest.json`.
2. Under **Basic Information**, create an app-level token with the `connections:write` scope and copy it into `SLACK_APP_TOKEN`.
3. Install the app in your workspace and copy the Bot User OAuth Token into `SLACK_BOT_TOKEN`.
4. Open your Slack profile, choose **Copy member ID**, and put it in `BOT_OWNER_ID`.

Then install and configure the bot:

```bash
npm ci
cp .env.example .env
```

Put the bot API key in `LICENSECHAIN_API_KEY`, fill in the rest of `.env`, confirm the LicenseChain connection, and start the bot:

```bash
npm run check
npm start
```

The bot uses Socket Mode, so it needs no public URL. Every action is a subcommand of `/licensechain`, and replies are visible only to you. For tickets, use `/licensechain ticket Subject | Details`.

## Commands

| Command | What it does | Who can use it |
| --- | --- | --- |
| `/licensechain help [command]` | Show available commands | Everyone |
| `/licensechain validate <key>` | Check a license key for this app | Everyone |
| `/licensechain buy [product]` | Show checkout links for your active products | Everyone |
| `/licensechain ticket <subject> <description>` | Open a support ticket | Everyone |
| `/licensechain tickets` | List your tickets, or all open tickets for admins | Everyone |
| `/licensechain viewticket <id>` | View a ticket | Everyone |
| `/licensechain closeticket <id>` | Close a ticket | Admins |
| `/licensechain license <key>` | Show license details | Admins |
| `/licensechain licenses [page]` | List licenses | Admins |
| `/licensechain create <plan> [email] [days]` | Create a license | Admins |
| `/licensechain extend <key> <days>` | Extend a license from its expiry date, or from today if expired | Admins |
| `/licensechain update <key> <plan\|email> <value>` | Change a license plan or email | Admins |
| `/licensechain revoke <key>` | Revoke a license | Admins |
| `/licensechain activate <key>` | Reactivate a license | Admins |
| `/licensechain analytics` | Show app license totals and account sales | Admins |

`plan` is one of `FREE`, `PRO`, `BUSINESS`, or `ENTERPRISE`. Checking a license from chat does not use a device seat.

## Access and data

- Only `BOT_OWNER_ID` and the IDs in `ADMIN_USER_IDS` can run admin commands.
- Other users are limited to 10 commands per minute.
- The bot API key can manage every license in its app, list your products, and read sales analytics. It cannot reach your balance or withdrawals. Keep `.env` private. If the key leaks, select **Revoke bot key** on the API Keys page, which also replaces the app's own API key.
- Support tickets are stored in a local SQLite file at `data/bot.sqlite`. Back up that file if you need to keep them.
- Checkout links open the hosted checkout page for your active products. Payments are handled there.

## Development

```bash
npm test
```

`src/licensechain.js` wraps the [LicenseChain Node.js SDK](https://github.com/LicenseChain/LicenseChain-NodeJS-SDK). `src/commands.js` defines the commands and `src/platform.js` connects them to Slack.

## License

[MIT](LICENSE)
