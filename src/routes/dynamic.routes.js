const express = require('express');
const DynamicController = require('../controllers/dynamic.controller');

const router = express.Router();

router.get('/config', DynamicController.getKpiConfig);
router.get('/:kpiId', DynamicController.fetchKpiData);

module.exports = router;
