import type { Metadata } from "next";
import "./globals.css";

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
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
