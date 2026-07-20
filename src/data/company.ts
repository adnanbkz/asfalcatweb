/**
 * Datos corporativos de J.J. ASFALCAT, S.L.
 * Fuente: página de contacto del sitio original.
 */
export const company = {
  legalName: 'J.J. ASFALCAT, S.L.',
  shortName: 'ASFALCAT',
  address: {
    street: 'C/ Anoia, 1, Nave 9',
    postalCode: '08130',
    city: 'Santa Perpètua de Mogoda',
    province: 'Barcelona',
    country: 'ES',
    // Polígono industrial Can Bernades-Subirà, Santa Perpètua de Mogoda
    lat: 41.5372,
    lng: 2.1878,
  },
  phone: '+34 935 607 883',
  phoneDisplay: '93 560 78 83',
  email: 'info@asfalcat.com',
  website: 'https://www.asfalcat.com',
  contacts: [
    { name: 'Javier Escudero', phone: '+34 629 734 896', phoneDisplay: '629 73 48 96' },
    { name: 'Juanjo Escudero', phone: '+34 616 476 462', phoneDisplay: '616 47 64 62' },
  ],
  social: {
    facebook: 'https://www.facebook.com/asfalcat',
    twitter: 'https://twitter.com/asfalcat1',
    instagram: 'https://www.instagram.com/asfalcat',
    pinterest: 'https://es.pinterest.com/asfalcat',
  },
} as const;

/** Cifras clave usadas en la home. Derivadas del contenido real del sitio. */
export const stats = [
  { value: '9.000', unit: 'm²', key: 'turf' },
  { value: '25', unit: '', key: 'streets' },
  { value: '5.000', unit: 'm²', key: 'tennis' },
  { value: '100', unit: '%', key: 'ownMeans' },
] as const;
