import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fumina Arai | Portfolio",
  description: "Software Engineer and Creative Developer",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
