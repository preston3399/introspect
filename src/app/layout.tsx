import type { Metadata, Viewport } from "next";
import "./globals.css";

const SITE_URL = "https://introspect-pi.vercel.app";
const DESCRIPTION =
  "Tell it how you feel. It offers one possible reason why. Not therapy, just a starting point you can dig deeper into.";

export const metadata: Metadata = {
  // Makes the link-preview image URLs absolute, which LinkedIn and others require.
  metadataBase: new URL(SITE_URL),
  title: "Introspect",
  description: DESCRIPTION,
  // Link previews (LinkedIn, iMessage, Slack, X). The image itself is src/app/opengraph-image.jpg
  // and twitter-image.jpg, which Next.js turns into og:image / twitter:image tags automatically.
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Introspect",
    title: "Introspect",
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: "Introspect",
    description: DESCRIPTION,
  },
  // Added to an iPhone home screen, open full-screen with content drawn under the status bar;
  // the app's safe-area padding keeps it clear of the notch / Dynamic Island.
  appleWebApp: { capable: true, title: "Introspect", statusBarStyle: "black-translucent" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // Draw edge to edge on notched phones; layout pads with the safe-area insets.
  viewportFit: "cover",
  // Android: shrink the layout when the keyboard opens so the input bar stays visible.
  interactiveWidget: "resizes-content",
  themeColor: "#131314",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" href="/fonts/Fraunces-Variable.ttf" as="font" type="font/ttf" crossOrigin="" />
        <link rel="preload" href="/fonts/WorkSans-Variable.ttf" as="font" type="font/ttf" crossOrigin="" />
      </head>
      <body>{children}</body>
    </html>
  );
}
