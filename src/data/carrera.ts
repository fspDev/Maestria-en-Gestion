// ============================================================
// Datos de la carrera. Editá acá los textos y la página se
// actualiza sola: no hace falta tocar los componentes.
// ============================================================

export const sitio = {
  titulo: 'Maestría en Gestión Punilla',
  descripcion:
    'Maestría en Gestión y Asesoramiento Pedagógico de las Organizaciones Educativas (UNR, Facultad de Humanidades y Artes). Cursado mixto en San Antonio de Arredondo, Valle de Punilla, Córdoba. Validez nacional.',
};

export const carrera = {
  nombreOficial: 'Maestría en Gestión y Asesoramiento Pedagógico de las Organizaciones Educativas',
  titulo: 'Magíster en Gestión y Asesoramiento Pedagógico de las Organizaciones Educativas',
  universidad: 'Universidad Nacional de Rosario',
  facultad: 'Facultad de Humanidades y Artes',
  tipo: 'Maestría profesional',
  horas: 760,
  espacios: 16,
  trabajoFinal: 'Proyecto de intervención institucional',
  sede: 'San Antonio de Arredondo',
  region: 'Valle de Punilla, Córdoba',
  convenio: 'Municipalidad de San Antonio de Arredondo',
  urlFacultad:
    'https://fhumyar.unr.edu.ar/maestria-en-gestion-y-asesoramiento-pedagogico-de-las-organizaciones-educativas/',
};

// Próxima cohorte
export const cohorte = {
  inicio: 'Marzo de 2027',
  // Cada ítem: cifra destacada + aclaración.
  cursada: [
    { valor: '16 meses de cursada', detalle: 'Un seminario por mes' },
    { valor: '7 presenciales', detalle: 'Un viernes y sábado al mes' },
    { valor: '9 virtuales', detalle: '100 % en línea' },
  ],
  aranceles: [
    { concepto: 'Matriculación', monto: '$150.000' },
    { concepto: 'Cuota mensual', monto: '$150.000' },
  ],
  notaAranceles: 'Consultar por pago en cuotas de matrícula',
  coordinacion: ['Lic. Rosana Ahumada', 'Lic. Cristina Tapia'],
};

const mensajeWhatsApp = 'Hola, quiero información sobre la Maestría en Gestión Punilla';

export const contacto = {
  email: 'maestriaengestionpunilla@gmail.com',
  emailAsunto: 'Consulta Maestría en Gestión Punilla',
  telefono: '351 713-3278',
  telefonoE164: '+5493517133278',
  whatsapp: `https://wa.me/5493517133278?text=${encodeURIComponent(mensajeWhatsApp)}`,
};

export const validez = [
  {
    organismo: 'Universidad Nacional de Rosario',
    detalle: 'Carrera creada por Res. C.S. UNR 295/17 · Facultad de Humanidades y Artes',
  },
  {
    organismo: 'CONEAU',
    detalle: 'Dictamen favorable, Acta 481/18 (sesión del 7/5/2018)',
  },
  {
    organismo: 'Ministerio de Educación de la Nación',
    detalle: 'Reconocimiento oficial y validez nacional · RESOL-2023-2249-APN-ME',
  },
];

export const objetivos = [
  'Ejercer la gestión y el liderazgo institucional en sus dimensiones académica, administrativa y comunitaria.',
  'Diseñar, gestionar y evaluar programas y proyectos educativos, formales y no formales, públicos y privados.',
  'Brindar asesoramiento pedagógico a instituciones y equipos educativos.',
  'Usar herramientas de investigación para resolver problemas institucionales.',
  'Fortalecer el vínculo de la institución con su comunidad.',
];

export const destinatarios =
  'Docentes, equipos directivos y de supervisión, asesoría pedagógica y profesionales de instituciones o programas educativos.';

export const requisitos = [
  'Título universitario de grado (Profesorado, Licenciatura o equivalente) de universidades argentinas o extranjeras reconocidas.',
  'O bien, título de nivel superior no universitario de 4 años o más, con evaluación de antecedentes por la Comisión Académica.',
];

export const plan = [
  {
    letra: 'A',
    area: 'Formación teórico-metodológica',
    espacios: ['Epistemología', 'Lectura y Escritura Académica', 'Teorías Curriculares'],
  },
  {
    letra: 'B',
    area: 'Formación disciplinar',
    espacios: [
      'Análisis de las Instituciones Educativas',
      'Políticas Públicas y Legislación',
      'Política y Administración de las Instituciones Educativas',
      'Asesoramiento Pedagógico de las Instituciones Educativas',
      'Evaluación de las Instituciones Educativas',
      'Administración de Organizaciones Educativas',
      'Sistema Educativo',
      'Psicosociología de las Instituciones',
      'Gestión y Administración de las Instituciones Educativas',
      '2 seminarios electivos',
    ],
    electivos: [
      'Planificación Estratégica',
      'Sistemas Tutoriales',
      'Uso de TIC en las Instituciones Educativas',
      'Mediación Educativa',
      'Campo de la Educación no Formal',
    ],
  },
  {
    letra: 'C',
    area: 'Prácticas profesionales',
    espacios: ['Taller de Elaboración de Proyectos I', 'Taller de Elaboración de Proyectos II'],
  },
];
