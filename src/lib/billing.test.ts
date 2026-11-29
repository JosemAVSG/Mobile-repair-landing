// Se corre con: node --test src/lib/billing.test.ts   (Node 22.18+, sin dependencias)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { discountPercent, yearlyPrice } from './billing.ts';

test('yearlyPrice COP: pesos enteros', () => {
  assert.deepEqual(yearlyPrice(59900, 0.05, 'cop'), { total: 682860, perMonth: 56905 });
  assert.equal(Number.isInteger(yearlyPrice(49999, 0.05, 'cop').total), true);
});

test('yearlyPrice USD: maximo 2 decimales', () => {
  assert.deepEqual(yearlyPrice(15, 0.05, 'usd'), { total: 171, perMonth: 14.25 });
  const { total, perMonth } = yearlyPrice(14.99, 0.05, 'usd');
  assert.equal(total, 170.89);
  assert.equal(perMonth, 14.24);
});

test('yearlyPrice sin descuento equivale a 12 meses', () => {
  assert.equal(yearlyPrice(100, 0, 'cop').total, 1200);
});

test('discountPercent', () => {
  assert.equal(discountPercent(0.05), 5);
});
