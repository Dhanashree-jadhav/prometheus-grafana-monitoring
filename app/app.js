const express = require('express');
const client = require('prom-client');

const app = express();

// Create a Registry
const register = new client.Registry();

// Default metrics (CPU, memory, etc.)
client.collectDefaultMetrics({ register });

// Custom metric
const counter = new client.Counter({
  name: 'node_requests_total',
  help: 'Total number of requests'
});

register.registerMetric(counter);

// Route
app.get('/', (req, res) => {
  counter.inc();
  res.send('Hello from Node App 🚀');
});

// Metrics endpoint
app.get('/metrics', async (req, res) => {
  res.set('Content-Type', register.contentType);
  res.end(await register.metrics());
});

app.listen(3000, () => {
  console.log('App running on port 3000');
});