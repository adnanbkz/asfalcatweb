import type { Lang } from '../i18n/config';

type L10n = Record<Lang, string>;

export interface LegalSection {
  heading: L10n;
  body: Record<Lang, string[]>;
}

export interface LegalPage {
  slug: string;
  title: L10n;
  intro: L10n;
  sections: LegalSection[];
}

/*
 * ATENCIÓN — Textos legales de base.
 * Faltan datos que sólo puede aportar la empresa y que son obligatorios por la
 * LSSI-CE (art. 10): CIF y datos de inscripción en el Registro Mercantil.
 * Están marcados como [CIF] y [DATOS REGISTRALES] en el texto.
 * Deben completarse y ser revisados por un asesor antes de publicar.
 */

export const legalPages: LegalPage[] = [
  {
    slug: 'aviso-legal',
    title: { es: 'Aviso legal', ca: 'Avís legal', en: 'Legal notice' },
    intro: {
      es: 'Condiciones generales de uso del sitio web, de acuerdo con la Ley 34/2002, de servicios de la sociedad de la información y de comercio electrónico (LSSI-CE).',
      ca: 'Condicions generals d’ús del lloc web, d’acord amb la Llei 34/2002, de serveis de la societat de la informació i de comerç electrònic (LSSI-CE).',
      en: 'General terms of use of this website, in accordance with Spanish Law 34/2002 on information society services and electronic commerce (LSSI-CE).',
    },
    sections: [
      {
        heading: { es: 'Titular del sitio web', ca: 'Titular del lloc web', en: 'Website owner' },
        body: {
          es: [
            'Denominación social: J.J. ASFALCAT, S.L.',
            'CIF: [CIF]',
            'Domicilio social: C/ Anoia, 1, Nave 9, 08130 Santa Perpètua de Mogoda (Barcelona)',
            'Teléfono: 93 560 78 83',
            'Correo electrónico: info@asfalcat.com',
            'Datos registrales: [DATOS REGISTRALES]',
          ],
          ca: [
            'Denominació social: J.J. ASFALCAT, S.L.',
            'CIF: [CIF]',
            'Domicili social: C/ Anoia, 1, Nau 9, 08130 Santa Perpètua de Mogoda (Barcelona)',
            'Telèfon: 93 560 78 83',
            'Correu electrònic: info@asfalcat.com',
            'Dades registrals: [DADES REGISTRALS]',
          ],
          en: [
            'Company name: J.J. ASFALCAT, S.L.',
            'Tax ID (CIF): [CIF]',
            'Registered office: C/ Anoia, 1, Nave 9, 08130 Santa Perpètua de Mogoda (Barcelona), Spain',
            'Phone: +34 93 560 78 83',
            'Email: info@asfalcat.com',
            'Registry details: [REGISTRY DETAILS]',
          ],
        },
      },
      {
        heading: { es: 'Objeto', ca: 'Objecte', en: 'Purpose' },
        body: {
          es: [
            'Este sitio web tiene por objeto dar a conocer los servicios de construcción y obra civil que presta J.J. ASFALCAT, S.L., así como facilitar el contacto con la empresa. El acceso y la navegación por el sitio atribuyen la condición de usuario e implican la aceptación de las presentes condiciones.',
          ],
          ca: [
            'Aquest lloc web té per objecte donar a conèixer els serveis de construcció i obra civil que presta J.J. ASFALCAT, S.L., així com facilitar el contacte amb l’empresa. L’accés i la navegació pel lloc atribueixen la condició d’usuari i impliquen l’acceptació d’aquestes condicions.',
          ],
          en: [
            'The purpose of this website is to present the construction and civil engineering services provided by J.J. ASFALCAT, S.L. and to facilitate contact with the company. Accessing and browsing the site confers user status and implies acceptance of these terms.',
          ],
        },
      },
      {
        heading: {
          es: 'Propiedad intelectual e industrial',
          ca: 'Propietat intel·lectual i industrial',
          en: 'Intellectual and industrial property',
        },
        body: {
          es: [
            'Los contenidos de este sitio web —textos, fotografías de obras, diseño gráfico, código fuente, logotipos y marcas— son titularidad de J.J. ASFALCAT, S.L. o de terceros que han autorizado su uso, y están protegidos por la normativa de propiedad intelectual e industrial.',
            'Queda prohibida su reproducción, distribución, comunicación pública o transformación sin autorización expresa del titular.',
          ],
          ca: [
            'Els continguts d’aquest lloc web —textos, fotografies d’obres, disseny gràfic, codi font, logotips i marques— són titularitat de J.J. ASFALCAT, S.L. o de tercers que n’han autoritzat l’ús, i estan protegits per la normativa de propietat intel·lectual i industrial.',
            'Queda prohibida la seva reproducció, distribució, comunicació pública o transformació sense autorització expressa del titular.',
          ],
          en: [
            'The contents of this website — texts, project photographs, graphic design, source code, logos and trademarks — are owned by J.J. ASFALCAT, S.L. or by third parties who have authorised their use, and are protected by intellectual and industrial property law.',
            'Their reproduction, distribution, public communication or transformation without the owner’s express authorisation is prohibited.',
          ],
        },
      },
      {
        heading: {
          es: 'Responsabilidad',
          ca: 'Responsabilitat',
          en: 'Liability',
        },
        body: {
          es: [
            'J.J. ASFALCAT, S.L. procura que la información publicada sea exacta y esté actualizada, pero no garantiza la ausencia de errores ni la disponibilidad ininterrumpida del sitio. Las imágenes de obras tienen carácter ilustrativo y no constituyen oferta contractual.',
            'Los presupuestos y condiciones de contratación se formalizan siempre por escrito y de forma individual para cada obra.',
          ],
          ca: [
            'J.J. ASFALCAT, S.L. procura que la informació publicada sigui exacta i estigui actualitzada, però no garanteix l’absència d’errors ni la disponibilitat ininterrompuda del lloc. Les imatges d’obres tenen caràcter il·lustratiu i no constitueixen oferta contractual.',
            'Els pressupostos i condicions de contractació es formalitzen sempre per escrit i de manera individual per a cada obra.',
          ],
          en: [
            'J.J. ASFALCAT, S.L. endeavours to keep the published information accurate and up to date, but does not guarantee the absence of errors or uninterrupted availability of the site. Project images are illustrative and do not constitute a contractual offer.',
            'Quotes and contracting terms are always formalised in writing and individually for each project.',
          ],
        },
      },
      {
        heading: {
          es: 'Legislación aplicable',
          ca: 'Legislació aplicable',
          en: 'Applicable law',
        },
        body: {
          es: [
            'Las presentes condiciones se rigen por la legislación española. Para la resolución de cualquier controversia, las partes se someten a los juzgados y tribunales del domicilio del usuario cuando éste tenga la condición de consumidor.',
          ],
          ca: [
            'Aquestes condicions es regeixen per la legislació espanyola. Per a la resolució de qualsevol controvèrsia, les parts se sotmeten als jutjats i tribunals del domicili de l’usuari quan aquest tingui la condició de consumidor.',
          ],
          en: [
            'These terms are governed by Spanish law. For the resolution of any dispute, the parties submit to the courts of the user’s domicile where the user is a consumer.',
          ],
        },
      },
    ],
  },
  {
    slug: 'privacidad',
    title: {
      es: 'Política de privacidad',
      ca: 'Política de privacitat',
      en: 'Privacy policy',
    },
    intro: {
      es: 'Información sobre el tratamiento de datos personales conforme al Reglamento (UE) 2016/679 (RGPD) y a la Ley Orgánica 3/2018 (LOPDGDD).',
      ca: 'Informació sobre el tractament de dades personals conforme al Reglament (UE) 2016/679 (RGPD) i a la Llei Orgànica 3/2018 (LOPDGDD).',
      en: 'Information on the processing of personal data under Regulation (EU) 2016/679 (GDPR) and Spanish Organic Law 3/2018 (LOPDGDD).',
    },
    sections: [
      {
        heading: { es: 'Responsable del tratamiento', ca: 'Responsable del tractament', en: 'Data controller' },
        body: {
          es: [
            'J.J. ASFALCAT, S.L., con CIF [CIF] y domicilio en C/ Anoia, 1, Nave 9, 08130 Santa Perpètua de Mogoda (Barcelona).',
            'Correo electrónico de contacto: info@asfalcat.com · Teléfono: 93 560 78 83',
          ],
          ca: [
            'J.J. ASFALCAT, S.L., amb CIF [CIF] i domicili al C/ Anoia, 1, Nau 9, 08130 Santa Perpètua de Mogoda (Barcelona).',
            'Correu electrònic de contacte: info@asfalcat.com · Telèfon: 93 560 78 83',
          ],
          en: [
            'J.J. ASFALCAT, S.L., Tax ID [CIF], registered at C/ Anoia, 1, Nave 9, 08130 Santa Perpètua de Mogoda (Barcelona), Spain.',
            'Contact email: info@asfalcat.com · Phone: +34 93 560 78 83',
          ],
        },
      },
      {
        heading: { es: 'Finalidad y base jurídica', ca: 'Finalitat i base jurídica', en: 'Purpose and legal basis' },
        body: {
          es: [
            'Los datos facilitados a través del formulario de contacto se tratan con la única finalidad de atender su solicitud de información o de presupuesto y mantener la comunicación comercial derivada de ella.',
            'La base jurídica del tratamiento es el consentimiento del interesado y la aplicación de medidas precontractuales a petición suya (art. 6.1.a y 6.1.b del RGPD).',
          ],
          ca: [
            'Les dades facilitades a través del formulari de contacte es tracten amb l’única finalitat d’atendre la seva sol·licitud d’informació o de pressupost i mantenir la comunicació comercial que se’n derivi.',
            'La base jurídica del tractament és el consentiment de l’interessat i l’aplicació de mesures precontractuals a petició seva (art. 6.1.a i 6.1.b del RGPD).',
          ],
          en: [
            'Data provided through the contact form is processed for the sole purpose of responding to your information or quotation request and maintaining the related commercial communication.',
            'The legal basis for processing is the data subject’s consent and the application of pre-contractual measures at their request (Art. 6(1)(a) and 6(1)(b) GDPR).',
          ],
        },
      },
      {
        heading: { es: 'Conservación de los datos', ca: 'Conservació de les dades', en: 'Data retention' },
        body: {
          es: [
            'Los datos se conservarán durante el tiempo necesario para atender su solicitud y, posteriormente, durante los plazos legalmente exigibles para atender posibles responsabilidades derivadas del tratamiento.',
          ],
          ca: [
            'Les dades es conservaran durant el temps necessari per atendre la seva sol·licitud i, posteriorment, durant els terminis legalment exigibles per atendre possibles responsabilitats derivades del tractament.',
          ],
          en: [
            'Data will be kept for as long as necessary to handle your request and thereafter for the periods legally required to address any liabilities arising from the processing.',
          ],
        },
      },
      {
        heading: { es: 'Destinatarios', ca: 'Destinataris', en: 'Recipients' },
        body: {
          es: [
            'No se cederán datos a terceros salvo obligación legal. Los proveedores tecnológicos que dan soporte al sitio web (alojamiento y correo electrónico) actúan como encargados del tratamiento y están vinculados por contrato conforme al artículo 28 del RGPD.',
          ],
          ca: [
            'No se cediran dades a tercers llevat d’obligació legal. Els proveïdors tecnològics que donen suport al lloc web (allotjament i correu electrònic) actuen com a encarregats del tractament i estan vinculats per contracte conforme a l’article 28 del RGPD.',
          ],
          en: [
            'Data will not be shared with third parties except where legally required. The technology providers supporting this website (hosting and email) act as data processors and are bound by contract under Article 28 GDPR.',
          ],
        },
      },
      {
        heading: { es: 'Derechos del interesado', ca: 'Drets de l’interessat', en: 'Your rights' },
        body: {
          es: [
            'Puede ejercer los derechos de acceso, rectificación, supresión, limitación del tratamiento, portabilidad y oposición dirigiéndose por escrito a info@asfalcat.com o al domicilio social indicado, adjuntando copia de un documento identificativo.',
            'Asimismo, tiene derecho a presentar una reclamación ante la Agencia Española de Protección de Datos (www.aepd.es) si considera que el tratamiento no se ajusta a la normativa vigente.',
          ],
          ca: [
            'Pot exercir els drets d’accés, rectificació, supressió, limitació del tractament, portabilitat i oposició adreçant-se per escrit a info@asfalcat.com o al domicili social indicat, adjuntant còpia d’un document identificatiu.',
            'Així mateix, té dret a presentar una reclamació davant l’Agència Espanyola de Protecció de Dades (www.aepd.es) si considera que el tractament no s’ajusta a la normativa vigent.',
          ],
          en: [
            'You may exercise your rights of access, rectification, erasure, restriction of processing, portability and objection by writing to info@asfalcat.com or to the registered office above, enclosing a copy of an identity document.',
            'You also have the right to lodge a complaint with the Spanish Data Protection Agency (www.aepd.es) if you consider that the processing does not comply with applicable law.',
          ],
        },
      },
      {
        heading: { es: 'Cookies', ca: 'Galetes', en: 'Cookies' },
        body: {
          es: [
            'Este sitio web no utiliza cookies de analítica ni de publicidad. Únicamente puede instalar cookies técnicas de terceros al cargar el mapa de localización incrustado en la página de contacto, sobre las que le informa el proveedor correspondiente.',
          ],
          ca: [
            'Aquest lloc web no utilitza galetes d’analítica ni de publicitat. Únicament pot instal·lar galetes tècniques de tercers en carregar el mapa de localització incrustat a la pàgina de contacte, sobre les quals l’informa el proveïdor corresponent.',
          ],
          en: [
            'This website does not use analytics or advertising cookies. Third-party technical cookies may only be set when loading the location map embedded on the contact page, about which the relevant provider informs you.',
          ],
        },
      },
    ],
  },
];
