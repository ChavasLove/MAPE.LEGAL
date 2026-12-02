/**
 * Fuente única de copy con consecuencia jurídica — Fase 2C.
 *
 * Regla arquitectónica: ningún componente escribe texto legal en línea.
 * Todo texto con consecuencia jurídica del sitio público se importa desde
 * este módulo, para que la revisión legal externa se haga sobre un solo
 * archivo.
 *
 * Las formulaciones marcadas como OBLIGATORIAS son encuadres aprobados y
 * deben usarse textualmente. No parafrasear sin revisión legal.
 */

/* ── Identidad (hotfix de neutralidad, 11-nov-2026) ─────────────────── */
/*
 * Una sola persona jurídica en las superficies públicas:
 *
 *  - Corporación Hondureña Tenka, S.A. (CHT) — TITULAR, DESARROLLADORA y
 *    OPERADORA de la plataforma MAPE.LEGAL. Presta servicios legales y mineros
 *    a los productores artesanales (expedientes, titulación, representación).
 *    NO compra ni vende mineral.
 *
 * MAPE.LEGAL es el nombre de la plataforma y del sello voluntario y
 * complementario de trazabilidad; no es una persona jurídica. MAPE.LEGAL no
 * compra, no vende ni intermedia oro, no administra fondos y cobra tarifas
 * fijas o por servicio, nunca ligadas al valor ni al volumen del oro. Ninguna
 * superficie pública nombra a un comprador. El precio publicado es SOLO
 * INFORMATIVO (DEC-2026-11-26-1 / DEC-2026-11-27-2): precio internacional del
 * oro convertido a lempiras por gramo de oro fino con el tipo de cambio de
 * COMPRA del BCH, sin ningún factor de compra; nunca un "precio de compra" ni
 * un porcentaje de la referencia internacional.
 *
 * Nota no bloqueante sobre la marca: el registro de la marca MAPE.LEGAL ante
 * el Instituto de la Propiedad NO está verificado. No se afirma que exista y
 * no se usan símbolos de marca registrada en ninguna superficie.
 */

/** Titular, desarrolladora y operadora de la plataforma MAPE.LEGAL. */
export const RAZON_SOCIAL = 'Corporación Hondureña Tenka, S.A.'

/** Rol de CHT, reutilizable tras su razón social (pie, JSON-LD, aviso legal). */
export const ROL_TITULAR = 'Titular y operadora de la plataforma MAPE.LEGAL'

/** Síntesis del rol de CHT en una oración, para párrafos descriptivos. */
export const ROL_CHT =
  'es titular, desarrolladora y operadora de la plataforma MAPE.LEGAL y ' +
  'presta servicios legales y mineros a los productores. No compra ni vende ' +
  'oro, no administra fondos y cobra tarifas fijas o por servicio, nunca ' +
  'ligadas al valor ni al volumen del oro.'

/**
 * OBLIGATORIA (DEC-2026-11-26-1) — identidad económica de CHT / MAPE.LEGAL.
 * Debe aparecer en las cuatro superficies de identidad (/quienes-somos,
 * portada, /aviso-legal y este módulo). Sin cifras de tarifas: no hay montos
 * aprobados y no se inventan.
 */
export const IDENTIDAD_FONDOS_TARIFAS =
  'CHT y MAPE.LEGAL no compran, no venden ni intermedian oro, no administran ' +
  'fondos y cobran tarifas fijas o por servicio, nunca ligadas al valor ni al ' +
  'volumen del oro.'

/**
 * Posicionamiento público de la plataforma (DEC-2026-11-27-2). Párrafo único
 * de /quienes-somos: reúne la definición del estándar y la del marketplace
 * abierto, para no repetir la misma idea en dos párrafos seguidos.
 */
export const POSICIONAMIENTO_PLATAFORMA =
  'MAPE.LEGAL es un estándar abierto y voluntario para documentar el origen ' +
  'del oro de la minería artesanal y de pequeña escala, y un marketplace ' +
  'sin exclusividad de compra: usted vende a quien elija. Está alineado con las ' +
  'guías de la OCDE y de la LBMA solo como referencia: no es una ' +
  'certificación ni un aval de la OCDE, la LBMA, CRAFT ni INHGEOMIN. Lo ' +
  `desarrolla ${RAZON_SOCIAL} (CHT), que no compra ni vende oro. Cualquier ` +
  'participante o municipalidad puede adoptarlo.'

/* ── Precio informativo y tipo de cambio (DEC-2026-11-26-1 / DEC-2026-11-27-2) ── */

/**
 * AVISO LITERAL — mostrarlo junto a toda vista de precio, calculadora y
 * boletín, y cada vez que María cotice. No parafrasear.
 */
export const AVISO_PRECIO_INFORMATIVO =
  'Precio internacional del oro convertido a lempiras por gramo de oro fino ' +
  'con el tipo de cambio de compra del Banco Central de Honduras (BCH), con ' +
  'fuente, fecha y hora de cada dato. Es solo informativo: no es una oferta ' +
  'de compra, ni un precio oficial, ni una garantía de pago. MAPE.LEGAL no ' +
  'compra, no vende ni intermedia oro y no administra fondos. Toda ' +
  'transacción se negocia libremente entre el productor y el comprador.'

/** La fórmula del precio, dicha en frases (acompaña a FORMULA_PRECIO_INFORMATIVO). */
export const FORMULA_PRECIO_EN_FRASES =
  'Tomamos el precio internacional del oro, en dólares por onza troy. Lo ' +
  'pasamos a lempiras con el tipo de cambio de compra del Banco Central de ' +
  'Honduras (BCH). El resultado se expresa en lempiras por gramo de oro fino. ' +
  'No aplicamos descuentos ni porcentajes.'

/** Fórmula pública del precio informativo (mostrar junto al precio, con fuente y fecha). */
export const FORMULA_PRECIO_INFORMATIVO =
  'Lempiras por gramo de oro fino = precio internacional del oro (USD por ' +
  'onza troy) × tipo de cambio de compra del BCH (L por USD) ÷ 31.1034768'

/** Rótulo público canónico del precio. Nunca "compra", "precio de compra" ni un porcentaje. */
export const ROTULO_PRECIO_INFORMATIVO =
  'Precio internacional del oro en lempiras por gramo de oro fino'

/** Rótulo breve para ticker, tarjetas y tablas. */
export const ROTULO_PRECIO_INFORMATIVO_BREVE = 'Oro en lempiras por gramo fino'

/** Calificativo obligatorio junto a toda cifra de precio. */
export const SOLO_INFORMATIVO = 'Solo informativo'

/**
 * ÚNICA fuente admitida del tipo de cambio que usa la plataforma: el tipo de
 * cambio de COMPRA del BCH. Un dato que no provenga del BCH no se publica ni
 * se etiqueta así; sin dato del BCH se muestra DATO_NO_DISPONIBLE.
 */
export const FUENTE_TIPO_CAMBIO = 'Banco Central de Honduras (BCH)'

/** Etiqueta pública del tipo de cambio. Solo se usa para un dato que proviene del BCH. */
export const ETIQUETA_TIPO_CAMBIO = 'Tipo de cambio de compra del BCH'

/** Texto cuando falta un insumo (oro, tipo de cambio o ambos). Nunca se estima. */
export const DATO_NO_DISPONIBLE = 'dato no disponible'

/** Marcador de módulos o funciones anunciados pero aún no operativos. */
export const EN_IMPLEMENTACION = 'En implementación'

/**
 * TEXTO LITERAL — declaración de conflicto de interés (Quiénes somos y
 * /aviso-legal). No nombra compradores. Willis confirma la redacción.
 */
export const CONFLICTO_INTERES_CHT =
  'Los socios de CHT tienen intereses en empresas del sector aurífero, ' +
  'incluida la comercialización de oro. Por eso el precio informativo se ' +
  'calcula con una fórmula pública y fija, y cada productor es libre de vender ' +
  'a quien quiera.'

/**
 * PIE DE PÁGINA — descargo corto, en un solo párrafo. El pie lo cierra con un
 * enlace a /aviso-legal, donde vive el texto completo. No se apila con otros
 * avisos ni se repite en el cuerpo de las páginas.
 */
export const PIE_DESCARGO =
  `MAPE.LEGAL es una plataforma de ${RAZON_SOCIAL} No compramos ni vendemos ` +
  'oro, no manejamos el dinero de las transacciones y no sustituimos el ' +
  'Certificado de Origen que emite el titular del derecho minero y autentica ' +
  'la autoridad. Las tarifas son fijas o por servicio, nunca según el valor ' +
  'o el volumen del oro.'

/**
 * Estándar privado de debida diligencia (Etapa 2, brief v2.1, 12-nov-2026).
 * Texto corto reutilizable en /estandar y /aviso-legal. La estructura, la
 * versión y el mapeo OCDE viven en lib/content/estandar.ts.
 */
/** Frase breve de la portada que presenta el estándar; el enlace a /estandar lo pone la página. */
export const PORTADA_ESTANDAR_FRASE =
  'También publicamos un estándar abierto para documentar de dónde sale el oro. No es una certificación.'
export const PORTADA_ESTANDAR_ENLACE = 'Conozca el estándar.'

export const ESTANDAR_NATURALEZA =
  'MAPE.LEGAL es un estándar privado, voluntario y abierto. Sirve para ' +
  'documentar el origen del oro de la minería artesanal y de pequeña escala, ' +
  'y su camino hasta el mercado. Está alineado con las guías de la OCDE y de ' +
  'la LBMA como referencia de diseño: no es una certificación, membresía ni ' +
  'aval de esas organizaciones, ni de CRAFT, ni de INHGEOMIN. Lo desarrolla ' +
  `${RAZON_SOCIAL}, que no compra ni vende oro. Cualquier participante o ` +
  'municipalidad puede adoptarlo; no hay comprador exclusivo.'

/**
 * Nota completa del sello frente al documento oficial. Es el texto largo:
 * se publica UNA vez, en /aviso-legal. El pie usa PIE_DESCARGO. La cita del
 * artículo 43 del Reglamento 042-2013 sigue sin confirmación del equipo
 * legal: se publica con el aviso humano, no como hecho.
 */
export const SELLO_NOTA_COMPLETA =
  'El Certificado de Origen o Certificación de Procedencia oficial lo emite ' +
  'el titular del derecho minero y debe ser autenticado por la Autoridad ' +
  'Minera o Municipal, conforme al artículo 35 del Reglamento Especial para ' +
  'la Minería Artesanal y la Pequeña Minería (Acuerdo Ejecutivo 088-B-2018). ' +
  'El sello o registro MAPE.LEGAL es otra cosa: un esquema voluntario y ' +
  'complementario de trazabilidad. No sustituye el documento oficial, no es ' +
  'un acto de INHGEOMIN ni de ninguna municipalidad, y no existe, a la ' +
  'fecha, un Acuerdo o Instructivo de INHGEOMIN publicado en La Gaceta que ' +
  'lo adopte.'

/*
 * Domicilio de la titular (CHT): local Nexcrea, Tegucigalpa.
 */
export const DOMICILIO_LINES = [
  'Local Nexcrea — Condominios Metrópolis',
  'Torre 1, Nivel 18',
  'Boulevard Suyapa, Tegucigalpa',
  'Francisco Morazán, Honduras',
] as const

export const CONTACTO = {
  whatsapp: '+504 9737 3139',
  whatsappHref: 'https://wa.me/50497373139',
  email: 'gerencia@mape.legal',
  emailHref: 'mailto:gerencia@mape.legal',
} as const

/* ── Formulaciones obligatorias (§1.2 del encargo) ──────────────────── */

/**
 * OBLIGATORIA — nota permanente del Certificado de Origen / Certificación
 * de Procedencia. Reformulada (10-nov-2026): el sello MAPE.LEGAL
 * es un registro voluntario y complementario de trazabilidad; no emite ni
 * respalda la emisión del documento oficial.
 */
export const CERTIFICADO_ORIGEN_NOTA =
  'El Certificado de Origen (o Certificación de Procedencia) oficial lo emite ' +
  'el titular del derecho minero y lo autentica la Autoridad Minera o ' +
  'Municipal (Art. 35 del Reglamento Especial MAPE). El sello MAPE.LEGAL es ' +
  'otra cosa: un registro voluntario y complementario de trazabilidad. No ' +
  'sustituye el documento oficial y no es un acto de INHGEOMIN.'


/**
 * Obligación genérica del comprador (Art. 37 LGM). Hotfix de neutralidad
 * (11-nov-2026): no nombra a ningún comprador ni afirma inscripción alguna.
 * NO se publica como bloque propio en /aviso-legal.
 */
export const REGISTRO_COMERCIALIZADOR =
  'Quien compra mineral debe estar inscrito en el Registro de ' +
  'Comercializadores de INHGEOMIN (Art. 37, Ley General de Minería). Esa ' +
  'inscripción le toca al comprador, no al productor que vende su propia ' +
  'producción.'

/**
 * Condición genérica de toda venta formal. Hotfix de neutralidad: no
 * presenta a ningún comprador; describe lo que exige la ley al comprador.
 */
export const CONDICION_COMPRA =
  'Un comprador formal solo adquiere mineral a quien tiene un derecho minero ' +
  'vigente y entrega, por cada lote, el Certificado de Origen o ' +
  'Certificación de Procedencia oficial (Art. 34, Reglamento Especial MAPE).'

/**
 * OBLIGATORIA — política de PUBLICACIÓN del precio informativo
 * (DEC-2026-11-26-1 / DEC-2026-11-27-2). La plataforma no compra.
 */
export const POLITICA_PRECIO =
  'Publicamos cada día el precio internacional del oro convertido a lempiras ' +
  'por gramo de oro fino, con el tipo de cambio de compra del Banco Central ' +
  'de Honduras (BCH), con su fuente y su fecha. No aplicamos descuentos ni ' +
  'porcentajes. Sirve para que usted compare la oferta que reciba de ' +
  'cualquier comprador.'

/**
 * OBLIGATORIA — encuadre de acceso a mercados. La exigencia proviene del
 * mercado comprador; no es una restricción impuesta al minero.
 */
export const MERCADOS_ACCESO =
  'Acceso a mercados que exigen Certificado de Origen oficial y prueba del origen del oro.'

/* ── Alianzas (DEC-2026-11-26-1 / DEC-2026-11-27-2) ─────────────────── */
/*
 * ÚNICA redacción pública permitida. Sin logos, sin nombres de personas, sin
 * "convenio firmado" ni "alianza firmada", sin montos. Si el estado cambia,
 * se actualiza aquí y en ningún otro lugar. No se nombra a ningún comprador.
 * Redacción calificada: la grafía correcta de la cooperativa es FINACOOP (dos oes).
 */
export const ALIANZAS_TITULO = 'Alianzas en curso'

export const ALIANZAS_NOTA =
  'Todavía no hay ningún convenio firmado. Publicamos el estado real de ' +
  'cada alianza, sin montos ni nombres de personas.'

export interface AlianzaEstado {
  entidad: string
  estado: string
}

export const ALIANZAS_ITEMS: readonly AlianzaEstado[] = [
  {
    entidad: 'FINACOOP', // carta de intención enviada con el acuerdo marco (MOU) adjunto; sin firmar
    estado:
      'El 27 de noviembre de 2026 le enviamos una carta de intención, con un acuerdo marco (MOU) adjunto. ' +
      'Ese acuerdo todavía no está firmado.',
  },
  { entidad: 'planetGOLD (PNUD)', estado: 'La carta de intención se está preparando.' },
]

/** OBLIGATORIA — libertad de comercialización del operador. */
export const LIBERTAD_VENTA =
  'La comercialización de productos minerales es libre (Art. 37, Ley ' +
  'General de Minería). Quien tiene el derecho minero decide a quién le ' +
  'vende su producción. MAPE.LEGAL no compra ni vende.'

/* ── Marketplace de publicaciones y municipalidades (DEC-2026-11-27-2) ── */

/** Título de /publicaciones. */
export const MARKETPLACE_TITULO = 'Publicaciones de los participantes'

/** Qué será el módulo. Sin filas ni cifras de ejemplo mientras esté en implementación. */
export const MARKETPLACE_INTRO =
  'Aquí cada participante publicará, con su propio nombre, cuánto estima ' +
  'producir y a qué precios compra o vende oro, y hasta cuándo vale lo que ' +
  'publica. Es un espacio abierto, sin exclusividad: usted compara y vende ' +
  'a quien elija.'

/** Reglas del módulo (una por viñeta). Cada línea niega lo que CHT no hace. */
export const MARKETPLACE_REGLAS = [
  'Los precios los publica cada participante. CHT no los carga, no los valida ni los garantiza.',
  'Estas publicaciones no sustituyen al precio informativo del oro que publicamos cada día.',
  'Solo se muestran las publicaciones vigentes. Una publicación retirada deja de verse, pero no se borra.',
  'Nadie tiene preferencia ni trato exclusivo: la comercialización de productos minerales es libre (Art. 37, Ley General de Minería).',
] as const

/**
 * Estado del espacio de publicaciones. Nota para el equipo: se cambia cuando
 * la migración 044 esté aprobada y aplicada.
 */
export const MARKETPLACE_ESTADO_NOTA =
  'Este espacio todavía no está abierto: no hay publicaciones y no mostramos ' +
  'ejemplos inventados.'

/** Título de /municipalidades. */
export const MUNICIPALIDADES_TITULO = 'Para municipalidades'

/** Propósito de la sección. Sin cifras, sin convenio con INHGEOMIN, sin prometer competencias de autoridad. */
export const MUNICIPALIDADES_INTRO =
  'El estándar MAPE.LEGAL es abierto: cualquier municipalidad puede adoptarlo ' +
  'para dar seguimiento al origen del oro de la minería artesanal y de ' +
  'pequeña escala de su territorio. Adoptarlo no le quita ni le cambia ' +
  'ninguna competencia a la municipalidad ni a la Autoridad Minera: el ' +
  'permiso municipal de minería artesanal y la autenticación del Certificado ' +
  'de Origen siguen siendo actos de la autoridad.'

/** Beneficios por actor: tono neutral, sin cifras ni promesas de resultado. */
export const MUNICIPALIDADES_BENEFICIOS = [
  {
    actor: 'Para el minero',
    texto:
      'Un registro comprobable del origen de su producción y un precio del oro ' +
      'publicado cada día, para negociar informado con el comprador que elija.',
  },
  {
    actor: 'Para la municipalidad',
    texto:
      'Una vista ordenada de las fuentes con permiso vigente en su territorio y de ' +
      'los lotes que salen de ellas, con fecha y responsable, sin tener que operar ' +
      'un sistema propio.',
  },
  {
    actor: 'Para el Estado',
    texto:
      'Información consistente sobre el origen del oro de la minería artesanal y de ' +
      'pequeña escala, útil para los mercados formales que piden demostrar de dónde ' +
      'sale el oro.',
  },
] as const

/** Qué implica adoptar el estándar (lista corta y sobria). */
export const MUNICIPALIDADES_ADOPCION = [
  'La municipalidad decide si adopta el estándar. Para consultar lo público no necesita convenio con INHGEOMIN ni con CHT.',
  'Los productores con permiso municipal vigente registran sus fuentes y sus lotes; la municipalidad consulta el seguimiento de su territorio.',
  'Las tarifas por los servicios de la plataforma son fijas o por servicio, nunca según el valor o el volumen del oro. Todavía no hay montos publicados.',
] as const

/** Estado honesto del producto de adopción municipal. */
export const MUNICIPALIDADES_ESTADO_NOTA =
  'El procedimiento para que una municipalidad adopte el estándar todavía se ' +
  'está construyendo. Hoy no hay municipios adheridos, y no prometemos plazos.'

/* ── Citas legales usadas en el sitio ───────────────────────────────── */
/*
 * Capa de vigencia (sentencia SCO-0090-2014, La Gaceta No. 37,158): antes de
 * añadir una cita de la Ley General de Minería, contrastar el artículo contra
 * LGM_ARTICULOS_ANULADOS en lib/legal/vigenciaLGM.ts — un artículo anulado no
 * puede fundamentar copy público. Revisión 2026-08-04: ninguna entrada actual
 * cita artículos anulados.
 */

export interface CitaLegal {
  norma: string
  articulo: string
  sintesis: string
  /**
   * true = el equipo legal aún no confirma la cita contra La Gaceta. En
   * público se rotula con CITA_EN_REVISION (solo en /aviso-legal) y NO se
   * afirma como hecho en la portada, /comercializacion, /precio ni /estandar.
   */
  enRevision?: boolean
}

/** Rótulo humano de una cita aún no confirmada por el equipo legal. */
export const CITA_EN_REVISION =
  'Esta cita la está revisando un abogado; hasta entonces no la tomamos como segura.'

export const CITAS_LEGALES = {
  leyArt37: {
    norma: 'Ley General de Minería',
    articulo: 'Art. 37',
    sintesis:
      'La comercialización de productos minerales es libre. Quien se ' +
      'dedique a la compraventa debe inscribirse en el Registro de ' +
      'Comercializadores ante la Autoridad Minera y declarar sus ' +
      'volúmenes trimestralmente.',
  },
  // Art. 38 no está en LGM_ARTICULOS_ANULADOS (contraste 2026-11-12). La
  // responsabilidad solidaria del comprador no ha sido confirmada contra La
  // Gaceta por el equipo legal: enRevision = true.
  leyArt38: {
    norma: 'Ley General de Minería',
    articulo: 'Art. 38',
    sintesis:
      'El comprador de productos minerales responde solidariamente y ' +
      'está obligado a verificar el origen lícito de lo que adquiere.',
    enRevision: true,
  },
  // Verificado contra Gaceta 33,088; no impugnado en SCO-0090-2014.
  // Refuerzo: Art. 5 Regl. MAPE.
  leyArt45: {
    norma: 'Ley General de Minería',
    articulo: 'Art. 45',
    sintesis:
      'Los permisos de pequeña minería se otorgan sobre áreas de hasta ' +
      '10 hectáreas.',
  },
  leyArt75: {
    norma: 'Ley General de Minería',
    articulo: 'Art. 75',
    sintesis:
      'Enumera las inhabilidades para ser titular de derechos mineros; ' +
      'la solicitud exige declaración jurada de no estar comprendido en ' +
      'ellas.',
  },
  leyArt86_87: {
    norma: 'Ley General de Minería',
    articulo: 'Arts. 86–87',
    sintesis:
      'Definen la pequeña minería por el uso de medios mecánicos ' +
      'sencillos de extracción y beneficio, y su régimen de permiso ante ' +
      'la Autoridad Minera.',
  },
  leyArt89: {
    norma: 'Ley General de Minería',
    articulo: 'Art. 89',
    sintesis:
      'Define la minería artesanal como la que emplea técnicas ' +
      'exclusivamente manuales, sujeta a permiso municipal dentro de ' +
      'áreas delimitadas.',
  },
  // Estándar privado (Etapa 2, 2026-11-12). Art. 90 no está en
  // LGM_ARTICULOS_ANULADOS; pendiente de confirmación contra La Gaceta.
  leyArt90: {
    norma: 'Ley General de Minería',
    articulo: 'Art. 90',
    sintesis:
      'Regula el permiso municipal para la minería artesanal, que se ' +
      'ejerce dentro de las áreas delimitadas por la Autoridad Minera ' +
      '(INHGEOMIN). Base de la elegibilidad del origen en el estándar ' +
      'privado.',
    enRevision: true,
  },
  // Estándar privado (Etapa 2, 2026-11-12). Es el Art. 43 del REGLAMENTO
  // (Acuerdo Ejecutivo 042-2013), no el Art. 43 de la Ley (anulado por
  // SCO-0090-2014). Pendiente de confirmación contra La Gaceta.
  regLgmArt43: {
    norma: 'Reglamento de la Ley General de Minería (Acuerdo Ejecutivo 042-2013)',
    articulo: 'Art. 43, incisos c, e y f', // del Reglamento 042-2013, no de la Ley
    sintesis:
      'Obligaciones del comercializador: llevar registro de las fuentes ' +
      'del mineral que adquiere, con identificación del derecho minero de ' +
      'procedencia y la documentación de cada compra. Base del registro de ' +
      'fuentes del estándar privado.',
    enRevision: true,
  },
  regArt4: {
    norma: 'Reglamento Especial MAPE',
    articulo: 'Art. 4',
    sintesis:
      'Caracteriza la pequeña minería: extracción y beneficio con medios ' +
      'mecánicos sencillos, distinta de la minería artesanal manual.',
  },
  regArt5: {
    norma: 'Reglamento Especial MAPE',
    articulo: 'Art. 5',
    sintesis:
      'Permite hasta 10 permisos de pequeña minería por persona natural, ' +
      'jurídica o grupo organizado, con un máximo de 10 hectáreas cada ' +
      'uno.',
  },
  regArt6: {
    norma: 'Reglamento Especial MAPE',
    articulo: 'Art. 6',
    sintesis:
      'Enumera los requisitos del expediente de solicitud del permiso de ' +
      'pequeña minería.',
  },
  regArt31: {
    norma: 'Reglamento Especial MAPE',
    articulo: 'Art. 31',
    sintesis:
      'Regula la modificación de un derecho minero existente, aplicable ' +
      'cuando hay una concesión inactiva sobre el área solicitada.',
  },
  regArt32: {
    norma: 'Reglamento Especial MAPE',
    articulo: 'Art. 32',
    sintesis:
      'Permite la coexistencia de la pequeña minería con una concesión ' +
      'vigente, mediante acuerdo con el concesionario notificado a la ' +
      'Autoridad Minera y Municipal.',
  },
  regArt33: {
    norma: 'Reglamento Especial MAPE',
    articulo: 'Art. 33',
    sintesis:
      'En coexistencia, el concesionario asume las actividades dentro de ' +
      'sus obligaciones y amplía su licencia ambiental para cubrirlas.',
  },
  regArt34: {
    norma: 'Reglamento Especial MAPE',
    articulo: 'Art. 34',
    sintesis:
      'La comercialización de producción MAPE exige derecho minero ' +
      'vigente; los actos de comercio sin derecho minero están ' +
      'penalizados.',
  },
  regArt35: {
    norma: 'Reglamento Especial MAPE',
    articulo: 'Art. 35',
    sintesis:
      'El Certificado de Origen lo emite el titular del derecho minero y ' +
      'lo autentica y avala la Autoridad Minera o Municipal.',
  },
  regArt37: {
    norma: 'Reglamento Especial MAPE',
    articulo: 'Art. 37',
    sintesis:
      'Establece el Programa Integral de Asistencia Técnica y ' +
      'capacitación para la minería artesanal y de pequeña escala.',
  },
} as const satisfies Record<string, CitaLegal>

export type CitaLegalKey = keyof typeof CITAS_LEGALES

/* ── Precio informativo (/precio y /politica-de-precios) ────────────── */
/*
 * DEC-2026-11-26-1 / DEC-2026-11-27-2: el precio publicado es SOLO
 * INFORMATIVO (oro internacional × tipo de compra del BCH ÷ 31.1034768, sin
 * factor). Ninguna de estas constantes nombra a un comprador ni presenta una
 * oferta de compra. Las cláusulas 5 y 6 del encargo "Precio de Referencia"
 * (2026-07-29) describían la operación de un comprador y no se renderizan.
 * Las filas históricas de precios_referencia guardan un factor registrado
 * (columna NOT NULL de la migración 030) que NO se renderiza: en lectura se
 * recalcula L/g = referencia × tipo de cambio ÷ 31.1034768.
 */

/** Fórmula pública del precio informativo (Bloque 2 de /precio). */
export const PRECIO_REF_FORMULA = FORMULA_PRECIO_INFORMATIVO

/** Título del bloque de precio informativo en /precios. */
export const PRECIOS_REFERENCIA_COMERCIAL =
  'Cómo se calcula el precio informativo'

/**
 * Bloque 3 de /precio: el precio informativo se expresa sobre oro fino.
 * Sin método de ensaye ni contramuestra (son de un comprador, no de la
 * plataforma).
 */
export const PRECIO_REF_APLICACION_ORO_FINO =
  'El precio se expresa por gramo de oro fino, no por el peso bruto del ' +
  'material. Cuánto oro fino tiene su material lo determinan, en cada venta, ' +
  'el comprador y el productor con el método que acuerden. MAPE.LEGAL no ' +
  'practica ensayes ni liquida ventas.'

/** Título del bloque de requisitos (hoy en /comercializacion). Sin comprador nombrado. */
export const PRECIO_REF_REQUISITOS_TITULO = 'Qué suele pedir un comprador formal'

/**
 * Bloque 4 de /precio: lo que la ley exige a cualquier comprador formal
 * verificar antes de adquirir mineral. No afirma que alguien compre.
 */
export const PRECIO_REF_REQUISITOS_ITEMS = [
  'Derecho minero vigente del productor (permiso de pequeña minería, permiso ' +
    'municipal de minería artesanal o concesión).',
  'Certificación de Procedencia o Certificado de Origen oficial del lote, ' +
    'emitido por el titular del derecho minero y autenticado por la ' +
    'Autoridad Minera o Municipal (Art. 35 del Reglamento Especial MAPE).',
  'Identificación de la mina o cantera de donde sale el mineral.',
] as const

/**
 * Cierre del bloque "Qué suele pedir un comprador formal" (hoy en
 * /comercializacion). Sin cita del Art. 38 de la Ley: sigue sin confirmación
 * del equipo legal y no se afirma como hecho.
 */
export const PRECIO_REF_REQUISITOS_CIERRE =
  'Un comprador formal no adquiere mineral cuyo origen no pueda demostrarse ' +
  'con documentos.'

/* Las cláusulas 5 y 6 de la Política de Precios v1.1 (liquidación XRF, ensayo
 * al fuego, contramuestra, verificaciones externas) describían la operación de
 * un COMPRADOR y se retiraron del módulo el 11-nov-2026: MAPE.LEGAL no compra
 * ni liquida transacciones. Quedan en el historial de git (PR #240). */

/**
 * Cláusula de revisión de la Política de publicación del precio informativo.
 * Sin comprador, sin costos de ensaye ni refinería, sin factor.
 */
export const PRECIO_REF_CLAUSULA_REVISION =
  'La titular de la plataforma puede revisar la fórmula y las fuentes de ' +
  'los datos. Toda revisión se publicará como una nueva versión de esta ' +
  'política, con al menos quince (15) días calendario de anticipación a su ' +
  'entrada en vigencia. Las versiones anteriores seguirán a la vista.'

/* ── Aviso legal del sitio (/aviso-legal) ───────────────────────────── */

export const AVISO_NATURALEZA_INFORMATIVA =
  'Lo que se publica en este sitio es información general sobre las normas ' +
  'mineras de Honduras. No es asesoría legal para un caso concreto. Visitar ' +
  'o consultar este sitio no crea una relación abogado–cliente con ' +
  `${RAZON_SOCIAL} ni con los profesionales que colaboran con ella.`

export const AVISO_RESOLUCIONES =
  'Toda solicitud de derecho minero la resuelve la Autoridad Minera. CHT ' +
  'prepara el expediente y acompaña el trámite; no otorga permisos ni puede ' +
  'asegurar el resultado de una resolución.'

/* ── Portal de verificación (/verificar) — interoperabilidad Fase 1 ──── */


/** Estado inicial del registro público, mientras no existan registros. */
export const VERIFICAR_CARGA_INICIAL =
  'Los primeros registros corresponden al piloto de Iriona, Colón. Los que ' +
  'se publiquen aquí se conservan.'


/**
 * Aviso del sello en la verificación pública mínima (reestructura 2026-11-28,
 * Fase 7). Texto del encargo: no parafrasear sin revisión legal.
 */
export const VERIFICAR_SELLO_AVISO =
  'Registro de sello MAPE.LEGAL, alineado con OCDE/LBMA; no es un certificado ' +
  'oficial ni sustituye el documento de la autoridad.'

/**
 * Alcance de la consulta pública tras la Fase 7: solo número de sello y
 * estado. Texto humanizado del 2-dic-2026 [POR CONFIRMAR — WILLIS / LEGAL].
 */
export const VERIFICAR_ALCANCE_MINIMO =
  'Escriba el número para ver si está en el registro y en qué estado se ' +
  'encuentra. Solo se muestra el número y el estado: no aparecen nombres, ' +
  'minas, pesos ni documentos.'

/** Segundo párrafo de /verificar: la consulta no sustituye el documento oficial. */
export const VERIFICAR_NO_SUSTITUYE =
  'Esta consulta no sustituye el Certificado de Origen oficial, que emite ' +
  'el titular del derecho minero y autentica la autoridad. El sello es un ' +
  'registro voluntario, alineado con las guías de la OCDE y la LBMA; no es ' +
  'un certificado oficial.'

/** "No consta" uniforme de /verificar/[numero]. */
export const VERIFICAR_NO_CONSTA =
  'No hay un sello MAPE.LEGAL registrado con ese número. Revise el número ' +
  `impreso o escriba a ${CONTACTO.email}.`

/** Título del portal de verificación (h1 y metadata). */
export const VERIFICAR_TITULO = 'Compruebe un sello MAPE.LEGAL'


/* ── Consulta informativa de derechos mineros (/registro) ───────────── */

export const REGISTRO_CONSULTA_TITULO =
  'Consulta informativa de derechos mineros (transcripción no oficial)'

/** Nota de la consulta informativa (hotfix de neutralidad, 11-nov-2026). */
export const REGISTRO_CONSULTA_NOTA =
  'Esta página reproduce, con carácter informativo, listados de concesiones ' +
  'y solicitudes que INHGEOMIN ha hecho públicos. No es el Registro Minero ' +
  'y Catastral de INHGEOMIN, ni un portal ni una base oficial del ' +
  'Instituto. Los datos pueden estar desactualizados. Para validar el ' +
  'estado de un derecho minero, consulte directamente a INHGEOMIN. ' +
  'Corporación Hondureña Tenka, S.A., titular y operadora de la plataforma ' +
  'MAPE.LEGAL, ofrece esta consulta como herramienta de debida diligencia.'
