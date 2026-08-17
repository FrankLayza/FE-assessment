export async function initMocks() {
  if (typeof window === 'undefined') {
    return;
  }

  const { startMockWorker } = await import('./browser');

  await startMockWorker();
}
