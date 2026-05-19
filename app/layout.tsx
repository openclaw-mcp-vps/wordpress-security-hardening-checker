import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WP Security Checker — Scan WordPress for Vulnerabilities",
  description: "Automated security audit of WordPress sites. Check plugins, themes, and configurations for vulnerabilities with actionable fix recommendations."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="22f9b947-969c-497a-bb2b-0a9d349e62c1"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
