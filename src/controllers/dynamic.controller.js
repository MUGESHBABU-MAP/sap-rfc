const DynamicService = require('../services/dynamic.service');
const { sendSuccess, sendError } = require('../utils/response');
const CacheService = require('../utils/cache');
const kpis = require('../config/kpis');

class DynamicController {
  
  // Method to fetch list of configured KPIs for frontend UI building
  static getKpiConfig(req, res) {
    sendSuccess(res, kpis);
  }

  static async fetchKpiData(req, res) {
    const startTime = Date.now();
    const { kpiId } = req.params;
    
    // Validate if KPI exists
    const kpiMeta = kpis.find(k => k.id === kpiId);
    if (!kpiMeta) return sendError(res, new Error("Unknown KPI"), 404);

    const cacheKey = `dynamic_kpi:${kpiId}`;
    try {
      const cachedData = CacheService.get(cacheKey);
      if (cachedData) return sendSuccess(res, cachedData, startTime);

      const data = await DynamicService.resolveKpiLogic(kpiId);
      CacheService.set(cacheKey, data, 300); // 5 minute cache
      
      return sendSuccess(res, data, startTime);
    } catch (error) {
      return sendError(res, error);
    }
  }
}

module.exports = DynamicController;
