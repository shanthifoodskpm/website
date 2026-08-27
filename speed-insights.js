// Vercel Speed Insights initialization
// This script injects Vercel Speed Insights to track Web Vitals and performance metrics

import { injectSpeedInsights } from 'https://cdn.jsdelivr.net/npm/@vercel/speed-insights@latest/dist/index.mjs';

// Initialize Speed Insights
// The function automatically tracks performance metrics when deployed on Vercel
// Note: Speed Insights does not track data in development mode
injectSpeedInsights({
  debug: false, // Set to true to see events in console during development
});
