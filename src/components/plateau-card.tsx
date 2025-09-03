"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Heart, ShoppingCart } from "lucide-react"
import { useState } from "react"

interface Plateau {
  id: string
  title: string
  pieces: number
  price: number
  image: string
  includes: string[]
  badge?: string | null
}

interface PlateauCardProps {
  plateau: Plateau
}

export default function PlateauCard({ plateau }: PlateauCardProps) {
  const [isFavorite, setIsFavorite] = useState(false)

  // Title fallback (some data may use `name` instead of `title`)
  const displayTitle = plateau.title ?? (plateau as any).name ?? "Plateau";

  // Build WhatsApp link with prefilled message
  const waText = encodeURIComponent(
    `Bonjour Arigato Sushi,\nJe voudrais commander: ${displayTitle} (${plateau.pieces} pcs) – ${plateau.price} MAD.`
  )
  const waLink = `https://wa.me/212695969754?text=${waText}`

  return (
    <div className="bg-card rounded-2xl card-shadow overflow-hidden group relative hover-lift touch-feedback">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={plateau.image || "/placeholder.svg"}
          alt={plateau.title}
          className="w-full h-full object-cover image-hover-zoom transition-transform duration-500"
          loading="lazy"
        />

        <button
          onClick={() => setIsFavorite(!isFavorite)}
          className="absolute top-3 right-3 w-12 h-12 rounded-full glass-effect flex items-center justify-center hover:scale-110 active:scale-95 transition-all duration-200 touch-feedback"
          aria-label={isFavorite ? "Retirer des favoris" : "Ajouter aux favoris"}
        >
          <Heart
            className={`w-5 h-5 transition-all duration-300 ${
              isFavorite ? "fill-red-500 text-red-500 scale-110" : "text-gray-600 hover:text-red-400"
            }`}
          />
        </button>

        {/* Badge */}
        {plateau.badge && (
          <div className="absolute top-3 left-3 animate-scale-in">
            <Badge className="modern-gradient text-white border-0 font-semibold px-3 py-1 shadow-lg">
              {plateau.badge}
            </Badge>
          </div>
        )}

        <div className="absolute bottom-3 right-3 glass-effect text-foreground px-4 py-2 rounded-full text-sm font-bold shadow-lg backdrop-blur-md">
          {plateau.pieces} pcs
        </div>

        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold text-card-foreground mb-3 text-balance group-hover:text-gradient transition-all duration-300">
          {displayTitle}
        </h3>

        {/* Includes */}
        <div className="mb-6">
          <p className="text-sm font-semibold text-muted-foreground mb-3">Inclus:</p>
          <div className="space-y-2">
            {plateau.includes.map((item, index) => (
              <div
                key={index}
                className="flex items-start gap-3 animate-fade-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div
                  className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0 animate-scale-in"
                  style={{ animationDelay: `${index * 100}ms` }}
                />
                <span className="text-sm text-card-foreground leading-relaxed">{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between gap-4">
          <div className="flex flex-col">
            <span className="text-2xl font-bold text-gradient animate-fade-in">{plateau.price} MAD</span>
            <span className="text-xs text-muted-foreground">Prix TTC</span>
          </div>
          <Button
            asChild
            className="modern-gradient hover:opacity-90 hover:scale-105 active:scale-95 transition-all duration-200 px-6 py-2.5 rounded-xl font-semibold shadow-lg touch-feedback"
          >
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Commander ${plateau.title} via WhatsApp`}
              className="flex items-center"
            >
              <ShoppingCart className="w-4 h-4 mr-2" />
              <span className="hidden sm:inline">Commander</span>
              <span className="sm:hidden">+</span>
            </a>
          </Button>
        </div>
      </div>
    </div>
  )
}
