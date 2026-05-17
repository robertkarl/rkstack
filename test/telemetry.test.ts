import { describe, test, expect } from 'bun:test';
import { execSync } from 'child_process';
import * as path from 'path';

const ROOT = path.resolve(import.meta.dir, '..');
const BIN = path.join(ROOT, 'bin');

describe('gstack-telemetry-log', () => {
  test('exits 0 (disabled)', () => {
    const result = execSync(`${BIN}/gstack-telemetry-log`, {
      encoding: 'utf-8',
      timeout: 5000,
    }).trim();
    expect(result).toBe('');
  });
});

describe('gstack-telemetry-sync', () => {
  test('exits 0 (disabled)', () => {
    const result = execSync(`${BIN}/gstack-telemetry-sync`, {
      encoding: 'utf-8',
      timeout: 5000,
    }).trim();
    expect(result).toBe('');
  });
});
