const express = require('express');
const KpiController = require('../controllers/kpi.controller');

const router = express.Router();

router.get('/sales-orders/today', KpiController.getSalesOrdersToday);
router.get('/jobs/failed', KpiController.getFailedJobs);
router.get('/idoc/errors', KpiController.getFailedIdocs);
router.get('/dumps', KpiController.getSystemDumps);
router.get('/system/workprocess', KpiController.getWorkProcesses);

module.exports = router;
