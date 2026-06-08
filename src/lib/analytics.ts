export function trackEvent(event: string, data?: Record<string, unknown>) {
  if (typeof window !== "undefined") {
    console.log("Analytics event:", event, data || {});
    // Later: integrate with Google Analytics, Plausible, or Vercel Analytics
  }
}

