'use strict';

const test = require('node:test');
const assert = require('node:assert');
const { createHandlers } = require('../src/handlers');

const req = (params = {}, body) => ({ params, json: async () => { if (body === undefined) throw new Error('no body'); return body; } });

test('CRUD lifecycle on customerNumber', async () => {
  const h = createHandlers();
  assert.strictEqual((await h.listCustomers()).jsonBody.length, 3);
  assert.strictEqual((await h.getCustomer(req({ customerNumber: 'C1001' }))).jsonBody.name, 'Contoso Ltd');
  assert.strictEqual((await h.getCustomer(req({ customerNumber: 'X' }))).status, 404);

  const created = await h.createCustomer(req({}, { customerNumber: 'C2000', name: 'New' }));
  assert.strictEqual(created.status, 201);
  assert.strictEqual((await h.createCustomer(req({}, { customerNumber: 'C2000' }))).status, 409);
  assert.strictEqual((await h.createCustomer(req({}, {}))).status, 400);
  assert.strictEqual((await h.createCustomer(req())).status, 400);

  const upd = await h.updateCustomer(req({ customerNumber: 'C2000' }, { name: 'Renamed', customerNumber: 'HACK' }));
  assert.strictEqual(upd.jsonBody.name, 'Renamed');
  assert.strictEqual(upd.jsonBody.customerNumber, 'C2000');
  assert.strictEqual((await h.updateCustomer(req({ customerNumber: 'nope' }, {}))).status, 404);

  assert.strictEqual((await h.deleteCustomer(req({ customerNumber: 'C2000' }))).status, 204);
  assert.strictEqual((await h.deleteCustomer(req({ customerNumber: 'C2000' }))).status, 404);
});
