import Hero from "@/components/hero"
import { Phone, MapPin, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function ContactPage() {
  return (
    <div>
      <Hero title="Contactez-nous" subtitle="Nous sommes là pour vous servir" showCTA={false} />

      <main className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <h2 className="text-2xl font-bold mb-8">Informations de Contact</h2>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <Phone className="w-6 h-6 text-primary mt-1" />
                  <div>
                    <h3 className="font-semibold mb-2">Téléphones</h3>
                    <div className="space-y-1">
                      <a
                        href="tel:0522321557"
                        className="block text-muted-foreground hover:text-primary transition-colors"
                      >
                        05 22 32 15 57
                      </a>
                      <a
                        href="tel:0695969754"
                        className="block text-muted-foreground hover:text-primary transition-colors"
                      >
                        06 95 96 97 54
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <MapPin className="w-6 h-6 text-primary mt-1" />
                  <div>
                    <h3 className="font-semibold mb-2">Adresse</h3>
                    <p className="text-muted-foreground">
                      Res Bachkou
                      <br />
                      Sidi Maarouf, Casablanca 20250
                      <br />
                      Maroc
                    </p>
                    <Button variant="outline" size="sm" className="mt-3 bg-transparent" asChild>
                      <a href="https://maps.app.goo.gl/pyAB9oGNoTRE2eFv5" target="_blank" rel="noopener noreferrer">
                        <MapPin className="w-4 h-4 mr-2" />
                        Voir sur Google Maps
                      </a>
                    </Button>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Clock className="w-6 h-6 text-primary mt-1" />
                  <div>
                    <h3 className="font-semibold mb-2">Horaires d'ouverture</h3>
                    <div className="text-muted-foreground">
                      <p>Lundi - Dimanche</p>
                      <p className="font-medium">11:00 - 23:00</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 space-y-4">
                <Button asChild className="w-full sm:w-auto">
                  <a href="tel:0522321557">
                    <Phone className="w-4 h-4 mr-2" />
                    Appeler maintenant
                  </a>
                </Button>
              </div>
            </div>

            {/* Map */}
            <div>
              <h2 className="text-2xl font-bold mb-8">Localisation</h2>
              <div className="rounded-lg overflow-hidden shadow-lg h-96">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3323.8234567890123!2d-7.6789012345678!3d33.5678901234567!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzPCsDM0JzA0LjQiTiA3wrA0MCc0NC4wIlc!5e0!3m2!1sen!2sma!4v1234567890123!5m2!1sen!2sma"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Arigato Sushi Location - Res Bachkou, Sidi Maarouf, Casablanca"
                />
              </div>
              <div className="mt-4 text-center">
                <Button variant="outline" asChild>
                  <a href="https://maps.app.goo.gl/pyAB9oGNoTRE2eFv5" target="_blank" rel="noopener noreferrer">
                    Ouvrir dans Google Maps
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
