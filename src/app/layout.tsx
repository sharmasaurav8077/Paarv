import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MobileStickyCTA from "@/components/layout/MobileStickyCTA";


const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Paarv | Premium Banquet & Celebration Venue in Modinagar",
  description: "Discover Paarv in Modinagar, a premium destination for weddings, banquets, celebrations and memorable events. Explore our venue, gallery and event enquiry options.",
  metadataBase: new URL("https://paarv.in"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Paarv | Premium Banquet & Celebration Venue in Modinagar",
    description: "Discover Paarv in Modinagar, a premium destination for weddings, banquets, celebrations and memorable events. Explore our venue, gallery and event enquiry options.",
    url: "https://paarv.in",
    siteName: "PAARV",
    images: [
      {
        url: "/Images/16.jpeg",
        width: 1200,
        height: 630,
        alt: "PAARV Banquet Celebration Venue in Modinagar",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Paarv | Premium Banquet & Celebration Venue in Modinagar",
    description: "Discover Paarv in Modinagar, a premium destination for weddings, banquets, celebrations and memorable events.",
    images: ["/Images/16.jpeg"],
  },
  icons: {
    icon: [
      { url: '/favicon/favicon.ico' },
      { url: '/favicon/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [
      { url: '/favicon/apple-touch-icon.png' },
    ],
  },
  manifest: '/favicon/site.webmanifest',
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
    <html lang="en" className="scroll-smooth">
      <body className={`${cormorant.variable} ${inter.variable} font-sans antialiased bg-ivory text-espresso flex flex-col min-h-screen`}>
        
        <Navbar />
        <main className="flex-grow w-full max-w-full overflow-x-clip ">
          {children}
        </main>
        <Footer />
        <MobileStickyCTA />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "EventVenue",
              "name": "PAARV",
              "image": "https://paarv.in/Images/16.jpeg",
              "url": "https://paarv.in",
              "telephone": "+918171092875",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Modinagar",
                "addressLocality": "Modinagar",
                "addressRegion": "Uttar Pradesh",
                "addressCountry": "IN"
              },
              "description": "Premium Banquet & Celebration Venue in Modinagar for elegant weddings, grand receptions, and corporate events."
            })
          }}
        />
      </body>
    </html>
  );
}
