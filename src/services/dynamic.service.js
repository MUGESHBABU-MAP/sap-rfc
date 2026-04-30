const configKpis = require('../config/kpis');
const sapClient = require('../sap/client');
const logger = require('../utils/logger');

// We use mocked logic with a `pending_logic` flag for KPIs that need consulting input
class DynamicService {
  static getMockResponse() {
    return { count: 0, pending_logic: true, message: 'Requires SAP Consultant Logic' };
  }

  // --- Real Known Logic Functions ---
  static async getFailedJobs() {
    const KpiService = require('./kpi.service');
    return KpiService.getFailedJobs();
  }

  static async getFailedIdocs() {
    const KpiService = require('./kpi.service');
    return KpiService.getFailedIdocs();
  }

  static async getSystemDumps() {
    const KpiService = require('./kpi.service');
    return KpiService.getSystemDumps();
  }
  
  static async getSalesOrdersToday() {
    const KpiService = require('./kpi.service');
    return KpiService.getSalesOrdersToday();
  }

  static async getWorkProcesses() {
    const KpiService = require('./kpi.service');
    return KpiService.getWorkProcesses();
  }

  static async getSapAppUptime() {
    const KpiService = require('./kpi.service');
    return KpiService.getSapAppUptime();
  }

  static async getDbUptime() {
    const KpiService = require('./kpi.service');
    return KpiService.getDbUptime();
  }

  static async getAppServerUptime() {
    const KpiService = require('./kpi.service');
    return KpiService.getAppServerUptime();
  }

  static async getAppRestartFreq() {
    const KpiService = require('./kpi.service');
    return KpiService.getAppRestartFreq();
  }

  static async getDbRestartFreq() {
    const KpiService = require('./kpi.service');
    return KpiService.getDbRestartFreq();
  }

  static async getRestartRootCause() {
    const KpiService = require('./kpi.service');
    return KpiService.getRestartRootCause();
  }

  static async getActiveUsers() {
    const KpiService = require('./kpi.service');
    return KpiService.getActiveUsers();
  }

  static async getPeakUsers() {
    const KpiService = require('./kpi.service');
    return KpiService.getPeakUsers();
  }

  static async getUnauthLogin() {
    const KpiService = require('./kpi.service');
    return KpiService.getUnauthLogin();
  }

  static async getLicenseUtil() {
    const KpiService = require('./kpi.service');
    return KpiService.getLicenseUtil();
  }

  static async getDialogTime() {
    const KpiService = require('./kpi.service');
    return KpiService.getDialogTime();
  }

  static async getUpdateTime() {
    const KpiService = require('./kpi.service');
    return KpiService.getUpdateTime();
  }

  static async getBgThroughput() {
    const KpiService = require('./kpi.service');
    return KpiService.getBgThroughput();
  }

  static async getCpuUtilization() {
    const KpiService = require('./kpi.service');
    return KpiService.getCpuUtilization();
  }

  static async getMemoryUtilization() {
    const KpiService = require('./kpi.service');
    return KpiService.getMemoryUtilization();
  }

  static async getHanaMemory() {
    const KpiService = require('./kpi.service');
    return KpiService.getHanaMemory();
  }

  static async getDbResponseTime() {
    const KpiService = require('./kpi.service');
    return KpiService.getDbResponseTime();
  }

  static async getTableGrowth() {
    const KpiService = require('./kpi.service');
    return KpiService.getTableGrowth();
  }

  static async getColRowStore() {
    const KpiService = require('./kpi.service');
    return KpiService.getColRowStore();
  }

  static async getExpensiveSql() {
    const KpiService = require('./kpi.service');
    return KpiService.getExpensiveSql();
  }

  static async getUnbalPartition() {
    const KpiService = require('./kpi.service');
    return KpiService.getUnbalPartition();
  }

  static async getSyslogErrors() {
    const KpiService = require('./kpi.service');
    return KpiService.getSyslogErrors();
  }

  static async getGwErrors() {
    const KpiService = require('./kpi.service');
    return KpiService.getGwErrors();
  }

  static async getTimeoutErrors() {
    const KpiService = require('./kpi.service');
    return KpiService.getTimeoutErrors();
  }

  static async getLockTable() {
    const KpiService = require('./kpi.service');
    return KpiService.getLockTable();
  }

  static async getLockedUsers() {
    const KpiService = require('./kpi.service');
    // UFLAG = 128 means locked due to incorrect logons, 64 is admin lock
    const response = await KpiService.readTable('USR02', {
      fields: ['BNAME', 'UFLAG'],
      options: ["UFLAG NE '0'"] 
    });
    return { count: response.DATA.length };
  }

  static async getDelayedJobs() {
    const KpiService = require('./kpi.service');
    return KpiService.getDelayedJobs();
  }

  static async getLongRunningJobs() {
    const KpiService = require('./kpi.service');
    return KpiService.getLongRunningJobs();
  }

  static async getBatchWindow() {
    const KpiService = require('./kpi.service');
    return KpiService.getBatchWindow();
  }

  static async getJobSuccessRate() {
    const KpiService = require('./kpi.service');
    return KpiService.getJobSuccessRate();
  }

  static async getJobRestartSuccess() {
    const KpiService = require('./kpi.service');
    return KpiService.getJobRestartSuccess();
  }

  static async getJobPrediction() {
    const KpiService = require('./kpi.service');
    return KpiService.getJobPrediction();
  }

  static async getIdocTotal() {
    const KpiService = require('./kpi.service');
    return KpiService.getIdocTotal();
  }

  static async getIdocReprocess() {
    const KpiService = require('./kpi.service');
    return KpiService.getIdocReprocess();
  }

  static async getIdocBacklog() {
    const KpiService = require('./kpi.service');
    return KpiService.getIdocBacklog();
  }

  static async getApiFailed() {
    const KpiService = require('./kpi.service');
    return KpiService.getApiFailed();
  }

  static async getApiResponseTime() {
    const KpiService = require('./kpi.service');
    return KpiService.getApiResponseTime();
  }

  static async getApiRetry() {
    const KpiService = require('./kpi.service');
    return KpiService.getApiRetry();
  }

  static async getQueueLock() {
    const KpiService = require('./kpi.service');
    return KpiService.getQueueLock();
  }

  static async getAuthFailures() {
    const KpiService = require('./kpi.service');
    return KpiService.getAuthFailures();
  }

  static async getSodConflicts() {
    const KpiService = require('./kpi.service');
    return KpiService.getSodConflicts();
  }

  static async getInactiveUsers() {
    const KpiService = require('./kpi.service');
    return KpiService.getInactiveUsers();
  }

  static async getEmergencySessions() {
    const KpiService = require('./kpi.service');
    return KpiService.getEmergencySessions();
  }

  static async getFailedLogins() {
    const KpiService = require('./kpi.service');
    return KpiService.getFailedLogins();
  }

  static async getExpiredPassword() {
    const KpiService = require('./kpi.service');
    return KpiService.getExpiredPassword();
  }

  static async getRfcPasswordAge() {
    const KpiService = require('./kpi.service');
    return KpiService.getRfcPasswordAge();
  }

  static async getMissingMandatory() {
    const KpiService = require('./kpi.service');
    return KpiService.getMissingMandatory();
  }

  static async getDuplicateEntries() {
    const KpiService = require('./kpi.service');
    return KpiService.getDuplicateEntries();
  }

  static async getCviInconsistencies() {
    const KpiService = require('./kpi.service');
    return KpiService.getCviInconsistencies();
  }

  static async getMigrationErrors() {
    const KpiService = require('./kpi.service');
    return KpiService.getMigrationErrors();
  }

  static async getStuckSales() {
    const KpiService = require('./kpi.service');
    return KpiService.getStuckSales();
  }

  static async getStuckDeliveries() {
    const KpiService = require('./kpi.service');
    return KpiService.getStuckDeliveries();
  }

  static async getGrIrMismatch() {
    const KpiService = require('./kpi.service');
    return KpiService.getGrIrMismatch();
  }

  static async getReplicationDelays() {
    const KpiService = require('./kpi.service');
    return KpiService.getReplicationDelays();
  }

  
  static async getOtcUnpostedBilling() { return require('./kpi.service').getOtcUnpostedBilling(); }
  static async getOtcDeliveryBlock() { return require('./kpi.service').getOtcDeliveryBlock(); }
  static async getOtcAtpFailures() { return require('./kpi.service').getOtcAtpFailures(); }
  static async getP2pPoErrors() { return require('./kpi.service').getP2pPoErrors(); }
  static async getP2pGrErrors() { return require('./kpi.service').getP2pGrErrors(); }
  static async getP2pInvoiceErrors() { return require('./kpi.service').getP2pInvoiceErrors(); }
  static async getP2pPaymentErrors() { return require('./kpi.service').getP2pPaymentErrors(); }
  static async getMfgStuckOrders() { return require('./kpi.service').getMfgStuckOrders(); }
  static async getMfgMrpErrors() { return require('./kpi.service').getMfgMrpErrors(); }
  static async getMfgBackflushErr() { return require('./kpi.service').getMfgBackflushErr(); }
  static async getFinPostingErrors() { return require('./kpi.service').getFinPostingErrors(); }
  static async getFinPeriodErrors() { return require('./kpi.service').getFinPeriodErrors(); }
  static async getFinAssetIncon() { return require('./kpi.service').getFinAssetIncon(); }
  static async getFinReconAlerts() { return require('./kpi.service').getFinReconAlerts(); }
  static async getFsmServiceCalls() { return require('./kpi.service').getFsmServiceCalls(); }
  static async getFsmTechs() { return require('./kpi.service').getFsmTechs(); }
  static async getFsmParts() { return require('./kpi.service').getFsmParts(); }
  static async getRtrApInvoices() { return require('./kpi.service').getRtrApInvoices(); }
  static async getRtrArInvoices() { return require('./kpi.service').getRtrArInvoices(); }
  static async getRtrGlPosted() { return require('./kpi.service').getRtrGlPosted(); }
  static async getTaxReports() { return require('./kpi.service').getTaxReports(); }
  static async getTaxVat() { return require('./kpi.service').getTaxVat(); }
  static async getTaxAudit() { return require('./kpi.service').getTaxAudit(); }
  static async getEamWorkOrders() { return require('./kpi.service').getEamWorkOrders(); }
  static async getEamNotifications() { return require('./kpi.service').getEamNotifications(); }
  static async getEamEquip() { return require('./kpi.service').getEamEquip(); }
  static async getPtpPos() { return require('./kpi.service').getPtpPos(); }
  static async getPtpMaterials() { return require('./kpi.service').getPtpMaterials(); }
  static async getPtpGoods() { return require('./kpi.service').getPtpGoods(); }

  // Fallback handler
  static async resolveKpiLogic(kpiId) {
    switch (kpiId) {
      case 'failed_jobs': return this.getFailedJobs();
      case 'idoc_error': return this.getFailedIdocs();
      case 'wp_utilization': return this.getWorkProcesses();
      case 'locked_users': return this.getLockedUsers();
      case 'sap_app_uptime': return this.getSapAppUptime();
      case 'db_uptime': return this.getDbUptime();
      case 'app_server_uptime': return this.getAppServerUptime();
      case 'app_restart_freq': return this.getAppRestartFreq();
      case 'db_restart_freq': return this.getDbRestartFreq();
      case 'restart_root_cause': return this.getRestartRootCause();
      case 'active_users': return this.getActiveUsers();
      case 'peak_users': return this.getPeakUsers();
      case 'unauth_login': return this.getUnauthLogin();
      case 'license_util': return this.getLicenseUtil();
      case 'dialog_time': return this.getDialogTime();
      case 'update_time': return this.getUpdateTime();
      case 'bg_throughput': return this.getBgThroughput();
      case 'cpu_utilization': return this.getCpuUtilization();
      case 'memory_utilization': return this.getMemoryUtilization();
      case 'hana_memory': return this.getHanaMemory();
      case 'db_response_time': return this.getDbResponseTime();
      case 'table_growth': return this.getTableGrowth();
      case 'col_row_store': return this.getColRowStore();
      case 'expensive_sql': return this.getExpensiveSql();
      case 'unbal_partition': return this.getUnbalPartition();
      case 'abap_dumps': return this.getSystemDumps();
      case 'syslog_errors': return this.getSyslogErrors();
      case 'gw_errors': return this.getGwErrors();
      case 'timeout_errors': return this.getTimeoutErrors();
      case 'lock_table': return this.getLockTable();
      case 'delayed_jobs': return this.getDelayedJobs();
      case 'long_running_jobs': return this.getLongRunningJobs();
      case 'batch_window': return this.getBatchWindow();
      case 'job_success_rate': return this.getJobSuccessRate();
      case 'job_restart_success': return this.getJobRestartSuccess();
      case 'job_prediction': return this.getJobPrediction();
      case 'idoc_total': return this.getIdocTotal();
      case 'idoc_reprocess': return this.getIdocReprocess();
      case 'idoc_backlog': return this.getIdocBacklog();
      case 'api_failed': return this.getApiFailed();
      case 'api_response_time': return this.getApiResponseTime();
      case 'api_retry': return this.getApiRetry();
      case 'queue_lock': return this.getQueueLock();
      case 'auth_failures': return this.getAuthFailures();
      case 'sod_conflicts': return this.getSodConflicts();
      case 'inactive_users': return this.getInactiveUsers();
      case 'emergency_sessions': return this.getEmergencySessions();
      case 'failed_logins': return this.getFailedLogins();
      case 'expired_password': return this.getExpiredPassword();
      case 'rfc_password_age': return this.getRfcPasswordAge();
      case 'missing_mandatory': return this.getMissingMandatory();
      case 'duplicate_entries': return this.getDuplicateEntries();
      case 'cvi_inconsistencies': return this.getCviInconsistencies();
      case 'migration_errors': return this.getMigrationErrors();
      case 'stuck_sales': return this.getStuckSales();
      case 'stuck_deliveries': return this.getStuckDeliveries();
      case 'gr_ir_mismatch': return this.getGrIrMismatch();
      case 'replication_delays': return this.getReplicationDelays();
      case 'otc_failed_sales': return this.getSalesOrdersToday(); // Reused as sales baseline
      
      case 'otc_unposted_billing': return this.getOtcUnpostedBilling();
      case 'otc_delivery_block': return this.getOtcDeliveryBlock();
      case 'otc_atp_failures': return this.getOtcAtpFailures();
      case 'p2p_po_errors': return this.getP2pPoErrors();
      case 'p2p_gr_errors': return this.getP2pGrErrors();
      case 'p2p_invoice_errors': return this.getP2pInvoiceErrors();
      case 'p2p_payment_errors': return this.getP2pPaymentErrors();
      case 'mfg_stuck_orders': return this.getMfgStuckOrders();
      case 'mfg_mrp_errors': return this.getMfgMrpErrors();
      case 'mfg_backflush_err': return this.getMfgBackflushErr();
      case 'fin_posting_errors': return this.getFinPostingErrors();
      case 'fin_period_errors': return this.getFinPeriodErrors();
      case 'fin_asset_incon': return this.getFinAssetIncon();
      case 'fin_recon_alerts': return this.getFinReconAlerts();
      case 'fsm_service_calls': return this.getFsmServiceCalls();
      case 'fsm_techs': return this.getFsmTechs();
      case 'fsm_parts': return this.getFsmParts();
      case 'rtr_ap_invoices': return this.getRtrApInvoices();
      case 'rtr_ar_invoices': return this.getRtrArInvoices();
      case 'rtr_gl_posted': return this.getRtrGlPosted();
      case 'tax_reports': return this.getTaxReports();
      case 'tax_vat': return this.getTaxVat();
      case 'tax_audit': return this.getTaxAudit();
      case 'eam_work_orders': return this.getEamWorkOrders();
      case 'eam_notifications': return this.getEamNotifications();
      case 'eam_equip': return this.getEamEquip();
      case 'ptp_pos': return this.getPtpPos();
      case 'ptp_materials': return this.getPtpMaterials();
      case 'ptp_goods': return this.getPtpGoods();

      default:
        // Returns the mock for all the complex consulting-required ones
        return this.getMockResponse();
    }
  }
}

module.exports = DynamicService;
