declare global {
  interface Window {
    umami?: {
      track: (event: string, data?: Record<string, any>) => void;
    };
  }
}

export function trackUmamiEvent(eventName: string, data?: Record<string, any>) {
  if (typeof window === "undefined") return;
  if (!window.umami || typeof window.umami.track !== "function") return;

  window.umami.track(eventName, data);
}

export {};


