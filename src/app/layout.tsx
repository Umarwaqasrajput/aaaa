import "./globals.css";
import React from "react";

export const metadata = {
  title: "Ocean Blue Project",
  description: "Fresh Ocean Blue & Aqua Futuristic Theme",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header>
          <h1>🌊 OCEAN BLUE PROJECT 🌊</h1>
          <nav>
            <a href="/">Home</a>
            <a href="/about">About</a>
            <a href="/services">Services</a>
            <a href="/contact">Contact</a>
          </nav>
        </header>
        <main>{children}</main>
        <footer>© 2025 Ocean Blue Futuristic Theme</footer>
      </body>
    </html>
  );
}
