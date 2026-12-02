// /politica-de-cadena — política de cadena de suministro del estándar privado
// MAPE.LEGAL (Etapa 2, brief v2.1, 12-nov-2026). Server component ES-only.
//
// Publica versión, fecha y estado y la ESTRUCTURA de la política (compromisos
// del Anexo II de la Guía OCDE adoptados como política privada de la cadena)
// con el marcador de texto pendiente. No publica textos definitivos. Todo el
// contenido viene de lib/content/estandar.ts.

import type { Metadata } from 'next'
import Link from 'next/link'
import PublicNav from '@/components/landing/PublicNav'
import SiteFooter from '@/components/landing/SiteFooter'
import {
  CADENA_DESCRIPCION_PUBLICA,
  CANAL_CORRECCIONES,
  POLITICA_CADENA_AVISO_BORRADOR,
  POLITICA_CADENA_ROTULO_BORRADOR,
  POLITICA_CADENA_SECCIONES,
  REFERENCIAS_DISENO_NOTA,
} from '@/lib/content/estandar'

export const metadata: Metadata = {
  title: 'Política de cadena de suministro',
  description:
    'Los compromisos de quienes adoptan el estándar MAPE.LEGAL, siguiendo como referencia el Anexo II de la Guía de la OCDE. Borrador: el índice de temas está a la vista y el texto completo se publicará cuando esté aprobado.',
  alternates: { canonical: '/politica-de-cadena' },
  openGraph: {
    type: 'website',
    locale: 'es_HN',
    title: 'Política de cadena de suministro · MAPE.LEGAL',
    description:
      'Compromisos de la cadena del oro de la minería artesanal y de pequeña escala, alineados con el Anexo II de la Guía de la OCDE como referencia de diseño. Borrador.',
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

const MONO: React.CSSProperties = {
  fontFamily: 'var(--font-mono)',
  fontSize: 13,
  color: 'var(--slate)',
}

export default function PoliticaDeCadenaPage() {
  return (
    <>
      <PublicNav />

      <section className="mape-section" style={{ background: 'var(--bg-soft)' }}>
        <div className="section-label">Política de cadena</div>
        <h1 className="section-title" style={{ maxWidth: 760 }}>
          Política de cadena de suministro.
        </h1>
        <p style={{ ...MONO, marginTop: 12 }}>{POLITICA_CADENA_ROTULO_BORRADOR}</p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 48, maxWidth: 800, marginTop: 40 }}>
          <div
            role="note"
            style={{
              ...CARD,
              background: 'color-mix(in oklch, var(--amber) 10%, white)',
              border: '1px solid color-mix(in oklch, var(--amber) 30%, white)',
            }}
          >
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: 'var(--amber)',
                marginBottom: 8,
              }}
            >
              Borrador
            </div>
            <p style={{ fontSize: 14, color: 'var(--t2)', lineHeight: 1.7 }}>{POLITICA_CADENA_AVISO_BORRADOR}</p>
          </div>

          <section style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <h2 style={SECTION_TITLE}>De qué trata.</h2>
            <p style={BODY}>
              De los compromisos que asumen quienes participan en {CADENA_DESCRIPCION_PUBLICA}{' '}
              cuando adoptan el estándar MAPE.LEGAL. Sigue el orden del Anexo II de la Guía de
              Debida Diligencia de la OCDE, tomado como política privada de la cadena.{' '}
              {REFERENCIAS_DISENO_NOTA}
            </p>
            <p style={BODY}>
              La política forma parte del{' '}
              <Link href="/estandar" style={{ color: 'var(--moss)' }}>
                estándar
              </Link>{' '}
              y cambia de versión junto con él.
            </p>
          </section>

          <section style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <h2 style={SECTION_TITLE}>Índice de temas.</h2>
            <ol style={{ display: 'flex', flexDirection: 'column', gap: 12, paddingLeft: 0, listStyle: 'none' }}>
              {POLITICA_CADENA_SECCIONES.map((s) => (
                <li key={s.numero} style={CARD}>
                  <div style={{ display: 'flex', gap: 12, alignItems: 'baseline', flexWrap: 'wrap' }}>
                    <span style={{ ...MONO, color: 'var(--earth)', fontWeight: 600 }}>
                      {String(s.numero).padStart(2, '0')}
                    </span>
                    <h3
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 18,
                        fontWeight: 600,
                        color: 'var(--ink)',
                        letterSpacing: '-0.01em',
                      }}
                    >
                      {s.titulo}
                    </h3>
                  </div>
                  <p style={{ fontSize: 14, color: 'var(--t2)', lineHeight: 1.7, marginTop: 8 }}>{s.alcance}</p>
                  {s.texto ? (
                    <p style={{ fontSize: 14, color: 'var(--t2)', lineHeight: 1.7, marginTop: 8 }}>{s.texto}</p>
                  ) : null}
                </li>
              ))}
            </ol>
          </section>

          <section style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <h2 style={SECTION_TITLE}>Para avisar de un error.</h2>
            <p style={BODY}>
              Escriba a{' '}
              <a href={`mailto:${CANAL_CORRECCIONES}`} style={{ color: 'var(--moss)' }}>
                {CANAL_CORRECCIONES}
              </a>
              . Cuando haya una versión nueva de la política, las anteriores seguirán a la
              vista.
            </p>
          </section>
        </div>
      </section>

      <SiteFooter />
    </>
  )
}
