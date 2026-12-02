import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";

import "./globals.css";

import { RouteTransitionShell } from "@/components/site/route-transition-shell";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/sonner";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-display",
});

const siteUrl = "https://okoye-emma-obi.vercel.app";
const title = "Okoye Emmanuel Obiajulu | Full-Stack, AI & Blockchain Engineer";
const description =
  "Okoye Emmanuel Obiajulu is a Nigerian full-stack software engineer building production web apps, fine-tuned LLMs and blockchain payment products with TypeScript, Next.js, Node.js, Python, Stellar and Solidity. See 30+ shipped projects, hackathon wins and 100+ open-source contributions.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s | Okoye Emmanuel Obiajulu",
  },
  description,
  applicationName: "Okoye Emmanuel Obiajulu Portfolio",
  authors: [{ name: "Okoye Emmanuel Obiajulu", url: siteUrl }],
  creator: "Okoye Emmanuel Obiajulu",
  keywords: [
    "Okoye Emmanuel Obiajulu",
    "Okoye Emmanuel",
    "Emmanuel Okoye",
    "Obiajulu-gif",
    "Full-Stack Developer Nigeria",
    "Software Engineer Lagos",
    "Blockchain Developer Nigeria",
    "AI Engineer",
    "LLM fine-tuning",
    "Next.js Developer",
    "TypeScript",
    "Node.js",
    "Python",
    "Stellar",
    "Soroban",
    "Solidity",
    "Web3 Developer",
    "ChainMove",
    "Ilera-ATLAS",
    "Portfolio",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: "Okoye Emmanuel Obiajulu",
    locale: "en_US",
    type: "profile",
    firstName: "Emmanuel",
    lastName: "Okoye",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    creator: "@okoye_emma_obi",
  },
  category: "technology",
};

export const viewport: Viewport = {
  themeColor: "#050912",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} min-h-screen bg-background text-foreground antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <RouteTransitionShell>{children}</RouteTransitionShell>
          <Toaster richColors position="top-right" />
        </ThemeProvider>
      </body>
    </html>
  );
}
