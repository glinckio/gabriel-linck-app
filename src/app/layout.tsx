import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Linck | Software Developer",
  description:
    "Full-stack developer specializing in React Native, API integrations, CRM systems, and mobile applications. Available for freelance projects.",
  keywords: [
    "software developer",
    "freelance",
    "React Native",
    "mobile development",
    "CRM",
    "API integration",
    "automation",
    "Next.js",
  ],
  openGraph: {
    title: "Linck | Software Developer",
    description:
      "Full-stack developer specializing in React Native, API integrations, CRM systems, and mobile applications.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="antialiased">
      <body className="grain grid-bg min-h-screen">{children}</body>
    </html>
  );
}
