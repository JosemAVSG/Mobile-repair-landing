// Se corre con: node --test src/lib/billing.test.ts   (Node 22.18+, sin dependencias)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ANNUAL_MONTHS_CHARGED, annualFromMonthly, freeMonthsLabel, yearlyPrice } from './billing.ts';

test('regla anual: se pagan 10 de 12 meses', () => {
  assert.equal(ANNUAL_MONTHS_CHARGED, 10);
  assert.equal(annualFromMonthly(74900, 'cop'), 749000);
  assert.equal(annualFromMonthly(99900, 'cop'), 999000);
  assert.equal(annualFromMonthly(22, 'usd'), 220);
  assert.equal(annualFromMonthly(30, 'usd'), 300);
});

test('yearlyPrice sin valor del API usa la regla compartida', () => {
  assert.deepEqual(yearlyPrice(74900, 'cop'), { total: 749000, perMonth: 62417 });
  assert.deepEqual(yearlyPrice(22, 'usd', null), { total: 220, perMonth: 18.33 });
});

test('yearlyPrice prefiere el precio anual del API', () => {
  assert.deepEqual(yearlyPrice(74900, 'cop', 720000), { total: 720000, perMonth: 60000 });
  assert.equal(yearlyPrice(74900, 'cop', 0).total, 749000);
});

test('COP en pesos enteros y USD con maximo 2 decimales', () => {
  assert.equal(Number.isInteger(yearlyPrice(49999, 'cop').perMonth), true);
  assert.equal(yearlyPrice(14.99, 'usd').total, 149.9);
  assert.equal(yearlyPrice(14.99, 'usd').perMonth, 12.49);
});

test('freeMonthsLabel', () => {
  assert.equal(freeMonthsLabel(), '2 meses gratis');
});
