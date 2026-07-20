import type { Lang } from '../i18n/config';

type L10n = Record<Lang, string>;
type L10nList = Record<Lang, string[]>;

export interface MachineryGroup {
  id: string;
  image: string;
  title: L10n;
  description: L10n;
  items: L10nList;
}

export const machinery: MachineryGroup[] = [
  {
    id: 'equipo-compacto',
    image: 'equipo-compacto-1',
    title: {
      es: 'Equipo de asfalto compacto — 5 Tn',
      ca: 'Equip d’asfalt compacte — 5 Tn',
      en: 'Compact asphalt crew — 5 t',
    },
    description: {
      es: 'Equipo pensado para calles estrechas, aparcamientos comunitarios, accesos y superficies donde no entra maquinaria convencional.',
      ca: 'Equip pensat per a carrers estrets, aparcaments comunitaris, accessos i superfícies on no entra maquinària convencional.',
      en: 'A crew designed for narrow streets, communal car parks, accesses and areas conventional plant cannot reach.',
    },
    items: {
      es: ['Extendedora de 5,5 Tn', 'Rodillo de 3 Tn', 'Compactador de 3 Tn', 'Minicargadora con barredora y pala'],
      ca: ['Estenedora de 5,5 Tn', 'Corró de 3 Tn', 'Compactador de 3 Tn', 'Minicarregadora amb escombradora i pala'],
      en: ['5.5 t paver', '3 t roller', '3 t compactor', 'Skid-steer loader with sweeper and bucket'],
    },
  },
  {
    id: 'equipo-convencional',
    image: 'aextendedoraa6m',
    title: {
      es: 'Equipo convencional — 20 Tn',
      ca: 'Equip convencional — 20 Tn',
      en: 'Conventional crew — 20 t',
    },
    description: {
      es: 'Para grandes superficies: polígonos industriales, viales, aparcamientos de gran formato y áreas de servicio.',
      ca: 'Per a grans superfícies: polígons industrials, vials, aparcaments de gran format i àrees de servei.',
      en: 'For large areas: industrial estates, roads, large-format car parks and service areas.',
    },
    items: {
      es: ['Extendedora de 20 Tn', 'Rodillo de 20 Tn', 'Compactador de 20 Tn'],
      ca: ['Estenedora de 20 Tn', 'Corró de 20 Tn', 'Compactador de 20 Tn'],
      en: ['20 t paver', '20 t roller', '20 t compactor'],
    },
  },
  {
    id: 'fresadoras',
    image: 'mollet-del-valles-fresado-asfalto-2',
    title: {
      es: 'Fresadoras de asfalto',
      ca: 'Fresadores d’asfalt',
      en: 'Asphalt milling machines',
    },
    description: {
      es: 'Fresadoras de 1 m y 0,50 m de ancho de fresado. Las de alta profundidad rebajan hasta 30 cm en una sola pasada, con carga sobre camión bañera mediante cinta.',
      ca: 'Fresadores d’1 m i 0,50 m d’amplada de fresat. Les d’alta profunditat rebaixen fins a 30 cm en una sola passada, amb càrrega sobre camió banyera mitjançant cinta.',
      en: 'Millers with 1 m and 0.50 m cutting widths. The deep-cut units remove up to 30 cm in a single pass, loading onto a tipper truck by conveyor.',
    },
    items: {
      es: ['Fresadora Wirtgen W100 FK', 'Ancho de fresado de 1 m y 0,50 m', 'Hasta 30 cm de profundidad por pasada', 'Barredoras'],
      ca: ['Fresadora Wirtgen W100 FK', 'Amplada de fresat d’1 m i 0,50 m', 'Fins a 30 cm de profunditat per passada', 'Escombradores'],
      en: ['Wirtgen W100 FK miller', '1 m and 0.50 m cutting widths', 'Up to 30 cm depth per pass', 'Sweepers'],
    },
  },
  {
    id: 'excavadoras',
    image: 'st-fruitos-de-bages-ahoyador',
    title: {
      es: 'Excavadoras e implementos',
      ca: 'Excavadores i implements',
      en: 'Excavators and attachments',
    },
    description: {
      es: 'Excavadoras propias con una gama completa de implementos para excavación, demolición, zanjeo y ajardinamiento.',
      ca: 'Excavadores pròpies amb una gamma completa d’implements per a excavació, demolició, rases i enjardinament.',
      en: 'Excavators we own, with a full range of attachments for excavation, demolition, trenching and landscaping.',
    },
    items: {
      es: [
        'Martillos rompedores de 150 y 300',
        'Ahoyador',
        'Cazos de 30, 40, 50 y 80',
        'Cazo de limpieza',
        'Pinza de demolición',
        'Cuchara hormigonera',
        'Desbrozadora',
      ],
      ca: [
        'Martells trencadors de 150 i 300',
        'Forador',
        'Cassons de 30, 40, 50 i 80',
        'Cassó de neteja',
        'Pinça de demolició',
        'Cullera formigonera',
        'Desbrossadora',
      ],
      en: [
        '150 and 300 breaker hammers',
        'Auger',
        '30, 40, 50 and 80 buckets',
        'Grading bucket',
        'Demolition shears',
        'Concrete bucket',
        'Brush cutter',
      ],
    },
  },
  {
    id: 'tierras',
    image: 'gava-tierras-1',
    title: {
      es: 'Niveladora y rodillo de tierras',
      ca: 'Anivelladora i corró de terres',
      en: 'Grader and soil roller',
    },
    description: {
      es: 'Equipos para la construcción de explanadas, nivelación y compactación de terrenos con zahorra o sauló.',
      ca: 'Equips per a la construcció d’esplanades, anivellació i compactació de terrenys amb tot-u o sauló.',
      en: 'Plant for forming subgrades, levelling and compacting ground with aggregate base or sauló.',
    },
    items: {
      es: ['Niveladora', 'Rodillo de tierras', 'Zanjadora'],
      ca: ['Anivelladora', 'Corró de terres', 'Rasadora'],
      en: ['Grader', 'Soil roller', 'Trencher'],
    },
  },
  {
    id: 'transporte',
    image: '160813-jea-304',
    title: {
      es: 'Equipos de transporte',
      ca: 'Equips de transport',
      en: 'Transport fleet',
    },
    description: {
      es: 'Camiones propios para el transporte de gravas, zahorras y material fresado. Sin depender de terceros para el suministro y la retirada.',
      ca: 'Camions propis per al transport de graves, tot-u i material fresat. Sense dependre de tercers per al subministrament i la retirada.',
      en: 'Our own trucks for hauling gravel, aggregate base and milled material. No reliance on third parties for supply or removal.',
    },
    items: {
      es: ['Camiones bañera', 'Transporte de gravas y zahorras', 'Retirada de material fresado'],
      ca: ['Camions banyera', 'Transport de graves i tot-u', 'Retirada de material fresat'],
      en: ['Tipper trucks', 'Gravel and aggregate haulage', 'Milled material removal'],
    },
  },
  {
    id: 'infrarrojos-equipo',
    image: 'infrarrojos-para-asfalto',
    title: {
      es: 'Equipo de infrarrojos',
      ca: 'Equip d’infrarojos',
      en: 'Infrared equipment',
    },
    description: {
      es: 'Equipos de infrarrojos para calentar el asfalto in situ, reciclar parches, corregir entregas y ejecutar asfaltos impresos.',
      ca: 'Equips d’infrarojos per escalfar l’asfalt in situ, reciclar pedaços, corregir lliuraments i executar asfalts impresos.',
      en: 'Infrared units to heat asphalt in place, recycle patches, correct joints and produce stamped asphalt.',
    },
    items: {
      es: ['Reparación de parches reciclando asfalto', 'Corrección de entregas mal ejecutadas', 'Asfaltos impresos'],
      ca: ['Reparació de pedaços reciclant asfalt', 'Correcció de lliuraments mal executats', 'Asfalts impresos'],
      en: ['Patch repair recycling existing asphalt', 'Correction of poorly finished joints', 'Stamped asphalt'],
    },
  },
];
