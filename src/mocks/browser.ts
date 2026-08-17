import { setupWorker } from 'msw/browser';
import { handlers } from './handlers';

export const worker = setupWorker(...handlers);

declare global {
  interface Window {
    __brightPathMswStart?: Promise<void>;
  }
}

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
          return;
        }

        delete window.__brightPathMswStart;
        throw error;
      });
  }

  return window.__brightPathMswStart;
}
