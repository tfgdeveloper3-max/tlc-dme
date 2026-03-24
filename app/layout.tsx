import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VERDANA — Premium Workout Gear",
  description: "Curating the finest performance gear for an active lifestyle.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
