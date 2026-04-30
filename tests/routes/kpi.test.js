const request = require('supertest');

jest.mock('../../src/sap/client', () => ({
  open: jest.fn().mockResolvedValue(),
  close: jest.fn().mockResolvedValue(),
  call: jest.fn()
}));

const sapClient = require('../../src/sap/client');
const app = require('../../src/app');

describe('KPI Routes', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    require('../../src/utils/cache').clear();
  });

  it('GET /api/kpi/sales-orders/today should return orders', async () => {
    sapClient.call.mockResolvedValueOnce({
      DATA: [
        { WA: '12345    |20231015|USER    |1000.50|USD ' }
      ]
    });

    const res = await request(app).get('/api/kpi/sales-orders/today');

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.count).toBe(1);
    expect(res.body.data.orders[0].salesOrder).toBe('12345');
    expect(res.body.metadata).toBeDefined();
  });
});
