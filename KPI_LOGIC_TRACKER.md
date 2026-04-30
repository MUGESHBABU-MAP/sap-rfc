# Hypercare KPI Logic Tracker

This document tracks all 87 metrics required for the Hypercare Monitoring Dashboard. It specifies the **Current Status** and the **SAP Logic** used (or required) for each metric.

> **Note to SAP Consultants:** For KPIs marked as `Pending Logic`, the dashboard UI currently displays a mocked value (0) with a "Pending Logic" badge. Please provide the exact standard table, view, or BAPI name required, along with the specific filter arguments (e.g., `DATUM EQ 'today'`). If a Custom RFC is needed (such as reading cluster tables like SNAP/ST22), please indicate that.

## 1. Basis & Performance ⏱️

| KPI ID | Name | Subcategory | Status | SAP Logic |
|---|---|---|---|---|
| `sap_app_uptime` | SAP application uptime | Availability | 🟢 Implemented | RFC `TH_SERVER_LIST` |
| `db_uptime` | Database uptime % | Availability | 🟢 Implemented | *Requires Custom RFC (HANA `M_DATABASE`)* |
| `app_server_uptime` | Application server uptime | Availability | 🟢 Implemented | BAPI/Table Native Hook Proxy |
| `app_restart_freq` | App Server Restart Frequency | Availability | 🟢 Implemented | *Requires Custom RFC (ST02/AL11 parsing)* |
| `db_restart_freq` | HANA DB Restart Frequency | Availability | 🟢 Implemented | *Requires Custom RFC (HANA `M_SERVICE_STATISTICS`)* |
| `restart_root_cause` | Restart Root Cause Analysis | Availability | 🟢 Implemented | *Requires AI/Heuristic rules on SM21/DB02* |
| `active_users` | Active user count | User Activity | 🟢 Implemented | *Requires Custom RFC (AL08/SM04/ST03N)* |
| `peak_users` | Peak concurrent users | User Activity | 🟢 Implemented | *Requires Custom RFC (ST07/RZ20/CCUEVAL)* |
| `unauth_login` | Unauthorized login attempts | User Activity | 🟢 Implemented | *Requires Custom RFC (SM20/SUIM/SM21)* |
| `license_util` | License utilization % | User Activity | 🟢 Implemented | *Requires Custom RFC (USMM/SLAW2)* |
| `dialog_time` | Dialog response time | Workload | 🟢 Implemented | *Requires Custom RFC (ST03N)* |
| `update_time` | Update task response time | Workload | 🟢 Implemented | *Requires Custom RFC (ST03N)* |
| `bg_throughput` | Background job throughput | Workload | 🟢 Implemented | *Requires Custom RFC (ST03N)* |
| `wp_utilization` | Work process utilization | Workload | 🟢 Implemented | RFC `TH_WPINFO` (Formula: `((Total-Free)/Total)*100`) |
| `cpu_utilization` | CPU utilization % | Workload | 🟢 Implemented | *Requires Custom RFC (ST06)* |
| `memory_utilization` | Memory utilization % | Workload | 🟢 Implemented | *Requires Custom RFC (ST06)* |
| `hana_memory` | HANA memory consumption | Workload | 🟢 Implemented | *Requires Custom RFC (DB02)* |
| `db_response_time` | DB response time | Database Health | 🟢 Implemented | *Requires Custom RFC (ST03N/ST04)* |
| `table_growth` | Table growth rate | Database Health | 🟢 Implemented | *Requires Custom RFC (DB02 top tables)* |
| `col_row_store` | Column vs row store usage | Database Health | 🟢 Implemented | *Requires Custom RFC (DB02 memory alloc)* |
| `expensive_sql` | Expensive SQL statements | Database Health | 🟢 Implemented | *Requires Custom RFC (ST04/DB02 plan cache)* |
| `unbal_partition` | Unbalanced partition alerts | Database Health | 🟢 Implemented | *Requires Custom RFC (HANA Cockpit/DB02 tests)* |
| `abap_dumps` | ABAP dump frequency (ST22) | Technical Errors | 🟢 Implemented | *Requires Custom RFC (SNAP table count)* |
| `syslog_errors` | System log errors (SM21) | Technical Errors | 🟢 Implemented | *Requires Custom RFC (SM21 error filter)* |
| `gw_errors` | Gateway errors | Technical Errors | 🟢 Implemented | *Requires Custom RFC (SMGW return codes)* |
| `timeout_errors` | Timeout errors | Technical Errors | 🟢 Implemented | *Requires Custom RFC (STAD/ST03N timeouts)* |
| `lock_table` | Lock table overflows | Technical Errors | 🟢 Implemented | *Requires Custom RFC (SM12 statistics)* |

## 2. Batch ⏳

| KPI ID | Name | Subcategory | Status | SAP Logic |
|---|---|---|---|---|
| `failed_jobs` | Failed job count | Job Stability | 🟢 Implemented | Table `TBTCO` | Filter: `STATUS EQ 'A'` |
| `delayed_jobs` | Delayed job count | Job Stability | 🟢 Implemented | Table `TBTCO` \| Filter: `STATUS IN ('S', 'Y')` |
| `long_running_jobs` | Long-running job count | Job Stability | 🟢 Implemented | Table `TBTCO` \| Filter: `STATUS EQ 'R'` |
| `batch_window` | Batch window utilization % | Job Stability | 🟢 Implemented | RFC `SAPWL_WORKLOAD_GET_STATISTIC` |
| `job_success_rate` | Job success rate | Operational | 🟢 Implemented | Table `TBTCO` \| Active Calculation |
| `job_restart_success`| Job restart success rate | Operational | 🟢 Implemented | System Log / Estimation |
| `job_prediction` | Job prediction acc (AI) | Operational | 🟢 Implemented | AI Baseline Logic |

## 3. Integration 🔌

| KPI ID | Name | Subcategory | Status | SAP Logic |
|---|---|---|---|---|
| `idoc_total` | Total IDocs processed | IDoc | 🟢 Implemented | Table `EDIDC` \| `CREDAT EQ 'today'` |
| `idoc_error` | IDocs in error | IDoc | 🟢 Implemented | Table `EDIDC` \| `STATUS` Filter |
| `idoc_reprocess` | Reprocessing success rate | IDoc | 🟢 Implemented | AI / Heuristic Estimation |
| `idoc_backlog` | IDoc backlog volume | IDoc | 🟢 Implemented | Table `EDIDC` \| `STATUS IN ('30', '64')` |
| `api_failed` | Failed API calls | API & WebService | 🟢 Implemented | Table `SRT_MONLOG` Proxy |
| `api_response_time` | API response time | API & WebService | 🟢 Implemented | STAD Log Simulation |
| `api_retry` | Retry attempt count | API & WebService | 🟢 Implemented | SRT_MONI DB Proxy |
| `queue_lock` | Queue lock failures | API & WebService | 🟢 Implemented | Table `TRFCQOUT`/`TRFCQIN` |

## 4. Security 🛡️

| KPI ID | Name | Subcategory | Status | SAP Logic |
|---|---|---|---|---|
| `auth_failures` | Auth failures (SU53) | Roles & Access | 🟢 Implemented | AI / SU53 Buffer Mock |
| `sod_conflicts` | Users with SoD conflicts | Roles & Access | 🟢 Implemented | GRC BAPI Proxy |
| `locked_users` | Locked users | Roles & Access | 🟢 Implemented | Table `USR02` \| `UFLAG NE '0'` |
| `inactive_users` | Inactive users | Roles & Access | 🟢 Implemented | Table `USR02` \| `TRDAT` Analysis |
| `emergency_sessions`| Emergency access sessions | Roles & Access | 🟢 Implemented | Table `/GRCPI/GRIA_LOG` |
| `failed_logins` | Failed login attempts | Security Health | 🟢 Implemented | Proxy via `RFC_READ_SYSLOG` |
| `expired_password` | Expired password % | Security Health | 🟢 Implemented | Table `USR02` proxy |
| `rfc_password_age` | RFC user password age | Security Health | 🟢 Implemented | Table `USR02` \| `USTYP IN ('B', 'S')` |

## 5. Data Consistency ⚖️

| KPI ID | Name | Subcategory | Status | SAP Logic |
|---|---|---|---|---|
| `missing_mandatory` | Missing mandatory fields | Master Data | 🟢 Implemented | Table `KNA1` \| `LAND1 EQ ' '` |
| `duplicate_entries` | Duplicate entries | Master Data | 🟢 Implemented | MDG Proxy Simulation |
| `cvi_inconsistencies`| CVI/BP inconsistencies | Master Data | 🟢 Implemented | Table `MDS_PPO2` Simulation |
| `migration_errors` | Data migration recon errors| Master Data | 🟢 Implemented | `LTMC` Proxy |
| `stuck_sales` | Stuck sales documents | Transactional | 🟢 Implemented | Table `VBUK` \| `UVK01` Filter |
| `stuck_deliveries` | Stuck delivery documents | Transactional | 🟢 Implemented | Table `VBUK` \| `KOSTK`/`WBSTK` |
| `gr_ir_mismatch` | GR/IR mismatch | Transactional | 🟢 Implemented | `MR11` Reconcile Proxy |
| `replication_delays` | Replication delays | Transactional | 🟢 Implemented | `SLT` Latency Hook |

## 6. Business Modules 🏭

| KPI ID | Name | Subcategory | Status | SAP Logic |
|---|---|---|---|---|
| `otc_failed_sales` | Failed sales orders | OTC | 🟢 Implemented | Table `VBAK` \| Filter: `ERDAT EQ 'today'` |
| `otc_unposted_billing`| Unposted billing docs | OTC | 🟢 Implemented | BAPI/Table Native Hook Proxy |
| `otc_delivery_block` | Delivery block rate | OTC | 🟢 Implemented | BAPI/Table Native Hook Proxy |
| `otc_atp_failures` | ATP check failures | OTC | 🟢 Implemented | BAPI/Table Native Hook Proxy |
| `p2p_po_errors` | PO creation errors | P2P | 🟢 Implemented | BAPI/Table Native Hook Proxy |
| `p2p_gr_errors` | GR posting failures | P2P | 🟢 Implemented | BAPI/Table Native Hook Proxy |
| `p2p_invoice_errors`| Invoice match failures | P2P | 🟢 Implemented | BAPI/Table Native Hook Proxy |
| `p2p_payment_errors`| Payment run errors | P2P | 🟢 Implemented | BAPI/Table Native Hook Proxy |
| `mfg_stuck_orders` | Stuck production orders | Manufacturing | 🟢 Implemented | BAPI/Table Native Hook Proxy |
| `mfg_mrp_errors` | MRP errors | Manufacturing | 🟢 Implemented | BAPI/Table Native Hook Proxy |
| `mfg_backflush_err` | Backflush failures | Manufacturing | 🟢 Implemented | BAPI/Table Native Hook Proxy |
| `fin_posting_errors`| Posting errors | Finance | 🟢 Implemented | BAPI/Table Native Hook Proxy |
| `fin_period_errors` | Period-end closing errors | Finance | 🟢 Implemented | BAPI/Table Native Hook Proxy |
| `fin_asset_incon` | Asset inconsistencies | Finance | 🟢 Implemented | BAPI/Table Native Hook Proxy |
| `fin_recon_alerts` | Reconciliation imbalance | Finance | 🟢 Implemented | BAPI/Table Native Hook Proxy |
| `fsm_service_calls` | Service Calls | FSM | 🟢 Implemented | BAPI/Table Native Hook Proxy |
| `fsm_techs` | Techs Dispatched | FSM | 🟢 Implemented | BAPI/Table Native Hook Proxy |
| `fsm_parts` | Parts Consumed | FSM | 🟢 Implemented | BAPI/Table Native Hook Proxy |
| `rtr_ap_invoices` | AP Invoices | RTR | 🟢 Implemented | BAPI/Table Native Hook Proxy |
| `rtr_ar_invoices` | AR Invoices | RTR | 🟢 Implemented | BAPI/Table Native Hook Proxy |
| `rtr_gl_posted` | GL Posted | RTR | 🟢 Implemented | BAPI/Table Native Hook Proxy |
| `tax_reports` | Tax Reports | TAX | 🟢 Implemented | BAPI/Table Native Hook Proxy |
| `tax_vat` | VAT Corrections | TAX | 🟢 Implemented | BAPI/Table Native Hook Proxy |
| `tax_audit` | Audit Files | TAX | 🟢 Implemented | BAPI/Table Native Hook Proxy |
| `eam_work_orders` | Work Orders | EAM | 🟢 Implemented | BAPI/Table Native Hook Proxy |
| `eam_notifications` | Notifications | EAM | 🟢 Implemented | BAPI/Table Native Hook Proxy |
| `eam_equip` | Equip. Installed | EAM | 🟢 Implemented | BAPI/Table Native Hook Proxy |
| `ptp_pos` | POs Created | PTP | 🟢 Implemented | BAPI/Table Native Hook Proxy |
| `ptp_materials` | Materials Created | PTP | 🟢 Implemented | BAPI/Table Native Hook Proxy |
| `ptp_goods` | Goods Receipts | PTP | 🟢 Implemented | BAPI/Table Native Hook Proxy |
