export const SITE = 'https://fidelizaciondeclientes.com';
export const NOMBRE = 'Escuela de Fidelización';
export const CORREO = 'hola@fidelizaciondeclientes.com';
// UTM (D7): utm_campaign = <lugar>__<ruta>. lugar: bloque | transicion | barra | guia. ruta: slug de la página («home» para «/»; en rutas anidadas, el último tramo).
export const ruta = (path: string) => path.replace(/^\/+|\/+$/g, '').split('/').pop() || 'home';
export const almendroUrl = (lugar: 'bloque' | 'transicion' | 'barra' | 'guia', path: string) =>
  `https://merchant.almendroapp.com/business/sign_up?utm_source=fidelizaciondeclientes.com&utm_medium=referral&utm_campaign=${lugar}__${ruta(path)}`;

export const NAV = [
  { href: '/curso/', label: 'El curso' },
  { href: '/calculadora-valor-del-cliente/', label: 'Calculadora' },
];

export interface Leccion {
  n: number;
  slug: string;
  corto: string; // etiqueta del mapa
  h1: string;
  title: string;
  description: string;
  min: number;
}

export const LECCIONES: Leccion[] = [
  {
    n: 1, slug: '1-que-es-fidelizar', corto: 'Qué es fidelizar y por qué cuesta menos',
    h1: 'Qué es fidelizar clientes y por qué te cuesta menos que buscar nuevos',
    title: 'Cómo fidelizar clientes y por qué cuesta menos · Lección 1',
    description: 'Lección 1: qué es la fidelización de clientes, por qué un cliente que vuelve te cuesta menos que uno nuevo y la cuenta para verlo en tu negocio.',
    min: 7,
  },
  {
    n: 2, slug: '2-conoce-a-tu-cliente-frecuente', corto: 'Conoce a tu cliente frecuente',
    h1: 'Conoce a tu cliente frecuente: quién vuelve y por qué',
    title: 'Cliente frecuente: cómo conocerlo · Lección 2',
    description: 'Lección 2: identifica a tus clientes frecuentes, qué compran, cuándo vienen y por qué te eligen, con una hoja de trabajo para tu mostrador.',
    min: 7,
  },
  {
    n: 3, slug: '3-cada-cuanto-vuelve', corto: 'Cada cuánto vuelve (frecuencia)',
    h1: 'Cada cuánto vuelve tu cliente: mide la frecuencia',
    title: 'Frecuencia de compra del cliente · Lección 3',
    description: 'Lección 3: mide cada cuántos días vuelve tu cliente, sin sistema caro, y úsalo para decidir cuántos sellos y cuándo mandarle un mensaje.',
    min: 7,
  },
  {
    n: 4, slug: '4-el-premio-que-funciona', corto: 'El premio que funciona',
    h1: 'El premio que funciona: cómo elegirlo sin regalar tu ganancia',
    title: 'Cómo elegir el premio de fidelización · Lección 4',
    description: 'Lección 4: cómo elegir un premio que tu cliente quiera y que tu negocio pueda pagar, con la cuenta del costo y ejemplos de mostrador.',
    min: 7,
  },
  {
    n: 5, slug: '5-programa-de-sellos-paso-a-paso', corto: 'Programa de sellos paso a paso',
    h1: 'Tu programa de sellos, paso a paso',
    title: 'Estrategias de fidelización de clientes: sellos · Lección 5',
    description: 'Lección 5: arma tu programa de sellos en 7 pasos: meta, sellos, premio, reglas, equipo, lanzamiento y revisión. Con hoja de trabajo imprimible.',
    min: 8,
  },
  {
    n: 6, slug: '6-cumpleanos-y-fechas', corto: 'Cumpleaños y fechas',
    h1: 'Cumpleaños y fechas especiales que traen clientes de vuelta',
    title: 'Cumpleaños de clientes y fechas clave · Lección 6',
    description: 'Lección 6: cómo usar el cumpleaños de tus clientes y las fechas de tu negocio para que vuelvan, sin regalar de más ni llenar de mensajes.',
    min: 7,
  },
  {
    n: 7, slug: '7-papel-o-digital', corto: 'Elige tu herramienta: papel o digital',
    h1: 'Elige tu herramienta: tarjeta de papel o digital',
    title: 'Tarjeta de lealtad de papel o digital · Lección 7',
    description: 'Lección 7: compara la tarjeta de lealtad de papel con la digital en costo, control y datos, y elige la que le va a tu negocio hoy.',
    min: 7,
  },
  {
    n: 8, slug: '8-mensajes-que-hacen-volver', corto: 'Mensajes que hacen volver',
    h1: 'Mensajes que hacen volver a tus clientes',
    title: 'Mensajes para que tus clientes regresen · Lección 8',
    description: 'Lección 8: qué mensaje mandar, a quién y cuándo para que tu cliente regrese, con plantillas para copiar y los errores que lo alejan.',
    min: 7,
  },
  {
    n: 9, slug: '9-resenas-y-boca-a-boca', corto: 'Reseñas y boca a boca',
    h1: 'Reseñas y boca a boca: que tus clientes te recomienden',
    title: 'Cómo pedir reseñas y recomendaciones · Lección 9',
    description: 'Lección 9: cómo pedir reseñas sin incomodar, cuándo hacerlo, qué responder a una mala y cómo darle a tu cliente algo que contar.',
    min: 7,
  },
  {
    n: 10, slug: '10-mide-si-funciona', corto: 'Mide si funciona',
    h1: 'Mide si tu programa de fidelización funciona',
    title: 'Cómo medir la fidelización de clientes · Lección 10',
    description: 'Lección 10: las 5 cuentas para saber si tu programa de fidelización funciona, cada cuánto revisarlas y qué cambiar si no da resultado.',
    min: 7,
  },
];

export const leccionPath = (l: Leccion) => `/curso/${l.slug}/`;

export const orgLd = {
  '@type': 'Organization',
  '@id': `${SITE}/#org`,
  name: NOMBRE,
  url: `${SITE}/`,
  logo: `${SITE}/icon-512.png`,
};

export const websiteLd = {
  '@type': 'WebSite',
  '@id': `${SITE}/#web`,
  name: NOMBRE,
  url: `${SITE}/`,
  inLanguage: 'es',
  publisher: { '@id': `${SITE}/#org` },
};

export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    item: `${SITE}${it.path}`,
  })),
});

export const howToLd = (name: string, path: string, pasos: { name: string; text: string }[]) => ({
  '@type': 'HowTo',
  name,
  url: `${SITE}${path}`,
  step: pasos.map((p, i) => ({ '@type': 'HowToStep', position: i + 1, name: p.name, text: p.text })),
});
