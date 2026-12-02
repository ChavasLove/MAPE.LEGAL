// /politica-de-precios — Política de publicación del precio informativo de la
// plataforma MAPE.LEGAL, versionada.
//
// DEC-2026-11-26-1 / DEC-2026-11-27-2: esta NO es la política de precios de
// un comprador. MAPE.LEGAL no compra, no vende ni intermedia oro ni administra
// fondos; publica el precio internacional del oro convertido a lempiras por
// gramo de oro fino con el tipo de cambio de COMPRA del BCH, SIN factor, una
// vez al día, con fórmula pública, fuente real y fecha, y siempre acompañado
// del aviso literal AVISO_PRECIO_INFORMATIVO. Las cláusulas del encargo
// 2026-07-29 (XRF, ensayo al fuego, contramuestra, laboratorio) describían la
// operación de un comprador y NO se renderizan.
//
// Las versiones anteriores (v1.1 de un modelo de comprador; borrador 1.2 del
// "precio referencial") se conservan como histórico en el registro de
// versiones, sin publicar sus factores numéricos.
//
// Server component ES-only. El texto con consecuencia jurídica se importa de
// lib/content/copy-legal.ts; las constantes numéricas, de lib/precio/*.

import type { Metadata } from 'next'
import Link from 'next/link'
import PublicNav from '@/components/landing/PublicNav'
import SiteFooter from '@/components/landing/SiteFooter'
import { GRAMOS_POR_ONZA_TROY } from '@/lib/precio/calculo'
import {
  AVISO_PRECIO_INFORMATIVO,
  CONFLICTO_INTERES_CHT,
  DATO_NO_DISPONIBLE,
  ETIQUETA_TIPO_CAMBIO,
  FUENTE_TIPO_CAMBIO,
  PRECIO_REF_CLAUSULA_REVISION,
  PRECIO_REF_FORMULA,
} from '@/lib/content/copy-legal'

// Notas para el equipo (no se muestran al visitante):
//  - El código interno de versión (VERSION_POLITICA_PRECIOS) y el marcador de
//    vigencia pendiente (FECHA_VIGENCIA_POLITICA) viven en lib/precio/calculo.ts.
//    En público se dice "borrador" y que aún no tiene fecha de entrada en
//    vigencia. [POR CONFIRMAR — Willis]: la fecha exacta del borrador; mientras
//    tanto el rótulo dice solo el mes.
//  - El relato detallado de las versiones anteriores (modelo de comprador
//    retirado, borrador intermedio) queda en el historial de git; aquí va un
//    resumen sobrio.
const ROTULO_BORRADOR = 'Borrador de noviembre de 2026'

// Historial resumido. Sin códigos internos ni celdas de trabajo.
const VERSIONES: Array<{ nombre: string; resumen: string }> = [
  {
    nombre: 'Borrador actual (noviembre de 2026)',
    resumen:
      'Precio solo informativo, con el tipo de cambio de compra del BCH y sin descuentos. Todavía no tiene fecha de entrada en vigencia.',
  },
  {
    nombre: 'Borrador anterior (noviembre de 2026)',
    resumen: 'No llegó a entrar en vigencia.',
  },
  {
    nombre: 'Versión 1.1 (29 de julio de 2026)',
    resumen: 'Aplicaba un porcentaje sobre el precio internacional. Ya no rige.',
  },
  { nombre: 'Versión 1.0 (29 de julio de 2026)', resumen: 'Versión inicial.' },
]

export const metadata: Metadata = {
  title: 'Política de publicación del precio informativo del oro',
  description:
    'Cómo calculamos y publicamos el precio informativo del oro: precio internacional convertido a lempiras por gramo de oro fino con el tipo de cambio de compra del BCH, una vez al día, con su fuente y su fecha. No es una oferta de compra.',
  alternates: { canonical: '/politica-de-precios' },
  openGraph: {
    type: 'website',
    locale: 'es_HN',
    title: 'Política de publicación del precio informativo · MAPE.LEGAL',
    description:
      'De dónde salen los datos, cómo se hace la cuenta y cada cuánto se publica el precio informativo del oro. No es una oferta de compra.',
    images: [{ url: '/images/RIVER AND MOUNTAINS.png', width: 1200, height: 630, alt: 'MAPE LEGAL — territorio' }],
  },
}

const SECTION_TITLE: React.CSSProperties = {
  fontFamily: 'var(--font-display)',
  fontSize: 'clamp(20px, 2.6vw, 26px)',
  fontWeight: 600,
  color: 'var(--ink)',
  letterSpacing: '-0.01em',
  lineHeight: 1.25,
}

const BODY: React.CSSProperties = { fontSize: 15, color: 'var(--t2)', lineHeight: 1.7 }

const CARD: React.CSSProperties = {
  background: 'var(--bg)',
  border: '1px solid var(--border)',
  borderRadius: 12,
  padding: 'clamp(16px, 3vw, 20px)',
}

export default function PoliticaDePreciosPage() {
  return (
    <>
      <PublicNav />

      <section className="mape-section" style={{ background: 'var(--bg-soft)' }}>
        <div className="section-label">Política de publicación</div>
        <h1 className="section-title" style={{ maxWidth: 720 }}>
          Política de publicación del precio informativo.
        </h1>
        <p
          style={{
            marginTop: 12,
            fontFamily: 'var(--font-mono)',
            fontSize: 13,
            color: 'var(--slate)',
          }}
        >
          {ROTULO_BORRADOR}. Todavía no tiene fecha de entrada en vigencia.
        </p>
        <p className="section-sub" style={{ maxWidth: 680 }}>
          Esta política explica cómo calculamos y publicamos el precio informativo del oro en
          lempiras por gramo de oro fino. No es una oferta de compra ni un precio oficial.
          Corporación Hondureña Tenka no compra ni vende oro ni administra el dinero de las
          ventas.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 48, maxWidth: 760, marginTop: 40 }}>
          {/* 1. De dónde salen los datos */}
          <section style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <h2 style={SECTION_TITLE}>1. De dónde salen los datos.</h2>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: 10, paddingLeft: 18 }}>
              <li style={BODY}>
                <strong style={{ color: 'var(--ink)' }}>Precio internacional del oro:</strong>{' '}
                en dólares por onza troy. El oro internacional se toma de un servicio de datos
                (hoy goldapi.io, con Yahoo Finance como respaldo), una vez al día. Junto al
                precio se muestra de dónde salió el dato y su fecha y hora. No es el precio
                oficial de la LBMA.
              </li>
              <li style={BODY}>
                <strong style={{ color: 'var(--ink)' }}>{ETIQUETA_TIPO_CAMBIO}:</strong> lempiras
                por dólar, según el tipo de cambio de compra que publica el {FUENTE_TIPO_CAMBIO}.
                Se muestra con su fecha. Si el dato del BCH no está disponible, la página dice
                &laquo;{DATO_NO_DISPONIBLE}&raquo;: no lo reemplazamos con otra fuente ni lo
                estimamos.
              </li>
              <li style={BODY}>
                <strong style={{ color: 'var(--ink)' }}>Onza troy:</strong> una onza troy
                equivale a {GRAMOS_POR_ONZA_TROY} gramos (dato fijo).
              </li>
            </ul>
          </section>

          {/* 2. Cómo se hace la cuenta */}
          <section style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <h2 style={SECTION_TITLE}>2. Cómo se hace la cuenta.</h2>
            <div style={CARD}>
              <p
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 13,
                  lineHeight: 1.8,
                  color: 'var(--t1)',
                  background: 'var(--concrete)',
                  borderRadius: 8,
                  padding: '12px 14px',
                }}
              >
                {PRECIO_REF_FORMULA}
              </p>
            </div>
            <p style={BODY}>
              El precio internacional por onza troy se multiplica por el tipo de cambio de compra
              del BCH y se divide entre {GRAMOS_POR_ONZA_TROY}. El resultado es el valor en
              lempiras por gramo de oro fino. No aplicamos descuentos ni porcentajes. Como los
              datos se publican con su fuente y su fecha, cualquiera puede repetir la cuenta.
            </p>
          </section>

          {/* 3. Cada cuánto se publica */}
          <section style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <h2 style={SECTION_TITLE}>3. Cada cuánto se publica.</h2>
            <p style={BODY}>
              El precio se publica una vez al día, a las 8:00 de la mañana (Honduras), y no
              cambia durante el día. Se puede ver en{' '}
              <Link href="/precio" style={{ color: 'var(--moss)', fontWeight: 600, textDecoration: 'none' }}>
                mape.legal/precio
              </Link>{' '}
              y en{' '}
              <Link href="/precios" style={{ color: 'var(--moss)', fontWeight: 600, textDecoration: 'none' }}>
                mape.legal/precios
              </Link>
              .
            </p>
            <div style={CARD}>
              <p style={{ fontSize: 15, color: 'var(--ink)', lineHeight: 1.7 }}>
                {PRECIO_REF_CLAUSULA_REVISION}
              </p>
            </div>
          </section>

          {/* 4. Aviso */}
          <section style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <h2 style={SECTION_TITLE}>4. Aviso.</h2>
            <div style={CARD}>
              <p style={{ fontSize: 15, color: 'var(--ink)', lineHeight: 1.7 }}>
                {AVISO_PRECIO_INFORMATIVO}
              </p>
            </div>
            <p style={BODY}>
              Este aviso acompaña al precio en el sitio, en el boletín diario y cuando la
              asistente virtual da el precio.
            </p>
          </section>

          {/* 5. Conflicto de interés */}
          <section style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <h2 style={SECTION_TITLE}>5. Conflicto de interés.</h2>
            <div style={CARD}>
              <p style={{ fontSize: 15, color: 'var(--ink)', lineHeight: 1.7 }}>
                {CONFLICTO_INTERES_CHT}
              </p>
            </div>
          </section>

          {/* 6. Versiones anteriores — resumen, sin tabla ni jerga interna */}
          <section style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <h2 style={SECTION_TITLE}>6. Versiones anteriores.</h2>
            <p style={BODY}>
              Esta política sustituye a las versiones anteriores, que siguen a la vista:
            </p>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: 8, paddingLeft: 18 }}>
              {VERSIONES.map((v) => (
                <li key={v.nombre} style={BODY}>
                  <strong style={{ color: 'var(--ink)' }}>{v.nombre}.</strong> {v.resumen}
                </li>
              ))}
            </ul>
            <p style={BODY}>
              Las cifras de días pasados se muestran calculadas con la fórmula de hoy, sin
              descuentos. Los datos originales de cada día (precio internacional y tipo de
              cambio) se conservan tal como se registraron.
            </p>
          </section>
        </div>
      </section>

      <SiteFooter />
    </>
  )
}
