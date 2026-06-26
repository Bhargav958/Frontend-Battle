import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NeuroFlow AI | Governed Data Automation Platform",
  description:
    "A premium AI automation platform for governed data workflows, pricing intelligence, and operational control.",
  openGraph: {
    title: "NeuroFlow AI",
    description:
      "Governed AI workflows for revenue, finance, and support operations.",
    type: "website",
    url: "https://neuroflow.example",
    siteName: "NeuroFlow AI",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
