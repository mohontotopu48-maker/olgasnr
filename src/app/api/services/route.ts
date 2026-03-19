import { NextResponse } from 'next/server'

export async function GET() {
  // Services data based on typical roofing company services
  const services = [
    {
      id: 'roof-installation',
      title: 'Roof Installation',
      titleEs: 'Instalación de Techos',
      description: 'Complete roof installation services for residential and commercial properties. We use premium materials and provide expert craftsmanship for long-lasting protection.',
      descriptionEs: 'Servicios completos de instalación de techos para propiedades residenciales y comerciales. Utilizamos materiales premium y proporcionamos artesanía experta para una protección duradera.',
      features: [
        'Asphalt Shingle Roofs',
        'Tile Roofs',
        'Metal Roofing',
        'Flat Roof Systems',
        'TPO & PVC Roofing',
        'Energy Efficient Options'
      ],
      featuresEs: [
        'Techos de Tejas Asfálticas',
        'Techos de Tejas',
        'Techos de Metal',
        'Sistemas de Techos Planos',
        'Techos TPO y PVC',
        'Opciones de Eficiencia Energética'
      ],
      icon: 'home'
    },
    {
      id: 'roof-repair',
      title: 'Roof Repair',
      titleEs: 'Reparación de Techos',
      description: 'Fast and reliable roof repair services to address leaks, storm damage, and wear. Our expert team quickly diagnoses and fixes issues to protect your property.',
      descriptionEs: 'Servicios de reparación de techos rápidos y confiables para abordar fugas, daños por tormentas y desgaste. Nuestro equipo experto diagnostica y soluciona problemas rápidamente para proteger su propiedad.',
      features: [
        'Leak Detection & Repair',
        'Storm Damage Repair',
        'Shingle Replacement',
        'Flashing Repair',
        'Gutter Repair',
        'Emergency Repairs'
      ],
      featuresEs: [
        'Detección y Reparación de Fugas',
        'Reparación de Daños por Tormentas',
        'Reemplazo de Tejas',
        'Reparación de Flashing',
        'Reparación de Canaletas',
        'Reparaciones de Emergencia'
      ],
      icon: 'wrench'
    },
    {
      id: 'skylight-services',
      title: 'Skylight Services',
      titleEs: 'Claraboyas',
      description: 'Professional skylight installation, repair, and replacement services. VELUX certified installer bringing natural light into your home or business.',
      descriptionEs: 'Servicios profesionales de instalación, reparación y reemplazo de claraboyas. Instalador certificado VELUX que trae luz natural a su hogar o negocio.',
      features: [
        'VELUX Skylight Installation',
        'Skylight Replacement',
        'Leak Repairs',
        'Sun Tunnels',
        'Solar Powered Options',
        'Energy Efficient Models'
      ],
      featuresEs: [
        'Instalación de Claraboyas VELUX',
        'Reemplazo de Claraboyas',
        'Reparación de Fugas',
        'Túneles Solares',
        'Opciones con Energía Solar',
        'Modelos de Eficiencia Energética'
      ],
      icon: 'sun'
    },
    {
      id: 'roof-maintenance',
      title: 'Roof Maintenance',
      titleEs: 'Mantenimiento de Techos',
      description: 'Preventive maintenance programs to extend your roof lifespan and prevent costly repairs. Regular inspections and maintenance keep your roof in optimal condition.',
      descriptionEs: 'Programas de mantenimiento preventivo para extender la vida útil de su techo y prevenir reparaciones costosas. Las inspecciones regulares mantienen su techo en condiciones óptimas.',
      features: [
        'Annual Inspections',
        'Preventive Maintenance',
        'Cleaning Services',
        'Debris Removal',
        'Coating Applications',
        'Maintenance Plans'
      ],
      featuresEs: [
        'Inspecciones Anuales',
        'Mantenimiento Preventivo',
        'Servicios de Limpieza',
        'Eliminación de Escombros',
        'Aplicación de Recubrimientos',
        'Planes de Mantenimiento'
      ],
      icon: 'shield'
    },
    {
      id: 'gutter-services',
      title: 'Gutter Services',
      titleEs: 'Servicios de Canaletas',
      description: 'Complete gutter installation, repair, and cleaning services. Protect your property from water damage with properly functioning gutters and downspouts.',
      descriptionEs: 'Servicios completos de instalación, reparación y limpieza de canaletas. Proteja su propiedad de daños por agua con canaletas y bajantes que funcionen correctamente.',
      features: [
        'Gutter Installation',
        'Seamless Gutters',
        'Gutter Guards',
        'Cleaning & Maintenance',
        'Downspout Services',
        'Rain Collection Systems'
      ],
      featuresEs: [
        'Instalación de Canaletas',
        'Canaletas Sin Costuras',
        'Protectores de Canaletas',
        'Limpieza y Mantenimiento',
        'Servicios de Bajantes',
        'Sistemas de Recolección de Lluvia'
      ],
      icon: 'droplet'
    },
    {
      id: 'solar-roofing',
      title: 'Solar Roofing',
      titleEs: 'Techos Solares',
      description: 'Integrated solar roofing solutions for energy efficiency. Combine roofing with solar technology for maximum savings and environmental benefits.',
      descriptionEs: 'Soluciones integradas de techos solares para eficiencia energética. Combine techos con tecnología solar para máximos ahorros y beneficios ambientales.',
      features: [
        'Solar Panel Integration',
        'Solar Shingles',
        'Energy Assessment',
        'Installation & Wiring',
        'Maintenance Support',
        'Warranty Services'
      ],
      featuresEs: [
        'Integración de Paneles Solares',
        'Tejas Solares',
        'Evaluación Energética',
        'Instalación y Cableado',
        'Soporte de Mantenimiento',
        'Servicios de Garantía'
      ],
      icon: 'zap'
    },
    {
      id: 'commercial-roofing',
      title: 'Commercial Roofing',
      titleEs: 'Techos Comerciales',
      description: 'Specialized commercial roofing services for businesses, warehouses, and industrial properties. Expert solutions for flat and low-slope commercial roofs.',
      descriptionEs: 'Servicios especializados de techos comerciales para negocios, almacenes y propiedades industriales. Soluciones expertas para techos comerciales planos y de baja pendiente.',
      features: [
        'Flat Roof Systems',
        'TPO & EPDM Roofing',
        'Commercial Repairs',
        'Roof Coatings',
        'Building Inspections',
        'Project Management'
      ],
      featuresEs: [
        'Sistemas de Techos Planos',
        'Techos TPO y EPDM',
        'Reparaciones Comerciales',
        'Recubrimientos de Techos',
        'Inspecciones de Edificios',
        'Gestión de Proyectos'
      ],
      icon: 'building'
    },
    {
      id: 'emergency-services',
      title: 'Emergency Services',
      titleEs: 'Servicios de Emergencia',
      description: '24/7 emergency roofing services for urgent repairs. Fast response to storm damage, leaks, and other roofing emergencies to protect your property.',
      descriptionEs: 'Servicios de techos de emergencia 24/7 para reparaciones urgentes. Respuesta rápida a daños por tormentas, fugas y otras emergencias de techos para proteger su propiedad.',
      features: [
        '24/7 Availability',
        'Storm Response',
        'Tarp Installation',
        'Emergency Leak Repair',
        'Insurance Assistance',
        'Quick Turnaround'
      ],
      featuresEs: [
        'Disponibilidad 24/7',
        'Respuesta a Tormentas',
        'Instalación de Lonas',
        'Reparación de Fugas de Emergencia',
        'Asistencia con Seguros',
        'Respuesta Rápida'
      ],
      icon: 'phone'
    },
    {
      id: 'roof-inspection',
      title: 'Roof Inspection',
      titleEs: 'Inspección de Techos',
      description: 'Comprehensive roof inspection services with detailed reports. Identify potential issues before they become major problems and extend your roof life.',
      descriptionEs: 'Servicios integrales de inspección de techos con informes detallados. Identifique problemas potenciales antes de que se conviertan en problemas mayores y extienda la vida de su techo.',
      features: [
        'Free Estimates',
        'Detailed Reports',
        'Photo Documentation',
        'Insurance Inspections',
        'Real Estate Inspections',
        'Maintenance Recommendations'
      ],
      featuresEs: [
        'Estimaciones Gratuitas',
        'Informes Detallados',
        'Documentación Fotográfica',
        'Inspecciones de Seguros',
        'Inspecciones Inmobiliarias',
        'Recomendaciones de Mantenimiento'
      ],
      icon: 'search'
    }
  ]

  return NextResponse.json({
    success: true,
    services
  })
}
