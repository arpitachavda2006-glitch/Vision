import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { PageLoader } from "@/components/PageLoader";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.visioninfotech.com"),
  title: {
    default: "VISION INFOTECH | Technology That Drives Your Future.",
    template: "%s | VISION INFOTECH",
  },
  description:
    "VISION INFOTECH (Viztech Soft Solutions Pvt. Ltd.) is an international IT solutions and custom software development company delivering enterprise web platforms, mobile apps, AI automation, UI/UX design, and digital growth.",
  keywords: [
    "VISION INFOTECH",
    "Viztech Soft Solutions",
    "IT Solutions Company",
    "Custom Software Development",
    "Web Application Development",
    "Mobile App Development",
    "AI & Automation Solutions",
    "UI/UX Design",
    "Enterprise IT Consulting",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "VISION INFOTECH",
    title: "VISION INFOTECH | Transforming Ideas Into Digital Excellence.",
    description:
      "International IT Solutions & Software Development Company — Web, Mobile, AI Automation, Cloud Consulting & Digital Growth.",
  },
  twitter: {
    card: "summary_large_image",
    title: "VISION INFOTECH | Technology That Drives Your Future.",
    description:
      "Enterprise software development, mobile apps, cloud architecture, and AI automation by Vision Infotech.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className="h-full antialiased"
    >
      <body className="flex min-h-full flex-col bg-background text-foreground selection:bg-blue-600 selection:text-white">
        <ThemeProvider>
          <PageLoader />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <WhatsAppButton />
        </ThemeProvider>
      </body>
    </html>
  );
}
