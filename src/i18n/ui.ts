import type { Lang } from './config';

export const ui = {
  es: {
    // Navegación
    'nav.home': 'Inicio',
    'nav.company': 'Empresa',
    'nav.services': 'Servicios',
    'nav.projects': 'Obras',
    'nav.machinery': 'Maquinaria',
    'nav.contact': 'Contacto',
    'nav.allServices': 'Ver todos los servicios',
    'nav.menu': 'Menú',
    'nav.close': 'Cerrar',
    'nav.skipToContent': 'Saltar al contenido',

    // Home — hero
    'home.hero.eyebrow': 'Constructora de obra civil · Barcelona',
    'home.hero.title': 'Asfalto y obra civil<br>con medios propios',
    'home.hero.subtitle':
      'Ejecutamos directamente las obras que contratamos: sin intermediarios ni subcontratas. Personal de plantilla, maquinaria en propiedad y equipos de transporte propios.',
    'home.hero.cta': 'Solicitar presupuesto',
    'home.hero.cta2': 'Ver nuestras obras',
    'home.hero.deckHint': 'Arrastra o pulsa para cambiar de obra',
    'home.hero.scrollCue': 'Explorar obra civil',
    'home.hero.specFleet': 'Equipos 5 Tn · 20 Tn · Wirtgen W100',

    // Home — propuesta de valor
    'home.value.title': 'Por qué trabajar con Asfalcat',
    'home.value.subtitle':
      'Controlamos todos los medios directamente. Por eso podemos comprometernos con plazos y cumplirlos.',
    'home.value.1.title': 'Sin subcontratas',
    'home.value.1.text':
      'Realizamos directamente las obras que contratamos, siempre con personal de plantilla propio.',
    'home.value.2.title': 'Maquinaria propia',
    'home.value.2.text':
      'Extendedoras, rodillos, fresadoras, excavadoras y camiones en propiedad. Sin esperas de alquiler.',
    'home.value.3.title': 'Cumplimiento de plazos',
    'home.value.3.text':
      'Al controlar todos los medios podemos asegurar el cumplimiento de los compromisos pactados.',
    'home.value.4.title': 'Equipos especializados',
    'home.value.4.text':
      'Personal especializado para cada una de las áreas de construcción que desarrollamos.',

    // Home — servicios
    'home.services.title': 'Áreas de actividad',
    'home.services.subtitle':
      'Todo tipo de obras y servicios relacionados con la construcción y la obra civil.',
    'home.services.exploreArea': 'Ver especialidad',
    'home.services.interactiveHint': 'Pasa el cursor o pulsa sobre cada especialidad',
    'home.services.machineryBadge': 'Flota en propiedad',

    // Home — ingeniería / comparador y datos
    'home.proof.eyebrow': 'Ejecución técnica verificada',
    'home.proof.title': 'De la demolición y el fresado al acabado final',
    'home.proof.subtitle':
      'Desliza el comparador para observar el salto entre fases de obra y consulta la distribución real de proyectos documentados por especialidad.',
    'home.proof.dragHint': 'Desliza para comparar',
    'home.proof.pair1.label': 'Fresado → Pavimentación',
    'home.proof.pair1.before': 'Fresado profundo · Mollet',
    'home.proof.pair1.after': 'Firme terminado · Sta. Perpètua',
    'home.proof.pair2.label': 'Tierras → Pistas de tenis',
    'home.proof.pair2.before': 'Movimiento de tierras',
    'home.proof.pair2.after': '6 pistas · Sant Sadurní',
    'home.proof.chartEyebrow': 'Obras documentadas',
    'home.proof.chartTitle': 'Distribución por especialidad',
    'home.proof.chartSubtitle': '24 obras catalogadas en la provincia de Barcelona y Catalunya',
    'home.proof.chartSeries': 'Obras ejecutadas',
    'home.proof.fleetNote': '7 líneas de maquinaria en propiedad · Alquiler con conductor disponible',

    // Home — obras
    'home.projects.title': 'Obras realizadas',
    'home.projects.subtitle':
      'Una selección de proyectos ejecutados para ayuntamientos, constructoras, industria y particulares.',
    'home.projects.cta': 'Ver todas las obras',
    'home.projects.inspect': 'Ampliar ficha',
    'home.projects.similarCta': 'Solicitar presupuesto similar',

    // Home — cultura / Miró
    'home.culture.eyebrow': 'Hito cultural · 2014 · Barcelona',
    'home.culture.cta': 'Conocer nuestra historia',

    // Home — clientes
    'home.clients.title': 'Quién confía en nosotros',
    'home.clients.text':
      'Nuestros principales clientes son los ayuntamientos de la provincia de Barcelona y las empresas constructoras de ámbito nacional y local. También trabajamos para la industria, comunidades de vecinos y particulares.',
    'home.clients.1': 'Ayuntamientos',
    'home.clients.2': 'Constructoras',
    'home.clients.3': 'Industria',
    'home.clients.4': 'Comunidades y particulares',
    'home.clients.1.sub': 'Viales urbanos, fresado, señalización y deporte municipal',
    'home.clients.2.sub': 'Ejecución directa para obra pública y edificación',
    'home.clients.3.sub': 'Polígonos, muelles y paros nocturnos programados',
    'home.clients.4.sub': 'Accesos, aparcamientos comunitarios y fincas privadas',

    // Stats
    'stats.turf': 'de césped artificial instalado en Pallejà',
    'stats.streets': 'calles fresadas y reasfaltadas en Mollet',
    'stats.tennis': 'de instalación deportiva en Sant Sadurní',
    'stats.ownMeans': 'medios propios, sin subcontratas',

    // CTA
    'cta.title': '¿Tiene una obra en mente?',
    'cta.text':
      'Podemos visitar su obra y realizar un presupuesto sin compromiso y sin ningún coste.',
    'cta.button': 'Pedir presupuesto sin compromiso',
    'cta.call': 'Llamar ahora',

    // Empresa
    'company.title': 'La empresa',
    'company.subtitle': 'Constructora de obra civil con base en Santa Perpètua de Mogoda, Barcelona.',
    'company.history.title': 'Nuestra historia',
    'company.p1':
      'J.J. Asfalcat, S.L. es una empresa constructora de obra civil ubicada en Barcelona. Realizamos todo tipo de obras y servicios relacionados con la construcción.',
    'company.p2':
      'Asfalcat realiza directamente las obras que contrata, sin intermediarios ni subcontratas. Siempre con personal de plantilla, maquinaria de propiedad y equipos de transporte propios.',
    'company.p3':
      'Al controlar todos los medios directamente, podemos asegurar el cumplimiento de nuestros compromisos con nuestros clientes. Nos gusta cumplir los plazos y compromisos pactados.',
    'company.p4':
      'Contamos con personal especializado para cada una de las áreas de construcción que desarrollamos.',
    'company.p5':
      'En caso de que sea de su interés, podemos visitar su obra y realizar un presupuesto sin compromiso y sin ningún coste.',
    'company.culture.title': 'Colaboración con la Fundació Miró',
    'company.culture.text':
      'Colaboración con el escultor y pintor italiano Luigi Stoisa en el fundido del asfalto para crear su escultura, expuesta en una exposición temporal de la Fundació Joan Miró. Año 2014.',

    // Servicios
    'services.title': 'Servicios',
    'services.subtitle':
      'Cinco áreas de actividad que cubren el ciclo completo de la obra civil y la pavimentación.',
    'services.inArea': 'Servicios de esta área',
    'services.related': 'Otros servicios',
    'services.gallery': 'Galería de trabajos',
    'services.highlights': 'Obras destacadas',
    'services.backToServices': 'Todos los servicios',

    // Obras
    'projects.title': 'Obras realizadas',
    'projects.subtitle':
      'Proyectos ejecutados en toda la provincia de Barcelona y Catalunya.',
    'projects.filterAll': 'Todas',
    'projects.location': 'Ubicación',
    'projects.noResults': 'No hay obras en esta categoría.',

    // Maquinaria
    'machinery.title': 'Equipos y maquinaria',
    'machinery.subtitle':
      'Parque de maquinaria en propiedad. También ofrecemos servicio de alquiler con conductor.',
    'machinery.includes': 'Incluye',
    'machinery.rental.title': 'Alquiler de maquinaria con conductor',
    'machinery.rental.text':
      'Ofrecemos nuestros servicios de alquiler de fresadoras y barredoras con conductor. Consúltenos disponibilidad y tarifas.',

    // Contacto
    'contact.title': 'Contacto',
    'contact.subtitle':
      'Podemos visitar su obra y realizar un presupuesto sin compromiso y sin ningún coste.',
    'contact.address': 'Dirección',
    'contact.phone': 'Teléfono',
    'contact.email': 'Correo electrónico',
    'contact.people': 'Personas de contacto',
    'contact.form.title': 'Solicitar presupuesto',
    'contact.form.name': 'Nombre y apellidos',
    'contact.form.email': 'Correo electrónico',
    'contact.form.phone': 'Teléfono',
    'contact.form.service': 'Servicio de interés',
    'contact.form.servicePlaceholder': 'Seleccione un servicio',
    'contact.form.message': 'Cuéntenos su obra',
    'contact.form.messagePlaceholder':
      'Ubicación, superficie aproximada, plazos previstos…',
    'contact.form.privacy':
      'He leído y acepto la política de privacidad y el tratamiento de mis datos.',
    'contact.form.submit': 'Enviar solicitud',
    'contact.form.required': 'Campo obligatorio',
    'contact.map': 'Cómo llegar',

    // Footer
    'footer.tagline':
      'Constructora de obra civil. Asfalto, pavimentación y obra pública con medios propios desde Barcelona.',
    'footer.services': 'Servicios',
    'footer.company': 'Empresa',
    'footer.contact': 'Contacto',
    'footer.follow': 'Síganos',
    'footer.rights': 'Todos los derechos reservados.',
    'footer.legal': 'Aviso legal',
    'footer.privacy': 'Política de privacidad',
    'footer.cookies': 'Política de cookies',

    // 404
    '404.title': 'Página no encontrada',
    '404.text': 'La página que busca no existe o ha cambiado de dirección.',
    '404.cta': 'Volver al inicio',
  },

  ca: {
    'nav.home': 'Inici',
    'nav.company': 'Empresa',
    'nav.services': 'Serveis',
    'nav.projects': 'Obres',
    'nav.machinery': 'Maquinària',
    'nav.contact': 'Contacte',
    'nav.allServices': 'Veure tots els serveis',
    'nav.menu': 'Menú',
    'nav.close': 'Tancar',
    'nav.skipToContent': 'Salta al contingut',

    'home.hero.eyebrow': "Constructora d'obra civil · Barcelona",
    'home.hero.title': 'Asfalt i obra civil<br>amb mitjans propis',
    'home.hero.subtitle':
      'Executem directament les obres que contractem: sense intermediaris ni subcontractes. Personal de plantilla, maquinària en propietat i equips de transport propis.',
    'home.hero.cta': 'Sol·licitar pressupost',
    'home.hero.cta2': 'Veure les nostres obres',
    'home.hero.deckHint': 'Arrossega o prem per canviar d’obra',
    'home.hero.scrollCue': 'Explorar obra civil',
    'home.hero.specFleet': 'Equips 5 Tn · 20 Tn · Wirtgen W100',

    'home.value.title': 'Per què treballar amb Asfalcat',
    'home.value.subtitle':
      'Controlem tots els mitjans directament. Per això ens podem comprometre amb els terminis i complir-los.',
    'home.value.1.title': 'Sense subcontractes',
    'home.value.1.text':
      'Realitzem directament les obres que contractem, sempre amb personal de plantilla propi.',
    'home.value.2.title': 'Maquinària pròpia',
    'home.value.2.text':
      'Estenedores, corrons, fresadores, excavadores i camions en propietat. Sense esperes de lloguer.',
    'home.value.3.title': 'Compliment de terminis',
    'home.value.3.text':
      'En controlar tots els mitjans podem assegurar el compliment dels compromisos pactats.',
    'home.value.4.title': 'Equips especialitzats',
    'home.value.4.text':
      "Personal especialitzat per a cadascuna de les àrees de construcció que desenvolupem.",

    'home.services.title': "Àrees d'activitat",
    'home.services.subtitle':
      "Tot tipus d'obres i serveis relacionats amb la construcció i l'obra civil.",
    'home.services.exploreArea': 'Veure especialitat',
    'home.services.interactiveHint': 'Passa el cursor o prem sobre cada especialitat',
    'home.services.machineryBadge': 'Flota en propietat',

    'home.proof.eyebrow': 'Execució tècnica verificada',
    'home.proof.title': 'De la demolició i el fresat a l’acabat final',
    'home.proof.subtitle':
      'Llisca el comparador per observar el salt entre fases d’obra i consulta la distribució real de projectes documentats per especialitat.',
    'home.proof.dragHint': 'Llisca per comparar',
    'home.proof.pair1.label': 'Fresat → Pavimentació',
    'home.proof.pair1.before': 'Fresat profund · Mollet',
    'home.proof.pair1.after': 'Ferm acabat · Sta. Perpètua',
    'home.proof.pair2.label': 'Terres → Pistes de tennis',
    'home.proof.pair2.before': 'Moviment de terres',
    'home.proof.pair2.after': '6 pistes · Sant Sadurní',
    'home.proof.chartEyebrow': 'Obres documentades',
    'home.proof.chartTitle': 'Distribució per especialitat',
    'home.proof.chartSubtitle': '24 obres catalogades a la província de Barcelona i Catalunya',
    'home.proof.chartSeries': 'Obres executades',
    'home.proof.fleetNote': '7 línies de maquinària en propietat · Lloguer amb conductor disponible',

    'home.projects.title': 'Obres realitzades',
    'home.projects.subtitle':
      "Una selecció de projectes executats per a ajuntaments, constructores, indústria i particulars.",
    'home.projects.cta': 'Veure totes les obres',
    'home.projects.inspect': 'Ampliar fitxa',
    'home.projects.similarCta': 'Sol·licitar pressupost similar',

    'home.culture.eyebrow': 'Fita cultural · 2014 · Barcelona',
    'home.culture.cta': 'Conèixer la nostra història',

    'home.clients.title': 'Qui confia en nosaltres',
    'home.clients.text':
      "Els nostres principals clients són els ajuntaments de la província de Barcelona i les empreses constructores d'àmbit nacional i local. També treballem per a la indústria, comunitats de veïns i particulars.",
    'home.clients.1': 'Ajuntaments',
    'home.clients.2': 'Constructores',
    'home.clients.3': 'Indústria',
    'home.clients.4': 'Comunitats i particulars',
    'home.clients.1.sub': 'Vials urbans, fresat, senyalització i esport municipal',
    'home.clients.2.sub': 'Execució directa per a obra pública i edificació',
    'home.clients.3.sub': 'Polígons, molls i aturades nocturnes programades',
    'home.clients.4.sub': 'Accessos, aparcaments comunitaris i finques privades',

    'stats.turf': 'de gespa artificial instal·lada a Pallejà',
    'stats.streets': 'carrers fresats i reasfaltats a Mollet',
    'stats.tennis': "d'instal·lació esportiva a Sant Sadurní",
    'stats.ownMeans': 'mitjans propis, sense subcontractes',

    'cta.title': 'Té una obra en ment?',
    'cta.text':
      'Podem visitar la seva obra i fer un pressupost sense compromís i sense cap cost.',
    'cta.button': 'Demanar pressupost sense compromís',
    'cta.call': 'Trucar ara',

    'company.title': "L'empresa",
    'company.subtitle':
      "Constructora d'obra civil amb base a Santa Perpètua de Mogoda, Barcelona.",
    'company.history.title': 'La nostra història',
    'company.p1':
      "J.J. Asfalcat, S.L. és una empresa constructora d'obra civil ubicada a Barcelona. Realitzem tot tipus d'obres i serveis relacionats amb la construcció.",
    'company.p2':
      'Asfalcat realitza directament les obres que contracta, sense intermediaris ni subcontractes. Sempre amb personal de plantilla, maquinària de propietat i equips de transport propis.',
    'company.p3':
      'En controlar tots els mitjans directament, podem assegurar el compliment dels nostres compromisos amb els clients. Ens agrada complir els terminis i compromisos pactats.',
    'company.p4':
      'Comptem amb personal especialitzat per a cadascuna de les àrees de construcció que desenvolupem.',
    'company.p5':
      'En cas que sigui del seu interès, podem visitar la seva obra i fer un pressupost sense compromís i sense cap cost.',
    'company.culture.title': 'Col·laboració amb la Fundació Miró',
    'company.culture.text':
      "Col·laboració amb l'escultor i pintor italià Luigi Stoisa en el fos de l'asfalt per crear la seva escultura, exposada en una exposició temporal de la Fundació Joan Miró. Any 2014.",

    'services.title': 'Serveis',
    'services.subtitle':
      "Cinc àrees d'activitat que cobreixen el cicle complet de l'obra civil i la pavimentació.",
    'services.inArea': "Serveis d'aquesta àrea",
    'services.related': 'Altres serveis',
    'services.gallery': 'Galeria de treballs',
    'services.highlights': 'Obres destacades',
    'services.backToServices': 'Tots els serveis',

    'projects.title': 'Obres realitzades',
    'projects.subtitle':
      'Projectes executats a tota la província de Barcelona i Catalunya.',
    'projects.filterAll': 'Totes',
    'projects.location': 'Ubicació',
    'projects.noResults': "No hi ha obres en aquesta categoria.",

    'machinery.title': 'Equips i maquinària',
    'machinery.subtitle':
      'Parc de maquinària en propietat. També oferim servei de lloguer amb conductor.',
    'machinery.includes': 'Inclou',
    'machinery.rental.title': 'Lloguer de maquinària amb conductor',
    'machinery.rental.text':
      'Oferim els nostres serveis de lloguer de fresadores i escombradores amb conductor. Consulti’ns disponibilitat i tarifes.',

    'contact.title': 'Contacte',
    'contact.subtitle':
      'Podem visitar la seva obra i fer un pressupost sense compromís i sense cap cost.',
    'contact.address': 'Adreça',
    'contact.phone': 'Telèfon',
    'contact.email': 'Correu electrònic',
    'contact.people': 'Persones de contacte',
    'contact.form.title': 'Sol·licitar pressupost',
    'contact.form.name': 'Nom i cognoms',
    'contact.form.email': 'Correu electrònic',
    'contact.form.phone': 'Telèfon',
    'contact.form.service': "Servei d'interès",
    'contact.form.servicePlaceholder': 'Seleccioni un servei',
    'contact.form.message': 'Expliqui’ns la seva obra',
    'contact.form.messagePlaceholder':
      'Ubicació, superfície aproximada, terminis previstos…',
    'contact.form.privacy':
      'He llegit i accepto la política de privacitat i el tractament de les meves dades.',
    'contact.form.submit': 'Enviar sol·licitud',
    'contact.form.required': 'Camp obligatori',
    'contact.map': 'Com arribar-hi',

    'footer.tagline':
      "Constructora d'obra civil. Asfalt, pavimentació i obra pública amb mitjans propis des de Barcelona.",
    'footer.services': 'Serveis',
    'footer.company': 'Empresa',
    'footer.contact': 'Contacte',
    'footer.follow': 'Segueixi’ns',
    'footer.rights': 'Tots els drets reservats.',
    'footer.legal': 'Avís legal',
    'footer.privacy': 'Política de privacitat',
    'footer.cookies': 'Política de galetes',

    '404.title': 'Pàgina no trobada',
    '404.text': 'La pàgina que busca no existeix o ha canviat de adreça.',
    '404.cta': "Tornar a l'inici",
  },

  en: {
    'nav.home': 'Home',
    'nav.company': 'Company',
    'nav.services': 'Services',
    'nav.projects': 'Projects',
    'nav.machinery': 'Machinery',
    'nav.contact': 'Contact',
    'nav.allServices': 'View all services',
    'nav.menu': 'Menu',
    'nav.close': 'Close',
    'nav.skipToContent': 'Skip to content',

    'home.hero.eyebrow': 'Civil engineering contractor · Barcelona',
    'home.hero.title': 'Asphalt and civil works<br>with our own resources',
    'home.hero.subtitle':
      'We carry out the works we contract directly — no middlemen, no subcontractors. In-house staff, owned machinery and our own transport fleet.',
    'home.hero.cta': 'Request a quote',
    'home.hero.cta2': 'See our work',
    'home.hero.deckHint': 'Drag or click to cycle field projects',
    'home.hero.scrollCue': 'Explore civil works',
    'home.hero.specFleet': '5 t & 20 t crews · Wirtgen W100',

    'home.value.title': 'Why work with Asfalcat',
    'home.value.subtitle':
      'We control every resource directly. That is why we can commit to deadlines and meet them.',
    'home.value.1.title': 'No subcontractors',
    'home.value.1.text':
      'We carry out the works we contract directly, always with our own in-house staff.',
    'home.value.2.title': 'Owned machinery',
    'home.value.2.text':
      'Pavers, rollers, milling machines, excavators and trucks we own. No waiting on rentals.',
    'home.value.3.title': 'On-time delivery',
    'home.value.3.text':
      'Because we control every resource, we can guarantee the commitments we agree to.',
    'home.value.4.title': 'Specialist crews',
    'home.value.4.text':
      'Specialised personnel for each of the construction areas we operate in.',

    'home.services.title': 'Areas of activity',
    'home.services.subtitle':
      'All kinds of works and services related to construction and civil engineering.',
    'home.services.exploreArea': 'Explore discipline',
    'home.services.interactiveHint': 'Hover or click each discipline to expand',
    'home.services.machineryBadge': 'Owned fleet',

    'home.proof.eyebrow': 'Verified field execution',
    'home.proof.title': 'From deep milling and earthworks to final surface',
    'home.proof.subtitle':
      'Drag the comparison slider to inspect civil-engineering phases and explore the real breakdown of documented projects by discipline.',
    'home.proof.dragHint': 'Drag to compare',
    'home.proof.pair1.label': 'Milling → Paving',
    'home.proof.pair1.before': 'Deep milling · Mollet',
    'home.proof.pair1.after': 'Finished asphalt · Sta. Perpètua',
    'home.proof.pair2.label': 'Earthworks → Tennis courts',
    'home.proof.pair2.before': 'Bulk earthworks',
    'home.proof.pair2.after': '6 courts · Sant Sadurní',
    'home.proof.chartEyebrow': 'Documented works',
    'home.proof.chartTitle': 'Projects by discipline',
    'home.proof.chartSubtitle': '24 catalogued projects across Barcelona province and Catalonia',
    'home.proof.chartSeries': 'Completed works',
    'home.proof.fleetNote': '7 owned machinery lines · Operated plant hire available',

    'home.projects.title': 'Completed projects',
    'home.projects.subtitle':
      'A selection of projects delivered for local councils, contractors, industry and private clients.',
    'home.projects.cta': 'View all projects',
    'home.projects.inspect': 'Inspect project',
    'home.projects.similarCta': 'Request a similar quote',

    'home.culture.eyebrow': 'Cultural milestone · 2014 · Barcelona',
    'home.culture.cta': 'Read our story',

    'home.clients.title': 'Who trusts us',
    'home.clients.text':
      'Our main clients are the local councils of the province of Barcelona and construction companies operating nationally and locally. We also work for industry, residents’ associations and private clients.',
    'home.clients.1': 'Local councils',
    'home.clients.2': 'Contractors',
    'home.clients.3': 'Industry',
    'home.clients.4': 'Associations & private clients',
    'home.clients.1.sub': 'Urban streets, milling, road marking & municipal sports',
    'home.clients.2.sub': 'Direct execution for public works and construction',
    'home.clients.3.sub': 'Industrial estates, yards & overnight planned shutdowns',
    'home.clients.4.sub': 'Access roads, communal car parks & private estates',

    'stats.turf': 'of artificial turf installed in Pallejà',
    'stats.streets': 'streets milled and resurfaced in Mollet',
    'stats.tennis': 'sports facility built in Sant Sadurní',
    'stats.ownMeans': 'own resources, no subcontracting',

    'cta.title': 'Have a project in mind?',
    'cta.text':
      'We can visit your site and prepare a quote with no obligation and at no cost.',
    'cta.button': 'Request a free quote',
    'cta.call': 'Call now',

    'company.title': 'The company',
    'company.subtitle':
      'Civil engineering contractor based in Santa Perpètua de Mogoda, Barcelona.',
    'company.history.title': 'Our history',
    'company.p1':
      'J.J. Asfalcat, S.L. is a civil engineering construction company based in Barcelona. We carry out all kinds of works and services related to construction.',
    'company.p2':
      'Asfalcat carries out the works it contracts directly, with no middlemen or subcontractors. Always with in-house staff, owned machinery and our own transport equipment.',
    'company.p3':
      'By controlling every resource directly, we can guarantee that we meet our commitments to our clients. We take pride in meeting agreed deadlines.',
    'company.p4':
      'We have specialised personnel for each of the construction areas we operate in.',
    'company.p5':
      'If it is of interest to you, we can visit your site and prepare a quote with no obligation and at no cost.',
    'company.culture.title': 'Collaboration with Fundació Miró',
    'company.culture.text':
      'Collaboration with the Italian sculptor and painter Luigi Stoisa, melting asphalt to create his sculpture, shown in a temporary exhibition at the Fundació Joan Miró. Year 2014.',

    'services.title': 'Services',
    'services.subtitle':
      'Five areas of activity covering the full cycle of civil works and paving.',
    'services.inArea': 'Services in this area',
    'services.related': 'Other services',
    'services.gallery': 'Project gallery',
    'services.highlights': 'Selected works',
    'services.backToServices': 'All services',

    'projects.title': 'Completed projects',
    'projects.subtitle':
      'Projects delivered across the province of Barcelona and Catalonia.',
    'projects.filterAll': 'All',
    'projects.location': 'Location',
    'projects.noResults': 'No projects in this category.',

    'machinery.title': 'Equipment and machinery',
    'machinery.subtitle':
      'Machinery fleet we own. We also offer operated plant hire.',
    'machinery.includes': 'Includes',
    'machinery.rental.title': 'Operated plant hire',
    'machinery.rental.text':
      'We offer milling machines and sweepers for hire with an operator. Contact us for availability and rates.',

    'contact.title': 'Contact',
    'contact.subtitle':
      'We can visit your site and prepare a quote with no obligation and at no cost.',
    'contact.address': 'Address',
    'contact.phone': 'Phone',
    'contact.email': 'Email',
    'contact.people': 'Contact people',
    'contact.form.title': 'Request a quote',
    'contact.form.name': 'Full name',
    'contact.form.email': 'Email',
    'contact.form.phone': 'Phone',
    'contact.form.service': 'Service of interest',
    'contact.form.servicePlaceholder': 'Select a service',
    'contact.form.message': 'Tell us about your project',
    'contact.form.messagePlaceholder':
      'Location, approximate area, expected timeline…',
    'contact.form.privacy':
      'I have read and accept the privacy policy and the processing of my data.',
    'contact.form.submit': 'Send request',
    'contact.form.required': 'Required field',
    'contact.map': 'How to find us',

    'footer.tagline':
      'Civil engineering contractor. Asphalt, paving and public works with our own resources, from Barcelona.',
    'footer.services': 'Services',
    'footer.company': 'Company',
    'footer.contact': 'Contact',
    'footer.follow': 'Follow us',
    'footer.rights': 'All rights reserved.',
    'footer.legal': 'Legal notice',
    'footer.privacy': 'Privacy policy',
    'footer.cookies': 'Cookie policy',

    '404.title': 'Page not found',
    '404.text': 'The page you are looking for does not exist or has moved.',
    '404.cta': 'Back to home',
  },
} as const;

export type UIKey = keyof (typeof ui)['es'];

/** Devuelve una función de traducción para el idioma dado. */
export function useTranslations(lang: Lang) {
  return function t(key: UIKey): string {
    return (ui[lang] as Record<string, string>)[key] ?? (ui.es as Record<string, string>)[key];
  };
}
