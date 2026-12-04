'use strict';

const seed = () => [
  { customerNumber: 'C1001', name: 'Contoso Ltd', email: 'info@contoso.com', phone: '+1-555-0100', city: 'Seattle', country: 'US' },
  { customerNumber: 'C1002', name: 'Fabrikam Inc', email: 'sales@fabrikam.com', phone: '+44-20-5550-101', city: 'London', country: 'GB' },
  { customerNumber: 'C1003', name: 'Northwind Traders', email: 'hello@northwind.com', phone: '+49-30-555-0102', city: 'Berlin', country: 'DE' }
];

const FIELDS = ['name', 'email', 'phone', 'city', 'country'];

class CustomerStore {
  constructor(initial = seed()) {
    this.customers = new Map(initial.map((c) => [c.customerNumber, { ...c }]));
  }

  list() {
    return [...this.customers.values()].map((c) => ({ ...c }));
  }

  get(customerNumber) {
    const c = this.customers.get(customerNumber);
    return c ? { ...c } : undefined;
  }

  create(data) {
    if (!data || typeof data.customerNumber !== 'string' || !data.customerNumber.trim()) {
      return { error: 'validation', message: 'customerNumber is required' };
    }
    const customerNumber = data.customerNumber.trim();
    if (this.customers.has(customerNumber)) {
      return { error: 'conflict', message: `Customer ${customerNumber} already exists` };
    }
    const customer = { customerNumber };
    for (const f of FIELDS) if (data[f] !== undefined) customer[f] = data[f];
    this.customers.set(customerNumber, customer);
    return { customer: { ...customer } };
  }

  update(customerNumber, data) {
    const existing = this.customers.get(customerNumber);
    if (!existing) return { error: 'notfound', message: `Customer ${customerNumber} not found` };
    if (!data || typeof data !== 'object') return { error: 'validation', message: 'Body must be a JSON object' };
    for (const f of FIELDS) if (data[f] !== undefined) existing[f] = data[f];
    return { customer: { ...existing } };
  }

  delete(customerNumber) {
    return this.customers.delete(customerNumber);
  }
}

module.exports = { CustomerStore };
