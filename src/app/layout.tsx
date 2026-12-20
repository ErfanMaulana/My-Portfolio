import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Erfan Eka Maulana — Web Developer & UI/UX Designer",
  description:
    "Portofolio Erfan Eka Maulana, Web Developer dan UI/UX Designer dari Ciamis, Jawa Barat.",
  openGraph: {
    title: "Erfan Eka Maulana — Web Developer & UI/UX Designer",
    description:
      "Portofolio Erfan Eka Maulana, Web Developer dan UI/UX Designer dari Ciamis, Jawa Barat.",
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Erfan Eka Maulana — Web Developer & UI/UX Designer",
    description:
      "Portofolio Erfan Eka Maulana, Web Developer dan UI/UX Designer dari Ciamis, Jawa Barat.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
