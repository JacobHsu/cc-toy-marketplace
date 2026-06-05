import * as Sentry from "@sentry/react";

/**
 * Initialize Sentry as early as possible (imported first in main.tsx).
 *
 * The DSN is a public client-side key and is safe to ship in the bundle.
 * It is read from the VITE_SENTRY_DSN env var so it can differ per environment;
 * when unset (e.g. local dev without config) Sentry stays disabled instead of
 * erroring.
 */
const dsn = import.meta.env.VITE_SENTRY_DSN as string | undefined;

Sentry.init({
  dsn,
  // Only enabled when a DSN is provided.
  enabled: Boolean(dsn),
  environment: import.meta.env.MODE,
  integrations: [
    Sentry.browserTracingIntegration(),
    Sentry.replayIntegration(),
  ],
  // Performance monitoring: capture 100% of transactions in dev; tune down in prod.
  tracesSampleRate: import.meta.env.PROD ? 0.2 : 1.0,
  // Session Replay sampling.
  replaysSessionSampleRate: import.meta.env.PROD ? 0.1 : 0,
  replaysOnErrorSampleRate: 1.0,
});
