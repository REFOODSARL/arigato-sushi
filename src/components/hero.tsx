import { Button } from "@/components/ui/button"
import { ArrowRight, Phone } from "lucide-react"
import Link from "next/link"

interface HeroProps {
  title?: string
  subtitle?: string
  showCTA?: boolean
}

export default function Hero({
  title = "Découvrez l'Art du Sushi",
  subtitle = "Saveurs authentiques japonaises à Casablanca",
  showCTA = true,
}: HeroProps) {
  return (
    <section className="relative h-[500px] md:h-[600px] overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="/beautiful-sushi-platter-with-salmon-nigiri-and-mak.png"
          alt="Sushi platter"
          className="w-full h-full object-cover scale-105 image-hover-zoom"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent" />
        <div className="absolute inset-0 modern-gradient opacity-20" />
      </div>

      <div className="relative z-10 container mx-auto px-4 h-full flex items-center">
        <div className="max-w-3xl text-white">
          <div className="float-animation">
            <div className="inline-block px-4 py-2 glass-effect rounded-full text-sm font-semibold mb-6">
              🍣 Authentique • Frais • Délicieux
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance leading-tight">{title}</h1>

          <p className="text-xl md:text-2xl mb-8 text-balance opacity-90 leading-relaxed font-light">{subtitle}</p>

          {showCTA && (
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                asChild
                size="lg"
                className="modern-gradient hover:opacity-90 text-white border-0 px-8 py-4 rounded-xl text-lg font-semibold shadow-2xl hover:shadow-3xl transition-all duration-300"
              >
                <Link href="/menu/photos" className="flex items-center">
                  Voir le Menu
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>

              <Button
  asChild
  variant="outline"
  size="lg"
  className="glass-effect border-white/30 text-white hover:bg-white hover:text-primary bg-transparent px-8 py-4 rounded-xl text-lg font-semibold backdrop-blur-sm"
>
  <a
    href="https://wa.me/212695969754?text=Bonjour%20Arigato%20Sushi%2C%20je%20voudrais%20commander."
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center"
  >
    <Phone className="w-5 h-5 mr-2" />
    Commander Maintenant
  </a>
</Button>
            </div>
          )}
        </div>
      </div>

      <div className="absolute bottom-8 right-8 hidden md:block">
        <div className="glass-effect rounded-2xl p-4 text-white text-center">
          <div className="text-2xl font-bold text-gradient">11h-23h</div>
          <div className="text-sm opacity-80">Ouvert tous les jours</div>
        </div>
      </div>
    </section>
  )
}
