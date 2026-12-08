// tests/calculadora-oro.test.ts — calculadora de oro del sitio público.
// Fija: (1) la conversión kilates ↔ porcentaje (24 k = 100 %, 1 k = 4,1667 %);
// (2) la sincronía del selector con el porcentaje; (3) la validación de rangos;
// (4) el valor = gramos × pureza × precio por gramo de oro fino, sin factor;
// (5) sin tipo de cambio no hay cifra en lempiras (null), pero sí en dólares;
// (6) el tipo de cambio solo se usa si llegó en vivo del BCH.
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import {
  KILATES_SELECTOR,
  PORCENTAJE_POR_KILATE,
  GRAMOS_MAXIMO,
  kilatesAPorcentaje,
  porcentajeAKilates,
  kilateDelSelector,
  porcentajeTextoDeKilate,
  purezaDesdePorcentaje,
  leerNumero,
  validarPorcentaje,
  validarGramos,
  precioReferenciaLpsPorGramoFino,
  calcularValorOro,
  tipoCambioVivoParaCalculo,
  ERROR_PORCENTAJE_NO_NUMERO,
  ERROR_PORCENTAJE_RANGO,
  ERROR_GRAMOS_NO_NUMERO,
  ERROR_GRAMOS_CERO,
  ERROR_GRAMOS_MAXIMO,
} from '@/lib/calculadora/oro';
import { oroLpsPorGramoFino, TROY_OUNCE_GRAMS } from '@/services/pricingService';

const cerca = (a: number, b: number, eps = 1e-9) =>
  assert.ok(Math.abs(a - b) <= eps, `${a} ≉ ${b}`);

describe('conversión de kilates y porcentaje', () => {
  test('el selector ofrece 18 a 24 kilates', () => {
    assert.deepEqual([...KILATES_SELECTOR], [18, 19, 20, 21, 22, 23, 24]);
  });

  test('24 k = 100 % y 1 k = 4,1667 %', () => {
    assert.equal(kilatesAPorcentaje(24), 100);
    assert.equal(PORCENTAJE_POR_KILATE.toFixed(4), '4.1667');
    assert.equal(kilatesAPorcentaje(1).toFixed(4), '4.1667');
    assert.equal(kilatesAPorcentaje(18), 75);
    cerca(kilatesAPorcentaje(22), 91.66666666666667);
  });

  test('porcentaje → kilates es la inversa', () => {
    assert.equal(porcentajeAKilates(100), 24);
    assert.equal(porcentajeAKilates(75), 18);
    cerca(porcentajeAKilates(87.5), 21);
    for (const k of KILATES_SELECTOR) cerca(porcentajeAKilates(kilatesAPorcentaje(k)), k);
  });

  test('el selector se sincroniza con el porcentaje escrito', () => {
    assert.equal(kilateDelSelector(75), 18);
    assert.equal(kilateDelSelector(91.67), 22); // redondeo escrito de 91,6667
    assert.equal(kilateDelSelector(100), 24);
    assert.equal(kilateDelSelector(87.3), null); // entre 20 k y 21 k
    assert.equal(kilateDelSelector(66.67), null); // 16 k no está en el selector
  });

  test('lo que escribe el selector vuelve a marcar el mismo kilataje', () => {
    assert.equal(porcentajeTextoDeKilate(18), '75');
    assert.equal(porcentajeTextoDeKilate(21), '87.5');
    assert.equal(porcentajeTextoDeKilate(22), '91.67');
    for (const k of KILATES_SELECTOR) {
      const v = validarPorcentaje(porcentajeTextoDeKilate(k));
      assert.ok(v.ok && kilateDelSelector(v.valor) === k);
    }
  });

  test('la pureza usa la fracción exacta del kilataje', () => {
    assert.equal(purezaDesdePorcentaje(91.67), 22 / 24);
    assert.equal(purezaDesdePorcentaje(87.3), 0.873);
    assert.equal(purezaDesdePorcentaje(100), 1);
  });
});

describe('validación de lo que escribe el visitante', () => {
  test('acepta coma o punto decimal', () => {
    assert.equal(leerNumero('87,5'), 87.5);
    assert.equal(leerNumero(' 87.5 '), 87.5);
    assert.equal(leerNumero('12'), 12);
    assert.equal(leerNumero('1.234,5'), null);
    assert.equal(leerNumero('abc'), null);
    assert.equal(leerNumero('-5'), null);
  });

  test('porcentaje: mayor que 0 y hasta 100', () => {
    assert.deepEqual(validarPorcentaje(''), { ok: false, vacio: true });
    assert.deepEqual(validarPorcentaje('91,67'), { ok: true, valor: 91.67 });
    assert.deepEqual(validarPorcentaje('100'), { ok: true, valor: 100 });
    assert.deepEqual(validarPorcentaje('0'), { ok: false, vacio: false, error: ERROR_PORCENTAJE_RANGO });
    assert.deepEqual(validarPorcentaje('100,1'), { ok: false, vacio: false, error: ERROR_PORCENTAJE_RANGO });
    assert.deepEqual(validarPorcentaje('noventa'), { ok: false, vacio: false, error: ERROR_PORCENTAJE_NO_NUMERO });
  });

  test('gramos: mayor que 0 y con tope', () => {
    assert.deepEqual(validarGramos('  '), { ok: false, vacio: true });
    assert.deepEqual(validarGramos('12,5'), { ok: true, valor: 12.5 });
    assert.deepEqual(validarGramos('0'), { ok: false, vacio: false, error: ERROR_GRAMOS_CERO });
    assert.deepEqual(validarGramos('x'), { ok: false, vacio: false, error: ERROR_GRAMOS_NO_NUMERO });
    assert.deepEqual(validarGramos(String(GRAMOS_MAXIMO + 1)), {
      ok: false, vacio: false, error: ERROR_GRAMOS_MAXIMO,
    });
  });
});

describe('cálculo del valor', () => {
  const ORO = 4000; // USD por onza troy
  const TC = 26; // L por USD (compra BCH)

  test('precio por gramo de oro fino = misma fórmula pública, sin factor', () => {
    const p = precioReferenciaLpsPorGramoFino(ORO, TC)!;
    cerca(p, (ORO * TC) / TROY_OUNCE_GRAMS);
    cerca(p, oroLpsPorGramoFino(ORO, TC)!);
  });

  test('valor = gramos × pureza × precio por gramo de oro fino', () => {
    const r = calcularValorOro({ gramos: 10, porcentaje: 75, oroUsdPorOnza: ORO, tipoCambioCompra: TC });
    assert.equal(r.kilates, 18);
    assert.equal(r.porcentaje, 75);
    assert.equal(r.gramosOroFino, 7.5);
    cerca(r.valorDolares!, (7.5 * ORO) / TROY_OUNCE_GRAMS);
    cerca(r.valorLempiras!, (7.5 * ORO * TC) / TROY_OUNCE_GRAMS);
    cerca(r.valorLempiras!, r.valorDolares! * TC);
    assert.equal(r.valorLempiras!.toFixed(2), '25077.58');
    assert.equal(r.valorDolares!.toFixed(2), '964.52');
  });

  test('24 k: una onza troy de oro puro vale el precio de la onza', () => {
    const r = calcularValorOro({
      gramos: TROY_OUNCE_GRAMS, porcentaje: 100, oroUsdPorOnza: ORO, tipoCambioCompra: TC,
    });
    cerca(r.valorDolares!, ORO, 1e-6);
    cerca(r.valorLempiras!, ORO * TC, 1e-6);
  });

  test('un porcentaje XRF que no es kilataje entero se calcula tal cual', () => {
    const r = calcularValorOro({ gramos: 20, porcentaje: 87.3, oroUsdPorOnza: ORO, tipoCambioCompra: TC });
    cerca(r.kilates, 20.952);
    cerca(r.gramosOroFino, 17.46);
    cerca(r.valorLempiras!, (17.46 * ORO * TC) / TROY_OUNCE_GRAMS);
  });
});

describe('sin tipo de cambio', () => {
  test('no hay cifra en lempiras; el equivalente en dólares sí', () => {
    for (const tc of [null, undefined, 0, Number.NaN, -1]) {
      const r = calcularValorOro({ gramos: 10, porcentaje: 75, oroUsdPorOnza: 4000, tipoCambioCompra: tc });
      assert.equal(r.valorLempiras, null);
      assert.ok(r.valorDolares! > 0);
      assert.equal(r.kilates, 18);
      assert.equal(precioReferenciaLpsPorGramoFino(4000, tc), null);
    }
  });

  test('sin precio del oro no hay ninguna cifra', () => {
    const r = calcularValorOro({ gramos: 10, porcentaje: 75, oroUsdPorOnza: null, tipoCambioCompra: 26 });
    assert.equal(r.valorLempiras, null);
    assert.equal(r.valorDolares, null);
  });
});

describe('tipo de cambio que la calculadora puede usar', () => {
  test('origen vivo con valor válido: devuelve el tipo de compra', () => {
    assert.equal(tipoCambioVivoParaCalculo('vivo', 26.3), 26.3);
  });

  test('origen respaldo: null aunque el valor sea válido', () => {
    assert.equal(tipoCambioVivoParaCalculo('respaldo', 26.3), null);
  });

  test('origen null: null', () => {
    assert.equal(tipoCambioVivoParaCalculo(null, 26.3), null);
  });

  test('origen ausente: null', () => {
    assert.equal(tipoCambioVivoParaCalculo(undefined, 26.3), null);
    assert.equal(tipoCambioVivoParaCalculo(undefined, undefined), null);
  });

  test('origen vivo con valor ausente o inválido: null', () => {
    for (const v of [null, undefined, 0, -1, Number.NaN, Number.POSITIVE_INFINITY]) {
      assert.equal(tipoCambioVivoParaCalculo('vivo', v), null);
    }
  });

  test('un origen desconocido no cuenta como vivo', () => {
    assert.equal(tipoCambioVivoParaCalculo('VIVO', 26.3), null);
    assert.equal(tipoCambioVivoParaCalculo('', 26.3), null);
  });
});
