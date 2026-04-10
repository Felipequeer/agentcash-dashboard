import express from 'express';
import { execSync } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static('public'));

// Store request history in memory
const requestHistory = [];
const stats = {
  totalRequests: 0,
  totalCost: 0,
  byService: {}
};

// Helper to run Agentcash commands
function runAgentcash(cmd) {
  try {
    const output = execSync(`npx agentcash@latest ${cmd}`, { encoding: 'utf-8' });
    return { success: true, data: output };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

// Routes
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Get balance
app.get('/api/balance', (req, res) => {
  const result = runAgentcash('balance');
  res.json(result);
});

// Get history
app.get('/api/history', (req, res) => {
  res.json({
    history: requestHistory.slice(-50).reverse(),
    total: requestHistory.length
  });
});

// Get stats
app.get('/api/stats', (req, res) => {
  res.json(stats);
});

// Make a fetch request
app.post('/api/fetch', async (req, res) => {
  const { url, method, body } = req.body;

  if (!url) {
    return res.status(400).json({ error: 'URL is required' });
  }

  let cmd = `fetch "${url}" -m ${method || 'GET'}`;
  if (body) {
    cmd += ` -b '${JSON.stringify(body)}'`;
  }

  const startTime = Date.now();
  const result = runAgentcash(cmd);
  const duration = Date.now() - startTime;

  // Log to history
  const entry = {
    url,
    method: method || 'GET',
    timestamp: new Date().toISOString(),
    duration,
    success: result.success
  };

  requestHistory.push(entry);
  stats.totalRequests++;

  // Track by service
  const service = new URL(url).hostname;
  stats.byService[service] = (stats.byService[service] || 0) + 1;

  res.json({ ...result, meta: entry });
});

// Discover endpoints
app.post('/api/discover', (req, res) => {
  const { origin } = req.body;
  if (!origin) {
    return res.status(400).json({ error: 'Origin is required' });
  }
  const result = runAgentcash(`discover ${origin}`);
  res.json(result);
});

app.listen(PORT, () => {
  console.log(`🚀 Agentcash Dashboard running on http://localhost:${PORT}`);
});
