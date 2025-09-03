import type React from "react"
import type { Metadata } from "next"
import "./globals.css"
import Header from "@/components/header"
import Footer from "@/components/footer"
import BackToTop from "@/components/back-to-top"



export const metadata: Metadata = {
  title: "Arigato Sushi - Restaurant Japonais à Casablanca",
  description:
    "Découvrez l'art du sushi à Casablanca. Restaurant japonais authentique à Sidi Maarouf. Dine-in, Takeaway & Delivery.",
  keywords: "sushi, restaurant japonais, Casablanca, Sidi Maarouf, livraison, takeaway",
  openGraph: {
    title: "Arigato Sushi - Restaurant Japonais à Casablanca",
    description: "Découvrez l'art du sushi �� Casablanca. Restaurant japonais authentique à Sidi Maarouf.",
    type: "website",
    locale: "fr_FR",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" className={`  antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Restaurant",
              name: "Arigato Sushi",
              image: "/arigato-sushi-restaurant-exterior.png",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Res Bachkou",
                addressLocality: "Sidi Maarouf",
                addressRegion: "Casablanca",
                postalCode: "20250",
                addressCountry: "MA",
              },
              telephone: ["+212522321557", "+212695969754"],
              servesCuisine: "Japanese",
              priceRange: "$$",
              openingHours: "Mo-Su 11:00-23:00",
            }),
          }}
        />
      </head>
      <body className="font-sans">
        <Header />
        <main>{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  )
}
