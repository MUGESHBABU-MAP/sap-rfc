const express = require('express');
const cors = require('cors');
const config = require('./config');
const logger = require('./utils/logger');
const sapClient = require('./sap/client');
const path = require('path');

// Import routes
const healthRoutes = require('./routes/health.routes');
const kpiRoutes = require('./routes/kpi.routes');
const userRoutes = require('./routes/user.routes');
const dynamicRoutes = require('./routes/dynamic.routes');

const app = express();

// Global Middleware
app.use(cors());
app.use(express.json());

// Serve static dashboard
app.use(express.static(path.join(__dirname, '../public')));

// Routes
app.use('/api/health', healthRoutes);
app.use('/api/kpi', kpiRoutes);
app.use('/api/users', userRoutes);
app.use('/api/dash', dynamicRoutes);

// 404 Handler
app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    error: 'Endpoint not found'
  });
});

// Global Error Handler
app.use((err, req, res, next) => {
  logger.error('Unhandled Server Error', err);
  res.status(500).json({
    success: false,
    error: 'Internal Server Error'
  });
});

// Start Server & SAP Connection
async function startServer() {
  try {
    // Attempt SAP Connection on startup
    await sapClient.open();
    
    app.listen(config.port, () => {
      logger.info(`Server is running on port ${config.port} in ${config.environment} mode`);
    });
  } catch (error) {
    logger.error('Failed to start server due to SAP connection error', error);
    process.exit(1); // Exit if we fail to connect on startup
  }
}

// Ensure the sap client gets disconnected cleanly
process.on('SIGINT', async () => {
  await sapClient.close();
  process.exit(0);
});
process.on('SIGTERM', async () => {
  await sapClient.close();
  process.exit(0);
});

startServer();

module.exports = app; // export for testing
