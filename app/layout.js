import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Mohamed Hanafy | Full Stack Developer",
  description:
    "Portfolio of Mohamed Hanafy, a professional Full Stack Developer specializing in robust and scalable web applications.",
};

import { PortfolioProvider } from "@/context/PortfolioContext";

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} antialiased font-sans`}
      >
        <PortfolioProvider>{children}</PortfolioProvider>
      </body>
    </html>
  );
}
