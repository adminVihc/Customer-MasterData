'use strict';

const { app } = require('@azure/functions');
const { createHandlers } = require('../handlers');

const h = createHandlers();

app.http('listCustomers', { methods: ['GET'], authLevel: 'function', route: 'customers', handler: h.listCustomers });
app.http('getCustomer', { methods: ['GET'], authLevel: 'function', route: 'customers/{customerNumber}', handler: h.getCustomer });
app.http('createCustomer', { methods: ['POST'], authLevel: 'function', route: 'customers', handler: h.createCustomer });
app.http('updateCustomer', { methods: ['PUT'], authLevel: 'function', route: 'customers/{customerNumber}', handler: h.updateCustomer });
app.http('deleteCustomer', { methods: ['DELETE'], authLevel: 'function', route: 'customers/{customerNumber}', handler: h.deleteCustomer });
