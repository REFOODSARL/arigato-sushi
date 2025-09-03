import type { Metadata } from "next"
import { MENU_PHOTOS } from "@/data/menu-photos"
import MenuPhotoGallery from "@/components/menu-photo-gallery"

export const metadata: Metadata = {
  title: "Menu (Photos) | Arigato Sushi",
  description: "Consultez notre menu complet en images - Arigato Sushi, Sidi Maarouf, Casablanca",
  keywords: "menu photos, arigato sushi, menu complet, sushi casablanca, menu images",
}

export default function MenuPhotosPage() {
  // Sort photos by order
  const sortedPhotos = [...MENU_PHOTOS].sort((a, b) => (a.order || 0) - (b.order || 0))

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold text-balance mb-4 bg-gradient-to-r from-primary via-orange-500 to-amber-500 bg-clip-text text-transparent">
            Menu (Photos)
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Consultez notre menu complet en images. Cliquez sur une page pour l'agrandir et naviguer facilement.
          </p>
        </div>

        {/* Gallery */}
        <MenuPhotoGallery photos={sortedPhotos} />

        {/* Additional Info */}
        <div className="mt-16 text-center">
          <div className="bg-card/50 backdrop-blur-sm border rounded-2xl p-8 max-w-2xl mx-auto">
            <h2 className="text-2xl font-semibold mb-4">Navigation Facile</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-muted-foreground">
              <div>
                <p className="font-medium text-foreground mb-2">Sur Desktop:</p>
                <ul className="space-y-1">
                  <li>• Flèches ← → pour naviguer</li>
                  <li>• Échap pour fermer</li>
                  <li>• Clic pour télécharger</li>
                </ul>
              </div>
              <div>
                <p className="font-medium text-foreground mb-2">Sur Mobile:</p>
                <ul className="space-y-1">
                  <li>• Glissez pour naviguer</li>
                  <li>• Touchez pour fermer</li>
                  <li>• Zoom disponible</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
