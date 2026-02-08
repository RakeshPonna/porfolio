import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rakesh Ponna | Senior Software Engineer | Mobile & Web Developer",
  description:
    "Senior Software Engineer with 12+ years of experience in mobile development (Native Android, iOS, React Native) and modern web development (React, Next.js, Node.js). Building scalable applications across platforms.",
  keywords: [
    "Senior Software Engineer",
    "Freelance Developer",
    "Mobile Developer",
    "Android Developer",
    "iOS Developer",
    "React Native Developer",
    "React Developer",
    "Next.js Developer",
    "Node.js Developer",
    "Full Stack Developer",
    "TypeScript Developer",
    "Native Mobile Development",
    "Web Development",
    "Cross Platform Development",
  ],
  authors: [{ name: "Rakesh Ponna" }],
  creator: "Rakesh Ponna",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://rakeshponna.com",
    siteName: "Rakesh Ponna Portfolio",
    title: "Rakesh Ponna | Senior Mobile & Web Developer",
    description:
      "Senior Software Engineer with 12+ years of experience in mobile development (Native Android, iOS, React Native) and modern web development (React, Next.js, Node.js).",
    
  },
  twitter: {
    card: "summary_large_image",
    title: "Rakesh Ponna | Senior Mobile & Web Developer",
    description:
      "Senior Software Engineer with 12+ years of experience in mobile development (Native Android, iOS, React Native) and modern web development (React, Next.js, Node.js).",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <meta name="theme-color" content="#0a0a0f" />
      </head>
      <body className="antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
