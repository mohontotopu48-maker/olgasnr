export interface Service {
  id: string
  slug: string
  icon: string
  titleEn: string
  titleEs: string
  descEn: string
  descEs: string
  featuresEn: string[]
  featuresEs: string[]
  fullDescEn: string
  fullDescEs: string
  benefitsEn: string[]
  benefitsEs: string[]
  processEn: string[]
  processEs: string[]
}

export const services: Service[] = [
  {
    id: 'roof-installation',
    slug: 'roof-installation',
    icon: 'Home',
    titleEn: 'Roof Installation',
    titleEs: 'Instalación de Techos',
    descEn: 'Complete installation with premium materials for residential and commercial properties.',
    descEs: 'Instalación completa con materiales premium para propiedades residenciales y comerciales.',
    featuresEn: ['Asphalt Shingles', 'Tile Roofs', 'Metal Roofing', 'Flat Roof Systems'],
    featuresEs: ['Tejas Asfálticas', 'Techos de Tejas', 'Techos de Metal', 'Techos Planos'],
    fullDescEn: 'Transform your property with a brand-new roof installed by certified professionals. We use only premium materials from trusted manufacturers like GAF, Owens Corning, and CertainTeed. Our expert team ensures proper installation that meets all building codes and manufacturer warranties.',
    fullDescEs: 'Transforme su propiedad con un techo nuevo instalado por profesionales certificados. Utilizamos solo materiales premium de fabricantes de confianza como GAF, Owens Corning y CertainTeed. Nuestro equipo experto garantiza una instalación correcta que cumple con todos los códigos de construcción.',
    benefitsEn: ['25+ Year Manufacturer Warranty', 'Enhanced Curb Appeal & Property Value', 'Energy Efficient Options Available', 'Professional Clean-Up Guaranteed'],
    benefitsEs: ['Garantía del Fabricante 25+ Años', 'Mayor Atractivo y Valor de Propiedad', 'Opciones de Eficiencia Energética', 'Limpieza Profesional Garantizada'],
    processEn: ['Free Inspection & Estimate', 'Material Selection Consultation', 'Professional Installation', 'Final Inspection & Clean-Up'],
    processEs: ['Inspección y Estimación Gratuita', 'Consultoría de Selección de Materiales', 'Instalación Profesional', 'Inspección Final y Limpieza']
  },
  {
    id: 'roof-repair',
    slug: 'roof-repair',
    icon: 'Wrench',
    titleEn: 'Roof Repair',
    titleEs: 'Reparación de Techos',
    descEn: 'Fast, reliable repairs for leaks, storm damage, and general wear.',
    descEs: 'Reparaciones rápidas y confiables para fugas, daños por tormentas y desgaste.',
    featuresEn: ['Leak Detection', 'Storm Damage', 'Shingle Replacement', 'Emergency Repairs'],
    featuresEs: ['Detección de Fugas', 'Daños por Tormentas', 'Reemplazo de Tejas', 'Reparaciones de Emergencia'],
    fullDescEn: "Don't let a small leak become a major problem. Our repair specialists quickly diagnose and fix roofing issues using quality materials that match your existing roof. We handle everything from minor shingle replacements to major storm damage restoration.",
    fullDescEs: 'No deje que una pequeña fuga se convierta en un problema mayor. Nuestros especialistas en reparaciones diagnostican y solucionan rápidamente problemas de techos utilizando materiales de calidad que coinciden con su techo existente.',
    benefitsEn: ['Same-Day Service Available', 'Affordable Solutions', 'Prevent Further Damage', 'Insurance Claim Assistance'],
    benefitsEs: ['Servicio el Mismo Día', 'Soluciones Asequibles', 'Prevenir Daños Mayores', 'Asistencia con Reclamos de Seguro'],
    processEn: ['Emergency Call Response', 'Thorough Damage Assessment', 'Detailed Repair Quote', 'Quality Repair Work'],
    processEs: ['Respuesta a Llamada de Emergencia', 'Evaluación Completa de Daños', 'Cotización Detallada', 'Trabajo de Reparación de Calidad']
  },
  {
    id: 'skylight-services',
    slug: 'skylight-services',
    icon: 'Sun',
    titleEn: 'Skylight Services',
    titleEs: 'Claraboyas',
    descEn: 'VELUX certified installer. Professional skylight installation, repair, and replacement.',
    descEs: 'Instalador certificado VELUX. Instalación, reparación y reemplazo de claraboyas.',
    featuresEn: ['VELUX Products', 'Sun Tunnels', 'Solar Options', 'Leak Repairs'],
    featuresEs: ['Productos VELUX', 'Túneles Solares', 'Opciones Solares', 'Reparación de Fugas'],
    fullDescEn: 'Bring natural light into your home with professional skylight services. As a VELUX certified installer, we offer the highest quality products and expert installation. From traditional skylights to solar-powered options, we have solutions for every home.',
    fullDescEs: 'Traiga luz natural a su hogar con servicios profesionales de claraboyas. Como instalador certificado VELUX, ofrecemos productos de la más alta calidad e instalación experta.',
    benefitsEn: ['Natural Light & Ventilation', 'Energy Cost Savings', 'VELUX 10-Year Warranty', 'Increased Home Value'],
    benefitsEs: ['Luz Natural y Ventilación', 'Ahorro en Costos de Energía', 'Garantía VELUX 10 Años', 'Mayor Valor del Hogar'],
    processEn: ['Free Light Assessment', 'Product Selection', 'Professional Installation', 'Final Sealing & Testing'],
    processEs: ['Evaluación de Luz Gratuita', 'Selección de Producto', 'Instalación Profesional', 'Sellado y Prueba Final']
  },
  {
    id: 'roof-maintenance',
    slug: 'roof-maintenance',
    icon: 'Shield',
    titleEn: 'Roof Maintenance',
    titleEs: 'Mantenimiento',
    descEn: 'Preventive maintenance programs to extend roof lifespan and prevent costly repairs.',
    descEs: 'Programas de mantenimiento preventivo para extender la vida útil del techo.',
    featuresEn: ['Annual Inspections', 'Cleaning', 'Coating', 'Preventive Care'],
    featuresEs: ['Inspecciones Anuales', 'Limpieza', 'Recubrimiento', 'Cuidado Preventivo'],
    fullDescEn: "Protect your investment with regular roof maintenance. Our preventive care programs identify potential issues before they become costly repairs. Regular maintenance can extend your roof's lifespan by 25% or more.",
    fullDescEs: 'Proteja su inversión con mantenimiento regular del techo. Nuestros programas de cuidado preventivo identifican problemas potenciales antes de que se conviertan en reparaciones costosas.',
    benefitsEn: ['Extend Roof Lifespan', 'Prevent Costly Repairs', 'Maintain Warranty Coverage', 'Priority Emergency Service'],
    benefitsEs: ['Extender Vida del Techo', 'Prevenir Reparaciones Costosas', 'Mantener Cobertura de Garantía', 'Servicio de Emergencia Prioritario'],
    processEn: ['Comprehensive Inspection', 'Detailed Report', 'Recommended Actions', 'Scheduled Maintenance'],
    processEs: ['Inspección Completa', 'Informe Detallado', 'Acciones Recomendadas', 'Mantenimiento Programado']
  },
  {
    id: 'gutter-services',
    slug: 'gutter-services',
    icon: 'Droplet',
    titleEn: 'Gutter Services',
    titleEs: 'Canaletas',
    descEn: 'Complete gutter installation, repair, and cleaning services for water management.',
    descEs: 'Instalación, reparación y limpieza completa de canaletas.',
    featuresEn: ['Seamless Gutters', 'Gutter Guards', 'Cleaning', 'Rain Collection'],
    featuresEs: ['Canaletas Sin Costuras', 'Protectores', 'Limpieza', 'Recolección de Lluvia'],
    fullDescEn: "Proper water management is essential for protecting your home's foundation and landscaping. We offer seamless gutter installation, gutter guard systems, and professional cleaning services to keep water flowing away from your property.",
    fullDescEs: 'La gestión adecuada del agua es esencial para proteger los cimientos y el paisajismo de su hogar. Ofrecemos instalación de canaletas sin costuras, sistemas de protectores y servicios de limpieza profesional.',
    benefitsEn: ['Protect Foundation', 'Prevent Water Damage', 'Reduce Maintenance', 'Custom Color Options'],
    benefitsEs: ['Proteger Cimientos', 'Prevenir Daños por Agua', 'Reducir Mantenimiento', 'Opciones de Color Personalizadas'],
    processEn: ['Free Assessment', 'Custom Measurements', 'Professional Installation', 'Final Testing'],
    processEs: ['Evaluación Gratuita', 'Medidas Personalizadas', 'Instalación Profesional', 'Prueba Final']
  },
  {
    id: 'solar-roofing',
    slug: 'solar-roofing',
    icon: 'Zap',
    titleEn: 'Solar Roofing',
    titleEs: 'Techos Solares',
    descEn: 'Integrated solar solutions for energy efficiency and maximum savings.',
    descEs: 'Soluciones solares integradas para eficiencia energética y máximos ahorros.',
    featuresEn: ['Solar Panels', 'Solar Shingles', 'Energy Assessment', 'Installation'],
    featuresEs: ['Paneles Solares', 'Tejas Solares', 'Evaluación Energética', 'Instalación'],
    fullDescEn: 'Combine roofing with solar technology for maximum energy savings. We offer integrated solar solutions including traditional solar panels and solar shingles that blend seamlessly with your roof design.',
    fullDescEs: 'Combine techos con tecnología solar para máximos ahorros de energía. Ofrecemos soluciones solares integradas incluyendo paneles solares tradicionales y tejas solares.',
    benefitsEn: ['Reduce Energy Bills', 'Tax Incentives Available', 'Increase Property Value', 'Environmentally Friendly'],
    benefitsEs: ['Reducir Facturas de Energía', 'Incentivos Fiscales Disponibles', 'Aumentar Valor de Propiedad', 'Amigable con el Medio Ambiente'],
    processEn: ['Energy Assessment', 'System Design', 'Professional Installation', 'Grid Connection'],
    processEs: ['Evaluación Energética', 'Diseño del Sistema', 'Instalación Profesional', 'Conexión a la Red']
  },
  {
    id: 'commercial-roofing',
    slug: 'commercial-roofing',
    icon: 'Building',
    titleEn: 'Commercial Roofing',
    titleEs: 'Techos Comerciales',
    descEn: 'Specialized commercial services for businesses, warehouses, and industrial properties.',
    descEs: 'Servicios comerciales especializados para negocios y propiedades industriales.',
    featuresEn: ['TPO & EPDM', 'Flat Roofs', 'Commercial Repairs', 'Project Management'],
    featuresEs: ['TPO y EPDM', 'Techos Planos', 'Reparaciones', 'Gestión de Proyectos'],
    fullDescEn: 'We understand the unique needs of commercial properties. Our team is experienced with flat roof systems, TPO, EPDM, and modified bitumen. We work around your business schedule to minimize disruption.',
    fullDescEs: 'Entendemos las necesidades únicas de las propiedades comerciales. Nuestro equipo tiene experiencia con sistemas de techos planos, TPO, EPDM y modificado bituminoso.',
    benefitsEn: ['Minimal Business Disruption', 'Durable Commercial Materials', 'Project Management', 'Maintenance Programs'],
    benefitsEs: ['Mínima Disrupción al Negocio', 'Materiales Comerciales Durables', 'Gestión de Proyectos', 'Programas de Mantenimiento'],
    processEn: ['Building Assessment', 'System Recommendation', 'Phased Installation', 'Ongoing Maintenance'],
    processEs: ['Evaluación del Edificio', 'Recomendación de Sistema', 'Instalación por Fases', 'Mantenimiento Continuo']
  },
  {
    id: 'emergency-services',
    slug: 'emergency-services',
    icon: 'Phone',
    titleEn: 'Emergency Services',
    titleEs: 'Emergencias 24/7',
    descEn: '24/7 emergency response for urgent repairs. Fast response when you need it most.',
    descEs: 'Respuesta de emergencia 24/7. Respuesta rápida cuando más lo necesita.',
    featuresEn: ['24/7 Available', 'Storm Response', 'Tarp Installation', 'Insurance Help'],
    featuresEs: ['24/7 Disponible', 'Respuesta a Tormentas', 'Instalación de Lonas', 'Ayuda con Seguros'],
    fullDescEn: "Roofing emergencies don't wait for business hours. Our emergency response team is available 24/7 to address urgent situations. We provide immediate protection and work with your insurance company.",
    fullDescEs: 'Las emergencias de techos no esperan horarios de oficina. Nuestro equipo de respuesta de emergencia está disponible 24/7 para atender situaciones urgentes.',
    benefitsEn: ['24/7 Response Time', 'Immediate Protection', 'Insurance Documentation', 'Peace of Mind'],
    benefitsEs: ['Tiempo de Respuesta 24/7', 'Protección Inmediata', 'Documentación para Seguro', 'Tranquilidad'],
    processEn: ['Emergency Call', 'Immediate Response', 'Temporary Protection', 'Permanent Repair'],
    processEs: ['Llamada de Emergencia', 'Respuesta Inmediata', 'Protección Temporal', 'Reparación Permanente']
  },
  {
    id: 'roof-inspection',
    slug: 'roof-inspection',
    icon: 'Search',
    titleEn: 'Roof Inspection',
    titleEs: 'Inspección de Techos',
    descEn: 'Comprehensive inspections with detailed reports. Free estimates available.',
    descEs: 'Inspecciones integrales con informes detallados. Estimaciones gratuitas.',
    featuresEn: ['Free Estimates', 'Detailed Reports', 'Photo Documentation', 'Insurance Inspections'],
    featuresEs: ['Estimaciones Gratis', 'Informes Detallados', 'Documentación Fotográfica', 'Inspecciones de Seguros'],
    fullDescEn: 'Know exactly what condition your roof is in with our comprehensive inspection services. We provide detailed reports with photo documentation, helping you make informed decisions about repairs or replacement.',
    fullDescEs: 'Conozca exactamente en qué condición está su techo con nuestros servicios de inspección completos. Proporcionamos informes detallados con documentación fotográfica.',
    benefitsEn: ['Free No-Obligation Estimates', 'Detailed Photo Reports', 'Insurance Claim Support', 'Expert Recommendations'],
    benefitsEs: ['Estimaciones Gratuitas', 'Informes Fotográficos Detallados', 'Soporte para Reclamos', 'Recomendaciones Expertas'],
    processEn: ['Schedule Inspection', 'Thorough Examination', 'Detailed Report', 'Consultation'],
    processEs: ['Programar Inspección', 'Examen Completo', 'Informe Detallado', 'Consultoría']
  }
]

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find(s => s.slug === slug)
}
