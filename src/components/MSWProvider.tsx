'use client';

import { useEffect, useState } from 'react';

export function MSWProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function enableMocking() {
      const { startMockWorker } = await import('@/mocks/browser');

      await startMockWorker();
      if (!cancelled) {
        setReady(true);
      }
    }

    void enableMocking();

    return () => {
      cancelled = true;
    };
  }, []);

  if (!ready) {
    return null;
  }

  return <>{children}</>;
}
