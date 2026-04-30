require('dotenv').config();

const express = require('express');
const { Client } = require('node-rfc');

const app = express();
app.use(express.json());

function getClient() {
  return new Client({
    user: process.env.SAP_USER,
    passwd: process.env.SAP_PASS,
    ashost: process.env.SAP_HOST,
    sysnr: process.env.SAP_SYSNR || '00',
    client: process.env.SAP_CLIENT || '100',
    lang: 'EN'
  });
}

// Test SAP connection
app.get('/ping', async (req, res) => {
  const client = getClient();

  try {
    await client.open();

    const result = await client.call('STFC_CONNECTION', {
      REQUTEXT: 'Ping from API'
    });

    res.json({
      success: true,
      data: result
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      error: err.message
    });
  } finally {
    client.close();
  }
});

// Example: Get user details
app.get('/user/:username', async (req, res) => {
  const client = getClient();

  try {
    await client.open();

    const result = await client.call('BAPI_USER_GET_DETAIL', {
      USERNAME: req.params.username
    });

    res.json(result);

  } catch (err) {
    res.status(500).json({ error: err.message });
  } finally {
    client.close();
  }
});

app.listen(3000, () => {
  console.log('🚀 Server running on http://localhost:3000');
});