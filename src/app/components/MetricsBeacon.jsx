'use client';

import { useEffect } from 'react';

export default function MetricsBeacon() {
  useEffect(() => {
    fetch('/api/metrics/pageview', { method: 'POST' }).catch(() => {});
  }, []);

  return null;
}
