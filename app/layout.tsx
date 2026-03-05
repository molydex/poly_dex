import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Poly Dex Mini App",
  description: "Telegram Mini App built with Next.js"
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-telegramBg text-telegramText antialiased">
        {children}
      </body>
    </html>
  );
}

