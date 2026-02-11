import type { Metadata } from "next";
import { Playfair_Display, DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/layout/Sidebar";
import TopBar from "@/components/layout/TopBar";
import Footer from "@/components/layout/Footer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Amirbek Akhrorov — Economist & Data Analyst",
    template: "%s | Amirbek Akhrorov",
  },
  description:
    "Portfolio of Amirbek Akhrorov — Turning data into development impact across Central Asia. Development economist, data analyst, and policy researcher.",
  keywords: [
    "Amirbek Akhrorov",
    "development economist",
    "data analyst",
    "Uzbekistan",
    "Central Asia",
    "World Bank",
    "policy research",
    "financial inclusion",
    "macro economics",
  ],
  authors: [{ name: "Amirbek Akhrorov" }],
  creator: "Amirbek Akhrorov",
  metadataBase: new URL("https://akhrorov.uz"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://akhrorov.uz",
    siteName: "Amirbek Akhrorov — Portfolio",
    title: "Amirbek Akhrorov — Economist & Data Analyst",
    description:
      "Turning data into development impact across Central Asia. Interactive economic simulations, policy analysis, and development research.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Amirbek Akhrorov — Economist & Data Analyst Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Amirbek Akhrorov — Economist & Data Analyst",
    description:
      "Turning data into development impact across Central Asia. Interactive economic simulations and policy analysis.",
    images: ["/og-image.png"],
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
    <html
      lang="en"
      className={`${playfair.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-body antialiased bg-light text-darktext">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Amirbek Akhrorov",
              jobTitle: "Economist & Data Analyst",
              url: "https://akhrorov.uz",
              email: "akhrorovamirbek@gmail.com",
              sameAs: ["https://linkedin.com/in/akhrorovamirbek/"],
              alumniOf: [
                {
                  "@type": "EducationalOrganization",
                  name: "New Uzbekistan University",
                  department: "Economics and Data Science",
                },
                {
                  "@type": "EducationalOrganization",
                  name: "Tashkent State University of Economics",
                  department: "Finance and Financial Technologies",
                },
              ],
              knowsAbout: [
                "Development Economics",
                "Data Analysis",
                "Financial Inclusion",
                "Agricultural Policy",
                "Fiscal Policy",
                "Central Asia",
                "Uzbekistan",
              ],
              knowsLanguage: ["en", "uz", "ru"],
            }),
          }}
        />
        {/* Grain texture overlay */}
        <div className="fixed inset-0 bg-grain opacity-[0.35] pointer-events-none z-[100] mix-blend-multiply" />

        <div className="flex flex-col min-h-screen lg:flex-row">
          {/* Main content area */}
          <div className="flex-1 flex flex-col lg:mr-[280px]">
            <TopBar />
            <main className="flex-1 px-4 py-8 sm:px-6 lg:px-10 max-w-4xl w-full mx-auto">
              {children}
            </main>
            <Footer />
          </div>

          {/* Persistent right sidebar — hidden on mobile, bottom nav instead */}
          <Sidebar />
        </div>
      </body>
    </html>
  );
}
