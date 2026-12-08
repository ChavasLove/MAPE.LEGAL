'use client';

// Calculadora de oro — /precios. Recibe el mismo snapshot que LivePricesWidget
// burbujea vía onData (PreciosClient): NO hace fetch propio, así que usa el
// mismo precio del oro y el mismo tipo de cambio de compra del BCH que el resto
// de la página. La aritmética vive en lib/calculadora/oro.ts (funciones puras).
//
// Solo informativo y SIN factor: valor = gramos × pureza × precio por gramo de
// oro fino. El tipo de cambio se usa únicamente si el BCH lo entregó en esta
// consulta (origen 'vivo'); con un valor de respaldo o sin dato se muestra
// "Tipo de cambio no disponible" y no hay cifra en lempiras.
// Sin animaciones continuas (DESIGN §4); cero hex fuera de tokens.

import { useId, useState, type CSSProperties } from 'react';
import { type LivePrices } from './LivePricesWidget';
import {
  CALCULADORA_AYUDA_PORCENTAJE,
  CALCULADORA_INTRO,
  CALCULADORA_NOTA,
  CALCULADORA_TITULO,
  ETIQUETA_TIPO_CAMBIO,
  FUENTE_TIPO_CAMBIO,
  PRECIO_ORO_NO_DISPONIBLE,
  SOLO_INFORMATIVO,
  TIPO_CAMBIO_NO_DISPONIBLE,
} from '@/lib/content/copy-legal';
import {
  KILATES_SELECTOR,
  calcularValorOro,
  kilateDelSelector,
  porcentajeTextoDeKilate,
  porcentajeAKilates,
  precioReferenciaLpsPorGramoFino,
  tipoCambioVivoParaCalculo,
  validarGramos,
  validarPorcentaje,
} from '@/lib/calculadora/oro';

const SHADOW_SM = '0 2px 6px rgba(31,42,56,0.05)';

function fmtNum(n: number, decimals = 2): string {
  return n.toLocaleString('es-HN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

/** Kilates sin decimales cuando son enteros (22 k), con dos si no (20,95 k). */
function fmtKilates(k: number): string {
  return Math.abs(k - Math.round(k)) < 1e-6 ? String(Math.round(k)) : fmtNum(k);
}

/** "2026-12-07" → "7 de diciembre de 2026" (sin desfase de zona horaria). */
function fmtFecha(iso: string | null | undefined, lang: 'es' | 'en'): string | null {
  if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return null;
  const d = new Date(`${iso}T12:00:00Z`);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleDateString(lang === 'es' ? 'es-HN' : 'en-US', {
    timeZone: 'UTC',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export default function CalculadoraOro({
  lang,
  data,
}: {
  lang: 'es' | 'en';
  data: LivePrices | null;
}) {
  const t = (es: string, en: string) => (lang === 'es' ? es : en);
  const id = useId();

  // El porcentaje es la única fuente de verdad de la pureza: el selector de
  // kilates lo escribe y se marca solo cuando el porcentaje coincide.
  const [porcentajeTexto, setPorcentajeTexto] = useState('75');
  const [gramosTexto, setGramosTexto] = useState('');

  const vPorcentaje = validarPorcentaje(porcentajeTexto);
  const vGramos = validarGramos(gramosTexto);
  const kilateActivo = vPorcentaje.ok ? kilateDelSelector(vPorcentaje.valor) : null;

  // Insumos del snapshot. El tipo de cambio solo cuenta si viene del BCH en
  // esta consulta; un respaldo es un número viejo y aquí no se usa.
  const oroUsdOz = data?.oro_usd_oz ?? null;
  const tcVivo = tipoCambioVivoParaCalculo(
    data?.tipo_cambio_origen,
    data?.tipo_cambio_compra_bch,
  );
  const precioGramoFino = precioReferenciaLpsPorGramoFino(oroUsdOz, tcVivo);

  const resultado =
    vPorcentaje.ok && vGramos.ok
      ? calcularValorOro({
          gramos: vGramos.valor,
          porcentaje: vPorcentaje.valor,
          oroUsdPorOnza: oroUsdOz,
          tipoCambioCompra: tcVivo,
        })
      : null;

  const kilatesMostrados = vPorcentaje.ok
    ? (kilateActivo ?? porcentajeAKilates(vPorcentaje.valor))
    : null;

  const cargando = data == null;
  const tcFecha = fmtFecha(data?.tipo_cambio_fecha, lang);

  const labelStyle: CSSProperties = {
    display: 'block',
    fontFamily: 'var(--font-body)',
    fontSize: 14,
    fontWeight: 600,
    color: 'var(--ink)',
    marginBottom: 6,
  };
  const inputStyle = (invalido: boolean): CSSProperties => ({
    width: '100%',
    boxSizing: 'border-box',
    padding: '11px 12px',
    borderRadius: 8,
    border: `1px solid ${invalido ? 'var(--red)' : 'var(--border-2)'}`,
    background: 'var(--bg)',
    color: 'var(--t1)',
    fontFamily: 'var(--font-mono)',
    fontSize: 16,
  });
  const helpStyle: CSSProperties = {
    margin: '6px 0 0',
    fontSize: 13,
    lineHeight: 1.5,
    color: 'var(--slate)',
    fontFamily: 'var(--font-body)',
  };
  const errorStyle: CSSProperties = { ...helpStyle, color: 'var(--red)', fontWeight: 600 };
  const dtStyle: CSSProperties = {
    fontFamily: 'var(--font-body)',
    fontSize: 13,
    color: 'var(--slate)',
  };
  const ddStyle: CSSProperties = {
    margin: 0,
    fontFamily: 'var(--font-mono)',
    fontSize: 15,
    color: 'var(--t1)',
    textAlign: 'right',
  };
  const filaStyle: CSSProperties = {
    display: 'flex',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    gap: 12,
    flexWrap: 'wrap',
    padding: '10px 0',
    borderBottom: '1px solid var(--border)',
  };

  const errorPorcentaje = !vPorcentaje.ok && !vPorcentaje.vacio ? vPorcentaje.error : null;
  const errorGramos = !vGramos.ok && !vGramos.vacio ? vGramos.error : null;

  return (
    <section
      id="calculadora"
      aria-labelledby={`${id}-titulo`}
      style={{
        background: 'var(--bg)',
        border: '1px solid var(--border)',
        borderRadius: 12,
        boxShadow: SHADOW_SM,
        padding: 'clamp(16px, 3vw, 22px)',
      }}
    >
      <span
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 11,
          fontWeight: 600,
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          color: 'var(--slate)',
        }}
      >
        {t(SOLO_INFORMATIVO, 'Informative only')}
      </span>
      <h2
        id={`${id}-titulo`}
        style={{ margin: '6px 0 6px', fontSize: 24, lineHeight: 1.2, color: 'var(--ink)' }}
      >
        {t(CALCULADORA_TITULO, 'Gold calculator')}
      </h2>
      <p style={{ margin: '0 0 18px', fontSize: 14, lineHeight: 1.55, color: 'var(--t2)', maxWidth: 640 }}>
        {t(
          CALCULADORA_INTRO,
          'Enter the weight of your gold and its purity. The calculator shows what the gold it contains is worth at today’s international price.',
        )}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* ── Entradas ── */}
        <div>
          <div style={{ marginBottom: 18 }}>
            <label htmlFor={`${id}-gramos`} style={labelStyle}>
              {t('Peso en gramos', 'Weight in grams')}
            </label>
            <input
              id={`${id}-gramos`}
              type="text"
              inputMode="decimal"
              autoComplete="off"
              placeholder={t('Ejemplo: 12.5', 'Example: 12.5')}
              value={gramosTexto}
              onChange={(e) => setGramosTexto(e.target.value)}
              aria-invalid={errorGramos != null}
              aria-describedby={errorGramos ? `${id}-gramos-error` : undefined}
              style={inputStyle(errorGramos != null)}
            />
            {errorGramos && (
              <p id={`${id}-gramos-error`} role="alert" style={errorStyle}>
                {errorGramos}
              </p>
            )}
          </div>

          <div style={{ marginBottom: 18 }}>
            <span id={`${id}-kilates-label`} style={labelStyle}>
              {t('Kilates', 'Karats')}
            </span>
            <div
              role="group"
              aria-labelledby={`${id}-kilates-label`}
              style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}
            >
              {KILATES_SELECTOR.map((k) => {
                const activo = kilateActivo === k;
                return (
                  <button
                    key={k}
                    type="button"
                    aria-pressed={activo}
                    onClick={() => setPorcentajeTexto(porcentajeTextoDeKilate(k))}
                    style={{
                      minWidth: 44,
                      minHeight: 44,
                      padding: '8px 10px',
                      borderRadius: 8,
                      border: `1px solid ${activo ? 'var(--ink)' : 'var(--border-2)'}`,
                      cursor: activo ? 'default' : 'pointer',
                      background: activo ? 'var(--ink)' : 'var(--bg)',
                      color: activo ? '#fff' : 'var(--t2)',
                      fontFamily: 'var(--font-mono)',
                      fontSize: 14,
                      fontWeight: 600,
                    }}
                  >
                    {k} k
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label htmlFor={`${id}-porcentaje`} style={labelStyle}>
              {t('Porcentaje de oro (%)', 'Gold percentage (%)')}
            </label>
            <input
              id={`${id}-porcentaje`}
              type="text"
              inputMode="decimal"
              autoComplete="off"
              placeholder={t('Ejemplo: 87.5', 'Example: 87.5')}
              value={porcentajeTexto}
              onChange={(e) => setPorcentajeTexto(e.target.value)}
              aria-invalid={errorPorcentaje != null}
              aria-describedby={`${id}-porcentaje-ayuda`}
              style={inputStyle(errorPorcentaje != null)}
            />
            <div id={`${id}-porcentaje-ayuda`}>
              {errorPorcentaje ? (
                <p role="alert" style={errorStyle}>
                  {errorPorcentaje}
                </p>
              ) : (
                kilatesMostrados != null && (
                  <p style={{ ...helpStyle, color: 'var(--t1)', fontWeight: 600 }}>
                    {t(
                      `Equivale a ${fmtKilates(kilatesMostrados)} kilates.`,
                      `Equals ${fmtKilates(kilatesMostrados)} karats.`,
                    )}
                  </p>
                )
              )}
              <p style={helpStyle}>
                {t(
                  CALCULADORA_AYUDA_PORCENTAJE,
                  'If you measured your gold with an XRF gun, enter the gold percentage it gave. We convert it to karats: 24 karats is 100 % gold and each karat is 4.1667 %.',
                )}
              </p>
            </div>
          </div>
        </div>

        {/* ── Resultado ── */}
        <div
          aria-live="polite"
          style={{
            background: 'var(--bg-soft)',
            border: '1px solid var(--border)',
            borderRadius: 12,
            padding: 'clamp(14px, 3vw, 18px)',
            alignSelf: 'start',
          }}
        >
          <div style={{ ...dtStyle, fontWeight: 600, color: 'var(--ink)', marginBottom: 4 }}>
            {t('Resultado', 'Result')}
          </div>

          {!resultado ? (
            <p style={{ ...helpStyle, margin: '8px 0 0' }}>
              {t(
                'Escriba el peso en gramos y la pureza para ver el valor.',
                'Enter the weight in grams and the purity to see the value.',
              )}
            </p>
          ) : (
            <dl style={{ margin: 0 }}>
              <div style={filaStyle}>
                <dt style={dtStyle}>{t('Kilates', 'Karats')}</dt>
                <dd style={ddStyle}>{fmtKilates(resultado.kilates)} k</dd>
              </div>
              <div style={filaStyle}>
                <dt style={dtStyle}>{t('Porcentaje de oro', 'Gold percentage')}</dt>
                <dd style={ddStyle}>{fmtNum(resultado.porcentaje)} %</dd>
              </div>
              <div style={filaStyle}>
                <dt style={dtStyle}>{t('Oro fino que contiene', 'Fine gold content')}</dt>
                <dd style={ddStyle}>{fmtNum(resultado.gramosOroFino)} g</dd>
              </div>
              <div style={filaStyle}>
                <dt style={{ ...dtStyle, fontWeight: 600, color: 'var(--ink)' }}>
                  {t('Valor en lempiras', 'Value in lempiras')}
                </dt>
                <dd
                  style={
                    resultado.valorLempiras != null
                      ? {
                          ...ddStyle,
                          fontFamily: 'var(--font-display)',
                          fontSize: 28,
                          fontWeight: 600,
                          color: 'var(--earth)',
                        }
                      : { ...ddStyle, fontFamily: 'var(--font-body)', color: 'var(--red)', fontWeight: 600 }
                  }
                >
                  {resultado.valorLempiras != null
                    ? `L ${fmtNum(resultado.valorLempiras)}`
                    : cargando
                      ? '—'
                      : oroUsdOz == null
                        ? t(PRECIO_ORO_NO_DISPONIBLE, 'Gold price not available')
                        : t(TIPO_CAMBIO_NO_DISPONIBLE, 'Exchange rate not available')}
                </dd>
              </div>
              <div style={{ ...filaStyle, borderBottom: 'none' }}>
                <dt style={dtStyle}>{t('Equivalente en dólares', 'Equivalent in US dollars')}</dt>
                <dd style={ddStyle}>
                  {resultado.valorDolares != null
                    ? `$ ${fmtNum(resultado.valorDolares)}`
                    : cargando
                      ? '—'
                      : t(PRECIO_ORO_NO_DISPONIBLE, 'Gold price not available')}
                </dd>
              </div>
            </dl>
          )}
        </div>
      </div>

      {/* ── Datos usados: precio, tipo de cambio, fuente y fecha ── */}
      <div
        style={{
          marginTop: 18,
          paddingTop: 14,
          borderTop: '1px solid var(--border)',
          fontFamily: 'var(--font-body)',
          fontSize: 13,
          lineHeight: 1.6,
          color: 'var(--t2)',
        }}
      >
        <div style={{ fontWeight: 600, color: 'var(--ink)', marginBottom: 4 }}>
          {t('Datos que usa esta cuenta', 'Figures used in this calculation')}
        </div>
        {cargando ? (
          <p style={{ margin: 0 }}>{t('Cargando los datos del día…', 'Loading today’s figures…')}</p>
        ) : (
          <ul style={{ margin: 0, paddingLeft: 18 }}>
            <li>
              {oroUsdOz != null ? (
                <>
                  {t('Precio internacional del oro', 'International gold price')}:{' '}
                  <strong style={{ color: 'var(--t1)' }}>$ {fmtNum(oroUsdOz)}</strong>{' '}
                  {t('por onza troy', 'per troy ounce')}.{' '}
                  {t('Fuente', 'Source')}: {data.oro_fuente_etiqueta ?? data.oro_fuente ?? data.fuente ?? '—'}
                  {data.actualizado_hn
                    ? t(
                        `. Tomado el ${data.actualizado_hn} (hora de Honduras).`,
                        `. Captured ${data.actualizado_hn} (Honduras time).`,
                      )
                    : '.'}
                </>
              ) : (
                <strong style={{ color: 'var(--red)' }}>
                  {t(PRECIO_ORO_NO_DISPONIBLE, 'Gold price not available')}
                </strong>
              )}
            </li>
            <li>
              {tcVivo != null ? (
                <>
                  {t(ETIQUETA_TIPO_CAMBIO, 'BCH buying exchange rate')}:{' '}
                  <strong style={{ color: 'var(--t1)' }}>L {fmtNum(tcVivo, 4)}</strong>{' '}
                  {t('por dólar', 'per US dollar')}. {t('Fuente', 'Source')}:{' '}
                  {t(FUENTE_TIPO_CAMBIO, 'Central Bank of Honduras (BCH)')}.
                  {tcFecha ? t(` Cotización del ${tcFecha}.`, ` Quote for ${tcFecha}.`) : ''}
                  {data.tipo_cambio_obtenido_hn
                    ? t(
                        ` Consultado el ${data.tipo_cambio_obtenido_hn} (hora de Honduras).`,
                        ` Retrieved ${data.tipo_cambio_obtenido_hn} (Honduras time).`,
                      )
                    : ''}
                </>
              ) : (
                <strong style={{ color: 'var(--red)' }}>
                  {t(TIPO_CAMBIO_NO_DISPONIBLE, 'Exchange rate not available')}
                </strong>
              )}
            </li>
            {precioGramoFino != null && (
              <li>
                {t('Precio de referencia', 'Reference price')}:{' '}
                <strong style={{ color: 'var(--t1)' }}>L {fmtNum(precioGramoFino)}</strong>{' '}
                {t('por gramo de oro fino', 'per gram of fine gold')}.
              </li>
            )}
          </ul>
        )}
        <p style={{ margin: '10px 0 0', fontSize: 12, color: 'var(--slate)', maxWidth: 640 }}>
          {t(
            CALCULADORA_NOTA,
            'This is a reference calculation, for information only. It is not an offer or the price a buyer will pay: that is agreed between you and your buyer. MAPE.LEGAL does not buy, sell or broker gold.',
          )}
        </p>
      </div>
    </section>
  );
}
