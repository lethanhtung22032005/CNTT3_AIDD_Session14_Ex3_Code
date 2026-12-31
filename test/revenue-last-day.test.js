const test = require('node:test');
const assert = require('node:assert/strict');
const { startApp } = require('./helpers');

test('tái hiện: doanh thu 14/12 đến 15/12 phải tính cả đơn trả trong ngày cuối', async () => {
  const app = await startApp();                                  // dữ liệu mẫu data/sample-data.json
  const r = await app.call('GET', '/reports/revenue?from=2026-12-14&to=2026-12-15');
  await app.close();
  // Đếm tay từ data/sample-data.json: 81000 + 75000 (ngày 14) + 125000 + 101000 (ngày 15) = 382000
  assert.deepEqual(r.body.orders.map(d => d.id), [6, 7, 8, 9]);
  assert.equal(r.body.total_amount, 382000);
});
