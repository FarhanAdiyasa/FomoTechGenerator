import type { Metadata } from "next";
import { Press_Start_2P, VT323 } from "next/font/google";
import "./globals.css";

const pressStart2P = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-press-start",
});

const vt323 = VT323({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-vt323",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL || "https://fomo-tech-generator.vercel.app"
  ),
  title: "Fomo Tech Generator",
  description:
    "AI-powered tech stack analyzer that critiques your GitHub repos and recommends modern upgrades.",
  icons: {
    icon: '/favicon.svg',
  },
  openGraph: {
    title: "Fomo Tech Generator",
    description:
      "AI-powered tech stack analyzer that critiques your GitHub repos and recommends modern upgrades.",
    url: "https://fomo-tech-generator.vercel.app/",
    siteName: "Fomo Tech Generator",
    type: "website",
    images: [
      {
        url: "https://fomo-tech-generator.vercel.app/og-image.png",
        width: 1200,
        height: 630,
        alt: "Fomo Tech Generator",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fomo Tech Generator",
    description:
      "AI-powered tech stack analyzer that critiques your GitHub repos and recommends modern upgrades.",
    images: ["https://fomo-tech-generator.vercel.app/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${pressStart2P.variable} ${vt323.variable}`}>
      <body className="antialiased" suppressHydrationWarning>{children}</body>
    </html>
  );
}
