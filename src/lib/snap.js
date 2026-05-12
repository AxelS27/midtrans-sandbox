let snapLoader;

export function loadSnapScript() {
  if (window.snap) {
    return Promise.resolve(window.snap);
  }

  const clientKey = import.meta.env.VITE_MIDTRANS_CLIENT_KEY;

  if (!clientKey) {
    return Promise.reject(new Error("VITE_MIDTRANS_CLIENT_KEY is not configured"));
  }

  if (snapLoader) {
    return snapLoader;
  }

  snapLoader = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://app.sandbox.midtrans.com/snap/snap.js";
    script.type = "text/javascript";
    script.dataset.clientKey = clientKey;
    script.onload = () => resolve(window.snap);
    script.onerror = () => reject(new Error("Failed to load Midtrans Snap JS"));
    document.body.appendChild(script);
  });

  return snapLoader;
}
