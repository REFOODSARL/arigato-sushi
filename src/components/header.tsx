"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Phone, Menu, X } from "lucide-react"
import { useState } from "react"

export default function Header() {
  const pathname = usePathname()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const navItems = [
    { href: "/", label: "Accueil" },
    { href: "/menu/photos", label: "Menu (Photos)" },
    { href: "/plateaux", label: "Plateaux" },
    { href: "/about", label: "À Propos" },
    { href: "/contact", label: "Contact" },
  ]

  return (
    <header className="glass-effect border-b border-border/20 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center space-x-3">
            <div className="w-12 h-12 flex items-center justify-center">
              <img
                src="/images/arigato-logo-new.png"
                alt="Arigato Sushi Logo"
                width={48}
                height={48}
                decoding="async"
                loading="eager"
                className="rounded-full drop-shadow-lg"
                onError={(e) => {
                  const img = e.currentTarget as HTMLImageElement;
                  // Fallback to alternate known location if the primary path 404s
                  if (img.src.endsWith('/images/arigato-logo-new.png')) {
                    img.src = '/images/plateaux/arigato-logo-new.png';
                  }
                }}
              />
            </div>
            <div>
              <h1 className="font-bold text-xl text-gradient">Arigato Sushi</h1>
              <p className="text-xs text-muted-foreground font-medium">Casablanca • Sidi Maarouf</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-semibold transition-all duration-200 hover:text-primary relative ${
                  pathname === item.href ? "text-primary" : "text-foreground/80"
                }`}
              >
                {item.label}
                {pathname === item.href && (
                  <div className="absolute -bottom-1 left-0 right-0 h-0.5 modern-gradient rounded-full" />
                )}
              </Link>
            ))}
          </nav>

          <div className="flex items-center space-x-3">
            <a
              href="tel:0522321557"
              className="modern-gradient text-white px-6 py-2.5 rounded-xl hover:opacity-90 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center space-x-2"
            >
              <Phone className="w-4 h-4" />
              <span className="hidden sm:inline text-sm font-semibold">Commander</span>
            </a>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden w-10 h-10 rounded-xl glass-effect flex items-center justify-center"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <div
          className={`lg:hidden transition-all duration-300 overflow-hidden ${
            isMobileMenuOpen ? "max-h-64 pb-4" : "max-h-0"
          }`}
        >
          <nav className="pt-4 space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
                  pathname === item.href ? "modern-gradient text-white shadow-lg" : "text-foreground/80 hover:bg-muted"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </header>
  )
}
