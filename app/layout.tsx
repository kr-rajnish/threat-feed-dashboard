import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Threat Feed Dashboard",
  description: "Real-time email threat monitoring",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
