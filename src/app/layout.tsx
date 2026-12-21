import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { LanguageProvider } from "@/i18n/language-provider";
import { getMessages } from "@/i18n/messages";
import { getRequestLocale } from "@/i18n/server-locale";
import { PortfolioPreloader } from "@/components/portfolio-preloader";
import { SmoothScrollProvider } from "@/components/smooth-scroll-provider";
import "lenis/dist/lenis.css";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  const messages = getMessages(locale);

  return {
    title: messages.metadata.title,
    description: messages.metadata.description,
    openGraph: {
      title: messages.metadata.title,
      description: messages.metadata.description,
      locale: locale === "id" ? "id_ID" : "en_US",
      type: "website",
    },
    twitter: {
      card: "summary",
      title: messages.metadata.title,
      description: messages.metadata.description,
    },
  };
}

export default async function RootLayout({
  children,
}: LayoutProps<"/">) {
  const initialLocale = await getRequestLocale();

  return (
    <html
      lang={initialLocale}
      className={`${geistSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <LanguageProvider initialLocale={initialLocale}>
          <SmoothScrollProvider>
            <PortfolioPreloader />
            {children}
          </SmoothScrollProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
