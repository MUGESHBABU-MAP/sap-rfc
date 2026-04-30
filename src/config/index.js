require('dotenv').config();

module.exports = {
  port: process.env.PORT || 3000,
  sap: {
    user: process.env.SAP_USER,
    passwd: process.env.SAP_PASS,
    ashost: process.env.SAP_HOST,
    sysnr: process.env.SAP_SYSNR,
    client: process.env.SAP_CLIENT,
    lang: process.env.SAP_LANG || 'EN',
  },
  environment: process.env.NODE_ENV || 'development'
};
