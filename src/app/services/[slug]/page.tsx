'use client'

import { useParams } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Home, Shield, Award, Phone, Mail, MapPin, Star, CheckCircle2, Wrench, Clock, Menu, X, Sun, MessageCircle, Globe, Droplet, Zap, Building, Search, ChevronLeft, FileText, ThumbsUp, AlertTriangle } from 'lucide-react'
import { services, getServiceBySlug } from '@/lib/services'
import { useState } from 'react'

const iconMap: { [key: string]: React.ReactNode } = {
  Home: <Home className="w-8 h-8" />,
  Wrench: <Wrench className="w-8 h-8" />,
  Sun: <Sun className="w-8 h-8" />,
  Shield: <Shield className="w-8 h-8" />,
  Droplet: <Droplet className="w-8 h-8" />,
  Zap: <Zap className="w-8 h-8" />,
  Building: <Building className="w-8 h-8" />,
  Phone: <Phone className="w-8 h-8" />,
  Search: <Search className="w-8 h-8" />
}

export default function ServicePage() {
  const params = useParams()
  const slug = params.slug as string
  const service = getServiceBySlug(slug)
  const [lang, setLang] = useState<'en' | 'es'>('en')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Service Not Found</h1>
          <Link href="/"><Button>Back to Home</Button></Link>
        </div>
      </div>
    )
  }

  const t = {
    en: {
      nav: { services: 'Services', booking: 'Booking', about: 'About', testimonials: 'Testimonials', contact: 'Contact', freeEst: 'Free Estimate' },
      hero: { badge: "Santa Ana's Trusted Roofing Experts" },
      aboutService: 'About This Service',
      whatWeOffer: 'What We Offer',
      benefits: 'Benefits',
      process: 'Our Process',
      ready: 'Ready to Get Started?',
      contactToday: 'Contact us today for a free estimate on this service.',
      scheduleConsultation: 'Schedule Consultation',
      callNow: 'Call Now',
      backToServices: 'Back to All Services',
      otherServices: 'Other Services',
      footer: { desc: "Santa Ana's trusted roofing professionals.", links: 'Quick Links', svcTitle: 'Services', contactTitle: 'Contact' }
    },
    es: {
      nav: { services: 'Servicios', booking: 'Reservar', about: 'Nosotros', testimonials: 'Testimonios', contact: 'Contacto', freeEst: 'Estimación Gratis' },
      hero: { badge: 'Expertos en Techos de Santa Ana' },
      aboutService: 'Sobre Este Servicio',
      whatWeOffer: 'Lo Que Ofrecemos',
      benefits: 'Beneficios',
      process: 'Nuestro Proceso',
      ready: '¿Listo para Comenzar?',
      contactToday: 'Contáctenos hoy para una estimación gratuita.',
      scheduleConsultation: 'Programar Consulta',
      callNow: 'Llamar Ahora',
      backToServices: 'Volver a Servicios',
      otherServices: 'Otros Servicios',
      footer: { desc: 'Profesionales de techos de confianza.', links: 'Enlaces', svcTitle: 'Servicios', contactTitle: 'Contacto' }
    }
  }[lang]

  const title = lang === 'en' ? service.titleEn : service.titleEs
  const desc = lang === 'en' ? service.descEn : service.descEs
  const fullDesc = lang === 'en' ? service.fullDescEn : service.fullDescEs
  const features = lang === 'en' ? service.featuresEn : service.featuresEs
  const benefits = lang === 'en' ? service.benefitsEn : service.benefitsEs
  const process = lang === 'en' ? service.processEn : service.processEs

  const otherServices = services.filter(s => s.slug !== slug)

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            <Link href="/" className="flex items-center gap-3">
              <img src="https://i.ibb.co/JjSZ3fF8/Untitled-design-2.png" alt="Logo" className="w-12 h-12 object-contain" />
              <div><h1 className="text-lg font-bold">S New Roof Inc</h1><p className="text-xs text-gray-500 hidden sm:block">{t.hero.badge}</p></div>
            </Link>
            <div className="hidden md:flex items-center gap-6">
              <Link href="/#services" className="text-gray-600 hover:text-orange-600 font-medium">{t.nav.services}</Link>
              <Link href="/#booking" className="text-gray-600 hover:text-orange-600 font-medium">{t.nav.booking}</Link>
              <Link href="/#about" className="text-gray-600 hover:text-orange-600 font-medium">{t.nav.about}</Link>
              <Link href="/#testimonials" className="text-gray-600 hover:text-orange-600 font-medium">{t.nav.testimonials}</Link>
              <Link href="/#contact" className="text-gray-600 hover:text-orange-600 font-medium">{t.nav.contact}</Link>
            </div>
            <div className="hidden md:flex items-center gap-3">
              <div className="flex bg-gray-100 rounded-lg p-1">
                <button onClick={() => setLang('en')} className={`px-3 py-1.5 rounded-md text-sm font-medium flex items-center gap-1 ${lang === 'en' ? 'bg-white text-orange-600 shadow-sm' : 'text-gray-600'}`}><Globe className="w-4 h-4" />EN</button>
                <button onClick={() => setLang('es')} className={`px-3 py-1.5 rounded-md text-sm font-medium flex items-center gap-1 ${lang === 'es' ? 'bg-white text-orange-600 shadow-sm' : 'text-gray-600'}`}><Globe className="w-4 h-4" />ES</button>
              </div>
              <a href="tel:+17148324212" className="flex items-center gap-2 text-gray-700"><Phone className="w-4 h-4" /><span className="font-medium">(714) 832-4212</span></a>
              <Button className="bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white">{t.nav.freeEst}</Button>
            </div>
            <button className="md:hidden p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>{mobileMenuOpen ? <X /> : <Menu />}</button>
          </div>
        </div>
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t p-4 space-y-3">
            <div className="flex justify-center gap-2 pb-2 border-b">
              <button onClick={() => setLang('en')} className={`px-3 py-1.5 rounded-md text-sm ${lang === 'en' ? 'bg-orange-500 text-white' : 'bg-gray-100'}`}>English</button>
              <button onClick={() => setLang('es')} className={`px-3 py-1.5 rounded-md text-sm ${lang === 'es' ? 'bg-orange-500 text-white' : 'bg-gray-100'}`}>Español</button>
            </div>
            <Link href="/#services" className="block py-2">{t.nav.services}</Link>
            <Link href="/#booking" className="block py-2">{t.nav.booking}</Link>
            <Link href="/#about" className="block py-2">{t.nav.about}</Link>
            <Link href="/#testimonials" className="block py-2">{t.nav.testimonials}</Link>
            <Link href="/#contact" className="block py-2">{t.nav.contact}</Link>
            <Button className="w-full bg-gradient-to-r from-orange-500 to-amber-600 text-white">{t.nav.freeEst}</Button>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section className="pt-24 sm:pt-32 pb-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-orange-200/30 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-amber-200/30 rounded-full blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/#services" className="inline-flex items-center gap-2 text-orange-600 hover:text-orange-700 mb-6">
            <ChevronLeft className="w-4 h-4" />
            {t.backToServices}
          </Link>
          
          <div className="flex flex-col md:flex-row items-start gap-8">
            <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-amber-600 rounded-2xl flex items-center justify-center text-white flex-shrink-0 shadow-xl">
              {iconMap[service.icon]}
            </div>
            <div>
              <Badge className="mb-4 bg-orange-100 text-orange-700">{lang === 'en' ? 'Premium Service' : 'Servicio Premium'}</Badge>
              <h1 className="text-4xl sm:text-5xl font-bold mb-4">{title}</h1>
              <p className="text-xl text-gray-600 max-w-3xl">{desc}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Column - Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* About Service */}
              <Card className="shadow-lg border-0">
                <CardContent className="p-6 sm:p-8">
                  <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                    <FileText className="w-6 h-6 text-orange-600" />
                    {t.aboutService}
                  </h2>
                  <p className="text-gray-600 leading-relaxed text-lg">{fullDesc}</p>
                </CardContent>
              </Card>

              {/* Features */}
              <Card className="shadow-lg border-0">
                <CardContent className="p-6 sm:p-8">
                  <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                    <CheckCircle2 className="w-6 h-6 text-orange-600" />
                    {t.whatWeOffer}
                  </h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {features.map((f, i) => (
                      <div key={i} className="flex items-center gap-3 p-4 bg-green-50 rounded-xl">
                        <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                        <span className="font-medium text-gray-700">{f}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Benefits */}
              <Card className="shadow-lg border-0">
                <CardContent className="p-6 sm:p-8">
                  <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                    <ThumbsUp className="w-6 h-6 text-orange-600" />
                    {t.benefits}
                  </h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {benefits.map((b, i) => (
                      <div key={i} className="flex items-center gap-3 p-4 bg-orange-50 rounded-xl">
                        <Star className="w-5 h-5 text-orange-600 flex-shrink-0" />
                        <span className="font-medium text-gray-700">{b}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Process */}
              <Card className="shadow-lg border-0">
                <CardContent className="p-6 sm:p-8">
                  <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                    <Clock className="w-6 h-6 text-orange-600" />
                    {t.process}
                  </h2>
                  <div className="relative">
                    <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-orange-200" />
                    <div className="space-y-6">
                      {process.map((p, i) => (
                        <div key={i} className="flex items-start gap-4 relative">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center text-white font-bold text-sm z-10 flex-shrink-0">
                            {i + 1}
                          </div>
                          <div className="pt-1">
                            <p className="font-medium text-gray-700 text-lg">{p}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Column - Sidebar */}
            <div className="space-y-6">
              {/* CTA Card */}
              <Card className="shadow-xl border-0 bg-gradient-to-br from-orange-500 to-amber-600 text-white overflow-hidden">
                <CardContent className="p-6 sm:p-8">
                  <h3 className="text-xl font-bold mb-3">{t.ready}</h3>
                  <p className="text-orange-100 mb-6">{t.contactToday}</p>
                  <div className="space-y-3">
                    <a href="https://api.leadconnectorhq.com/widget/bookings/free-roof-inspection-snewroof" target="_blank" className="block w-full">
                      <Button className="w-full bg-white text-orange-600 hover:bg-orange-50">
                        {t.scheduleConsultation}
                      </Button>
                    </a>
                    <a href="tel:+17148324212" className="block w-full">
                      <Button variant="outline" className="w-full border-white text-white hover:bg-white/10">
                        <Phone className="w-4 h-4 mr-2" />
                        {t.callNow}
                      </Button>
                    </a>
                  </div>
                </CardContent>
              </Card>

              {/* Contact Info */}
              <Card className="shadow-lg border-0">
                <CardContent className="p-6">
                  <h3 className="font-bold mb-4">{lang === 'en' ? 'Contact Info' : 'Información de Contacto'}</h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                        <Phone className="w-5 h-5 text-orange-600" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">{lang === 'en' ? 'Phone' : 'Teléfono'}</p>
                        <p className="font-medium">(714) 832-4212</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                        <Mail className="w-5 h-5 text-orange-600" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">{lang === 'en' ? 'Email' : 'Email'}</p>
                        <p className="font-medium">info@snewroof.com</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                        <MapPin className="w-5 h-5 text-orange-600" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">{lang === 'en' ? 'Location' : 'Ubicación'}</p>
                        <p className="font-medium">Santa Ana, CA</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Emergency */}
              <Card className="shadow-lg border-0 border-l-4 border-l-red-500">
                <CardContent className="p-6">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="w-6 h-6 text-red-500 flex-shrink-0" />
                    <div>
                      <h3 className="font-bold text-red-600">{lang === 'en' ? 'Emergency?' : '¿Emergencia?'}</h3>
                      <p className="text-sm text-gray-600 mt-1">{lang === 'en' ? 'We offer 24/7 emergency services. Call us anytime!' : 'Ofrecemos servicios de emergencia 24/7. ¡Llámenos en cualquier momento!'}</p>
                      <a href="tel:+17148324212" className="text-red-600 font-medium text-sm hover:underline">(714) 832-4212</a>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Other Services */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold mb-8">{t.otherServices}</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {otherServices.slice(0, 4).map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`}>
                <Card className="hover:shadow-lg transition-all cursor-pointer h-full">
                  <CardContent className="p-4">
                    <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-amber-600 rounded-lg flex items-center justify-center text-white mb-3">
                      {iconMap[s.icon]}
                    </div>
                    <h3 className="font-bold text-sm">{lang === 'en' ? s.titleEn : s.titleEs}</h3>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-auto">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            <div className="sm:col-span-2 lg:col-span-1">
              <div className="flex items-center gap-3 mb-4">
                <img src="https://i.ibb.co/JjSZ3fF8/Untitled-design-2.png" alt="Logo" className="w-12 h-12" />
                <h3 className="text-lg font-bold">S New Roof Inc</h3>
              </div>
              <p className="text-gray-400 mb-4">{t.footer.desc}</p>
              <div className="flex gap-3">
                <a href="https://www.facebook.com/snewroof" target="_blank" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-orange-600 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                </a>
                <a href="https://www.instagram.com/snewroof" target="_blank" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-orange-600 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                </a>
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-4">{t.footer.links}</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/#services">{t.nav.services}</Link></li>
                <li><Link href="/#about">{t.nav.about}</Link></li>
                <li><Link href="/#contact">{t.nav.contact}</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">{t.footer.svcTitle}</h4>
              <ul className="space-y-2 text-gray-400">
                {services.slice(0, 4).map(s => (
                  <li key={s.slug}><Link href={`/services/${s.slug}`}>{lang === 'en' ? s.titleEn : s.titleEs}</Link></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">{t.footer.contactTitle}</h4>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-center gap-2"><Phone className="w-4 h-4" />(714) 832-4212</li>
                <li className="flex items-center gap-2"><Mail className="w-4 h-4" />info@snewroof.com</li>
                <li className="flex items-center gap-2"><MapPin className="w-4 h-4" />Santa Ana, CA</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
            © {new Date().getFullYear()} S New Roof Inc. {t.footer.desc}
          </div>
        </div>
      </footer>

    </div>
  )
}
