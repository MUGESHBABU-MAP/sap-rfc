module.exports = [
  // Basis & Performance
  { id: 'sap_app_uptime', category: 'Basis', subcategory: 'Availability', name: 'SAP application uptime', icon: '⏱️', color: 'blue' },
  { id: 'db_uptime', category: 'Basis', subcategory: 'Availability', name: 'Database uptime %', icon: '⏱️', color: 'blue' },
  { id: 'app_server_uptime', category: 'Basis', subcategory: 'Availability', name: 'Application server uptime', icon: '⏱️', color: 'blue' },
  { id: 'app_restart_freq', category: 'Basis', subcategory: 'Availability', name: 'App Server Restart Frequency', icon: '🔄', color: 'orange' },
  { id: 'db_restart_freq', category: 'Basis', subcategory: 'Availability', name: 'HANA DB Restart Frequency', icon: '🔄', color: 'orange' },
  { id: 'restart_root_cause', category: 'Basis', subcategory: 'Availability', name: 'Restart Root Cause Analysis', icon: '🔍', color: 'purple' },
  { id: 'active_users', category: 'Basis', subcategory: 'User Activity', name: 'Active user count', icon: '👥', color: 'blue' },
  { id: 'peak_users', category: 'Basis', subcategory: 'User Activity', name: 'Peak concurrent users', icon: '👥', color: 'blue' },
  { id: 'unauth_login', category: 'Basis', subcategory: 'User Activity', name: 'Unauthorized login attempts', icon: '🔒', color: 'red' },
  { id: 'license_util', category: 'Basis', subcategory: 'User Activity', name: 'License utilization %', icon: '📄', color: 'green' },
  { id: 'dialog_time', category: 'Basis', subcategory: 'Workload', name: 'Dialog response time', icon: '⚡', color: 'purple' },
  { id: 'update_time', category: 'Basis', subcategory: 'Workload', name: 'Update task response time', icon: '⚡', color: 'purple' },
  { id: 'bg_throughput', category: 'Basis', subcategory: 'Workload', name: 'Background job throughput', icon: '⚡', color: 'purple' },
  { id: 'wp_utilization', category: 'Basis', subcategory: 'Workload', name: 'Work process utilization', icon: '⚙️', color: 'green' },
  { id: 'cpu_utilization', category: 'Basis', subcategory: 'Workload', name: 'CPU utilization %', icon: '💻', color: 'orange' },
  { id: 'memory_utilization', category: 'Basis', subcategory: 'Workload', name: 'Memory utilization %', icon: '🧠', color: 'orange' },
  { id: 'hana_memory', category: 'Basis', subcategory: 'Workload', name: 'HANA memory consumption', icon: '🧠', color: 'orange' },
  { id: 'db_response_time', category: 'Basis', subcategory: 'Database Health', name: 'DB response time', icon: '💽', color: 'blue' },
  { id: 'table_growth', category: 'Basis', subcategory: 'Database Health', name: 'Table growth rate', icon: '📈', color: 'orange' },
  { id: 'col_row_store', category: 'Basis', subcategory: 'Database Health', name: 'Column vs row store usage', icon: '🗄️', color: 'blue' },
  { id: 'expensive_sql', category: 'Basis', subcategory: 'Database Health', name: 'Expensive SQL statements', icon: '💥', color: 'red' },
  { id: 'unbal_partition', category: 'Basis', subcategory: 'Database Health', name: 'Unbalanced partition alerts', icon: '⚠️', color: 'orange' },
  { id: 'abap_dumps', category: 'Basis', subcategory: 'Technical Errors', name: 'ABAP dump frequency (ST22)', icon: '🔥', color: 'red' },
  { id: 'syslog_errors', category: 'Basis', subcategory: 'Technical Errors', name: 'System log errors (SM21)', icon: '📝', color: 'orange' },
  { id: 'gw_errors', category: 'Basis', subcategory: 'Technical Errors', name: 'Gateway errors', icon: '⚠️', color: 'red' },
  { id: 'timeout_errors', category: 'Basis', subcategory: 'Technical Errors', name: 'Timeout errors', icon: '⏱️', color: 'red' },
  { id: 'lock_table', category: 'Basis', subcategory: 'Technical Errors', name: 'Lock table overflows', icon: '🔒', color: 'red' },

  // Batch
  { id: 'failed_jobs', category: 'Batch', subcategory: 'Job Stability', name: 'Failed job count', icon: '⚠️', color: 'red' },
  { id: 'delayed_jobs', category: 'Batch', subcategory: 'Job Stability', name: 'Delayed job count', icon: '⏳', color: 'orange' },
  { id: 'long_running_jobs', category: 'Batch', subcategory: 'Job Stability', name: 'Long-running job count', icon: '⏱️', color: 'orange' },
  { id: 'batch_window', category: 'Batch', subcategory: 'Job Stability', name: 'Batch window utilization %', icon: '📊', color: 'blue' },
  { id: 'job_success_rate', category: 'Batch', subcategory: 'Operational Metrics', name: 'Job success rate', icon: '✅', color: 'green' },
  { id: 'job_restart_success', category: 'Batch', subcategory: 'Operational Metrics', name: 'Job restart success rate', icon: '🔄', color: 'green' },
  { id: 'job_prediction', category: 'Batch', subcategory: 'Operational Metrics', name: 'Job prediction acc (AI)', icon: '🤖', color: 'purple' },

  // Integration
  { id: 'idoc_total', category: 'Integration', subcategory: 'IDoc', name: 'Total IDocs processed', icon: '📄', color: 'blue' },
  { id: 'idoc_error', category: 'Integration', subcategory: 'IDoc', name: 'IDocs in error', icon: '⚠️', color: 'red' },
  { id: 'idoc_reprocess', category: 'Integration', subcategory: 'IDoc', name: 'Reprocessing success rate', icon: '🔄', color: 'green' },
  { id: 'idoc_backlog', category: 'Integration', subcategory: 'IDoc', name: 'IDoc backlog volume', icon: '📦', color: 'orange' },
  { id: 'api_failed', category: 'Integration', subcategory: 'API & WebService', name: 'Failed API calls', icon: '🔌', color: 'red' },
  { id: 'api_response_time', category: 'Integration', subcategory: 'API & WebService', name: 'API response time', icon: '⚡', color: 'purple' },
  { id: 'api_retry', category: 'Integration', subcategory: 'API & WebService', name: 'Retry attempt count', icon: '🔄', color: 'orange' },
  { id: 'queue_lock', category: 'Integration', subcategory: 'API & WebService', name: 'Queue lock failures', icon: '🔒', color: 'red' },

  // Security
  { id: 'auth_failures', category: 'Security', subcategory: 'Roles & Access', name: 'Auth failures (SU53)', icon: '🛡️', color: 'red' },
  { id: 'sod_conflicts', category: 'Security', subcategory: 'Roles & Access', name: 'Users with SoD conflicts', icon: '⚠️', color: 'orange' },
  { id: 'locked_users', category: 'Security', subcategory: 'Roles & Access', name: 'Locked users', icon: '🔒', color: 'red' },
  { id: 'inactive_users', category: 'Security', subcategory: 'Roles & Access', name: 'Inactive users', icon: '😴', color: 'orange' },
  { id: 'emergency_sessions', category: 'Security', subcategory: 'Roles & Access', name: 'Emergency access sessions', icon: '🚨', color: 'red' },
  { id: 'failed_logins', category: 'Security', subcategory: 'Security Health', name: 'Failed login attempts', icon: '❌', color: 'red' },
  { id: 'expired_password', category: 'Security', subcategory: 'Security Health', name: 'Expired password %', icon: '🔑', color: 'orange' },
  { id: 'rfc_password_age', category: 'Security', subcategory: 'Security Health', name: 'RFC user password age', icon: '🕰️', color: 'blue' },

  // Data Consistency
  { id: 'missing_mandatory', category: 'Data', subcategory: 'Master Data', name: 'Missing mandatory fields', icon: '❓', color: 'orange' },
  { id: 'duplicate_entries', category: 'Data', subcategory: 'Master Data', name: 'Duplicate entries', icon: '👯', color: 'red' },
  { id: 'cvi_inconsistencies', category: 'Data', subcategory: 'Master Data', name: 'CVI/BP inconsistencies', icon: '⚠️', color: 'orange' },
  { id: 'migration_errors', category: 'Data', subcategory: 'Master Data', name: 'Data migration recon errors', icon: '💥', color: 'red' },
  { id: 'stuck_sales', category: 'Data', subcategory: 'Transactional Data', name: 'Stuck sales documents', icon: '🛒', color: 'red' },
  { id: 'stuck_deliveries', category: 'Data', subcategory: 'Transactional Data', name: 'Stuck delivery documents', icon: '🚚', color: 'red' },
  { id: 'gr_ir_mismatch', category: 'Data', subcategory: 'Transactional Data', name: 'GR/IR mismatch', icon: '⚖️', color: 'orange' },
  { id: 'replication_delays', category: 'Data', subcategory: 'Transactional Data', name: 'Replication delays', icon: '⏱️', color: 'orange' },

  // Business Modules
  { id: 'otc_failed_sales', category: 'Business', subcategory: 'OTC', name: 'Failed sales orders', icon: '🛒', color: 'red' },
  { id: 'otc_unposted_billing', category: 'Business', subcategory: 'OTC', name: 'Unposted billing documents', icon: '🧾', color: 'orange' },
  { id: 'otc_delivery_block', category: 'Business', subcategory: 'OTC', name: 'Delivery block rate', icon: '🚫', color: 'red' },
  { id: 'otc_atp_failures', category: 'Business', subcategory: 'OTC', name: 'ATP check failures', icon: '❌', color: 'red' },
  
  { id: 'p2p_po_errors', category: 'Business', subcategory: 'P2P', name: 'PO creation errors', icon: '📝', color: 'red' },
  { id: 'p2p_gr_errors', category: 'Business', subcategory: 'P2P', name: 'GR posting failures', icon: '📦', color: 'red' },
  { id: 'p2p_invoice_errors', category: 'Business', subcategory: 'P2P', name: 'Invoice match failures', icon: '🧾', color: 'orange' },
  { id: 'p2p_payment_errors', category: 'Business', subcategory: 'P2P', name: 'Payment run errors', icon: '💳', color: 'red' },
  
  { id: 'mfg_stuck_orders', category: 'Business', subcategory: 'Manufacturing', name: 'Stuck production orders', icon: '🏭', color: 'orange' },
  { id: 'mfg_mrp_errors', category: 'Business', subcategory: 'Manufacturing', name: 'MRP errors', icon: '⚠️', color: 'red' },
  { id: 'mfg_backflush_errors', category: 'Business', subcategory: 'Manufacturing', name: 'Backflush failures', icon: '🔄', color: 'red' },
  
  { id: 'fin_posting_errors', category: 'Business', subcategory: 'Finance', name: 'Posting errors', icon: '💰', color: 'red' },
  { id: 'fin_period_errors', category: 'Business', subcategory: 'Finance', name: 'Period-end closing errors', icon: '📅', color: 'red' },
  { id: 'fin_asset_incon', category: 'Business', subcategory: 'Finance', name: 'Asset inconsistencies', icon: '🏢', color: 'orange' },
  { id: 'fin_recon_alerts', category: 'Business', subcategory: 'Finance', name: 'Reconciliation imbalance', icon: '⚖️', color: 'red' },
  
  { id: 'fsm_service_calls', category: 'Business', subcategory: 'FSM', name: 'Service Calls', icon: '📞', color: 'blue' },
  { id: 'fsm_techs', category: 'Business', subcategory: 'FSM', name: 'Techs Dispatched', icon: '👷', color: 'blue' },
  { id: 'fsm_parts', category: 'Business', subcategory: 'FSM', name: 'Parts Consumed', icon: '🔧', color: 'blue' },
  
  { id: 'rtr_ap_invoices', category: 'Business', subcategory: 'RTR', name: 'AP Invoices', icon: '📉', color: 'blue' },
  { id: 'rtr_ar_invoices', category: 'Business', subcategory: 'RTR', name: 'AR Invoices', icon: '📈', color: 'blue' },
  { id: 'rtr_gl_posted', category: 'Business', subcategory: 'RTR', name: 'GL Posted', icon: '📒', color: 'blue' },
  
  { id: 'tax_reports', category: 'Business', subcategory: 'TAX', name: 'Tax Reports', icon: '📋', color: 'blue' },
  { id: 'tax_vat', category: 'Business', subcategory: 'TAX', name: 'VAT Corrections', icon: '✏️', color: 'orange' },
  { id: 'tax_audit', category: 'Business', subcategory: 'TAX', name: 'Audit Files', icon: '📁', color: 'blue' },
  
  { id: 'eam_work_orders', category: 'Business', subcategory: 'EAM', name: 'Work Orders', icon: '📋', color: 'blue' },
  { id: 'eam_notifications', category: 'Business', subcategory: 'EAM', name: 'Notifications', icon: '🔔', color: 'blue' },
  { id: 'eam_equip', category: 'Business', subcategory: 'EAM', name: 'Equip. Installed', icon: '⚙️', color: 'blue' },
  
  { id: 'ptp_pos', category: 'Business', subcategory: 'PTP', name: 'POs Created', icon: '📝', color: 'blue' },
  { id: 'ptp_materials', category: 'Business', subcategory: 'PTP', name: 'Materials Created', icon: '📦', color: 'blue' },
  { id: 'ptp_goods', category: 'Business', subcategory: 'PTP', name: 'Goods Receipts', icon: '🚛', color: 'blue' }
];
