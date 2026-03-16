import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/lib/site";
import { ThemeProvider } from "@/components/site/theme-provider";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { PageTransition } from "@/components/site/page-transition";
import { AnimatedCursor } from "@/components/site/animated-cursor";
import { AskShobitLauncher } from "@/components/chatbot/ask-shobit-launcher";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const space = Space_Grotesk({ subsets: ["latin"], variable: "--font-space" });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.name,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  openGraph: {
    type: "website",
    title: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${space.variable} bg-agency noise min-h-dvh`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <AnimatedCursor />
          <Navbar />
          <PageTransition>{children}</PageTransition>
          <Footer />
          <AskShobitLauncher />
        </ThemeProvider>
      </body>
    </html>
  );
}
