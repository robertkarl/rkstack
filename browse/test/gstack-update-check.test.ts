/**
 * Tests for bin/gstack-update-check — disabled (auto-update nagging removed).
 */

import { describe, test, expect } from 'bun:test';
import { join } from 'path';

const SCRIPT = join(import.meta.dir, '..', '..', 'bin', 'gstack-update-check');

describe('gstack-update-check', () => {
  test('exits 0 with no output (disabled)', () => {
    const result = Bun.spawnSync(['bash', SCRIPT], {
      stdout: 'pipe',
      stderr: 'pipe',
    });
    expect(result.exitCode).toBe(0);
    expect(result.stdout.toString().trim()).toBe('');
  });
});
