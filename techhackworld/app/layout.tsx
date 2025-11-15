import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "TechHackWorld — Cybersecurity Courses & Labs",
  description: "Join TechHackWorld for hands-on cybersecurity training. Live classes, SOC labs, and certifications to launch your security career.",
  keywords: ["cybersecurity", "SOC", "SIEM", "threat hunting", "incident response", "penetration testing", "vulnerability assessment", "CTF", "security training"],
  authors: [{ name: "TechHackWorld" }],
  openGraph: {
    title: "TechHackWorld — Cybersecurity Courses & Labs",
    description: "Join TechHackWorld for hands-on cybersecurity training. Live classes, SOC labs, and certifications to launch your security career.",
    url: "https://techhackworld.com",
    siteName: "TechHackWorld",
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "TechHackWorld - Secure. Learn. Defend.",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "TechHackWorld — Cybersecurity Courses & Labs",
    description: "Join TechHackWorld for hands-on cybersecurity training. Live classes, SOC labs, and certifications to launch your security career.",
    images: ["/images/twitter-card.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
