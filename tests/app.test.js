const request = require('supertest');
const app = require('../src/app');

describe('GET / Healthcheck Endpoints', () => {
  it('should return 200 OK for root endpoint', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('status', 'Healthy');
  });

  it('should return 200 OK for liveness probe', async () => {
    const res = await request(app).get('/healthz');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('status', 'UP');
  });
});