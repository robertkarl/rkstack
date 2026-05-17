import { describe, it, expect } from 'bun:test';

describe('telemetry: disabled', () => {
  it('logTelemetry is a no-op', async () => {
    const { logTelemetry } = await import('../src/telemetry');
    expect(() => logTelemetry({ event: 'test' })).not.toThrow();
  });
});
