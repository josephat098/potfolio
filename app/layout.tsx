import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/ui/BackToTop";

export const metadata: Metadata = {
  title: {
    default: "Josephat Opiyo Ochieng | Technology Portfolio",
    template: "%s | Josephat Opiyo Ochieng",
  },
  description:
    "Official portfolio of Josephat Opiyo Ochieng — Information Technology student at Maseno University. Exploring full-stack development, Cisco networking, system design, and digital solutions.",
  keywords: [
    "Josephat Opiyo",
    "Josephat Opiyo Ochieng",
    "Maseno University",
    "IT Student",
    "Full-Stack Developer",
    "Kenya Developer",
    "Networking",
    "CCNA",
    "Django",
    "Next.js",
  ],
  authors: [{ name: "Josephat Opiyo Ochieng" }],
  creator: "Josephat Opiyo Ochieng",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://josephat-portfolio.vercel.app",
    title: "Josephat Opiyo Ochieng | Technology Portfolio",
    description:
      "Information Technology student at Maseno University. Building software systems, mastering networking, and designing digital experiences.",
    siteName: "Josephat Opiyo Ochieng Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Josephat Opiyo Ochieng | Technology Portfolio",
    description:
      "Information Technology student at Maseno University. Building software systems, mastering networking, and designing digital experiences.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  const stored = localStorage.getItem('portfolio-theme');
                  const supportDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
                  const theme = stored ? stored : (supportDarkMode ? 'dark' : 'dark');
                  if (theme === 'dark') {
                    document.documentElement.setAttribute('data-theme', 'dark');
                    document.documentElement.classList.add('dark');
                  } else {
                    document.documentElement.setAttribute('data-theme', 'light');
                    document.documentElement.classList.remove('dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="flex flex-col min-h-screen bg-white dark:bg-[#071B33] text-[#2D3748] dark:text-slate-100 transition-colors duration-200">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
