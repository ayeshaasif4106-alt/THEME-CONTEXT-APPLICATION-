import { useState, useEffect, useCallback } from 'react';

const MOCK_STATS = {
  battery: 82,
  range: 291,
  temperature: 21,
  speed: 0,
};

/**
 * Simulates fetching live stats (e.g. from a vehicle telemetry API).
 * Exposes loading / error / data plus a refetch handle, mirroring the
 * shape a real API-backed hook would have.
 */
export function useVehicleStats() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [attempt, setAttempt] = useState(0);

  const refetch = useCallback(() => setAttempt((n) => n + 1), []);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    const timer = setTimeout(() => {
      if (cancelled) return;
      // Small deliberate failure chance so the error state is reachable/demonstrable.
      const shouldFail = Math.random() < 0.08;
      if (shouldFail) {
        setError(new Error('Unable to reach vehicle telemetry service.'));
        setLoading(false);
        return;
      }
      setData(MOCK_STATS);
      setLoading(false);
    }, 700);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [attempt]);

  return { data, loading, error, refetch };
}
