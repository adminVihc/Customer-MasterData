'use strict';

const { CustomerStore } = require('./customerStore');

const statusFor = { validation: 400, conflict: 409, notfound: 404 };

function createHandlers(store = new CustomerStore()) {
  const fail = (r) => ({ status: statusFor[r.error] || 500, jsonBody: { error: r.message } });
  const notFound = (n) => ({ status: 404, jsonBody: { error: `Customer ${n} not found` } });
  const readBody = async (request) => {
    try { return await request.json(); } catch { return undefined; }
  };

  return {
    listCustomers: async () => ({ status: 200, jsonBody: store.list() }),
    getCustomer: async (request) => {
      const n = request.params.customerNumber;
      const c = store.get(n);
      return c ? { status: 200, jsonBody: c } : notFound(n);
    },
    createCustomer: async (request) => {
      const r = store.create(await readBody(request));
      return r.error ? fail(r) : { status: 201, jsonBody: r.customer };
    },
    updateCustomer: async (request) => {
      const r = store.update(request.params.customerNumber, await readBody(request));
      return r.error ? fail(r) : { status: 200, jsonBody: r.customer };
    },
    deleteCustomer: async (request) => {
      const n = request.params.customerNumber;
      return store.delete(n) ? { status: 204 } : notFound(n);
    }
  };
}

module.exports = { createHandlers };
