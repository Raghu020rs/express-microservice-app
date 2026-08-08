const express = require('express');
const app = express();

app.use(express.json());

// Root Endpoint
app.get('/', (req, res) => {
  res.status(200).json({
    message: "GitOps Continuous Delivery Pipeline Active",
    status: "Healthy",
    timestamp: new Date().toISOString()
  });
});

// Liveness Probe Endpoint for Kubernetes
app.get('/healthz', (req, res) => {
  res.status(200).json({ status: "UP" });
});

module.exports = app;