// /comercializacion — qué pide la ley para vender oro de forma legal (Fase 2C,
// Tarea 5; hotfix de neutralidad 11-nov-2026; copy humanizado 2-dic-2026).
// Una sola explicación de la libertad de venta, una del documento oficial y
// una del precio informativo. MAPE.LEGAL no compra, no vende ni intermedia oro.
// Server component; el copy con consecuencia jurídica se importa desde
// lib/content/copy-legal.ts.

import type { Metadata } from 'next'
import Link from 'next/link'
import MariaWidget from '@/components/landing/MariaWidget'
import PublicNav from '@/components/landing/PublicNav'
import SiteFooter from '@/components/landing/SiteFooter'
import {
  CERTIFICADO_ORIGEN_NOTA,
  CITAS_LEGALES,
  CONDICION_COMPRA,
  CONTACTO,
  LIBERTAD_VENTA,
  POLITICA_PRECIO,
  PRECIO_REF_REQUISITOS_CIERRE,
  PRECIO_REF_REQUISITOS_ITEMS,
  PRECIO_REF_REQUISITOS_TITULO,
  REGISTRO_COMERCIALIZADOR,
} from '@/lib/content/copy-legal'

export const metadata: Metadata = {
  title: 'Cómo vender oro de pequeña minería de forma legal',
  description:
    'Qué pide la ley para vender oro de pequeña minería en Honduras: usted vende a quien elija, cada lote lleva su Certificado de Origen oficial y el comprador formal revisa de dónde sale el oro. MAPE.LEGAL no compra ni vende oro.',
  alternates: { canonical: '/comercializacion' },
  openGraph: {
    type: 'website',
    locale: 'es_HN',
    title: 'Cómo vender oro de forma legal · MAPE.LEGAL',
    description:
      'Usted vende a quien elija. Cada lote lleva su Certificado de Origen oficial y hay un precio informativo del día para comparar.',
    images: [{ url: '/images/RIVER AND MOUNTAINS.png', width: 1200, height: 630, alt: 'MAPE LEGAL — territorio' }],
  },
}

const SECTION_TITLE: React.CSSProperties = {
  fontFamily: 'var(--font-display)',
  fontSize: 'clamp(22px, 3vw, 28px)',
  fontWeight: 600,
  color: 'var(--ink)',
  letterSpacing: '-0.01em',
  lineHeight: 1.25,
}

const BODY: React.CSSProperties = { fontSize: 16, color: 'var(--t2)', lineHeight: 1.7 }

const CARD: React.CSSProperties = {
  background: 'var(--bg)',
  border: '1px solid var(--border)',
  borderRadius: 12,
  padding: 'clamp(20px, 4vw, 24px)',
  boxShadow: '0 2px 6px rgba(31,42,56,0.05)',
}

/* Qué suele dejar por escrito una venta formal — descripción general, no un
   formato propio: la plataforma no liquida ventas. */
const DOCUMENTACION_VENTA = [
  'El peso entregado y la ley del material, medida con el método que acuerden productor y comprador.',
  'El precio internacional del oro y el tipo de cambio que se usaron en la venta.',
  'El monto bruto, los descuentos que el productor haya autorizado por escrito (si los hay) y el monto neto.',
  'El número del Certificado de Origen oficial del lote y, si lo tiene, el del sello MAPE.LEGAL.',
] as const

export default function ComercializacionPage() {
  return (
    <>
      <PublicNav />

      <section className="mape-section" style={{ background: 'var(--bg-soft)' }}>
        <div className="section-label">Comercialización</div>
        <h1 className="section-title" style={{ maxWidth: 780 }}>
          Cómo se vende oro de pequeña minería de forma legal.
        </h1>
        <p className="section-sub" style={{ maxWidth: 680 }}>
          Antes de vender, conviene saber qué pide la ley. Nosotros no compramos ni
          vendemos oro: usted vende a quien elija.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 56, maxWidth: 760, marginTop: 48 }}>
          {/* LIBERTAD DE VENTA — prominente, dicha una sola vez */}
          <div
            style={{
              ...CARD,
              background: 'color-mix(in oklch, var(--moss) 8%, white)',
              border: '1px solid color-mix(in oklch, var(--moss) 30%, white)',
            }}
          >
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: 'var(--moss)',
                marginBottom: 10,
              }}
            >
              Usted decide a quién vende
            </div>
            <p style={{ fontSize: 16, color: 'var(--ink)', lineHeight: 1.7, fontWeight: 500 }}>
              {LIBERTAD_VENTA}
            </p>
          </div>

          {/* EL DOCUMENTO OFICIAL Y LO QUE PIDE UN COMPRADOR FORMAL */}
          <section id="condiciones" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <h2 style={SECTION_TITLE}>{PRECIO_REF_REQUISITOS_TITULO}.</h2>
            <p style={BODY}>{CONDICION_COMPRA}</p>
            <div style={CARD}>
              <ol style={{ display: 'flex', flexDirection: 'column', gap: 10, paddingLeft: 22 }}>
                {PRECIO_REF_REQUISITOS_ITEMS.map((item) => (
                  <li key={item} style={{ fontSize: 15, color: 'var(--ink)', lineHeight: 1.7 }}>
                    {item}
                  </li>
                ))}
              </ol>
            </div>
            <p style={BODY}>
              Revisar de dónde sale el oro no es un capricho del comprador: el{' '}
              {CITAS_LEGALES.regArt34.articulo} del Reglamento Especial MAPE exige derecho
              minero vigente para vender producción. {PRECIO_REF_REQUISITOS_CIERRE}
            </p>
            <p style={BODY}>{REGISTRO_COMERCIALIZADOR}</p>
            <p style={{ fontSize: 14, color: 'var(--t2)', lineHeight: 1.7 }}>{CERTIFICADO_ORIGEN_NOTA}</p>
          </section>

          {/* PRECIO INFORMATIVO — una sola explicación, con enlace a /precios */}
          <section id="precio" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <h2 style={SECTION_TITLE}>Un precio para comparar.</h2>
            <p style={BODY}>
              {POLITICA_PRECIO} No es una oferta de compra.{' '}
              <Link href="/precios" style={{ color: 'var(--moss)', fontWeight: 600, textDecoration: 'none' }}>
                Ver el precio de hoy →
              </Link>
            </p>
          </section>

          {/* QUÉ QUEDA POR ESCRITO EN UNA VENTA FORMAL */}
          <section id="documentacion" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <h2 style={SECTION_TITLE}>Qué queda por escrito en una venta formal.</h2>
            <p style={BODY}>
              Una venta formal deja constancia escrita entre productor y comprador. Lo
              habitual es que el documento diga:
            </p>
            <div style={CARD}>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: 10, paddingLeft: 18 }}>
                {DOCUMENTACION_VENTA.map((campo) => (
                  <li key={campo} style={{ fontSize: 14, color: 'var(--t2)', lineHeight: 1.6 }}>
                    {campo}
                  </li>
                ))}
              </ul>
            </div>
            <p style={BODY}>
              Cualquier descuento sobre el pago del oro debe constar por escrito y con su
              autorización expresa.
            </p>
          </section>

          {/* CTA */}
          <section id="contacto-cta" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <h2 style={SECTION_TITLE}>Antes de la primera venta.</h2>
            <p style={BODY}>
              Si su operación todavía no tiene derecho minero vigente, el camino empieza por
              el expediente de{' '}
              <Link href="/pequena-mineria" style={{ color: 'var(--moss)', fontWeight: 600, textDecoration: 'none' }}>
                pequeña minería
              </Link>
              . Si ya lo tiene, escríbanos y le ayudamos a ordenar los documentos de origen
              de sus lotes.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <a href={CONTACTO.whatsappHref} className="btn-primary">
                WhatsApp {CONTACTO.whatsapp}
              </a>
              <a href={CONTACTO.emailHref} className="btn-ghost">
                {CONTACTO.email}
              </a>
            </div>
          </section>
        </div>
      </section>

      <SiteFooter />
      <MariaWidget lang="es" />
    </>
  )
}
