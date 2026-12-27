import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/inter-tight/wght.css";
import "./globals.css";

const title = "AFTERHOURS. — A private members’ club for founders";
const description = "A London members’ club concept for founders, entrepreneurs and investors. An evening around the table can change what you build next.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", locale: "en_GB", siteName: "AFTERHOURS." },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-GB">
      <body>{children}</body>
    </html>
  );
}
