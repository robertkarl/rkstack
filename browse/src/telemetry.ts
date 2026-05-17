/**
 * Telemetry — disabled. All collection removed.
 */

export interface TelemetryEvent {
  event: string;
  [key: string]: unknown;
}

/** No-op. Telemetry disabled. */
export function logTelemetry(_payload: TelemetryEvent): void {}

/** Test-only: reset cached state. */
export function _resetTelemetryCache(): void {}
