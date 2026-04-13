import type { Metadata } from "next";
import { Cormorant_Garamond, Nunito_Sans } from "next/font/google";
import "./globals.css";

const fontBody = Nunito_Sans({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap"
});

const fontDisplay = Cormorant_Garamond({
  subsets: ["latin", "cyrillic"],
  weight: ["500", "600"],
  variable: "--font-display",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL("https://wedding-invite.local"),
  title: "Свадебное приглашение",
  description: "Сайт-приглашение с дизайнерскими слайдами для гостей свадьбы",
  openGraph: {
    title: "Свадебное приглашение",
    description: "Сайт-приглашение с дизайнерскими слайдами для гостей свадьбы",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${fontBody.variable} ${fontDisplay.variable}`}>
      <body className={fontBody.className}>{children}</body>
    </html>
  );
}
