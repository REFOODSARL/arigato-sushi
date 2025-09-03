import Hero from "@/components/hero"
import PlateauCard from "@/components/plateau-card"
import menuData from "@/data/menu-data.json"
import type { Plateau } from "@/types/menu"

export default function PlateauxPage() {
  return (
    <div>
      <Hero title="Plateaux & Boxes" subtitle="Parfaits pour partager ou pour les grandes occasions" showCTA={false} />

      <main className="py-12">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <h1 className="text-2xl font-bold mb-2">Nos Plateaux</h1>
            <p className="text-muted-foreground">Découvrez nos assortiments soigneusement préparés</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {menuData.plateaux.map((plateau) => (
              <PlateauCard
                key={plateau.id}
                plateau={{
                  ...plateau,
                  title: plateau.name, // Map 'name' to 'title'
                  includes: plateau.includes ?? [],
                }}
              />
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
