// Se corre con: node --test src/lib/billing.test.ts   (Node 22.18+, sin dependencias)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ANNUAL_MONTHS_CHARGED, annualFromMonthly, freeMonthsLabel, yearlyPrice } from './billing.ts';

test('regla anual: se pagan 10 de 12 meses', () => {
  assert.equal(ANNUAL_MONTHS_CHARGED, 10);
  assert.equal(annualFromMonthly(49900, 'cop'), 499000);
  assert.equal(annualFromMonthly(99900, 'cop'), 999000);
  assert.equal(annualFromMonthly(15, 'usd'), 150);
  assert.equal(annualFromMonthly(30, 'usd'), 300);
});

test('yearlyPrice sin valor del API usa la regla compartida', () => {
  assert.deepEqual(yearlyPrice(49900, 'cop'), { total: 499000, perMonth: 41583 });
  assert.deepEqual(yearlyPrice(15, 'usd', null), { total: 150, perMonth: 12.5 });
});

test('yearlyPrice prefiere el precio anual del API', () => {
  assert.deepEqual(yearlyPrice(49900, 'cop', 480000), { total: 480000, perMonth: 40000 });
  assert.equal(yearlyPrice(49900, 'cop', 0).total, 499000);
});

test('COP en pesos enteros y USD con maximo 2 decimales', () => {
  assert.equal(Number.isInteger(yearlyPrice(49999, 'cop').perMonth), true);
  assert.equal(yearlyPrice(14.99, 'usd').total, 149.9);
  assert.equal(yearlyPrice(14.99, 'usd').perMonth, 12.49);
});

test('freeMonthsLabel', () => {
  assert.equal(freeMonthsLabel(), '2 meses gratis');
});
