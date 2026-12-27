"use client";

import Script from "next/script";

export default function Interactions() {
  return <Script src="/ui/interactions.js" strategy="afterInteractive" />;
}
