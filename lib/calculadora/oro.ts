// Calculadora de oro del sitio público — funciones puras, sin red ni base de
// datos. Importable desde client components y desde las pruebas.
//
// Qué calcula (solo informativo, SIN factor ni porcentaje sobre el precio):
//
//   valor en lempiras = gramos × pureza × precio por gramo de oro fino (L)
//   precio por gramo de oro fino (L) = USD/oz × tipo de COMPRA del BCH ÷ 31.1034768
//   valor en dólares  = gramos × pureza × USD/oz ÷ 31.1034768
//
// La pureza sale del porcentaje de oro (lectura XRF) o del kilataje:
//   24 k = 100 %  ·  1 k = 100 ÷ 24 = 4,1667 %
//
// El precio del oro y el tipo de cambio NO viven aquí: llegan del snapshot de
// /api/precios/live (misma fuente que el resto de /precios). Si falta un
// insumo, el resultado correspondiente es null — nunca una cifra estimada.

import { GRAMOS_POR_ONZA_TROY } from '@/lib/precio/calculo';

/** Kilatajes que ofrece el selector de la calculadora. */
export const KILATES_SELECTOR = [18, 19, 20, 21, 22, 23, 24] as const;

/** Oro puro. */
export const KILATES_ORO_PURO = 24;

/** Puntos porcentuales que vale un kilate (100 ÷ 24 = 4,1667). */
export const PORCENTAJE_POR_KILATE = 100 / KILATES_ORO_PURO;

/** Peso máximo aceptado (gramos): evita cifras absurdas por un error de dedo. */
export const GRAMOS_MAXIMO = 100_000;

/**
 * Margen (en puntos porcentuales) para tratar un porcentaje escrito como un
 * kilataje entero: 91,67 % se toma como 22 k exactos (91,6667 %).
 */
export const TOLERANCIA_KILATE_PP = 0.005;

/** Kilates → porcentaje de oro. 24 → 100; 18 → 75. */
export function kilatesAPorcentaje(kilates: number): number {
  return kilates * PORCENTAJE_POR_KILATE;
}

/** Porcentaje de oro → kilates. 100 → 24; 75 → 18. */
export function porcentajeAKilates(porcentaje: number): number {
  return porcentaje / PORCENTAJE_POR_KILATE;
}

/**
 * Texto que el selector escribe en el campo de porcentaje: dos decimales como
 * máximo y sin ceros de sobra (18 → "75", 21 → "87.5", 22 → "91.67").
 */
export function porcentajeTextoDeKilate(kilates: number): string {
  return String(Number(kilatesAPorcentaje(kilates).toFixed(2)));
}

/**
 * Kilataje del selector que corresponde al porcentaje, o null si el
 * porcentaje no cae en ninguno (por ejemplo 87,3 %). Mantiene el selector y el
 * campo de porcentaje sincronizados.
 */
export function kilateDelSelector(porcentaje: number): number | null {
  for (const k of KILATES_SELECTOR) {
    if (Math.abs(porcentaje - kilatesAPorcentaje(k)) <= TOLERANCIA_KILATE_PP) return k;
  }
  return null;
}

/**
 * Pureza (0–1) para el cálculo. Si el porcentaje coincide con un kilataje del
 * selector se usa la fracción exacta (22 ÷ 24), no el redondeo escrito (91,67).
 */
export function purezaDesdePorcentaje(porcentaje: number): number {
  const k = kilateDelSelector(porcentaje);
  return k != null ? k / KILATES_ORO_PURO : porcentaje / 100;
}

/**
 * Lee un número escrito por el visitante. Acepta coma o punto decimal
 * ("87,5" o "87.5"). Devuelve null si no es un número simple.
 */
export function leerNumero(texto: string): number | null {
  const limpio = texto.trim();
  if (!/^\d+([.,]\d+)?$/.test(limpio)) return null;
  const n = Number(limpio.replace(',', '.'));
  return Number.isFinite(n) ? n : null;
}

export type Validacion =
  | { ok: true; valor: number }
  | { ok: false; vacio: true }
  | { ok: false; vacio: false; error: string };

export const ERROR_PORCENTAJE_NO_NUMERO =
  'Escriba el porcentaje solo con números, por ejemplo 87.5.';
export const ERROR_PORCENTAJE_RANGO =
  'El porcentaje de oro debe ser mayor que 0 y no puede pasar de 100.';
export const ERROR_GRAMOS_NO_NUMERO =
  'Escriba el peso solo con números, por ejemplo 12.5.';
export const ERROR_GRAMOS_CERO = 'El peso debe ser mayor que 0 gramos.';
export const ERROR_GRAMOS_MAXIMO =
  'Revise el peso: la calculadora acepta hasta 100 000 gramos.';

/** Valida el porcentaje de oro (mayor que 0, hasta 100). */
export function validarPorcentaje(texto: string): Validacion {
  if (texto.trim() === '') return { ok: false, vacio: true };
  const n = leerNumero(texto);
  if (n == null) return { ok: false, vacio: false, error: ERROR_PORCENTAJE_NO_NUMERO };
  if (n <= 0 || n > 100) return { ok: false, vacio: false, error: ERROR_PORCENTAJE_RANGO };
  return { ok: true, valor: n };
}

/** Valida el peso en gramos (mayor que 0, hasta GRAMOS_MAXIMO). */
export function validarGramos(texto: string): Validacion {
  if (texto.trim() === '') return { ok: false, vacio: true };
  const n = leerNumero(texto);
  if (n == null) return { ok: false, vacio: false, error: ERROR_GRAMOS_NO_NUMERO };
  if (n <= 0) return { ok: false, vacio: false, error: ERROR_GRAMOS_CERO };
  if (n > GRAMOS_MAXIMO) return { ok: false, vacio: false, error: ERROR_GRAMOS_MAXIMO };
  return { ok: true, valor: n };
}

function positivo(n: number | null | undefined): n is number {
  return typeof n === 'number' && Number.isFinite(n) && n > 0;
}

/**
 * Tipo de cambio de compra que la calculadora puede usar. Solo vale el que
 * llegó del BCH en esta consulta (origen 'vivo') y es un número finito mayor
 * que cero. Un respaldo es un número viejo: aquí devuelve null, igual que un
 * origen o un valor ausentes.
 */
export function tipoCambioVivoParaCalculo(
  origen: string | null | undefined,
  valor: number | null | undefined,
): number | null {
  if (origen !== 'vivo') return null;
  return positivo(valor) ? valor : null;
}

/**
 * Precio de referencia en lempiras por gramo de oro fino. null si falta el
 * precio del oro o el tipo de cambio.
 */
export function precioReferenciaLpsPorGramoFino(
  oroUsdPorOnza: number | null | undefined,
  tipoCambioCompra: number | null | undefined,
): number | null {
  if (!positivo(oroUsdPorOnza) || !positivo(tipoCambioCompra)) return null;
  return (oroUsdPorOnza * tipoCambioCompra) / GRAMOS_POR_ONZA_TROY;
}

export interface EntradaCalculo {
  gramos: number;
  /** Porcentaje de oro, mayor que 0 y hasta 100. */
  porcentaje: number;
  /** Precio internacional del oro, USD por onza troy. null = sin dato. */
  oroUsdPorOnza: number | null | undefined;
  /** Tipo de cambio de compra del BCH, L por USD. null = sin dato. */
  tipoCambioCompra: number | null | undefined;
}

export interface ResultadoCalculo {
  kilates: number;
  porcentaje: number;
  /** Gramos de oro fino que contiene el material. */
  gramosOroFino: number;
  /** null cuando falta el precio del oro o el tipo de cambio. */
  valorLempiras: number | null;
  /** null cuando falta el precio del oro. No depende del tipo de cambio. */
  valorDolares: number | null;
}

/** Cálculo completo. Los insumos ya deben venir validados. */
export function calcularValorOro(entrada: EntradaCalculo): ResultadoCalculo {
  const { gramos, porcentaje, oroUsdPorOnza, tipoCambioCompra } = entrada;
  const pureza = purezaDesdePorcentaje(porcentaje);
  const gramosOroFino = gramos * pureza;
  const precioLps = precioReferenciaLpsPorGramoFino(oroUsdPorOnza, tipoCambioCompra);
  return {
    kilates: pureza * KILATES_ORO_PURO,
    porcentaje: pureza * 100,
    gramosOroFino,
    valorLempiras: precioLps != null ? gramosOroFino * precioLps : null,
    valorDolares: positivo(oroUsdPorOnza)
      ? (gramosOroFino * oroUsdPorOnza) / GRAMOS_POR_ONZA_TROY
      : null,
  };
}
