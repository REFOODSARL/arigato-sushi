import Hero from "@/components/hero"

export default function AboutPage() {
  return (
    <div>
      <Hero title="À Propos d'Arigato Sushi" subtitle="Notre passion pour l'art culinaire japonais" showCTA={false} />

      <main className="py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="prose prose-lg mx-auto">
            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6">Notre Histoire</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Depuis notre ouverture à Sidi Maarouf, Arigato Sushi s'est imposé comme une référence de la cuisine
                japonaise authentique à Casablanca. Notre équipe de chefs expérimentés perpétue les traditions
                culinaires japonaises tout en apportant une touche moderne à nos créations.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Chaque plat est préparé avec des ingrédients frais et de qualité supérieure, dans le respect des
                techniques ancestrales japonaises. Notre engagement envers l'excellence se reflète dans chaque bouchée.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6">Notre Philosophie</h2>
              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🍣</span>
                  </div>
                  <h3 className="font-semibold mb-2">Fraîcheur</h3>
                  <p className="text-sm text-muted-foreground">
                    Ingrédients sélectionnés quotidiennement pour une qualité optimale
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">👨‍🍳</span>
                  </div>
                  <h3 className="font-semibold mb-2">Savoir-faire</h3>
                  <p className="text-sm text-muted-foreground">
                    Techniques traditionnelles japonaises maîtrisées par nos chefs
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">❤️</span>
                  </div>
                  <h3 className="font-semibold mb-2">Passion</h3>
                  <p className="text-sm text-muted-foreground">
                    Amour de la cuisine japonaise transmis dans chaque création
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-6">Nos Services</h2>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-card p-6 rounded-lg card-shadow">
                  <h3 className="font-semibold mb-2">Dine-in</h3>
                  <p className="text-sm text-muted-foreground">
                    Profitez de notre ambiance chaleureuse dans notre restaurant
                  </p>
                </div>
                <div className="bg-card p-6 rounded-lg card-shadow">
                  <h3 className="font-semibold mb-2">Takeaway</h3>
                  <p className="text-sm text-muted-foreground">Commandez et récupérez vos plats préférés</p>
                </div>
                <div className="bg-card p-6 rounded-lg card-shadow">
                  <h3 className="font-semibold mb-2">Delivery</h3>
                  <p className="text-sm text-muted-foreground">Livraison rapide dans tout Casablanca</p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  )
}
