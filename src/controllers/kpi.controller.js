const KpiService = require('../services/kpi.service');
const { sendSuccess, sendError } = require('../utils/response');
const logger = require('../utils/logger');
const CacheService = require('../utils/cache');

class KpiController {
  /**
   * Helper to handle generic KPI request and caching
   */
  static async handleKpiRequest(req, res, cacheKey, serviceCall) {
    const startTime = Date.now();
    try {
      // 1. Check Cache
      const cachedData = CacheService.get(cacheKey);
      if (cachedData) {
        logger.info(`Serving ${cacheKey} from cache`);
        return sendSuccess(res, cachedData, startTime);
      }

      // 2. Fetch from SAP
      const data = await serviceCall();

      // 3. Set Cache (cache KPI data for 5 minutes)
      CacheService.set(cacheKey, data, 300);

      // 4. Send Response
      return sendSuccess(res, data, startTime);
    } catch (error) {
      logger.error(`KpiController error for ${cacheKey}`, error);
      return sendError(res, error);
    }
  }

  static async getSalesOrdersToday(req, res) {
    return KpiController.handleKpiRequest(
      req, res, 
      'kpi:sales-orders-today', 
      () => KpiService.getSalesOrdersToday()
    );
  }

  static async getFailedJobs(req, res) {
    return KpiController.handleKpiRequest(
      req, res, 
      'kpi:failed-jobs', 
      () => KpiService.getFailedJobs()
    );
  }

  static async getFailedIdocs(req, res) {
    return KpiController.handleKpiRequest(
      req, res, 
      'kpi:failed-idocs', 
      () => KpiService.getFailedIdocs()
    );
  }

  static async getSystemDumps(req, res) {
    return KpiController.handleKpiRequest(
      req, res, 
      'kpi:system-dumps', 
      () => KpiService.getSystemDumps()
    );
  }

  static async getWorkProcesses(req, res) {
    return KpiController.handleKpiRequest(
      req, res, 
      'kpi:work-processes', 
      () => KpiService.getWorkProcesses()
    );
  }
}

module.exports = KpiController;
