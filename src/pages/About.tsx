import { useState } from "react";
import * as Sentry from "@sentry/react";
import NavigationBar from "@/components/NavigationBar";
import { Button } from "@/components/ui/button";

const SENTRY_DASHBOARD_URL =
  "https://jacobhsu.sentry.io/issues/?project=claude-code-toy-marketplace";

const About = () => {
  const [lastEventId, setLastEventId] = useState<string | null>(null);

  // Sends a captured exception to Sentry without crashing the app.
  const handleCaptureError = () => {
    const eventId = Sentry.captureException(
      new Error("Sentry test: captured error from About page")
    );
    setLastEventId(eventId);
  };

  // Throws so Sentry's global handler / ErrorBoundary reports an unhandled error.
  const handleThrowError = () => {
    throw new Error("Sentry test: unhandled error from About page");
  };

  return (
    <div className="min-h-screen bg-background">
      <NavigationBar />

      <main className="px-[var(--page-padding)] py-6">
        <div className="max-w-md mx-auto">
          <h1 className="text-display font-medium text-foreground mb-4">
            About Marketplace
          </h1>
          <p className="text-body text-foreground mb-4">
            Marketplace is your trusted platform for buying and selling authentic pre-owned products.
          </p>
          <p className="text-body text-foreground mb-6">
            We connect sellers with buyers in a safe, secure environment where quality and authenticity are guaranteed.
          </p>

          {/* Sentry error monitoring test panel */}
          <div className="rounded-lg border border-[#6E56CF]/30 bg-[#6E56CF]/5 p-4">
            <div className="flex items-center gap-2 mb-1">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#6E56CF]" />
              <h2 className="text-base font-semibold text-foreground">
                Sentry error monitoring test
              </h2>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              Click a button to send a test error, then open the Sentry
              dashboard to confirm it was reported.
            </p>

            <div className="flex flex-col gap-3">
              <div>
                <Button
                  className="w-full bg-[#6E56CF] text-white hover:bg-[#5b46b0]"
                  onClick={handleCaptureError}
                >
                  1. Send a captured error
                </Button>
                <p className="mt-1 text-xs text-muted-foreground">
                  Reports an error in the background — the page keeps working.
                </p>
              </div>

              <div>
                <Button
                  className="w-full bg-[#6E56CF] text-white hover:bg-[#5b46b0]"
                  onClick={handleThrowError}
                >
                  2. Throw an unhandled error
                </Button>
                <p className="mt-1 text-xs text-muted-foreground">
                  Crashes the view on purpose — caught by the global error handler.
                </p>
              </div>
            </div>

            {lastEventId && (
              <p className="mt-4 text-sm text-foreground">
                ✓ Sent to Sentry. Event ID:{" "}
                <code className="text-xs">{lastEventId}</code>
              </p>
            )}

            <a
              href={SENTRY_DASHBOARD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block text-sm font-medium text-[#6E56CF] underline-offset-4 hover:underline"
            >
              Open Sentry dashboard →
            </a>
          </div>
        </div>
      </main>
    </div>
  );
};

export default About;
