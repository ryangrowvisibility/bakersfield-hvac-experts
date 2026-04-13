import type { Metadata } from "next";
import { Antonio, Heebo } from "next/font/google";
import "./globals.css";

const antonio = Antonio({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const heebo = Heebo({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bakersfield HVAC Experts | AC Repair & Heating",
  description:
    "4.9 stars across 16 reviews. Bakersfield's highest-rated HVAC team. AC repair, heating, installation, and patio work. Open 7 days, 7am–9pm.",
  openGraph: {
    title: "Bakersfield HVAC Experts | AC Repair & Heating",
    description:
      "4.9 stars across 16 reviews. Professional, honest HVAC service in Bakersfield. Tom personally shows up and stands behind every job.",
    images: [
      {
        url: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAEd665MkMxwE7igGqMqqWeWFUcyuyx677QnfDZEjIcyeInDPzFqAtkkCBu-26d5blAeLjmdhOm-5vGtWAjRqTkZQudFtU6PtreY1C3vMPCmaCD8svM0HvCLJ2-D77nQTOziMyBWig=w800-h600",
        width: 800,
        height: 600,
        alt: "Bakersfield HVAC Experts",
      },
    ],
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${antonio.variable} ${heebo.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "Bakersfield HVAC Experts",
              telephone: "(661) 249-6033",
              address: {
                "@type": "PostalAddress",
                streetAddress: "1919 K St",
                addressLocality: "Bakersfield",
                addressRegion: "CA",
                postalCode: "93301",
                addressCountry: "US",
              },
              openingHoursSpecification: [
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
                  opens: "07:00",
                  closes: "21:00",
                },
              ],
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "4.9",
                reviewCount: "16",
                bestRating: "5",
              },
              areaServed: "Bakersfield, CA",
            }),
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
