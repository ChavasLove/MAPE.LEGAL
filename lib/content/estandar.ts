/**
 * Estándar privado de debida diligencia MAPE.LEGAL — contenido público
 * (Etapa 2, brief v2.1, 12-nov-2026; copy humanizado el 2-dic-2026).
 *
 * Fuente única de la fecha, el estado, la ESTRUCTURA del estándar y de la
 * política de cadena de suministro, y del mapeo a los cinco pasos de la Guía
 * de Debida Diligencia de la OCDE. Las páginas /estandar, /politica-de-cadena,
 * /auditoria y /quienes-somos importan de aquí; ninguna escribe texto propio
 * con consecuencia jurídica.
 *
 * Reglas duras del borrador:
 *  - Los textos definitivos del estándar y de la política NO existen todavía.
 *    Cada sección publica su título y su alcance; `texto` vale null hasta que
 *    haya una redacción aprobada. No inventar redacciones, umbrales, auditores
 *    ni resultados.
 *  - Lo que ve el visitante no lleva marcas de trabajo (corchetes de pendiente,
 *    códigos de versión internos, nombres de roles del equipo). Esas notas
 *    viven solo en comentarios de código.
 *  - Ninguna superficie pública nombra a compradores, comercializadores ni
 *    plantas: la cadena se describe con CADENA_DESCRIPCION_PUBLICA.
 *  - CHT es desarrolladora y titular de la plataforma y del estándar; no
 *    compra ni vende mineral. El texto de identidad vive en copy-legal.ts.
 *  - Una cita legal que el equipo legal aún no confirma contra La Gaceta NO
 *    se publica en el cuerpo de las secciones: la sección remite al aviso
 *    legal (baseLegalEnAvisoLegal), donde vive con su rótulo de revisión. Antes de citar la Ley General de Minería,
 *    contrastar contra LGM_ARTICULOS_ANULADOS (lib/legal/vigenciaLGM.ts).
 *  - El estándar está ALINEADO con las guías OCDE y LBMA (y con CRAFT) como
 *    referencias de diseño: eso no implica certificación, membresía ni aval.
 *    Nunca "certificado", "reconocido" ni "acreditado" por ellas.
 *  - DEC-2026-11-27-2: marketplace ABIERTO, sin exclusividad de compra y
 *    sin destino único; los municipios pueden adoptar el estándar. El contenido
 *    público no trata reactivos ni procesos químicos de beneficio.
 */

import { RAZON_SOCIAL } from './copy-legal'

/* ── Fecha y estado ─────────────────────────────────────────────────── */

const MESES = [
  'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
  'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre',
] as const

/** "2026-11-12" → "12 de noviembre de 2026" (sin depender del locale del servidor). */
export function fechaLarga(iso: string): string {
  const [anio, mes, dia] = iso.split('-').map(Number)
  if (!anio || !mes || !dia || mes > 12) return iso
  return `${dia} de ${MESES[mes - 1]} de ${anio}`
}

// Código interno de versión: NO se muestra al visitante. En público se dice
// "Borrador del <fecha>" (ESTANDAR_ROTULO_BORRADOR).
export const ESTANDAR_VERSION = '2.0-BORRADOR'
export const ESTANDAR_FECHA = '2026-11-12'
/** Rótulo público del documento. */
export const ESTANDAR_ROTULO_BORRADOR = `Borrador del ${fechaLarga(ESTANDAR_FECHA)}`
// Nota para el equipo: la aprobación pendiente es de CHT y del equipo legal.
export const ESTANDAR_ESTADO = 'Borrador, todavía sin aprobar'

export const POLITICA_CADENA_VERSION = '2.0-BORRADOR'
export const POLITICA_CADENA_FECHA = '2026-11-12'
export const POLITICA_CADENA_ROTULO_BORRADOR = `Borrador del ${fechaLarga(POLITICA_CADENA_FECHA)}`
export const POLITICA_CADENA_ESTADO = 'Borrador, todavía sin aprobar'

/* ── Auditoría externa ──────────────────────────────────────────────── */

export const AUDITORIA_RESUMEN_DISPONIBLE = false
export const AUDITORIA_CICLO = 'anual'
export const AUDITORIA_TEXTO_VACIO =
  'Todavía no hay un resumen de auditoría externa publicado. El primero se ' +
  'publicará aquí, con su fecha, cuando exista un informe real de un auditor ' +
  'externo.'

/* ── Cadena y contacto ──────────────────────────────────────────────── */

/** Única forma pública de nombrar la cadena. No sustituir por nombres propios. */
export const CADENA_DESCRIPCION_PUBLICA =
  'la cadena del oro de la minería artesanal y de pequeña escala, desde su ' +
  'origen hasta el mercado de destino'

/** Alineación con las guías internacionales (referencias de diseño, no certificación). */
export const ALINEACION_OCDE_LBMA =
  'Alineado con la Guía de Debida Diligencia de la OCDE y con la LBMA ' +
  'Responsible Gold Guidance'

export const CANAL_CORRECCIONES = 'gerencia@mape.legal'

/** Aviso de borrador del estándar (encabezado de /estandar). */
export const ESTANDAR_AVISO_BORRADOR =
  `Este documento es un borrador, con fecha ${fechaLarga(ESTANDAR_FECHA)}. ` +
  'Todavía no está aprobado y no crea obligaciones ni declara que alguien ' +
  '«ya cumple». Cuando se apruebe, se publicará con versión y fecha.'

/** Aviso de borrador de la política de cadena (encabezado de /politica-de-cadena). */
export const POLITICA_CADENA_AVISO_BORRADOR =
  `Este documento es un borrador, con fecha ${fechaLarga(POLITICA_CADENA_FECHA)}. ` +
  'Todavía no está aprobado y no crea obligaciones ni declara que alguien ' +
  '«ya cumple». El índice de temas está a la vista; el texto completo de ' +
  'cada apartado se publicará cuando esté aprobado.'

/** Remisión al aviso legal cuando la base legal de una sección sigue en revisión. */
export const BASE_LEGAL_REMISION = 'La base legal de esta sección está en el'
export const BASE_LEGAL_REMISION_ENLACE = 'Aviso legal'

/* ── Estructura del estándar ────────────────────────────────────────── */

export interface SeccionDocumento {
  numero: number
  titulo: string
  /** Alcance de la sección (qué regula), sin redacción definitiva. */
  alcance: string
  /** Fundamento normativo de referencia. Solo citas ya confirmadas por el equipo legal. */
  fundamento?: string
  /** true = la base legal aún no está confirmada; la sección remite al aviso legal. */
  baseLegalEnAvisoLegal?: boolean
  /** Texto definitivo aprobado; null mientras el documento sea borrador. */
  texto: string | null
}

export const ESTANDAR_SECCIONES: readonly SeccionDocumento[] = [
  {
    numero: 1,
    titulo: 'Alcance y titularidad',
    alcance:
      `A quién aplica el estándar (${CADENA_DESCRIPCION_PUBLICA}), quién es su ` +
      `titular (${RAZON_SOCIAL}) y qué no es: no sustituye actos oficiales ni ` +
      'es una autoridad.',
    texto: null,
  },
  {
    numero: 2,
    titulo: 'Definiciones',
    alcance:
      'Qué significa cada término del estándar: fuente, lote, paso de ' +
      'custodia, titular de beneficio, comercializador, planta participante, ' +
      'auditor externo y consentimiento informado.',
    texto: null,
  },
  {
    numero: 3,
    titulo: 'Registro de fuentes',
    alcance:
      'Qué datos y documentos anota el comercializador de cada fuente de ' +
      'mineral antes de recibir un lote, y cómo se guardan.',
    // La cita del Reglamento 042-2013 (Art. 43, incisos c, e y f, del Reglamento) sigue en revisión
    // legal: aquí solo se remite a la tabla de /aviso-legal.
    baseLegalEnAvisoLegal: true,
    texto: null,
  },
  {
    numero: 4,
    titulo: 'Elegibilidad del origen',
    alcance:
      'Qué debe cumplir una fuente para ser aceptada: tener permiso municipal ' +
      'vigente y estar dentro del área delimitada por INHGEOMIN; y, cuando la ' +
      'ley la exige, contar con la constancia de la consulta previa, libre e ' +
      'informada (CLPI). De una fuente sin permiso vigente o fuera de área no ' +
      'pueden salir lotes.',
    // La cita del Art. 90 de la Ley sigue en revisión legal: aquí solo se
    // remite a la tabla de /aviso-legal.
    baseLegalEnAvisoLegal: true,
    texto: null,
  },
  {
    numero: 5,
    titulo: 'Cadena de custodia',
    alcance:
      'Cada lote deja una secuencia de pasos. En cada paso se anota quién lo ' +
      'tuvo, cuándo, dónde, cuánto pesaba y su ley. Nada se borra: una ' +
      'corrección es un paso nuevo que remite al anterior.',
    texto: null,
  },
  {
    numero: 6,
    titulo: 'Conciliación de pesos',
    // El valor del umbral está pendiente de definición: no se inventa.
    alcance:
      'Se compara el peso del lote entre los puntos de la cadena (origen, ' +
      'acopio, laboratorio, refinado). Si la diferencia supera lo aceptable, ' +
      'se genera una alerta y el lote queda detenido. El margen de diferencia ' +
      'aceptable entre pesadas todavía no está fijado.',
    texto: null,
  },
  {
    numero: 7,
    titulo: 'Pagos bancarios e identificables',
    alcance:
      'Todo pago al productor se hace por banco, con una referencia que se ' +
      'pueda comprobar. El efectivo no se admite: si se registra un pago en ' +
      'efectivo, el lote queda detenido.',
    texto: null,
  },
  {
    numero: 8,
    titulo: 'Consentimiento informado para el acceso al expediente',
    alcance:
      'La planta participante solo puede ver el expediente del productor si ' +
      'este lo autoriza por escrito, sabiendo para qué y hasta dónde. El ' +
      'productor puede retirar su autorización: desde ese momento se cierra ' +
      'el acceso, y se conserva el registro de quién consultó antes.',
    texto: null,
  },
  {
    numero: 9,
    titulo: 'Roles y acceso',
    alcance:
      'Qué puede ver cada persona según su rol (productor, comercializador, ' +
      'planta, auditor, administración), y el registro de quién consulta o ' +
      'descarga información. Cada quien ve solo lo que le corresponde; nadie ' +
      've las condiciones comerciales de los demás.',
    texto: null,
  },
  {
    numero: 10,
    titulo: 'Fundición',
    alcance:
      'La fundición solo la hace el titular de beneficio identificado en ese ' +
      'paso. Si quien aparece fundiendo es el comercializador, el registro se ' +
      'rechaza.',
    texto: null,
  },
  {
    numero: 11,
    titulo: 'Auditoría externa anual',
    alcance:
      'Un auditor externo revisa el sistema una vez al año y puede consultar ' +
      'y descargar la información. El resumen se publica en la página de ' +
      'auditoría, con su fecha, solo cuando exista un informe real.',
    texto: null,
  },
  {
    numero: 12,
    titulo: 'Correcciones y contacto',
    alcance:
      `Cómo avisar de un error y a dónde escribir: ${CANAL_CORRECCIONES}. Toda ` +
      'corrección queda anotada con su fecha, como un paso nuevo.',
    texto: null,
  },
]

/* ── Estructura de la política de cadena de suministro ──────────────── */
/*
 * Compromisos del Anexo II de la Guía OCDE adoptados como política PRIVADA de
 * la cadena. La política está alineada con la Guía como referencia de diseño;
 * adoptar su estructura no implica certificación, membresía ni aval de la OCDE.
 * Sin sección sobre reactivos de beneficio en lo público (DEC-2026-11-26-1).
 */

export const POLITICA_CADENA_SECCIONES: readonly SeccionDocumento[] = [
  {
    numero: 1,
    titulo: 'Alcance y naturaleza de la política',
    alcance:
      `Política privada de ${CADENA_DESCRIPCION_PUBLICA}, que adoptan quienes ` +
      'se adhieren al estándar. Toma como referencia de diseño el Anexo II de ' +
      'la Guía de Debida Diligencia de la OCDE.',
    texto: null,
  },
  {
    numero: 2,
    titulo: 'Abusos graves — no tolerancia',
    alcance:
      'No se acepta mineral vinculado a tortura, trabajo forzoso, las peores ' +
      'formas de trabajo infantil, violaciones graves de derechos humanos o ' +
      'crímenes de guerra.',
    texto: null,
  },
  {
    numero: 3,
    titulo: 'Grupos armados no estatales — no tolerancia',
    alcance:
      'No se acepta mineral que financie o beneficie, de forma directa o ' +
      'indirecta, a grupos armados no estatales.',
    texto: null,
  },
  {
    numero: 4,
    titulo: 'Fuerzas de seguridad públicas o privadas — mitigación',
    alcance:
      'Cómo se maneja el riesgo cuando hay fuerzas de seguridad en la zona de ' +
      'extracción o en el transporte.',
    texto: null,
  },
  {
    numero: 5,
    titulo: 'Sobornos y falsificación del origen — mitigación',
    alcance:
      'Se rechazan los pagos indebidos y las declaraciones de origen falsas; ' +
      'qué se hace cuando se detecta ese riesgo.',
    texto: null,
  },
  {
    numero: 6,
    titulo: 'Lavado de activos — mitigación',
    alcance:
      'El pago por banco, con referencia comprobable, es el control ' +
      'principal; se coopera con las autoridades competentes cuando corresponde.',
    texto: null,
  },
  {
    numero: 7,
    titulo: 'Impuestos, regalías y tasas — mitigación',
    alcance:
      'Quienes participan en la cadena se comprometen a cumplir sus ' +
      'obligaciones tributarias y mineras con el Estado.',
    texto: null,
  },
  {
    numero: 8,
    titulo: 'Consulta previa, libre e informada (CLPI)',
    alcance:
      'No se acepta mineral de territorios de pueblos indígenas o tribales si ' +
      'no consta la consulta previa, libre e informada que la ley exige. ' +
      'Referencia: Convenio 169 de la OIT.',
    texto: null,
  },
  {
    numero: 9,
    titulo: 'Revisión y versiones',
    alcance:
      'Cómo se revisa la política, con cuánta anticipación se publica una ' +
      'versión nueva y dónde quedan a la vista las anteriores.',
    texto: null,
  },
]

/* ── Mapeo a los cinco pasos de la Guía OCDE ────────────────────────── */

export interface PasoOcde {
  paso: 1 | 2 | 3 | 4 | 5
  titulo: string
  /** Qué contempla la plataforma para responder al paso. */
  modulos: readonly string[]
}

/** Cinco pasos. No existe un sexto. */
export const MAPEO_OCDE: readonly PasoOcde[] = [
  {
    paso: 1,
    titulo: 'Establecer sistemas sólidos de gestión',
    modulos: [
      'CHT es titular del estándar y de la plataforma',
      'Acceso según el rol de cada persona',
      'Registro de fuentes',
      'Cada lote deja una secuencia de pasos; nada se borra, una corrección es un paso nuevo',
      'Pagos por banco, con referencia comprobable',
      'Política de cadena de suministro publicada',
    ],
  },
  {
    paso: 2,
    titulo: 'Identificar y evaluar los riesgos de la cadena',
    modulos: [
      'Se detienen las fuentes sin permiso vigente o fuera del área delimitada',
      'No se acepta un origen sin la consulta previa que la ley exige',
      'Comparación de pesos y alertas',
      'Se detecta el acceso a un expediente sin autorización del productor',
    ],
  },
  {
    paso: 3,
    titulo: 'Diseñar y aplicar una estrategia frente a los riesgos',
    modulos: [
      'El lote queda detenido si hay pago en efectivo, pago sin referencia bancaria, fuente sin permiso, fundición hecha por quien no es el titular de beneficio o una diferencia de peso mayor a la aceptable',
      'Registro de quién consulta y descarga información',
      'Cada quien ve solo lo que le corresponde; nadie ve las condiciones comerciales de los demás',
    ],
  },
  {
    paso: 4,
    titulo: 'Auditoría independiente de la debida diligencia',
    modulos: [
      'Un auditor externo con su propio acceso',
      'Puede consultar y descargar la información',
      'Revisión una vez al año',
      'Resumen anual publicado cuando exista un informe real',
    ],
  },
  {
    paso: 5,
    titulo: 'Informar anualmente sobre la debida diligencia',
    modulos: [
      'Página pública del resumen de auditoría',
      'Fecha de cada documento a la vista',
      'Sin resultados inventados: se dice que no hay informe hasta que exista el primero',
    ],
  },
]

/* ── Referencias de diseño ──────────────────────────────────────────── */

export interface ReferenciaDiseno {
  nombre: string
  detalle: string
}

export const REFERENCIAS_DISENO: readonly ReferenciaDiseno[] = [
  {
    nombre: 'Guía de Debida Diligencia de la OCDE para cadenas de suministro responsables de minerales',
    detalle: '3.ª edición (2016), incluido el Anexo II (política modelo).',
  },
  {
    nombre: 'LBMA Responsible Gold Guidance',
    detalle: 'Guía de oro responsable de la London Bullion Market Association.',
  },
  {
    nombre: 'CRAFT 2.1',
    detalle: 'Código para la mitigación de riesgos en la minería artesanal y de pequeña escala.',
  },
]

/** Frase obligatoria junto a cada referencia de diseño. */
export const REFERENCIAS_DISENO_NOTA =
  'El estándar está alineado con esta guía como referencia de diseño; no ' +
  'implica certificación, membresía ni aval.'

/* ── Sello complementario y documento oficial ───────────────────────── */

/** Nota del sello frente al Certificado de Origen oficial, para /estandar. */
export const SELLO_NOTA_ESTANDAR =
  'El sello MAPE.LEGAL es voluntario y complementario. El Certificado de ' +
  'Origen oficial lo emite el titular del derecho minero y lo autentica la ' +
  'Autoridad Minera o Municipal (Art. 35 del Reglamento Especial MAPE, ' +
  'Acuerdo 088-B-2018). El estándar registra ese documento; no lo emite ni ' +
  'lo sustituye.'
