import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/general/navbar/Navbar";
import Footer from "./components/general/Footer";
import ScrollToTopButton from "./components/general/ScrollToTop";

const poppins = Geist({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"]
});

export const metadata: Metadata = {
  title: "Alireza's Portfolio",
  description: "Alireza's Portfolio website",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${poppins.className} scroll-smooth h-full antialiased`}
      suppressHydrationWarning
    >
      <body className={`${poppins.className} antialiased bg-slate-950 min-h-full flex flex-col `}
        suppressHydrationWarning >
        <>
          <Navbar />
          {children}
          <Footer />
          <ScrollToTopButton />
        </>
      </body>
    </html>
  );
}
