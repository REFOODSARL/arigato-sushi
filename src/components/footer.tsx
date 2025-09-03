import { Phone, MapPin, Clock, Linkedin, Facebook, Instagram, Mail } from "lucide-react"
import { SiTiktok } from "react-icons/si"
export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="text-center">
          {/* Brand */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-2">Arigato Sushi</h2>
            <p className="text-slate-300">L'art du sushi à Casablanca</p>
          </div>

          {/* Contact Info */}
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div className="flex flex-col items-center">
              <Phone className="w-6 h-6 mb-2 text-primary" />
              <div>
                <a href="tel:0522321557" className="block hover:text-primary transition-colors">
                  05 22 32 15 57
                </a>
                <a href="tel:0695969754" className="block hover:text-primary transition-colors">
                  06 95 96 97 54
                </a>
              </div>
            </div>

            <div className="flex flex-col items-center">
              <MapPin className="w-6 h-6 mb-2 text-primary" />
              <div className="text-center">
                <p>Res Bachkou</p>
                <p>Sidi Maarouf, Casablanca 20250</p>
                <p>Maroc</p>
              </div>
            </div>

            <div className="flex flex-col items-center">
              <Clock className="w-6 h-6 mb-2 text-primary" />
              <div>
                <p>Lun - Dim</p>
                <p>11:00 - 23:00</p>
              </div>
            </div>
          </div>

          {/* Services */}
          <div className="mb-8">
            <div className="flex justify-center space-x-6 text-sm">
              <span className="px-3 py-1 bg-slate-800 rounded-full">Dine-in</span>
              <span className="px-3 py-1 bg-slate-800 rounded-full">Takeaway</span>
              <span className="px-3 py-1 bg-slate-800 rounded-full">Delivery</span>
            </div>
          </div>

          {/* Socials */}
          <div className="mb-8">
            <div className="flex justify-center space-x-6">
              <a
                href="https://www.linkedin.com/company/arigato-sushi-casablanca/" 
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="hover:text-primary transition-colors"
              >
                <Linkedin className="w-6 h-6" />
              </a>
              
              <a
                href="https://www.instagram.com/arigatosushi_maroc/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="hover:text-primary transition-colors"
              >
                <Instagram className="w-6 h-6" />
              </a>
              <a
                href="https://www.tiktok.com/@arigato_sushi.ma"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="hover:text-primary transition-colors"
              >
                               <SiTiktok className="w-6 h-6" />
              </a>
              <a
                href="mailto:Arigato.maroc@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Email"
                className="hover:text-primary transition-colors"
              >
                <Mail className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* Copyright */}
          <div className="pt-8 border-t border-slate-700 text-sm text-slate-400">
            <p>&copy; 2025 Arigato Sushi. Tous droits réservés.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
