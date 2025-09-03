import type { MenuData, Plateau, Category } from "@/types/menu"
import Hero from "@/components/hero"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import menuData from "@/data/menu-data.json"
import Image from "next/image"
import PlateauCard from "@/components/plateau-card"

export default function HomePage() {
  const data = menuData as MenuData
  const featuredPlateaux: Plateau[] = (data.plateaux || []).slice(0, 2)

  return (
    <div>
      <Hero />

      

      {/* Menu Photos Preview */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold">Notre Menu</h2>
            <Button asChild variant="outline">
              <Link href="/menu/photos">Voir le menu complet</Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Link href="/menu/photos" className="group">
              <div className="relative aspect-[3/4] rounded-xl overflow-hidden card-shadow hover:shadow-lg transition-all duration-200 group-hover:scale-105">
                <Image src="/menu-photos/menu-01.png" alt="Menu Cover - Arigato Sushi" fill className="object-cover" />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-white font-semibold text-lg mb-1">Menu Complet</h3>
                  <p className="text-white/80 text-sm">Consultez notre carte en images</p>
                </div>
              </div>
            </Link>
            <Link href="/menu/photos" className="group">
              <div className="relative aspect-[3/4] rounded-xl overflow-hidden card-shadow hover:shadow-lg transition-all duration-200 group-hover:scale-105">
                <Image
                  src="/menu-photos/menu-03.png"
                  alt="Menu Page - Nigiri, Gunkan, Futomaki"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-white font-semibold text-lg mb-1">Sushi & Rolls</h3>
                  <p className="text-white/80 text-sm">Nigiri, Maki, California & plus</p>
                </div>
              </div>
            </Link>
            <Link href="/menu/photos" className="group">
              <div className="relative aspect-[3/4] rounded-xl overflow-hidden card-shadow hover:shadow-lg transition-all duration-200 group-hover:scale-105">
                <Image
                  src="/menu-photos/menu-05.png"
                  alt="Menu Page - Starters, Tacos, Tartare"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-white font-semibold text-lg mb-1">Spécialités</h3>
                  <p className="text-white/80 text-sm">Tacos, Tartare, Entrées & plus</p>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Plateaux */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold">Plateaux & Boxes</h2>
            <Button asChild variant="outline">
              <Link href="/plateaux">Voir tous les plateaux</Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredPlateaux.map((plateau) => (
              <PlateauCard key={plateau.id} plateau={plateau} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
