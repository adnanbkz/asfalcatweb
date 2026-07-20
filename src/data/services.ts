import type { Lang } from '../i18n/config';

type L10n = Record<Lang, string>;
type L10nList = Record<Lang, string[]>;

export interface Area {
  id: string;
  title: L10n;
  summary: L10n;
  /** Nombre del icono en components/Icon.astro */
  icon: string;
  cover: string;
}

export interface Service {
  slug: string;
  area: string;
  title: L10n;
  summary: L10n;
  /** Párrafos del cuerpo. */
  body: L10nList;
  /** Puntos destacados opcionales. */
  bullets?: L10nList;
  images: string[];
  cover: string;
}

export const areas: Area[] = [
  {
    id: 'pavimentacion',
    icon: 'road',
    cover: 'sta-perpetua-pol-ind-can-bernades',
    title: {
      es: 'Pavimentación y asfalto',
      ca: 'Pavimentació i asfalt',
      en: 'Paving and asphalt',
    },
    summary: {
      es: 'Extendido de mezclas bituminosas, fresado, asfaltos coloreados, resinas y reparación por infrarrojos. De la calle municipal al polígono industrial.',
      ca: 'Estesa de mescles bituminoses, fresat, asfalts acolorits, resines i reparació per infrarojos. Del carrer municipal al polígon industrial.',
      en: 'Bituminous mix laying, milling, coloured asphalt, resins and infrared repair. From municipal streets to industrial estates.',
    },
  },
  {
    id: 'obra-civil',
    icon: 'building',
    cover: 'amuros-st-sadurni2',
    title: {
      es: 'Obra civil',
      ca: 'Obra civil',
      en: 'Civil works',
    },
    summary: {
      es: 'Hormigón estructural y muros, colectores y saneamiento, derribos y estructuras de madera. Ejecución completa con equipos propios.',
      ca: 'Formigó estructural i murs, col·lectors i sanejament, enderrocs i estructures de fusta. Execució completa amb equips propis.',
      en: 'Structural concrete and walls, sewers and drainage, demolition and timber structures. Full delivery with our own crews.',
    },
  },
  {
    id: 'movimiento-tierras',
    icon: 'excavator',
    cover: 'st-fruitos-tierras-3',
    title: {
      es: 'Movimiento de tierras',
      ca: 'Moviment de terres',
      en: 'Earthworks',
    },
    summary: {
      es: 'Excavación, rebajes, rellenos, zanjas, nivelación y compactación. Deforestación y limpieza de parcelas.',
      ca: 'Excavació, rebaixos, rebliments, rases, anivellació i compactació. Desforestació i neteja de parcel·les.',
      en: 'Excavation, cut and fill, trenching, levelling and compaction. Land clearing and plot cleaning.',
    },
  },
  {
    id: 'senalizacion',
    icon: 'sign',
    cover: 'dscn2945',
    title: {
      es: 'Señalización y seguridad vial',
      ca: 'Senyalització i seguretat viària',
      en: 'Road marking and safety',
    },
    summary: {
      es: 'Pintura vial de doble componente y acrílica, bandas sonoras reductoras de velocidad y montaje de barrera metálica de seguridad.',
      ca: 'Pintura viària de doble component i acrílica, bandes sonores reductores de velocitat i muntatge de barrera metàl·lica de seguretat.',
      en: 'Two-component and acrylic road marking, rumble strips and steel safety barrier installation.',
    },
  },
  {
    id: 'deportivos',
    icon: 'sports',
    cover: 'macanet-de-la-selva-tenis-2',
    title: {
      es: 'Instalaciones deportivas',
      ca: 'Instal·lacions esportives',
      en: 'Sports facilities',
    },
    summary: {
      es: 'Pistas de tenis, campos de fútbol con césped artificial y pavimentos deportivos. Proyecto completo, de la excavación al cerramiento.',
      ca: 'Pistes de tennis, camps de futbol amb gespa artificial i paviments esportius. Projecte complet, de l’excavació al tancament.',
      en: 'Tennis courts, artificial-turf football pitches and sports surfaces. Full projects, from excavation to fencing.',
    },
  },
];

export const services: Service[] = [
  // ─────────────────────────── PAVIMENTACIÓN ───────────────────────────
  {
    slug: 'asfalto',
    area: 'pavimentacion',
    cover: 'sta-perpetua-pol-ind-can-bernades',
    title: { es: 'Asfalto', ca: 'Asfalt', en: 'Asphalt' },
    summary: {
      es: 'Extendido de mezclas bituminosas en calles, viales, aparcamientos, polígonos y accesos, con equipo compacto o convencional según la obra.',
      ca: 'Estesa de mescles bituminoses en carrers, vials, aparcaments, polígons i accessos, amb equip compacte o convencional segons l’obra.',
      en: 'Bituminous mix laying on streets, roads, car parks, industrial estates and access roads, with compact or conventional plant as the job requires.',
    },
    body: {
      es: [
        'El asfalto es nuestra actividad principal. Disponemos de dos equipos completos de extendido —uno compacto de 5 Tn para espacios reducidos y uno convencional de 20 Tn para grandes superficies— lo que nos permite abordar desde la reparación puntual de un vial hasta el asfaltado íntegro de un polígono industrial.',
        'Trabajamos habitualmente para ayuntamientos de la provincia de Barcelona, constructoras de ámbito nacional y local, industria, comunidades de vecinos y particulares. Ejecutamos la obra con personal de plantilla y maquinaria propia, lo que nos permite comprometernos con plazos ajustados, incluidos trabajos nocturnos y paros de producción programados.',
      ],
      ca: [
        'L’asfalt és la nostra activitat principal. Disposem de dos equips complets d’estesa —un de compacte de 5 Tn per a espais reduïts i un de convencional de 20 Tn per a grans superfícies— cosa que ens permet abordar des de la reparació puntual d’un vial fins a l’asfaltatge íntegre d’un polígon industrial.',
        'Treballem habitualment per a ajuntaments de la província de Barcelona, constructores d’àmbit nacional i local, indústria, comunitats de veïns i particulars. Executem l’obra amb personal de plantilla i maquinària pròpia, la qual cosa ens permet comprometre’ns amb terminis ajustats, incloent-hi treballs nocturns i aturades de producció programades.',
      ],
      en: [
        'Asphalt is our core activity. We run two complete laying crews — a 5 t compact set for confined spaces and a 20 t conventional set for large areas — which lets us handle anything from a single road repair to surfacing an entire industrial estate.',
        'We work regularly for local councils across the province of Barcelona, national and local contractors, industry, residents’ associations and private clients. We deliver with in-house staff and owned machinery, which allows us to commit to tight schedules, including night work and planned production shutdowns.',
      ],
    },
    bullets: {
      es: [
        'Reparación del acceso a la estación de Renfe en Rubí, en colaboración con Excavaciones Cristóbal Rodríguez',
        'Canal Olímpic de Castelldefels: reposición de un tramo levantado por raíces de pino',
        'Estación de valorización de residuos de Els Hostalets de Pierola, ejecutada en un paro nocturno de 8 h',
        'Aparcamiento de Cehisa en Caldes de Montbui, con mejora del drenaje de aguas pluviales',
        'Accesos de RTVE en Sant Just Desvern, junto a Excavaciones Sánchez, S.L.',
        'Aparcamiento del Parador de Turismo de Cardona',
        'Área de descanso y aparcamiento de camiones de la AP-7, salida Santa Perpètua de Mogoda',
        'Camino de la Bleda a Sant Martí Sarroca, 5 km de longitud total',
        'Colònia Güell: reasfaltado de una calle en un espacio modernista de 120 años',
      ],
      ca: [
        'Reparació de l’accés a l’estació de Renfe a Rubí, en col·laboració amb Excavacions Cristóbal Rodríguez',
        'Canal Olímpic de Castelldefels: reposició d’un tram aixecat per arrels de pi',
        'Estació de valorització de residus dels Hostalets de Pierola, executada en una aturada nocturna de 8 h',
        'Aparcament de Cehisa a Caldes de Montbui, amb millora del drenatge d’aigües pluvials',
        'Accessos de RTVE a Sant Just Desvern, juntament amb Excavacions Sánchez, S.L.',
        'Aparcament del Parador de Turisme de Cardona',
        'Àrea de descans i aparcament de camions de l’AP-7, sortida Santa Perpètua de Mogoda',
        'Camí de la Bleda a Sant Martí Sarroca, 5 km de longitud total',
        'Colònia Güell: reasfaltatge d’un carrer en un espai modernista de 120 anys',
      ],
      en: [
        'Repair of the Renfe station access in Rubí, with Excavaciones Cristóbal Rodríguez',
        'Canal Olímpic in Castelldefels: replacement of a section lifted by pine roots',
        'Waste recovery plant in Els Hostalets de Pierola, delivered in an 8-hour night shutdown',
        'Cehisa car park in Caldes de Montbui, including improved stormwater drainage',
        'RTVE access roads in Sant Just Desvern, alongside Excavaciones Sánchez, S.L.',
        'Car park of the Parador de Turismo in Cardona',
        'AP-7 rest area and truck park, Santa Perpètua de Mogoda exit',
        'Bleda road to Sant Martí Sarroca, 5 km total length',
        'Colònia Güell: resurfacing of a street in a 120-year-old modernista site',
      ],
    },
    images: [
      'sta-perpetua-pol-ind-can-bernades',
      'rubi-compacto-peque-1',
      'castelldefels-canal-olimpic-2',
      'castelldefels-canal-olimpic-3',
      'castelldefels-canal-olimpic',
      'hostalets-planta-valorizacion-1',
      'hostalets-planta-valorizacion-3',
      'hostalets-planta-valorizacion-4',
      'caldes-de-montbui-cehisa-1',
      'caldes-de-montbui-cehisa-2',
      'sant-cugat-del-v-tv3',
      'apistaaeromodelimo',
      'apista-aeromodelismo-st-cugat',
      'aparador-de-cardona',
      'palleja-fontpineda',
      'les-franqueses-pol-ind',
      'st-boi-colonia-guell',
      'santa-perpetua-parking-ap7',
      'aasfltorampa',
      'st-marti-sarroca',
      'castellbisbal-pol-ind-st-francesc',
      'carril-bici-sant-just-desvern',
      'asfalt-172',
    ],
  },
  {
    slug: 'asfaltos-coloreados',
    area: 'pavimentacion',
    cover: 'eslurryhostalets',
    title: {
      es: 'Asfaltos coloreados',
      ca: 'Asfalts acolorits',
      en: 'Coloured asphalt',
    },
    summary: {
      es: 'Pavimento de rodadura con acabado estético: color en masa mediante colorantes en fabricación, o capa de color aplicada en superficie.',
      ca: 'Paviment de rodadura amb acabat estètic: color en massa mitjançant colorants en fabricació, o capa de color aplicada en superfície.',
      en: 'Running surfaces with a decorative finish: colour through the mix, or a coloured layer applied on top.',
    },
    body: {
      es: [
        'Los asfaltos coloreados, además de ser un soporte óptimo para la rodadura de vehículos y los aparcamientos, tienen un plus añadido: son muy estéticos y decorativos. Los podemos conseguir de dos formas diferentes, con color en masa o aplicando una capa de color en superficie.',
        'En el color en masa añadimos los colorantes en el momento de la fabricación, tiñendo la totalidad del asfalto hasta conseguir el color deseado. Es la solución más duradera, ya que el color no depende de una capa superficial sujeta al desgaste.',
        'La segunda vía consiste en aplicar resinas sobre una superficie de asfalto existente hasta tapar sus huecos y, posteriormente, una pintura acrílica en base agua. Es una solución idónea para renovar plazas y espacios urbanos sin rehacer el firme.',
      ],
      ca: [
        'Els asfalts acolorits, a més de ser un suport òptim per a la rodadura de vehicles i els aparcaments, tenen un plus afegit: són molt estètics i decoratius. Els podem aconseguir de dues maneres diferents, amb color en massa o aplicant una capa de color en superfície.',
        'En el color en massa afegim els colorants en el moment de la fabricació, tenyint la totalitat de l’asfalt fins a aconseguir el color desitjat. És la solució més duradora, ja que el color no depèn d’una capa superficial subjecta al desgast.',
        'La segona via consisteix a aplicar resines sobre una superfície d’asfalt existent fins a tapar-ne els buits i, posteriorment, una pintura acrílica en base aigua. És una solució idònia per renovar places i espais urbans sense refer el ferm.',
      ],
      en: [
        'Beyond being an excellent running surface for vehicles and car parks, coloured asphalt adds something extra: it is highly decorative. We can achieve it in two different ways — colour through the mix, or a coloured layer applied on the surface.',
        'With through-colour, pigments are added during manufacture, tinting the entire asphalt to the desired shade. This is the most durable option, since the colour does not depend on a wearing surface layer.',
        'The second route applies resins over an existing asphalt surface until its voids are sealed, followed by a water-based acrylic paint. It is ideal for renewing squares and urban spaces without rebuilding the pavement.',
      ],
    },
    bullets: {
      es: [
        'Asfalto coloreado ocre en Sant Just Desvern (color en masa)',
        'Asfalto coloreado rojo en Martorell (color en masa)',
        'Aplicación de resina y pintura acrílica en Barcelona',
        'Plaza céntrica de Els Hostalets de Pierola con resina roja sobre asfalto',
      ],
      ca: [
        'Asfalt acolorit ocre a Sant Just Desvern (color en massa)',
        'Asfalt acolorit vermell a Martorell (color en massa)',
        'Aplicació de resina i pintura acrílica a Barcelona',
        'Plaça cèntrica dels Hostalets de Pierola amb resina vermella sobre asfalt',
      ],
      en: [
        'Ochre coloured asphalt in Sant Just Desvern (through-colour)',
        'Red coloured asphalt in Martorell (through-colour)',
        'Resin and acrylic paint application in Barcelona',
        'Central square in Els Hostalets de Pierola with red resin over asphalt',
      ],
    },
    images: [
      'eslurryhostalets',
      'st-just-desvern-ocre-2',
      'st-just-desvern-rojo',
      'bcn-slurry-3-1',
      'bcn-slurry-3',
    ],
  },
  {
    slug: 'fresado',
    area: 'pavimentacion',
    cover: 'mollet-del-valles-fresado-asfalto-2',
    title: { es: 'Fresado', ca: 'Fresat', en: 'Milling' },
    summary: {
      es: 'Fresado de asfalto, hormigón, zahorras y tierras. Hasta 30 cm de profundidad en una sola pasada. Alquiler con conductor disponible.',
      ca: 'Fresat d’asfalt, formigó, tot-u i terres. Fins a 30 cm de profunditat en una sola passada. Lloguer amb conductor disponible.',
      en: 'Milling of asphalt, concrete, aggregate base and soil. Up to 30 cm depth in a single pass. Operated hire available.',
    },
    body: {
      es: [
        'Disponemos de fresadoras de asfalto de 1 m y 0,50 m de ancho de fresado. Nuestras fresadoras de alta profundidad son ideales para rebajar pavimentos de asfalto, hormigón, zahorras y tierras: pueden rebajar hasta 30 cm de una sola pasada, y el material fresado se carga sobre camión bañera mediante cinta transportadora.',
        'El fresado previo garantiza que, tras el reasfaltado, las entregas queden al mismo nivel que los elementos que delimitan la superficie a pavimentar —rigolas, tapas y bordillos— evitando resaltos y acumulaciones de agua.',
        'Ofrecemos también nuestros servicios de alquiler de fresadoras y barredoras con conductor.',
      ],
      ca: [
        'Disposem de fresadores d’asfalt d’1 m i 0,50 m d’amplada de fresat. Les nostres fresadores d’alta profunditat són ideals per rebaixar paviments d’asfalt, formigó, tot-u i terres: poden rebaixar fins a 30 cm d’una sola passada, i el material fresat es carrega sobre camió banyera mitjançant cinta transportadora.',
        'El fresat previ garanteix que, després del reasfaltatge, els lliuraments quedin al mateix nivell que els elements que delimiten la superfície a pavimentar —rigoles, tapes i vorades— evitant ressalts i acumulacions d’aigua.',
        'Oferim també els nostres serveis de lloguer de fresadores i escombradores amb conductor.',
      ],
      en: [
        'We operate asphalt milling machines with 1 m and 0.50 m cutting widths. Our deep-cut millers are ideal for lowering asphalt, concrete, aggregate base and soil: they remove up to 30 cm in a single pass, and the milled material is loaded onto a tipper truck by conveyor.',
        'Milling beforehand ensures that, after resurfacing, the new surface finishes flush with the elements bounding it — gutters, covers and kerbs — avoiding lips and standing water.',
        'We also offer milling machines and sweepers for hire with an operator.',
      ],
    },
    bullets: {
      es: [
        'Campaña de fresado y reasfaltado de 25 calles en Mollet del Vallès (2015), en colaboración con AMSA',
        'Fresado de pavimento en Santa Perpètua de Mogoda',
        'Dos anchos de fresado disponibles: 1 m y 0,50 m',
      ],
      ca: [
        'Campanya de fresat i reasfaltatge de 25 carrers a Mollet del Vallès (2015), en col·laboració amb AMSA',
        'Fresat de paviment a Santa Perpètua de Mogoda',
        'Dues amplades de fresat disponibles: 1 m i 0,50 m',
      ],
      en: [
        'Milling and resurfacing campaign across 25 streets in Mollet del Vallès (2015), with AMSA',
        'Pavement milling in Santa Perpètua de Mogoda',
        'Two cutting widths available: 1 m and 0.50 m',
      ],
    },
    images: [
      'mollet-del-valles-fresado-asfalto-2',
      'mollet-del-valles-fresado-asfalto-1',
      'mollet-del-valles-fresado-asfalto-3',
      'mollet-del-valles-fresado-asfalto-4',
    ],
  },
  {
    slug: 'infrarrojos',
    area: 'pavimentacion',
    cover: 'infrarrojos-para-asfalto',
    title: { es: 'Infrarrojos', ca: 'Infrarojos', en: 'Infrared repair' },
    summary: {
      es: 'Reparación de parches reciclando el asfalto existente, corrección de entregas mal ejecutadas y ejecución de asfaltos impresos.',
      ca: 'Reparació de pedaços reciclant l’asfalt existent, correcció de lliuraments mal executats i execució d’asfalts impresos.',
      en: 'Patch repair by recycling the existing asphalt, correction of poorly finished joints and stamped asphalt.',
    },
    body: {
      es: [
        'Disponemos de equipos de infrarrojos para calentar el asfalto in situ. Este sistema es muy útil para reparar parches reciclando el asfalto existente, reparar entregas de asfalto mal ejecutadas y para realizar asfaltos impresos.',
        'Al reutilizar el material ya presente en el firme, la reparación no genera juntas frías ni residuo, y la intervención se resuelve en un plazo muy corto: una ventaja evidente en calles con tráfico o en accesos que no pueden permanecer cortados.',
      ],
      ca: [
        'Disposem d’equips d’infrarojos per escalfar l’asfalt in situ. Aquest sistema és molt útil per reparar pedaços reciclant l’asfalt existent, reparar lliuraments d’asfalt mal executats i per fer asfalts impresos.',
        'En reutilitzar el material ja present al ferm, la reparació no genera juntes fredes ni residu, i la intervenció es resol en un termini molt curt: un avantatge evident en carrers amb trànsit o en accessos que no poden romandre tallats.',
      ],
      en: [
        'We have infrared equipment to heat asphalt in place. The system is very effective for repairing patches by recycling the existing asphalt, fixing poorly executed joints, and producing stamped asphalt.',
        'By reusing the material already in the pavement, the repair creates no cold joints and no waste, and the work is completed very quickly — a clear advantage on trafficked streets or accesses that cannot stay closed.',
      ],
    },
    images: ['infrarrojos-para-asfalto'],
  },
  {
    slug: 'resinas',
    area: 'pavimentacion',
    cover: 'bcn-slurry-4',
    title: { es: 'Resinas', ca: 'Resines', en: 'Resins' },
    summary: {
      es: 'Resinas bituminosas y sintéticas para transformar pavimentos existentes y para recuperar la capacidad antideslizante del firme.',
      ca: 'Resines bituminoses i sintètiques per transformar paviments existents i per recuperar la capacitat antilliscant del ferm.',
      en: 'Bituminous and synthetic resins to transform existing surfaces and restore skid resistance.',
    },
    body: {
      es: [
        'Con resinas hemos reconvertido viejos aparcamientos de asfalto en plazas llenas de vida y color, mediante un proceso de cuatro pasos: aplicación de una resina bituminosa sobre toda la superficie; aplicación de una resina sintética sobre ella para dar textura y color al pavimento; sellado con una pintura acrílica en base agua; y decoración del espacio según el diseño escogido.',
        'También trabajamos con Rhynophalt, un producto para el mantenimiento de firmes. A petición del Ajuntament de la Torre de Claramunt realizamos pruebas en dos curvas donde el asfalto había perdido capacidad antideslizante, generando una microtextura que mejoró esta capacidad. El Ayuntamiento quedó muy satisfecho con el resultado.',
      ],
      ca: [
        'Amb resines hem reconvertit vells aparcaments d’asfalt en places plenes de vida i color, mitjançant un procés de quatre passos: aplicació d’una resina bituminosa sobre tota la superfície; aplicació d’una resina sintètica al damunt per donar textura i color al paviment; segellat amb una pintura acrílica en base aigua; i decoració de l’espai segons el disseny escollit.',
        'També treballem amb Rhynophalt, un producte per al manteniment de ferms. A petició de l’Ajuntament de la Torre de Claramunt vam fer proves en dues corbes on l’asfalt havia perdut capacitat antilliscant, generant una microtextura que va millorar aquesta capacitat. L’Ajuntament va quedar molt satisfet amb el resultat.',
      ],
      en: [
        'Using resins we have turned tired asphalt car parks into squares full of life and colour, through a four-step process: a bituminous resin applied across the whole surface; a synthetic resin over it to give the pavement texture and colour; sealing with a water-based acrylic paint; and decorating the space to the chosen design.',
        'We also work with Rhynophalt, a pavement maintenance product. At the request of the Ajuntament de la Torre de Claramunt we ran trials on two bends where the asphalt had lost skid resistance, creating a microtexture that restored it. The council was very satisfied with the result.',
      ],
    },
    bullets: {
      es: [
        'Paso 1 — Resina bituminosa sobre toda la superficie',
        'Paso 2 — Resina sintética para aportar textura y color',
        'Paso 3 — Sellado con pintura acrílica en base agua',
        'Paso 4 — Decoración del espacio según diseño',
      ],
      ca: [
        'Pas 1 — Resina bituminosa sobre tota la superfície',
        'Pas 2 — Resina sintètica per aportar textura i color',
        'Pas 3 — Segellat amb pintura acrílica en base aigua',
        'Pas 4 — Decoració de l’espai segons disseny',
      ],
      en: [
        'Step 1 — Bituminous resin across the whole surface',
        'Step 2 — Synthetic resin for texture and colour',
        'Step 3 — Sealing with water-based acrylic paint',
        'Step 4 — Decorating the space to the chosen design',
      ],
    },
    images: [
      'bcn-slurry-4',
      'bcn-slurry-2-1',
      'bcn-slurry-2',
      'bcn-slurry-5',
      'la-torre-claramunt-rhynophalt-1',
      'la-torre-clarament-rhynophalt-2',
    ],
  },

  // ───────────────────────────── OBRA CIVIL ─────────────────────────────
  {
    slug: 'hormigon',
    area: 'obra-civil',
    cover: 'amuros-st-sadurni2',
    title: { es: 'Hormigón', ca: 'Formigó', en: 'Concrete' },
    summary: {
      es: 'Soleras, muros de contención y perimetrales con encofrado de placa, escaleras de hormigón visto, rejas corta-aguas y obra de urbanización.',
      ca: 'Soleres, murs de contenció i perimetrals amb encofrat de placa, escales de formigó vist, reixes tallaaigües i obra d’urbanització.',
      en: 'Slabs, retaining and perimeter walls with panel formwork, exposed concrete stairs, drainage channels and urban works.',
    },
    body: {
      es: [
        'Ejecutamos todo tipo de trabajos de hormigón: soleras, muros de contención y perimetrales mediante encofrados de placa, escaleras de hormigón visto y elementos de drenaje superficial.',
        'En Sant Sadurní d’Anoia construimos las escaleras de hormigón visto de acceso a las pistas de tenis, así como todos los muros perimetrales de la instalación. En la cava UCSA de la misma localidad pavimentamos los accesos combinando asfalto y varios pavimentos de hormigón, e instalamos una reja corta-aguas de 40 ml.',
        'Para el Ajuntament d’Abrera construimos 50 huertos urbanos y 6 huertos adaptados para personas con movilidad reducida, incluyendo la solera de hormigón del conjunto.',
      ],
      ca: [
        'Executem tot tipus de treballs de formigó: soleres, murs de contenció i perimetrals mitjançant encofrats de placa, escales de formigó vist i elements de drenatge superficial.',
        'A Sant Sadurní d’Anoia vam construir les escales de formigó vist d’accés a les pistes de tennis, així com tots els murs perimetrals de la instal·lació. A la cava UCSA de la mateixa localitat vam pavimentar els accessos combinant asfalt i diversos paviments de formigó, i vam instal·lar una reixa tallaaigües de 40 ml.',
        'Per a l’Ajuntament d’Abrera vam construir 50 horts urbans i 6 horts adaptats per a persones amb mobilitat reduïda, incloent-hi la solera de formigó del conjunt.',
      ],
      en: [
        'We carry out all types of concrete work: slabs, retaining and perimeter walls using panel formwork, exposed concrete stairs and surface drainage elements.',
        'In Sant Sadurní d’Anoia we built the exposed concrete stairs giving access to the tennis courts, along with all the perimeter walls of the facility. At the UCSA winery in the same town we paved the accesses combining asphalt with several concrete surfaces, and installed a 40 m drainage channel.',
        'For the Ajuntament d’Abrera we built 50 urban allotments and 6 adapted allotments for people with reduced mobility, including the concrete slab for the whole scheme.',
      ],
    },
    bullets: {
      es: [
        'Escaleras de hormigón visto y muros perimetrales, Sant Sadurní d’Anoia',
        '50 huertos urbanos y 6 huertos adaptados en Abrera',
        'Reja corta-aguas de 40 ml en la cava UCSA, Sant Sadurní d’Anoia',
        'Patio de maniobras con lavadero, separador de hidrocarburos e iluminación en Les Franqueses del Vallès',
      ],
      ca: [
        'Escales de formigó vist i murs perimetrals, Sant Sadurní d’Anoia',
        '50 horts urbans i 6 horts adaptats a Abrera',
        'Reixa tallaaigües de 40 ml a la cava UCSA, Sant Sadurní d’Anoia',
        'Pati de maniobres amb rentador, separador d’hidrocarburs i il·luminació a Les Franqueses del Vallès',
      ],
      en: [
        'Exposed concrete stairs and perimeter walls, Sant Sadurní d’Anoia',
        '50 urban allotments and 6 adapted allotments in Abrera',
        '40 m drainage channel at the UCSA winery, Sant Sadurní d’Anoia',
        'Manoeuvring yard with wash bay, hydrocarbon separator and lighting in Les Franqueses del Vallès',
      ],
    },
    images: [
      'amuros-st-sadurni2',
      'st-sadurni-danoia-pista-tenis',
      'amurosstsadurni1',
      'acerramientosstsadurni1',
      'abrera-construccion-huertos',
      '31052010055',
      'st-sadurni-rejas-corta-aguas',
      'aobrafabrica',
    ],
  },
  {
    slug: 'colectores',
    area: 'obra-civil',
    cover: 'esplugues-colector-2',
    title: { es: 'Colectores', ca: 'Col·lectors', en: 'Sewers and drainage' },
    summary: {
      es: 'Colectores de todos los materiales y diámetros. Ejecución con zanjadora, incluso sobre roca, con rendimientos de hasta 500 ml diarios.',
      ca: 'Col·lectors de tots els materials i diàmetres. Execució amb rasadora, fins i tot sobre roca, amb rendiments de fins a 500 ml diaris.',
      en: 'Sewers in all materials and diameters. Trencher execution, even through rock, with outputs up to 500 m per day.',
    },
    body: {
      es: [
        'Construimos colectores de todos los materiales y tamaños según las necesidades de la obra: hierro, hormigón, PE de doble capa, PVC y otros.',
        'Realizamos colectores con zanjadora incluso sobre roca viva caliza, con profundidades variables de hasta 3 m y anchos de hasta 1 m. Se pueden conseguir rendimientos de hasta 500 ml diarios, dependiendo del terreno y de la dificultad de la traza.',
        'En Esplugues construimos un colector con PE de doble capa de 800 mm, con tramos de zanja de hasta 11 m de profundidad; debido a la pendiente tan pronunciada del trazado hubo que resolverlo con pozos de resalto.',
      ],
      ca: [
        'Construïm col·lectors de tots els materials i mides segons les necessitats de l’obra: ferro, formigó, PE de doble capa, PVC i altres.',
        'Fem col·lectors amb rasadora fins i tot sobre roca viva calcària, amb profunditats variables de fins a 3 m i amplades de fins a 1 m. Es poden aconseguir rendiments de fins a 500 ml diaris, depenent del terreny i de la dificultat de la traça.',
        'A Esplugues vam construir un col·lector amb PE de doble capa de 800 mm, amb trams de rasa de fins a 11 m de profunditat; a causa del pendent tan pronunciat del traçat es va haver de resoldre amb pous de ressalt.',
      ],
      en: [
        'We build sewers in every material and size the job requires: iron, concrete, twin-wall PE, PVC and others.',
        'We lay sewers with a trencher, even through solid limestone rock, at depths of up to 3 m and widths of up to 1 m. Outputs of up to 500 m per day are achievable, depending on ground conditions and the difficulty of the alignment.',
        'In Esplugues we built a sewer in 800 mm twin-wall PE with trench sections up to 11 m deep; because the alignment was so steep, it had to be resolved with drop manholes.',
      ],
    },
    bullets: {
      es: [
        'Colector en Mediona',
        'Colector con zanjadora sobre roca caliza en Avinyonet',
        'Colector de PE doble capa Ø800 en Esplugues, zanjas de hasta 11 m',
        'Colector en Santa Coloma de Gramenet',
      ],
      ca: [
        'Col·lector a Mediona',
        'Col·lector amb rasadora sobre roca calcària a Avinyonet',
        'Col·lector de PE doble capa Ø800 a Esplugues, rases de fins a 11 m',
        'Col·lector a Santa Coloma de Gramenet',
      ],
      en: [
        'Sewer in Mediona',
        'Trencher-laid sewer through limestone in Avinyonet',
        'Ø800 twin-wall PE sewer in Esplugues, trenches up to 11 m deep',
        'Sewer in Santa Coloma de Gramenet',
      ],
    },
    images: [
      'esplugues-colector-2',
      'dsc00304',
      'picture032',
      'esplugues-colector-1',
      'sta-coloma-gramanet-colector-1',
    ],
  },
  {
    slug: 'derribos',
    area: 'obra-civil',
    cover: 'st-salvador-guardiola-derribo',
    title: { es: 'Derribos', ca: 'Enderrocs', en: 'Demolition' },
    summary: {
      es: 'Derribo de estaciones transformadoras, naves industriales, casas y edificaciones auxiliares, con gestión del residuo.',
      ca: 'Enderroc d’estacions transformadores, naus industrials, cases i edificacions auxiliars, amb gestió del residu.',
      en: 'Demolition of substations, industrial units, houses and ancillary buildings, including waste management.',
    },
    body: {
      es: [
        'Realizamos derribos de estaciones transformadoras, naves industriales, casas y todo tipo de edificaciones auxiliares, empleando nuestras excavadoras con martillo rompedor y pinza de demolición.',
        'En Sant Salvador de Guardiola ejecutamos el derribo de una estación transformadora. Al disponer de maquinaria y transporte propios, resolvemos también la retirada y gestión del residuo generado, entregando la parcela lista para la siguiente fase de obra.',
      ],
      ca: [
        'Fem enderrocs d’estacions transformadores, naus industrials, cases i tot tipus d’edificacions auxiliars, emprant les nostres excavadores amb martell trencador i pinça de demolició.',
        'A Sant Salvador de Guardiola vam executar l’enderroc d’una estació transformadora. En disposar de maquinària i transport propis, resolem també la retirada i gestió del residu generat, lliurant la parcel·la a punt per a la següent fase d’obra.',
      ],
      en: [
        'We demolish substations, industrial units, houses and all kinds of ancillary buildings, using our excavators fitted with breaker hammers and demolition shears.',
        'In Sant Salvador de Guardiola we demolished an electrical substation. Because we own both machinery and transport, we also handle removal and management of the resulting waste, handing over the plot ready for the next phase of work.',
      ],
    },
    images: ['st-salvador-guardiola-derribo'],
  },
  {
    slug: 'madera',
    area: 'obra-civil',
    cover: 'st-fruitos-madera-1',
    title: { es: 'Madera', ca: 'Fusta', en: 'Timber structures' },
    summary: {
      es: 'Escaleras, vallas, barandillas, limitadores de paso de vehículos y biondas de madera para delimitar espacios naturales y urbanos.',
      ca: 'Escales, tanques, baranes, limitadors de pas de vehicles i biondes de fusta per delimitar espais naturals i urbans.',
      en: 'Stairs, fences, handrails, vehicle barriers and timber guardrails to define natural and urban spaces.',
    },
    body: {
      es: [
        'La madera es un elemento ideal para delimitar espacios, especialmente en entornos naturales y parques donde el impacto visual importa. Hacemos todo tipo de estructuras de madera: escaleras, vallas, barandillas, limitadores para paso de vehículos y biondas.',
        'El montaje se realiza mediante perforación del terreno y extracción de tierra a unos 40 cm de profundidad, fijando después cada elemento con hormigón para garantizar su estabilidad a largo plazo.',
      ],
      ca: [
        'La fusta és un element ideal per delimitar espais, especialment en entorns naturals i parcs on l’impacte visual importa. Fem tot tipus d’estructures de fusta: escales, tanques, baranes, limitadors per a pas de vehicles i biondes.',
        'El muntatge es realitza mitjançant perforació del terreny i extracció de terra a uns 40 cm de profunditat, fixant després cada element amb formigó per garantir-ne l’estabilitat a llarg termini.',
      ],
      en: [
        'Timber is an ideal way to define spaces, particularly in natural settings and parks where visual impact matters. We build all kinds of timber structures: stairs, fences, handrails, vehicle barriers and guardrails.',
        'Installation is carried out by boring the ground and removing soil to around 40 cm depth, then fixing each element with concrete to guarantee long-term stability.',
      ],
    },
    bullets: {
      es: ['Escaleras', 'Vallas', 'Barandillas', 'Limitadores para paso de vehículos', 'Biondas de madera'],
      ca: ['Escales', 'Tanques', 'Baranes', 'Limitadors per a pas de vehicles', 'Biondes de fusta'],
      en: ['Stairs', 'Fences', 'Handrails', 'Vehicle access barriers', 'Timber guardrails'],
    },
    images: [
      'st-fruitos-madera-1',
      'st-fruitos-madera-2',
      'st-fruitos-madera-3',
      'tutoresmadera1-1',
      'tuturesmadera0-1',
      'tutoresdemadera3-1',
    ],
  },

  // ──────────────────────── MOVIMIENTO DE TIERRAS ────────────────────────
  {
    slug: 'excavacion-tierras',
    area: 'movimiento-tierras',
    cover: 'st-fruitos-tierras-3',
    title: {
      es: 'Excavación de tierras',
      ca: 'Excavació de terres',
      en: 'Excavation',
    },
    summary: {
      es: 'Rebajes de terreno, rellenos, zanjas, demoliciones con martillo y ahoyado. Nivelación y compactación con zahorra.',
      ca: 'Rebaixos de terreny, rebliments, rases, demolicions amb martell i forats. Anivellació i compactació amb tot-u.',
      en: 'Ground reduction, filling, trenching, hammer demolition and augering. Levelling and compaction with aggregate base.',
    },
    body: {
      es: [
        'Contamos con excavadoras en propiedad para realizar todo tipo de trabajos: rebajes de terrenos, rellenos, zanjas, demoliciones con martillo y ahoyado. Realizamos también trabajos de nivelación y compactación de terrenos con zahorra.',
        'Nuestras excavadoras disponen de todos los implementos: ahoyador, cuchara hormigonera, desbrozadora, cazos de 30, 40, 50 y 80 y cazo de limpieza, y martillos de 150 y 300.',
        'Una de nuestras especialidades es la reparación de firmes dañados por raíces de pino, una patología muy habitual en las carreteras y urbanizaciones del entorno. Extraemos las raíces causantes del problema y reponemos la zona con un asfalto similar al existente. Hemos realizado dos campañas consecutivas en Lloret de Mar, en 2014 y 2015, para reparar el firme de sus urbanizaciones.',
      ],
      ca: [
        'Comptem amb excavadores en propietat per fer tot tipus de treballs: rebaixos de terrenys, rebliments, rases, demolicions amb martell i forats. Fem també treballs d’anivellació i compactació de terrenys amb tot-u.',
        'Les nostres excavadores disposen de tots els implements: forador, cullera formigonera, desbrossadora, cassons de 30, 40, 50 i 80 i cassó de neteja, i martells de 150 i 300.',
        'Una de les nostres especialitats és la reparació de ferms danyats per arrels de pi, una patologia molt habitual a les carreteres i urbanitzacions de l’entorn. Extraiem les arrels causants del problema i reposem la zona amb un asfalt similar a l’existent. Hem fet dues campanyes consecutives a Lloret de Mar, el 2014 i el 2015, per reparar el ferm de les seves urbanitzacions.',
      ],
      en: [
        'We own excavators to carry out all kinds of work: ground reduction, filling, trenching, hammer demolition and augering. We also carry out levelling and compaction with aggregate base.',
        'Our excavators come with a full range of attachments: auger, concrete bucket, brush cutter, 30, 40, 50 and 80 buckets plus a grading bucket, and 150 and 300 breaker hammers.',
        'One of our specialities is repairing pavements damaged by pine roots — a very common problem on roads and residential developments in the area. We remove the roots causing the damage and reinstate the area with asphalt matching the existing surface. We ran two consecutive campaigns in Lloret de Mar, in 2014 and 2015, repairing the pavements of its residential estates.',
      ],
    },
    bullets: {
      es: [
        'Excavación de tierras en Sant Fruitós de Bages',
        'Nivelación y compactación de un parking de sauló en la playa de la Murtra, Gavà',
        'Rebaje de 2.000 m² y relleno de 8.000 m² con cota de 1 m de altura en Pallejà',
        'Saneo de pavimento por raíces en Collbató',
        'Dos campañas de reparación de firme por raíces de pino en Lloret de Mar (2014 y 2015)',
      ],
      ca: [
        'Excavació de terres a Sant Fruitós de Bages',
        'Anivellació i compactació d’un pàrquing de sauló a la platja de la Murtra, Gavà',
        'Rebaix de 2.000 m² i rebliment de 8.000 m² amb cota d’1 m d’alçada a Pallejà',
        'Sanejament de paviment per arrels a Collbató',
        'Dues campanyes de reparació de ferm per arrels de pi a Lloret de Mar (2014 i 2015)',
      ],
      en: [
        'Earthworks in Sant Fruitós de Bages',
        'Levelling and compaction of a sauló car park at Platja de la Murtra, Gavà',
        '2,000 m² cut and 8,000 m² fill to a 1 m level in Pallejà',
        'Root-damaged pavement repair in Collbató',
        'Two pavement repair campaigns for pine root damage in Lloret de Mar (2014 and 2015)',
      ],
    },
    images: [
      'st-fruitos-tierras-3',
      'gava-tierras-1',
      'st-fruitos-de-bages-ahoyador',
      'palleja-futbol-1',
      'collbato-raices',
      'lloret-raices',
      'st-fruitos-tierras-2',
    ],
  },
  {
    slug: 'deforestacion',
    area: 'movimiento-tierras',
    cover: 'palleja-camp-futbol',
    title: {
      es: 'Deforestación',
      ca: 'Desforestació',
      en: 'Land clearing',
    },
    summary: {
      es: 'Deforestación y limpieza de parcelas, retirada de arbolado y desbroce previo a la urbanización del terreno.',
      ca: 'Desforestació i neteja de parcel·les, retirada d’arbrat i desbrossada prèvia a la urbanització del terreny.',
      en: 'Land clearing and plot cleaning, tree removal and brush cutting ahead of site development.',
    },
    body: {
      es: [
        'Realizamos deforestación y limpieza de parcelas: desbroce, retirada de arbolado y preparación del terreno antes de iniciar la excavación o la urbanización.',
        'Al contar con excavadoras propias equipadas con desbrozadora y pinza, y con camiones para la retirada del material, resolvemos la operación completa sin depender de terceros y dejamos la parcela lista para la siguiente fase.',
      ],
      ca: [
        'Fem desforestació i neteja de parcel·les: desbrossada, retirada d’arbrat i preparació del terreny abans d’iniciar l’excavació o la urbanització.',
        'En comptar amb excavadores pròpies equipades amb desbrossadora i pinça, i amb camions per a la retirada del material, resolem l’operació completa sense dependre de tercers i deixem la parcel·la a punt per a la següent fase.',
      ],
      en: [
        'We carry out land clearing and plot cleaning: brush cutting, tree removal and site preparation before excavation or development begins.',
        'Because we own excavators fitted with brush cutters and grabs, plus trucks to haul the material away, we handle the entire operation without relying on third parties and hand the plot over ready for the next phase.',
      ],
    },
    images: ['palleja-camp-futbol'],
  },

  // ───────────────────────────── SEÑALIZACIÓN ─────────────────────────────
  {
    slug: 'pintura-vial',
    area: 'senalizacion',
    cover: 'dscn2945',
    title: { es: 'Pintura vial', ca: 'Pintura viària', en: 'Road marking' },
    summary: {
      es: 'Pasos de peatones de doble componente y acrílicos aplicados a máquina airless, con material antideslizante y microesferas de vidrio.',
      ca: 'Passos de vianants de doble component i acrílics aplicats a màquina airless, amb material antilliscant i microesferes de vidre.',
      en: 'Two-component and acrylic pedestrian crossings applied by airless machine, with anti-skid aggregate and glass beads.',
    },
    body: {
      es: [
        'Realizamos todo tipo de pintura vial. Ejecutamos pasos de peatones con pintura de doble componente, tanto de aplicación manual como a máquina, y pasos de peatones con pintura acrílica aplicada a máquina airless, a la que se puede añadir material antideslizante y microesferas de vidrio para mejorar la retrorreflexión nocturna.',
        'La pintura de doble componente de aplicación manual genera superficies antideslizantes con un periodo de vida media notablemente largo, lo que la hace especialmente adecuada para pasos de peatones muy transitados.',
        'También ejecutamos bandas sonoras realizadas en asfalto in situ, muy efectivas para reducir la velocidad de los vehículos en travesías y entornos escolares.',
      ],
      ca: [
        'Fem tot tipus de pintura viària. Executem passos de vianants amb pintura de doble component, tant d’aplicació manual com a màquina, i passos de vianants amb pintura acrílica aplicada a màquina airless, a la qual es pot afegir material antilliscant i microesferes de vidre per millorar la retroreflexió nocturna.',
        'La pintura de doble component d’aplicació manual genera superfícies antilliscants amb un període de vida mitjana notablement llarg, cosa que la fa especialment adequada per a passos de vianants molt transitats.',
        'També executem bandes sonores fetes en asfalt in situ, molt efectives per reduir la velocitat dels vehicles en travesseres i entorns escolars.',
      ],
      en: [
        'We carry out all types of road marking. We lay pedestrian crossings in two-component paint, applied both by hand and by machine, and acrylic crossings applied with an airless sprayer, to which anti-skid aggregate and glass beads can be added to improve night-time retroreflection.',
        'Hand-applied two-component paint produces anti-skid surfaces with a notably long service life, making it particularly suitable for heavily used pedestrian crossings.',
        'We also build rumble strips formed in asphalt on site, which are very effective at reducing vehicle speeds on through-roads and around schools.',
      ],
    },
    bullets: {
      es: [
        'Pintura vial en Mollet del Vallès',
        'Pasos de peatones de doble componente en Esplugues',
        'Bandas sonoras en asfalto in situ en Esplugues de Llobregat',
      ],
      ca: [
        'Pintura viària a Mollet del Vallès',
        'Passos de vianants de doble component a Esplugues',
        'Bandes sonores en asfalt in situ a Esplugues de Llobregat',
      ],
      en: [
        'Road marking in Mollet del Vallès',
        'Two-component pedestrian crossings in Esplugues',
        'On-site asphalt rumble strips in Esplugues de Llobregat',
      ],
    },
    images: ['dscn2945', '220920101875', '26022010476', '26022010475'],
  },
  {
    slug: 'bionda',
    area: 'senalizacion',
    cover: 'castellbisbal-bionda-2',
    title: {
      es: 'Bionda y barrera de seguridad',
      ca: 'Bionda i barrera de seguretat',
      en: 'Guardrail and safety barrier',
    },
    summary: {
      es: 'Montaje y reparación de barrera metálica de seguridad, incluida barrera específica de protección para motoristas.',
      ca: 'Muntatge i reparació de barrera metàl·lica de seguretat, inclosa barrera específica de protecció per a motoristes.',
      en: 'Installation and repair of steel safety barrier, including dedicated motorcyclist protection systems.',
    },
    body: {
      es: [
        'Montamos y reparamos barrera metálica de seguridad —bionda— en carreteras, accesos industriales y viales urbanos, tanto en tramos nuevos como en reposición tras siniestro.',
        'En la carretera de acceso a Seat Martorell hemos realizado varias reparaciones de bionda. En la calle Motors de Castellbisbal ejecutamos un tramo de 400 ml, en el que además se instaló barrera de seguridad específica para motos.',
      ],
      ca: [
        'Muntem i reparem barrera metàl·lica de seguretat —bionda— en carreteres, accessos industrials i vials urbans, tant en trams nous com en reposició després de sinistre.',
        'A la carretera d’accés a Seat Martorell hem fet diverses reparacions de bionda. Al carrer Motors de Castellbisbal vam executar un tram de 400 ml, en el qual a més es va instal·lar barrera de seguretat específica per a motos.',
      ],
      en: [
        'We install and repair steel safety barrier on roads, industrial accesses and urban streets, both as new runs and as replacement after collisions.',
        'On the access road to Seat Martorell we have carried out several barrier repairs. On Carrer Motors in Castellbisbal we installed a 400 m run, which also included a dedicated motorcyclist protection barrier.',
      ],
    },
    images: ['castellbisbal-bionda-2', 'castellbisabl-bionda'],
  },

  // ────────────────────────────── DEPORTIVOS ──────────────────────────────
  {
    slug: 'pavimentos-deportivos',
    area: 'deportivos',
    cover: 'macanet-de-la-selva-tenis-2',
    title: {
      es: 'Pavimentos e instalaciones deportivas',
      ca: 'Paviments i instal·lacions esportives',
      en: 'Sports surfaces and facilities',
    },
    summary: {
      es: 'Pistas de tenis, campos de fútbol de césped artificial y pavimentos deportivos. Proyecto completo: excavación, servicios, pavimento y cerramiento.',
      ca: 'Pistes de tennis, camps de futbol de gespa artificial i paviments esportius. Projecte complet: excavació, serveis, paviment i tancament.',
      en: 'Tennis courts, artificial-turf football pitches and sports surfaces. Full delivery: excavation, services, surfacing and fencing.',
    },
    body: {
      es: [
        'Ejecutamos instalaciones deportivas completas, desde el solar virgen hasta la entrega llave en mano: excavación y muros de contención, servicios de iluminación, colectores y agua, pavimentos y cerramientos.',
        'En Sant Sadurní d’Anoia construimos 6 pistas de tenis partiendo de un solar virgen de unos 5.000 m². Tras una importante excavación se levantaron los muros de contención y perimetrales; después llegó el turno de los servicios —iluminación, colectores y agua— y finalmente los pavimentos y cerramientos.',
        'En Pallejà realizamos el proyecto completo de remodelación del campo de fútbol municipal, con la instalación de 9.000 m² de césped artificial y la renovación de vestuarios, gradas, marquesinas y banquillos.',
        'En Maçanet de la Selva rehabilitamos una pista de tenis de moqueta muy deteriorada por el paso del tiempo: una vez retirada, la pista se asfaltó con una mezcla bituminosa de tipo drenante y se pintó con máquina airless.',
      ],
      ca: [
        'Executem instal·lacions esportives completes, des del solar verge fins al lliurament clau en mà: excavació i murs de contenció, serveis d’il·luminació, col·lectors i aigua, paviments i tancaments.',
        'A Sant Sadurní d’Anoia vam construir 6 pistes de tennis partint d’un solar verge d’uns 5.000 m². Després d’una important excavació es van aixecar els murs de contenció i perimetrals; després va arribar el torn dels serveis —il·luminació, col·lectors i aigua— i finalment els paviments i tancaments.',
        'A Pallejà vam fer el projecte complet de remodelació del camp de futbol municipal, amb la instal·lació de 9.000 m² de gespa artificial i la renovació de vestidors, graderies, marquesines i banquetes.',
        'A Maçanet de la Selva vam rehabilitar una pista de tennis de moqueta molt deteriorada pel pas del temps: un cop retirada, la pista es va asfaltar amb una mescla bituminosa de tipus drenant i es va pintar amb màquina airless.',
      ],
      en: [
        'We deliver complete sports facilities, from bare plot to turnkey handover: excavation and retaining walls, lighting, drainage and water services, surfacing and fencing.',
        'In Sant Sadurní d’Anoia we built 6 tennis courts starting from a bare plot of around 5,000 m². After major excavation, the retaining and perimeter walls went up; then came the services — lighting, drainage and water — and finally the surfaces and fencing.',
        'In Pallejà we delivered the full refurbishment of the municipal football ground, installing 9,000 m² of artificial turf and renovating the changing rooms, stands, canopies and dugouts.',
        'In Maçanet de la Selva we refurbished a carpet tennis court badly worn by age: once stripped, the court was surfaced with a porous bituminous mix and painted with an airless sprayer.',
      ],
    },
    bullets: {
      es: [
        '6 pistas de tenis sobre solar virgen de 5.000 m² en Sant Sadurní d’Anoia',
        '9.000 m² de césped artificial en el campo de fútbol de Pallejà',
        'Rehabilitación de pista de tenis con mezcla drenante en Maçanet de la Selva',
        'Renovación de vestuarios, gradas, marquesinas y banquillos',
      ],
      ca: [
        '6 pistes de tennis sobre solar verge de 5.000 m² a Sant Sadurní d’Anoia',
        '9.000 m² de gespa artificial al camp de futbol de Pallejà',
        'Rehabilitació de pista de tennis amb mescla drenant a Maçanet de la Selva',
        'Renovació de vestidors, graderies, marquesines i banquetes',
      ],
      en: [
        '6 tennis courts on a 5,000 m² bare plot in Sant Sadurní d’Anoia',
        '9,000 m² of artificial turf at the Pallejà football ground',
        'Tennis court refurbishment with porous mix in Maçanet de la Selva',
        'Renovation of changing rooms, stands, canopies and dugouts',
      ],
    },
    images: [
      'macanet-de-la-selva-tenis-2',
      'macanet-de-la-selva-tenis-1',
      'palleja-futbol-2',
      'dscn1310',
      'st-sadurni-tenis-3',
      'sant-sadurni-tenis-2',
      'dscf0035',
    ],
  },
];

export const getServicesByArea = (areaId: string) =>
  services.filter((s) => s.area === areaId);

export const getService = (slug: string) =>
  services.find((s) => s.slug === slug);
