'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { 
  Home, Shield, Award, Phone, Mail, MapPin, Star, CheckCircle2, Wrench, 
  Clock, Heart, ArrowRight, Menu, X, Sun, MessageCircle, QrCode, 
  Droplet, Zap, Building, Search, ChevronRight, Quote, Sparkles, Bot
} from 'lucide-react'

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [lang, setLang] = useState<'en' | 'es'>('en')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const t = {
    en: {
      nav: { services: 'Services', booking: 'Booking', about: 'About', testimonials: 'Reviews', contact: 'Contact', freeEst: 'Free Estimate' },
      hero: { title: 'Premium Roofing Solutions', sub: 'Complete Residential & Commercial Roofing Services', cta1: 'Get Free Estimate', cta2: 'Call Now' },
      stats: { years: 'Years Experience', projects: 'Projects Completed', satisfaction: 'Satisfaction Rate', emergency: '24/7 Emergency' },
      services: { badge: 'Our Services', title: 'Professional Roofing Solutions', desc: 'Comprehensive services backed by 25 years of expertise.', learn: 'Learn More' },
      about: { badge: 'About Us', title: 'A Legacy of Excellence', desc: 'Family-owned and operated, S NEW ROOF has been serving Santa Ana with pride since 1999.', cta: 'Learn More About Us' },
      testimonials: { badge: 'Testimonials', title: 'What Our Clients Say', desc: 'Hear from homeowners and businesses who trusted us.' },
      cta: { title: 'Ready to Protect Your Home?', desc: 'Get a free, no-obligation estimate from our roofing experts.', btn: 'Schedule Free Inspection' },
      booking: { badge: 'Book Now', title: 'Schedule Your Free Inspection', desc: 'Scan the QR code or contact us directly.', sms: 'Text Us', wa: 'WhatsApp' },
      contact: { badge: 'Contact', title: "Let's Connect", desc: "We're here to help with all your roofing needs.", form: 'Request Free Estimate', submit: 'Submit Request' },
      footer: { desc: "Santa Ana's trusted roofing professionals since 1999.", links: 'Quick Links', svcTitle: 'Services', contactTitle: 'Contact' }
    },
    es: {
      nav: { services: 'Servicios', booking: 'Reservar', about: 'Nosotros', testimonials: 'Reseñas', contact: 'Contacto', freeEst: 'Estimación Gratis' },
      hero: { title: 'Soluciones Premium de Techos', sub: 'Servicios Residenciales y Comerciales', cta1: 'Estimación Gratis', cta2: 'Llamar Ahora' },
      stats: { years: 'Años Experiencia', projects: 'Proyectos', satisfaction: 'Satisfacción', emergency: 'Emergencia 24/7' },
      services: { badge: 'Servicios', title: 'Soluciones Profesionales', desc: 'Servicios completos con 25 años de experiencia.', learn: 'Más Info' },
      about: { badge: 'Nosotros', title: 'Un Legado de Excelencia', desc: 'Propiedad y operación familiar, S NEW ROOF ha servido a Santa Ana con orgullo desde 1999.', cta: 'Conocer Más' },
      testimonials: { badge: 'Testimonios', title: 'Lo Que Dicen Nuestros Clientes', desc: 'Escuche de quienes confiaron en nosotros.' },
      cta: { title: '¿Listo para Proteger su Hogar?', desc: 'Obtenga una estimación gratuita de nuestros expertos.', btn: 'Inspección Gratis' },
      booking: { badge: 'Reservar', title: 'Programe Su Inspección', desc: 'Escanee el QR o contáctenos.', sms: 'Texto', wa: 'WhatsApp' },
      contact: { badge: 'Contacto', title: 'Conectemos', desc: 'Estamos aquí para ayudar.', form: 'Solicitar Estimación', submit: 'Enviar' },
      footer: { desc: 'Profesionales de techos de confianza desde 1999.', links: 'Enlaces', svcTitle: 'Servicios', contactTitle: 'Contacto' }
    }
  }[lang]

  const services = [
    { slug: 'roof-installation', icon: Home, title: lang === 'en' ? 'Roof Installation' : 'Instalación de Techos', desc: lang === 'en' ? 'Premium materials & expert installation' : 'Materiales premium e instalación experta' },
    { slug: 'roof-repair', icon: Wrench, title: lang === 'en' ? 'Roof Repair' : 'Reparación de Techos', desc: lang === 'en' ? 'Fast, reliable leak repairs' : 'Reparaciones rápidas y confiables' },
    { slug: 'skylight-services', icon: Sun, title: lang === 'en' ? 'Skylight Services' : 'Claraboyas', desc: lang === 'en' ? 'VELUX certified installer' : 'Instalador certificado VELUX' },
    { slug: 'roof-maintenance', icon: Shield, title: lang === 'en' ? 'Roof Maintenance' : 'Mantenimiento', desc: lang === 'en' ? 'Preventive care programs' : 'Programas de cuidado preventivo' },
    { slug: 'gutter-services', icon: Droplet, title: lang === 'en' ? 'Gutter Services' : 'Canaletas', desc: lang === 'en' ? 'Installation & cleaning' : 'Instalación y limpieza' },
    { slug: 'solar-roofing', icon: Zap, title: lang === 'en' ? 'Solar Roofing' : 'Techos Solares', desc: lang === 'en' ? 'Energy-efficient solutions' : 'Soluciones de eficiencia energética' },
    { slug: 'commercial-roofing', icon: Building, title: lang === 'en' ? 'Commercial Roofing' : 'Techos Comerciales', desc: lang === 'en' ? 'Business & industrial projects' : 'Proyectos comerciales e industriales' },
    { slug: 'emergency-services', icon: Phone, title: lang === 'en' ? 'Emergency Services' : 'Emergencias 24/7', desc: lang === 'en' ? '24/7 rapid response' : 'Respuesta rápida 24/7' },
    { slug: 'roof-inspection', icon: Search, title: lang === 'en' ? 'Roof Inspection' : 'Inspección', desc: lang === 'en' ? 'Free detailed estimates' : 'Estimaciones detalladas gratis' }
  ]

  const testimonials = [
    { name: 'Northland Center', role: lang === 'en' ? 'Commercial Client' : 'Cliente Comercial', content: lang === 'en' ? 'S New Roof was there in less than an hour during a storm. 5 Stars! Highly Recommend!' : 'S New Roof llegó en menos de una hora durante una tormenta. ¡5 Estrellas! ¡Muy recomendado!' },
    { name: 'Amir Ghobrial', role: lang === 'en' ? 'Homeowner' : 'Propietario', content: lang === 'en' ? 'Wonderful job with professional staff. Repaired over 55 broken tiles. Would highly recommend.' : 'Trabajo maravilloso con personal profesional. Repararon más de 55 tejas rotas.' },
    { name: 'Alonso Damian', role: lang === 'en' ? 'Homeowner' : 'Propietario', content: lang === 'en' ? 'Amazing work from Samuel! Very professional and clean. Will recommend to friends and family!' : '¡Trabajo increíble de Samuel! Muy profesional y limpio.' }
  ]

  const stats = [
    { value: '25+', label: t.stats.years, icon: Award },
    { value: '5,000+', label: t.stats.projects, icon: Home },
    { value: '100%', label: t.stats.satisfaction, icon: Star },
    { value: '24/7', label: t.stats.emergency, icon: Clock }
  ]

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            <Link href="/" className="flex items-center gap-3 group">
              <img 
                src="https://i.ibb.co/JjSZ3fF8/Untitled-design-2.png" 
                alt="S New Roof Logo" 
                width={48} 
                height={48}
                className="w-12 h-12 object-contain group-hover:scale-110 transition-transform"
                loading="eager"
              />
              <span className={`hidden sm:block text-xl font-bold tracking-wider ${scrolled ? 'text-gray-900' : 'text-white'}`}>
                S NEW ROOF
              </span>
            </Link>
            
            <div className="hidden lg:flex items-center gap-8">
              {[
                { href: '#services', label: t.nav.services },
                { href: '#about', label: t.nav.about },
                { href: '#testimonials', label: t.nav.testimonials },
                { href: '#booking', label: t.nav.booking },
                { href: '#contact', label: t.nav.contact }
              ].map(link => (
                <a key={link.href} href={link.href} className={`text-sm font-medium hover:text-orange-600 transition-colors ${scrolled ? 'text-gray-700' : 'text-white/90 hover:text-white'}`}>
                  {link.label}
                </a>
              ))}
            </div>
            
            <div className="hidden lg:flex items-center gap-4">
              <div className="flex bg-gray-100 rounded-full p-1">
                <button onClick={() => setLang('en')} className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${lang === 'en' ? 'bg-orange-500 text-white' : 'text-gray-600 hover:text-orange-600'}`}>EN</button>
                <button onClick={() => setLang('es')} className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${lang === 'es' ? 'bg-orange-500 text-white' : 'text-gray-600 hover:text-orange-600'}`}>ES</button>
              </div>
              <a href="tel:+17148324212" className={`flex items-center gap-2 font-medium ${scrolled ? 'text-gray-700' : 'text-white'}`}>
                <Phone className="w-4 h-4" />
                <span className="hidden xl:inline">(714) 832-4212</span>
              </a>
              <Button className="bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white">
                {t.nav.freeEst}
              </Button>
            </div>
            
            <button className="lg:hidden p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X className={scrolled ? 'text-gray-700' : 'text-white'} /> : <Menu className={scrolled ? 'text-gray-700' : 'text-white'} />}
            </button>
          </div>
        </div>
        
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t shadow-xl p-4 space-y-4">
            <div className="flex justify-center gap-2 pb-3 border-b">
              <button onClick={() => setLang('en')} className={`px-4 py-2 rounded-full text-sm font-medium ${lang === 'en' ? 'bg-orange-500 text-white' : 'bg-gray-100'}`}>English</button>
              <button onClick={() => setLang('es')} className={`px-4 py-2 rounded-full text-sm font-medium ${lang === 'es' ? 'bg-orange-500 text-white' : 'bg-gray-100'}`}>Español</button>
            </div>
            {[
              { href: '#services', label: t.nav.services },
              { href: '#about', label: t.nav.about },
              { href: '#testimonials', label: t.nav.testimonials },
              { href: '#booking', label: t.nav.booking },
              { href: '#contact', label: t.nav.contact }
            ].map(link => (
              <a key={link.href} href={link.href} className="block py-2 text-gray-700 font-medium hover:text-orange-600" onClick={() => setMobileMenuOpen(false)}>
                {link.label}
              </a>
            ))}
            <Button className="w-full bg-gradient-to-r from-orange-500 to-amber-600 text-white">{t.nav.freeEst}</Button>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-16">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
          <img 
            src="https://i.ibb.co/dJwN21vp/Whats-App-Image-2026-03-06-at-9-54-46-AM-2.jpg" 
            alt="" 
            className="absolute inset-0 w-full h-full object-cover opacity-40"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/70 to-transparent" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-4 sm:mb-6 leading-tight tracking-tight">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-400">S NEW ROOF</span>
              </h1>
              
              <p className="text-xl sm:text-2xl lg:text-3xl text-white/90 mb-3 sm:mb-4 font-medium">{t.hero.title}</p>
              <p className="text-base sm:text-lg lg:text-xl text-gray-300 mb-6 sm:mb-8 max-w-xl mx-auto lg:mx-0">{t.hero.sub}</p>
              
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start mb-6 sm:mb-8">
                <a href="https://api.leadconnectorhq.com/widget/bookings/free-roof-inspection-snewroof" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                  <Button size="lg" className="w-full sm:w-auto bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white shadow-lg text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6 rounded-xl group">
                    {t.hero.cta1}
                    <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </a>
                <a href="tel:+17148324212" className="w-full sm:w-auto">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto border-2 border-white/30 text-white hover:bg-white/10 text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6 rounded-xl">
                    <Phone className="mr-2 w-4 h-4 sm:w-5 sm:h-5" />
                    {t.hero.cta2}
                  </Button>
                </a>
              </div>
              
              <div className="flex flex-wrap gap-2 sm:gap-4 justify-center lg:justify-start text-gray-400 text-xs sm:text-sm">
                <span className="flex items-center gap-1.5 sm:gap-2 bg-white/10 backdrop-blur-sm px-3 py-1.5 sm:px-4 sm:py-2 rounded-full"><CheckCircle2 className="w-4 h-4 text-green-500" />{lang === 'en' ? 'Licensed & Insured' : 'Licenciado y Asegurado'}</span>
                <span className="flex items-center gap-1.5 sm:gap-2 bg-white/10 backdrop-blur-sm px-3 py-1.5 sm:px-4 sm:py-2 rounded-full"><CheckCircle2 className="w-4 h-4 text-green-500" />{lang === 'en' ? 'Free Estimates' : 'Estimaciones Gratis'}</span>
              </div>
            </div>
            
            <div className="relative mt-8 lg:mt-0">
              <Card className="bg-white/10 backdrop-blur-xl border-white/20 shadow-2xl overflow-hidden max-w-md mx-auto lg:max-w-none">
                <CardContent className="p-0">
                  <div className="bg-gradient-to-br from-orange-500 to-amber-600 p-6 sm:p-8 text-center relative overflow-hidden">
                    <div className="w-32 h-32 sm:w-40 sm:h-40 lg:w-44 lg:h-44 mx-auto rounded-full bg-white p-1.5 shadow-2xl relative overflow-hidden">
                      <img 
                        src="https://i.ibb.co/5X7mnM7j/Untitled-design-3.png" 
                        alt="Olga - Chairman" 
                        className="w-full h-full rounded-full object-cover"
                        loading="eager"
                      />
                    </div>
                  </div>
                  <div className="p-5 sm:p-6 lg:p-8 text-center bg-white/5 backdrop-blur-sm">
                    <h3 className="text-xl sm:text-2xl font-bold text-white">{lang === 'en' ? 'Olga' : 'Olga'}</h3>
                    <p className="text-orange-400 font-medium mb-2 sm:mb-3 text-sm sm:text-base">{lang === 'en' ? 'Chairman & Founder' : 'Presidenta y Fundadora'}</p>
                    <p className="text-gray-300 mb-3 sm:mb-4 italic text-sm sm:text-base">&quot;{lang === 'en' ? 'Every roof we install is a promise to protect your family.' : 'Cada techo que instalamos es una promesa de proteger su familia.'}&quot;</p>
                    <div className="flex justify-center gap-1 mb-2">{[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 fill-amber-400 text-amber-400" />)}</div>
                    <p className="text-xs sm:text-sm text-gray-400">500+ {lang === 'en' ? '5-Star Reviews' : 'Reseñas 5 Estrellas'}</p>
                  </div>
                </CardContent>
              </Card>
              
              <div className="hidden lg:flex absolute -top-4 -left-4 bg-white rounded-xl shadow-xl p-4 items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="font-bold text-gray-900">5,000+</p>
                  <p className="text-xs text-gray-500">{lang === 'en' ? 'Projects' : 'Proyectos'}</p>
                </div>
              </div>
              
              <div className="hidden lg:flex absolute -bottom-4 -right-4 bg-white rounded-xl shadow-xl p-4 items-center gap-3">
                <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                  <Award className="w-6 h-6 text-orange-600" />
                </div>
                <div>
                  <p className="font-bold text-gray-900">25+</p>
                  <p className="text-xs text-gray-500">{lang === 'en' ? 'Years' : 'Años'}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="relative z-10 bg-gradient-to-r from-orange-500 to-amber-600 py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {stats.map((s, i) => {
              const IconComp = s.icon
              return (
                <div key={i} className="text-center group">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-white/20 rounded-xl text-white mb-3 group-hover:scale-110 transition-transform">
                    <IconComp className="w-6 h-6" />
                  </div>
                  <p className="text-3xl sm:text-4xl font-bold text-white">{s.value}</p>
                  <p className="text-orange-100 text-sm sm:text-base">{s.label}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 sm:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-orange-100 text-orange-700">{t.services.badge}</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">{t.services.title}</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">{t.services.desc}</p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => {
              const IconComp = s.icon
              return (
                <Link key={i} href={`/services/${s.slug}`}>
                  <Card className="group h-full hover:shadow-xl transition-all duration-300 border-0 bg-white hover:-translate-y-1 cursor-pointer overflow-hidden">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-amber-600 rounded-xl flex items-center justify-center text-white flex-shrink-0 group-hover:scale-110 transition-transform shadow-lg">
                          <IconComp className="w-7 h-7" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-bold mb-1 text-gray-900 group-hover:text-orange-600 transition-colors">{s.title}</h3>
                          <p className="text-gray-600 text-sm">{s.desc}</p>
                        </div>
                      </div>
                      <div className="flex items-center text-orange-600 text-sm font-medium mt-4 pt-4 border-t border-gray-100 group-hover:text-orange-700">
                        {t.services.learn} <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-12 sm:py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="relative order-2 lg:order-1">
              <div className="aspect-square max-w-sm mx-auto lg:max-w-none bg-gradient-to-br from-orange-100 to-amber-100 rounded-3xl overflow-hidden relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-24 h-24 sm:w-32 sm:h-32 mx-auto rounded-full bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center mb-4 shadow-2xl">
                      <Home className="w-12 h-12 sm:w-16 sm:h-16 text-white" />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900">S NEW ROOF</h3>
                    <p className="text-gray-600 mt-1 text-sm sm:text-base">Since 1999</p>
                  </div>
                </div>
              </div>
              
              <div className="flex lg:hidden justify-center gap-4 mt-4">
                <div className="flex items-center gap-2 bg-white rounded-full shadow-md px-4 py-2 text-sm">
                  <Heart className="w-4 h-4 text-red-500" />
                  <span className="font-medium text-gray-900">{lang === 'en' ? 'Family Owned' : 'Familiar'}</span>
                </div>
                <div className="flex items-center gap-2 bg-white rounded-full shadow-md px-4 py-2 text-sm">
                  <Clock className="w-4 h-4 text-orange-500" />
                  <span className="font-medium text-gray-900">24/7</span>
                </div>
              </div>
            </div>
            
            <div className="order-1 lg:order-2 text-center lg:text-left">
              <Badge className="mb-4 bg-orange-100 text-orange-700">{t.about.badge}</Badge>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 sm:mb-6">{t.about.title}</h2>
              <p className="text-base sm:text-lg text-gray-600 mb-4 sm:mb-6 leading-relaxed">{t.about.desc}</p>
              
              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                {[
                  { text: lang === 'en' ? 'Licensed & Insured' : 'Licenciado y Asegurado' },
                  { text: lang === 'en' ? 'Free Estimates' : 'Estimaciones Gratis' },
                  { text: lang === 'en' ? 'Quality Materials' : 'Materiales de Calidad' },
                  { text: lang === 'en' ? 'Warranty Protection' : 'Garantía de Protección' }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-gray-700">
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                    {item.text}
                  </div>
                ))}
              </div>
              
              <a href="https://snewroof.com" target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="bg-gradient-to-r from-orange-500 to-amber-600 text-white shadow-lg hover:shadow-xl transition-all">
                  {t.about.cta}
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-16 sm:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-orange-100 text-orange-700">{t.testimonials.badge}</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">{t.testimonials.title}</h2>
            <p className="text-lg text-gray-600">{t.testimonials.desc}</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((test, i) => (
              <Card key={i} className="shadow-lg hover:shadow-xl transition-all duration-300 border-0 bg-white overflow-hidden">
                <CardContent className="p-6">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />)}
                  </div>
                  <Quote className="w-8 h-8 text-orange-200 mb-3" />
                  <p className="text-gray-600 mb-6 leading-relaxed">&quot;{test.content}&quot;</p>
                  <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                    <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-amber-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                      {test.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">{test.name}</p>
                      <p className="text-sm text-gray-500">{test.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Super Agent CTA Section */}
      <section className="py-16 sm:py-20 relative overflow-hidden bg-gradient-to-r from-orange-600 via-amber-500 to-orange-600">
        <div className="relative max-w-5xl mx-auto px-4">
          <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 sm:p-12 border border-white/20 shadow-2xl">
            <div className="flex flex-col lg:flex-row items-center gap-8">
              <div className="flex-1 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
                  <Sparkles className="w-5 h-5 text-yellow-300" />
                  <span className="text-white font-medium text-sm">{lang === 'en' ? 'AI-Powered Assistance' : 'Asistencia con IA'}</span>
                </div>
                
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight">
                  {lang === 'en' ? 'Meet Our' : 'Conoce a Nuestro'} 
                  <span className="block text-yellow-300">{lang === 'en' ? 'Super Agent' : 'Super Agente'}</span>
                </h2>
                
                <p className="text-lg sm:text-xl text-white/90 mb-6 max-w-xl">
                  {lang === 'en' 
                    ? 'Get instant answers to all your roofing questions 24/7. Our AI-powered Super Agent is ready to help!' 
                    : 'Obtenga respuestas instantáneas a todas sus preguntas sobre techos 24/7.'}
                </p>
                
                <div className="flex flex-wrap gap-4 justify-center lg:justify-start text-white/80 text-sm mb-8">
                  <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-400" />{lang === 'en' ? '24/7 Available' : 'Disponible 24/7'}</span>
                  <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-400" />{lang === 'en' ? 'Instant Responses' : 'Respuestas Instantáneas'}</span>
                  <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-400" />{lang === 'en' ? 'Free to Use' : 'Gratis'}</span>
                </div>
                
                <a href="https://agentsnr.space.z.ai/" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" className="bg-white text-orange-600 hover:bg-gray-100 shadow-2xl text-lg px-10 py-7 rounded-full font-bold group">
                    <Bot className="mr-3 w-6 h-6" />
                    {lang === 'en' ? 'Chat with Super Agent' : 'Chatea con Super Agente'}
                    <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </a>
              </div>
              
              <div className="flex-shrink-0">
                <div className="relative">
                  <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-full bg-gradient-to-br from-white/30 to-white/10 backdrop-blur-sm flex items-center justify-center border-4 border-white/30 shadow-2xl">
                    <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center shadow-inner">
                      <Bot className="w-16 h-16 sm:w-20 sm:h-20 text-white" />
                    </div>
                  </div>
                  <div className="absolute -top-2 -right-2 w-12 h-12 bg-green-500 rounded-full flex items-center justify-center shadow-lg">
                    <CheckCircle2 className="w-6 h-6 text-white" />
                  </div>
                  <div className="absolute -bottom-2 -left-2 w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center shadow-lg">
                    <Sparkles className="w-6 h-6 text-white" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-24 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 relative overflow-hidden">
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">{t.cta.title}</h2>
          <p className="text-lg text-gray-300 mb-8">{t.cta.desc}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="https://api.leadconnectorhq.com/widget/bookings/free-roof-inspection-snewroof" target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white shadow-lg text-lg px-8 py-6">
                {t.cta.btn}
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </a>
            <a href="tel:+17148324212">
              <Button size="lg" variant="outline" className="border-2 border-white/30 text-white hover:bg-white/10 text-lg px-8 py-6">
                <Phone className="mr-2 w-5 h-5" />
                (714) 832-4212
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Booking Section */}
      <section id="booking" className="py-12 sm:py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="text-center order-2 lg:order-1">
              <Card className="inline-block shadow-2xl border-0 overflow-hidden max-w-[280px] sm:max-w-xs">
                <CardContent className="p-4 sm:p-6 bg-gradient-to-br from-orange-50 to-amber-50">
                  <img 
                    src="https://i.ibb.co/xtbzKZML/Olga-QR-Form.png" 
                    alt="Scan for Free Roof Inspection" 
                    className="w-full rounded-lg"
                    loading="lazy"
                  />
                </CardContent>
              </Card>
              <p className="mt-4 sm:mt-6 flex items-center justify-center gap-2 font-semibold text-gray-700 text-sm sm:text-base">
                <QrCode className="w-4 h-4 sm:w-5 sm:h-5 text-orange-600" />
                {lang === 'en' ? 'Scan for Free Roof Inspection' : 'Escanee para Inspección Gratis'}
              </p>
            </div>
            
            <div className="text-center lg:text-left order-1 lg:order-2">
              <Badge className="mb-4 bg-orange-100 text-orange-700">{t.booking.badge}</Badge>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 sm:mb-6">{lang === 'en' ? 'Self-Canvassing Form' : 'Formulario de Auto-Promoción'}</h2>
              <p className="text-base sm:text-lg text-gray-600 mb-6 sm:mb-8">{lang === 'en' ? 'Scan the QR code to fill out our form and get a free roof inspection. We\'ll contact you within 24 hours!' : '¡Escanee el código QR para completar nuestro formulario y obtener una inspección de techo gratis!'}</p>
              
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start">
                <a href="sms:+17148324212" className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 to-amber-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl hover:opacity-90 transition-opacity shadow-lg text-sm sm:text-base">
                  <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
                  {t.booking.sms}
                </a>
                <a href="https://wa.me/17148324212" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 bg-green-500 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl hover:opacity-90 transition-opacity shadow-lg text-sm sm:text-base">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                  {t.booking.wa}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 sm:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <Badge className="mb-4 bg-orange-100 text-orange-700">{t.contact.badge}</Badge>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">{t.contact.title}</h2>
              <p className="text-lg text-gray-600 mb-8">{t.contact.desc}</p>
              
              <div className="space-y-4">
                <a href="tel:+17148324212" className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                    <Phone className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">{lang === 'en' ? 'Phone' : 'Teléfono'}</p>
                    <p className="font-bold text-gray-900">(714) 832-4212</p>
                  </div>
                </a>
                <a href="mailto:info@snewroof.com" className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                    <Mail className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Email</p>
                    <p className="font-bold text-gray-900">info@snewroof.com</p>
                  </div>
                </a>
                <div className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm">
                  <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">{lang === 'en' ? 'Location' : 'Ubicación'}</p>
                    <p className="font-bold text-gray-900">Santa Ana, CA</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <Card className="shadow-xl border-0">
                <CardContent className="p-6 sm:p-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-6">{t.contact.form}</h3>
                  <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">{lang === 'en' ? 'First Name' : 'Nombre'}</label>
                        <Input className="border-gray-200 focus:border-orange-500 focus:ring-orange-500" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">{lang === 'en' ? 'Last Name' : 'Apellido'}</label>
                        <Input className="border-gray-200 focus:border-orange-500 focus:ring-orange-500" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                      <Input type="email" className="border-gray-200 focus:border-orange-500 focus:ring-orange-500" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">{lang === 'en' ? 'Phone' : 'Teléfono'}</label>
                      <Input type="tel" className="border-gray-200 focus:border-orange-500 focus:ring-orange-500" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">{lang === 'en' ? 'Service Needed' : 'Servicio'}</label>
                      <select className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-orange-500 focus:ring-orange-500">
                        <option>{lang === 'en' ? 'Select a service' : 'Seleccione servicio'}</option>
                        {services.map((s, i) => (<option key={i}>{s.title}</option>))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">{lang === 'en' ? 'Message' : 'Mensaje'}</label>
                      <Input className="border-gray-200 focus:border-orange-500 focus:ring-orange-500" />
                    </div>
                    <Button type="submit" className="w-full bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white py-6 text-lg shadow-lg hover:shadow-xl transition-all">
                      {t.contact.submit}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-auto">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            <div className="sm:col-span-2 lg:col-span-1">
              <div className="flex items-center gap-3 mb-4">
                <img src="https://i.ibb.co/JjSZ3fF8/Untitled-design-2.png" alt="Logo" className="w-12 h-12" loading="lazy" />
                <h3 className="text-xl font-bold tracking-wider">S NEW ROOF</h3>
              </div>
              <p className="text-gray-400 mb-4">{t.footer.desc}</p>
              <div className="flex gap-3">
                <a href="https://www.facebook.com/snewroof" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-orange-600 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                </a>
                <a href="https://www.instagram.com/snewroof" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-orange-600 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">{t.footer.links}</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#services" className="hover:text-orange-400 transition-colors">{t.nav.services}</a></li>
                <li><a href="#about" className="hover:text-orange-400 transition-colors">{t.nav.about}</a></li>
                <li><a href="#testimonials" className="hover:text-orange-400 transition-colors">{t.nav.testimonials}</a></li>
                <li><a href="#contact" className="hover:text-orange-400 transition-colors">{t.nav.contact}</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">{t.footer.svcTitle}</h4>
              <ul className="space-y-2 text-gray-400">
                {services.slice(0, 5).map((s, i) => (
                  <li key={i}>
                    <Link href={`/services/${s.slug}`} className="hover:text-orange-400 transition-colors">{s.title}</Link>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">{t.footer.contactTitle}</h4>
              <ul className="space-y-3 text-gray-400">
                <li className="flex items-center gap-2"><Phone className="w-4 h-4 text-orange-500" />(714) 832-4212</li>
                <li className="flex items-center gap-2"><Mail className="w-4 h-4 text-orange-500" />info@snewroof.com</li>
                <li className="flex items-center gap-2"><MapPin className="w-4 h-4 text-orange-500" />Santa Ana, CA</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
            © {new Date().getFullYear()} S NEW ROOF. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}
