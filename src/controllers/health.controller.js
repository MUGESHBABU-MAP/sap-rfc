const HealthService = require('../services/health.service');
const { sendSuccess, sendError } = require('../utils/response');
const logger = require('../utils/logger');

class HealthController {
  static async check(req, res) {
    const startTime = Date.now();
    try {
      const result = await HealthService.checkConnection();
      
      if (!result.isHealthy) {
        return sendError(res, new Error(result.message), 503);
      }
      
      return sendSuccess(res, result, startTime);
    } catch (error) {
      logger.error('HealthController check error', error);
      return sendError(res, error);
    }
  }
}

module.exports = HealthController;
