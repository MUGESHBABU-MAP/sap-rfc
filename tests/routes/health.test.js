const request = require('supertest');
const express = require('express');

// Mock SAP Client
jest.mock('../../src/sap/client', () => ({
  open: jest.fn().mockResolvedValue(),
  close: jest.fn().mockResolvedValue(),
  call: jest.fn()
}));

const sapClient = require('../../src/sap/client');
const app = require('../../src/app');

describe('Health Routes', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('GET /api/health should return healthy status', async () => {
    sapClient.call.mockResolvedValueOnce({
      ECHOTEXT: 'PING',
      RESPTEXT: 'SAP Connection OK'
    });

    const res = await request(app).get('/api/health');

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.isHealthy).toBe(true);
    expect(res.body.data.message).toBe('PING');
  });

  it('GET /api/health should handle failures', async () => {
    sapClient.call.mockRejectedValueOnce(new Error('Connection timeout'));

    const res = await request(app).get('/api/health');

    expect(res.status).toBe(503);
    expect(res.body.success).toBe(false);
    expect(res.body.error).toBe('Connection timeout');
  });
});
