"use client";

import Script from "next/script";

// The interface still runs from the original prototype script (public/legacy/app.js).
// bridge.js loads after it, adds file downloads and saves data through /api/snapshot.
export default function Page() {
  return (
    <>
      <div id="root" suppressHydrationWarning />
      <div id="toast" hidden suppressHydrationWarning />
      <Script
        src="/legacy/app.js"
        strategy="afterInteractive"
        onLoad={() => {
          const s = document.createElement("script");
          s.src = "/legacy/bridge.js";
          document.body.appendChild(s);
        }}
      />
    </>
  );
}
