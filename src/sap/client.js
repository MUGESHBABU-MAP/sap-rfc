const { Client } = require('node-rfc');
const config = require('../config');
const logger = require('../utils/logger');

class SAPClient {
  constructor() {
    this.client = new Client(config.sap);
    this.isConnected = false;
  }

  async open() {
    if (this.isConnected && this.client.alive) return;
    try {
      await this.client.open();
      this.isConnected = this.client.alive;
      logger.info('SAP connection opened successfully');
    } catch (err) {
      logger.error('Failed to open SAP connection', err);
      throw err;
    }
  }

  async close() {
    if (!this.isConnected) return;
    try {
      await this.client.close();
      this.isConnected = false;
      logger.info('SAP connection closed');
    } catch (err) {
      logger.error('Failed to close SAP connection', err);
    }
  }

  async call(rfcName, params = {}) {
    try {
      // Re-open if the client disconnected or is not alive
      if (!this.client.alive) {
        await this.open();
      }
      logger.debug(`Calling SAP RFC: ${rfcName}`);
      return await this.client.call(rfcName, params);
    } catch (err) {
      logger.error(`Error executing RFC ${rfcName}`, err);
      throw err;
    }
  }
}

// Export a singleton instance
const sapClientInfo = new SAPClient();
module.exports = sapClientInfo;
