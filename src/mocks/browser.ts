import { setupWorker } from 'msw/browser';
import { handlers } from './handlers';

type MockWorker = ReturnType<typeof setupWorker>;

declare global {
  interface Window {
    __brightPathMswWorker?: MockWorker;
    __brightPathMswStart?: Promise<void>;
  }
}

const existingWorker = window.__brightPathMswWorker;

export const worker = existingWorker ?? setupWorker(...handlers);

if (existingWorker) {
  worker.resetHandlers(...handlers);
}

window.__brightPathMswWorker = worker;

export function startMockWorker() {
  if (!window.__brightPathMswStart) {
    window.__brightPathMswStart = worker
      .start({
        onUnhandledRequest: 'bypass',
      })
      .then(() => undefined)
      .catch((error) => {
        if (
          error instanceof Error &&
          error.message
            .toLowerCase()
            .includes('cannot configure an already enabled network')
        ) {
          // Fast Refresh can evaluate this module while the singleton worker
          // from the previous evaluation is already active.
          return;
        }

        delete window.__brightPathMswStart;
        throw error;
      });
  }

  return window.__brightPathMswStart;
}
