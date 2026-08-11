# Telegram Job Alerts 🤖📨

A small **Node.js automation pipeline** that loads job opportunities, ranks them against configurable keywords and sends the best matches to Telegram.

This repository is a public portfolio project focused on backend automation, API integration, filtering/ranking logic and CI/CD. It intentionally uses mock/public-compatible data and contains **no private credentials or employer code**.

## Highlights

- Configurable job source (local JSON or HTTP endpoint)
- Keyword-based scoring and ranking
- Telegram Bot API integration
- Dry-run mode for local testing
- Automated tests with the native Node.js test runner
- GitHub Actions CI
- Scheduled execution workflow
- Docker support
- Zero runtime dependencies

## Architecture

```mermaid
flowchart LR
    A[Job source] --> B[Provider]
    B --> C[Scoring service]
    C --> D[Ranked matches]
    D --> E[Formatter]
    E --> F[Telegram Bot API]
```

## Requirements

- Node.js 22+
- npm
- Telegram bot token and chat ID only if you want to send real messages

## Run locally

```bash
git clone https://github.com/pdrohaa/telegram-job-alerts.git
cd telegram-job-alerts
npm install
cp .env.example .env
npm run demo
```

On Windows PowerShell, use:

```powershell
Copy-Item .env.example .env
npm run demo
```

`npm run demo` never sends a Telegram message. It prints the ranked results locally.

## Send a real Telegram message

1. Create a bot using Telegram's BotFather.
2. Put the token and your chat ID in `.env`.
3. Run:

```bash
npm start
```

## Configuration

| Variable | Purpose | Default |
|---|---|---|
| `TELEGRAM_BOT_TOKEN` | Telegram bot token | empty |
| `TELEGRAM_CHAT_ID` | Destination chat | empty |
| `JOB_KEYWORDS` | Comma-separated matching keywords | Node/backend defaults |
| `MIN_SCORE` | Minimum ranking score | `2` |
| `MAX_RESULTS` | Number of alerts per run | `5` |
| `JOB_SOURCE_URL` | Optional JSON endpoint | local mock data |

The remote endpoint should return an array with fields such as `title`, `company`, `location`, `url` and `description`.

## Tests

```bash
npm test
```

## GitHub Actions

- `ci.yml`: tests the project on push and pull requests.
- `scheduled-alerts.yml`: includes a manual workflow and a ready-to-enable cron example for 08:00, 13:00 and 18:00 (America/Sao_Paulo). The cron is intentionally commented out so a fresh public repository does not run unexpectedly. Add `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` as Actions secrets and `JOB_SOURCE_URL` as an Actions variable before enabling the schedule.

## Security

Never commit `.env`, Telegram tokens, private APIs, cookies, session data or credentials. Use GitHub Secrets for automated workflows.

## Possible evolutions

- PostgreSQL persistence and deduplication
- Additional job providers
- Semantic matching/LLM classifier
- Observability and execution metrics
- Web dashboard for preferences

## License

MIT
