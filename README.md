# Agentcash Dashboard 📊

A beautiful web dashboard for monitoring your Agentcash usage, balance, and spending analytics.

## Features

- 💰 **Real-time Balance** - Check your Agentcash balance instantly
- 📈 **Usage Analytics** - Track your API usage over time
- 📜 **Request History** - View all your past requests
- 🔔 **Low Balance Alerts** - Get notified when balance is low
- 📊 **Visual Charts** - Beautiful charts and graphs
- 🌐 **Web Interface** - Clean, modern UI

## Quick Start

```bash
npm install
npm start
```

Then open http://localhost:3000

## Screenshots

### Main Dashboard
- Balance overview
- Recent transactions
- Quick actions

### Analytics
- Usage by service
- Cost trends
- Request frequency

### History
- Full request log
- Filter by date/service
- Export to CSV

## API Endpoints

| Endpoint | Description |
|----------|-------------|
| `GET /` | Dashboard UI |
| `GET /api/balance` | Get current balance |
| `GET /api/history` | Get request history |
| `GET /api/stats` | Get usage statistics |
| `POST /api/fetch` | Make Agentcash request |

## Configuration

Create `.env` file:

```env
PORT=3000
AGENTCASH_NETWORK=base
```

## License

MIT
