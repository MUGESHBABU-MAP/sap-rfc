# SAP Hypercare Dashboard Backend

This is the production-ready Node.js backend using `node-rfc` for querying SAP Hypercare KPIs post go-live. It exposes RESTful APIs to feed a Hypercare Dashboard.

## 1. Project Overview

The backend uses Express.js and `node-rfc` to connect to an SAP ERP/S4 system. It abstractly fetches key KPIs via `RFC_READ_TABLE` and specific BAPIs, returning standardized JSON responses with error handling and request caching capabilities.

## 2. Architecture Diagram

```
+----------------+      HTTP GET      +-------------------+      RFC      +-------------+
|                | -----------------> |                   | ------------> |             |
|   Dashboard    |                    |  Node.js Backend  |               |  SAP  (ECC) |
|   (Frontend)   | <----------------- |    (Express)      | <------------ |             |
|                |   JSON Response    +-------------------+    Data       +-------------+
+----------------+                            |
                                              |
      +---------------------------------------v-----------------------------------------+
      |  Routes -> Controllers -> Caching Layer -> KPI Services -> SAP Client Wrapper   |
      +---------------------------------------------------------------------------------+
```

## 3. Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- **SAP NWRFC SDK**: You must download and install the SAP NWRFC SDK from SAP Support Portal and set up your environment variables (`LD_LIBRARY_PATH`, `PATH`, etc.) depending on your OS.

### Configuration
1. Clone the project.
2. Run `npm install` to install dependencies.
3. Copy `.env.example` to `.env` and fill in your SAP connection details:
   ```bash
   cp .env.example .env
   ```
4. Update `.env` with actual `SAP_USER`, `SAP_PASS`, and `SAP_HOST` values.

### Running the Server
```bash
npm start
# OR for development
npm run dev
```

## 4. API Endpoints

All responses follow a standard structure:
```json
{
  "success": true,
  "data": { ... },
  "metadata": {
    "timestamp": "2023-01-01T12:00:00Z",
    "executionTimeMs": 42
  }
}
```

### Health Check
- `GET /api/health` - Pings the SAP system using `STFC_CONNECTION`.

### KPI Endpoints
- `GET /api/kpi/sales-orders/today` - Sales orders created today (VBAK, ERDAT = today).
- `GET /api/kpi/jobs/failed` - Failed Background jobs (TBTCO).
- `GET /api/kpi/idoc/errors` - Failed IDocs (EDIDC).
- `GET /api/kpi/dumps` - System dumps (SNAP).
- `GET /api/kpi/system/workprocess` - WP Status (`TH_WPINFO`).

### Users
- `GET /api/users/:username` - Queries user details.

## 5. Troubleshooting
- **Cannot find module 'node-rfc'**: Ensure NWRFC SDK paths are correctly set. Run `ldconfig` (Linux) or check your `PATH` (Windows/Mac).
- **SAP Connection Refused**: Ensure host and sysnr are correct and port 3300 is accessible. Add `/api/health` queries and check the Express console for logs.
