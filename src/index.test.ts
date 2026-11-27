import test from 'node:test';
import assert from 'node:assert';
import { celsiusToFahrenheit, fahrenheitToCelsius, formatTemp } from './index';

test('0 C is 32 F', () => assert.strictEqual(celsiusToFahrenheit(0), 32));
test('212 F is 100 C', () => assert.strictEqual(fahrenheitToCelsius(212), 100));
test('formatTemp', () => assert.strictEqual(formatTemp(77, 'F'), '77.0 °F'));