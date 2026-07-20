import type { Lang } from '../i18n/config';

type L10n = Record<Lang, string>;

export interface Project {
  id: string;
  /** Área de servicio a la que pertenece (ver data/services.ts) */
  area: string;
  location: string;
  image: string;
  title: L10n;
  description: L10n;
}

export const projects: Project[] = [
  {
    id: 'rubi-renfe',
    area: 'pavimentacion',
    location: 'Rubí',
    image: 'rubi-compacto-peque-1',
    title: {
      es: 'Acceso a la estación de Renfe',
      ca: 'Accés a l’estació de Renfe',
      en: 'Renfe station access',
    },
    description: {
      es: 'En colaboración con Excavaciones Cristóbal Rodríguez, obra de asfalto para reparar el acceso a la estación de Renfe.',
      ca: 'En col·laboració amb Excavacions Cristóbal Rodríguez, obra d’asfalt per reparar l’accés a l’estació de Renfe.',
      en: 'With Excavaciones Cristóbal Rodríguez, asphalt works to repair the access to the Renfe station.',
    },
  },
  {
    id: 'castelldefels-canal',
    area: 'pavimentacion',
    location: 'Castelldefels',
    image: 'castelldefels-canal-olimpic-2',
    title: {
      es: 'Canal Olímpic',
      ca: 'Canal Olímpic',
      en: 'Olympic Canal',
    },
    description: {
      es: 'Obra de asfalto en el Canal Olímpic. Las raíces de los pinos habían dejado impracticable un tramo del vial.',
      ca: 'Obra d’asfalt al Canal Olímpic. Les arrels dels pins havien deixat impracticable un tram del vial.',
      en: 'Asphalt works at the Olympic Canal, where pine roots had made a section of the road impassable.',
    },
  },
  {
    id: 'hostalets-valorizacion',
    area: 'pavimentacion',
    location: 'Els Hostalets de Pierola',
    image: 'hostalets-planta-valorizacion-3',
    title: {
      es: 'Estación de valorización de residuos',
      ca: 'Estació de valorització de residus',
      en: 'Waste recovery plant',
    },
    description: {
      es: 'Mejora del firme en la zona de latas. La reparación se realizó en un paro de 8 horas durante la noche.',
      ca: 'Millora del ferm a la zona de llaunes. La reparació es va fer en una aturada de 8 hores durant la nit.',
      en: 'Pavement improvement in the cans area, carried out during an 8-hour overnight shutdown.',
    },
  },
  {
    id: 'caldes-cehisa',
    area: 'pavimentacion',
    location: 'Caldes de Montbui',
    image: 'caldes-de-montbui-cehisa-1',
    title: {
      es: 'Aparcamiento de Cehisa',
      ca: 'Aparcament de Cehisa',
      en: 'Cehisa car park',
    },
    description: {
      es: 'Cehisa confió en nosotros para renovar el aparcamiento de asfalto y mejorar el drenaje para la recogida de aguas pluviales.',
      ca: 'Cehisa va confiar en nosaltres per renovar l’aparcament d’asfalt i millorar el drenatge per a la recollida d’aigües pluvials.',
      en: 'Cehisa entrusted us with renewing the asphalt car park and improving stormwater drainage.',
    },
  },
  {
    id: 'sant-just-rtve',
    area: 'pavimentacion',
    location: 'Sant Just Desvern',
    image: 'sant-cugat-del-v-tv3',
    title: {
      es: 'Accesos de RTVE',
      ca: 'Accessos de RTVE',
      en: 'RTVE access roads',
    },
    description: {
      es: 'En colaboración con Excavaciones Sánchez, S.L., mejora de los accesos de RTVE.',
      ca: 'En col·laboració amb Excavacions Sánchez, S.L., millora dels accessos de RTVE.',
      en: 'With Excavaciones Sánchez, S.L., improvement of the RTVE access roads.',
    },
  },
  {
    id: 'cardona-parador',
    area: 'pavimentacion',
    location: 'Cardona',
    image: 'aparador-de-cardona',
    title: {
      es: 'Parador de Turismo',
      ca: 'Parador de Turisme',
      en: 'Parador hotel',
    },
    description: {
      es: 'El Parador de Turismo de Cardona renovó la totalidad del asfalto de su aparcamiento.',
      ca: 'El Parador de Turisme de Cardona va renovar la totalitat de l’asfalt del seu aparcament.',
      en: 'The Parador de Turismo in Cardona renewed the entire asphalt surface of its car park.',
    },
  },
  {
    id: 'ap7-area',
    area: 'pavimentacion',
    location: 'Santa Perpètua de Mogoda',
    image: 'santa-perpetua-parking-ap7',
    title: {
      es: 'Área de descanso de la AP-7',
      ca: 'Àrea de descans de l’AP-7',
      en: 'AP-7 rest area',
    },
    description: {
      es: 'Asfaltado del área de descanso y aparcamiento de camiones de la AP-7, salida Santa Perpètua de Mogoda.',
      ca: 'Asfaltatge de l’àrea de descans i aparcament de camions de l’AP-7, sortida Santa Perpètua de Mogoda.',
      en: 'Surfacing of the AP-7 rest area and truck park, Santa Perpètua de Mogoda exit.',
    },
  },
  {
    id: 'colonia-guell',
    area: 'pavimentacion',
    location: 'Santa Coloma de Cervelló',
    image: 'st-boi-colonia-guell',
    title: {
      es: 'Colònia Güell',
      ca: 'Colònia Güell',
      en: 'Colònia Güell',
    },
    description: {
      es: 'Reasfaltado de una de las calles de la Colònia Güell, espacio modernista con 120 años de antigüedad.',
      ca: 'Reasfaltatge d’un dels carrers de la Colònia Güell, espai modernista amb 120 anys d’antiguitat.',
      en: 'Resurfacing of one of the streets of Colònia Güell, a 120-year-old modernista site.',
    },
  },
  {
    id: 'sant-marti-sarroca',
    area: 'pavimentacion',
    location: 'Sant Martí Sarroca',
    image: 'st-marti-sarroca',
    title: {
      es: 'Camino de la Bleda',
      ca: 'Camí de la Bleda',
      en: 'Bleda road',
    },
    description: {
      es: 'Asfaltado del camino de la Bleda a Sant Martí Sarroca, con una distancia total de 5 km.',
      ca: 'Asfaltatge del camí de la Bleda a Sant Martí Sarroca, amb una distància total de 5 km.',
      en: 'Surfacing of the Bleda road to Sant Martí Sarroca, 5 km in total length.',
    },
  },
  {
    id: 'mollet-fresado',
    area: 'pavimentacion',
    location: 'Mollet del Vallès',
    image: 'mollet-del-valles-fresado-asfalto-2',
    title: {
      es: 'Campaña de 25 calles',
      ca: 'Campanya de 25 carrers',
      en: '25-street campaign',
    },
    description: {
      es: 'En colaboración con AMSA, campaña de fresado y reasfaltado de 25 calles del municipio. Año 2015.',
      ca: 'En col·laboració amb AMSA, campanya de fresat i reasfaltatge de 25 carrers del municipi. Any 2015.',
      en: 'With AMSA, a milling and resurfacing campaign covering 25 streets in the town. Year 2015.',
    },
  },
  {
    id: 'hostalets-plaza',
    area: 'pavimentacion',
    location: 'Els Hostalets de Pierola',
    image: 'eslurryhostalets',
    title: {
      es: 'Plaza con resina de color',
      ca: 'Plaça amb resina de color',
      en: 'Square with coloured resin',
    },
    description: {
      es: 'A esta plaza céntrica se le aplicó una resina de color rojo después de asfaltarla.',
      ca: 'A aquesta plaça cèntrica se li va aplicar una resina de color vermell després d’asfaltar-la.',
      en: 'A red resin was applied to this central square after surfacing it.',
    },
  },
  {
    id: 'torre-claramunt',
    area: 'pavimentacion',
    location: 'La Torre de Claramunt',
    image: 'la-torre-claramunt-rhynophalt-1',
    title: {
      es: 'Rhynophalt en dos curvas',
      ca: 'Rhynophalt en dues corbes',
      en: 'Rhynophalt on two bends',
    },
    description: {
      es: 'A petición del Ajuntament, pruebas con Rhynophalt para recuperar la capacidad antideslizante del firme mediante microtextura.',
      ca: 'A petició de l’Ajuntament, proves amb Rhynophalt per recuperar la capacitat antilliscant del ferm mitjançant microtextura.',
      en: 'At the council’s request, trials with Rhynophalt to restore the pavement’s skid resistance through microtexture.',
    },
  },
  {
    id: 'sant-sadurni-tenis',
    area: 'deportivos',
    location: 'Sant Sadurní d’Anoia',
    image: 'st-sadurni-tenis-3',
    title: {
      es: '6 pistas de tenis',
      ca: '6 pistes de tennis',
      en: '6 tennis courts',
    },
    description: {
      es: 'Proyecto completo sobre un solar virgen de 5.000 m²: excavación, muros, servicios, pavimentos y cerramientos.',
      ca: 'Projecte complet sobre un solar verge de 5.000 m²: excavació, murs, serveis, paviments i tancaments.',
      en: 'Full project on a 5,000 m² bare plot: excavation, walls, services, surfacing and fencing.',
    },
  },
  {
    id: 'palleja-futbol',
    area: 'deportivos',
    location: 'Pallejà',
    image: 'palleja-futbol-2',
    title: {
      es: 'Campo de fútbol municipal',
      ca: 'Camp de futbol municipal',
      en: 'Municipal football ground',
    },
    description: {
      es: 'Remodelación completa con 9.000 m² de césped artificial, además de vestuarios, gradas, marquesinas y banquillos.',
      ca: 'Remodelació completa amb 9.000 m² de gespa artificial, a més de vestidors, graderies, marquesines i banquetes.',
      en: 'Complete refurbishment with 9,000 m² of artificial turf, plus changing rooms, stands, canopies and dugouts.',
    },
  },
  {
    id: 'macanet-tenis',
    area: 'deportivos',
    location: 'Maçanet de la Selva',
    image: 'macanet-de-la-selva-tenis-1',
    title: {
      es: 'Rehabilitación de pista de tenis',
      ca: 'Rehabilitació de pista de tennis',
      en: 'Tennis court refurbishment',
    },
    description: {
      es: 'Retirada de la moqueta deteriorada, asfaltado con mezcla bituminosa drenante y pintado con máquina airless.',
      ca: 'Retirada de la moqueta deteriorada, asfaltatge amb mescla bituminosa drenant i pintat amb màquina airless.',
      en: 'Removal of the worn carpet, surfacing with a porous bituminous mix and airless-sprayed paint.',
    },
  },
  {
    id: 'esplugues-colector',
    area: 'obra-civil',
    location: 'Esplugues de Llobregat',
    image: 'esplugues-colector-2',
    title: {
      es: 'Colector de PE Ø800',
      ca: 'Col·lector de PE Ø800',
      en: 'Ø800 PE sewer',
    },
    description: {
      es: 'Colector de PE doble capa de 800 mm con tramos de zanja de hasta 11 m; la fuerte pendiente obligó a resolverlo con pozos de resalto.',
      ca: 'Col·lector de PE doble capa de 800 mm amb trams de rasa de fins a 11 m; el fort pendent va obligar a resoldre’l amb pous de ressalt.',
      en: '800 mm twin-wall PE sewer with trenches up to 11 m deep; the steep gradient required drop manholes.',
    },
  },
  {
    id: 'abrera-huertos',
    area: 'obra-civil',
    location: 'Abrera',
    image: 'abrera-construccion-huertos',
    title: {
      es: '50 huertos urbanos',
      ca: '50 horts urbans',
      en: '50 urban allotments',
    },
    description: {
      es: '50 huertos urbanos y 6 huertos adaptados para personas con movilidad reducida. Iniciativa del Ajuntament d’Abrera.',
      ca: '50 horts urbans i 6 horts adaptats per a persones amb mobilitat reduïda. Iniciativa de l’Ajuntament d’Abrera.',
      en: '50 urban allotments and 6 adapted for people with reduced mobility. An Ajuntament d’Abrera initiative.',
    },
  },
  {
    id: 'sant-sadurni-ucsa',
    area: 'obra-civil',
    location: 'Sant Sadurní d’Anoia',
    image: 'st-sadurni-rejas-corta-aguas',
    title: {
      es: 'Cava UCSA',
      ca: 'Cava UCSA',
      en: 'UCSA winery',
    },
    description: {
      es: 'Pavimentación de los accesos combinando asfalto y hormigón, con una reja corta-aguas de 40 ml.',
      ca: 'Pavimentació dels accessos combinant asfalt i formigó, amb una reixa tallaaigües de 40 ml.',
      en: 'Paving of the accesses combining asphalt and concrete, with a 40 m drainage channel.',
    },
  },
  {
    id: 'franqueses-elevadores',
    area: 'obra-civil',
    location: 'Les Franqueses del Vallès',
    image: 'aobrafabrica',
    title: {
      es: 'Patio de maniobras VAMASA',
      ca: 'Pati de maniobres VAMASA',
      en: 'VAMASA manoeuvring yard',
    },
    description: {
      es: 'Acondicionamiento del patio de maniobras: pavimentos, lavadero con separador de sólidos e hidrocarburos e instalación de iluminación.',
      ca: 'Condicionament del pati de maniobres: paviments, rentador amb separador de sòlids i hidrocarburs i instal·lació d’il·luminació.',
      en: 'Yard upgrade: paving, a wash bay with solids and hydrocarbon separator, and lighting installation.',
    },
  },
  {
    id: 'lloret-raices',
    area: 'movimiento-tierras',
    location: 'Lloret de Mar',
    image: 'lloret-raices',
    title: {
      es: 'Reparación de firme por raíces',
      ca: 'Reparació de ferm per arrels',
      en: 'Root-damage pavement repair',
    },
    description: {
      es: 'Dos campañas consecutivas, en 2014 y 2015, para reparar el firme de las urbanizaciones del municipio.',
      ca: 'Dues campanyes consecutives, el 2014 i el 2015, per reparar el ferm de les urbanitzacions del municipi.',
      en: 'Two consecutive campaigns, in 2014 and 2015, repairing the pavements of the town’s residential estates.',
    },
  },
  {
    id: 'gava-parking',
    area: 'movimiento-tierras',
    location: 'Gavà',
    image: 'gava-tierras-1',
    title: {
      es: 'Parking de la playa de la Murtra',
      ca: 'Pàrquing de la platja de la Murtra',
      en: 'Platja de la Murtra car park',
    },
    description: {
      es: 'Nivelación y compactación de un parking de sauló en la playa de la Murtra.',
      ca: 'Anivellació i compactació d’un pàrquing de sauló a la platja de la Murtra.',
      en: 'Levelling and compaction of a sauló car park at Platja de la Murtra.',
    },
  },
  {
    id: 'palleja-rebaje',
    area: 'movimiento-tierras',
    location: 'Pallejà',
    image: 'palleja-futbol-1',
    title: {
      es: 'Rebaje y relleno de terreno',
      ca: 'Rebaix i rebliment de terreny',
      en: 'Cut and fill works',
    },
    description: {
      es: 'Rebaje de unos 2.000 m² en una zona de arboleda y posterior relleno de 8.000 m² con una cota de 1 m de altura.',
      ca: 'Rebaix d’uns 2.000 m² en una zona d’arbreda i posterior rebliment de 8.000 m² amb una cota d’1 m d’alçada.',
      en: 'A 2,000 m² cut through a wooded area and subsequent 8,000 m² fill to a 1 m level.',
    },
  },
  {
    id: 'castellbisbal-bionda',
    area: 'senalizacion',
    location: 'Castellbisbal',
    image: 'castellbisbal-bionda-2',
    title: {
      es: '400 ml de bionda',
      ca: '400 ml de bionda',
      en: '400 m of guardrail',
    },
    description: {
      es: 'Tramo de bionda de 400 ml en la calle Motors, con instalación adicional de barrera de seguridad para motos.',
      ca: 'Tram de bionda de 400 ml al carrer Motors, amb instal·lació addicional de barrera de seguretat per a motos.',
      en: 'A 400 m guardrail run on Carrer Motors, with additional motorcyclist safety barrier.',
    },
  },
  {
    id: 'esplugues-bandas',
    area: 'senalizacion',
    location: 'Esplugues de Llobregat',
    image: 'dscn2945',
    title: {
      es: 'Bandas sonoras y pasos de peatones',
      ca: 'Bandes sonores i passos de vianants',
      en: 'Rumble strips and crossings',
    },
    description: {
      es: 'Bandas sonoras realizadas en asfalto in situ, muy efectivas para reducir la velocidad, y pasos de peatones de doble componente.',
      ca: 'Bandes sonores fetes en asfalt in situ, molt efectives per reduir la velocitat, i passos de vianants de doble component.',
      en: 'On-site asphalt rumble strips, highly effective at reducing speed, plus two-component pedestrian crossings.',
    },
  },
];
