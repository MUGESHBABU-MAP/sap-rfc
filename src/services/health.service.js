const sapClient = require('../sap/client');

class HealthService {
  /**
   * Pings the SAP system to ensure connection is healthy.
   * Returns a boolean indicating success and the response text.
   */
  static async checkConnection() {
    try {
      const response = await sapClient.call('STFC_CONNECTION', { REQUTEXT: 'PING' });
      return {
        isHealthy: true,
        message: response.ECHOTEXT,
        sapResponse: response.RESPTEXT
      };
    } catch (err) {
      return {
        isHealthy: false,
        message: err.message || 'Connection failed'
      };
    }
  }
}

module.exports = HealthService;
