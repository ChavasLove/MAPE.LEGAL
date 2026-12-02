// /publicaciones — marketplace abierto de publicaciones de los participantes
// (DEC-2026-11-27-2). EN IMPLEMENTACIÓN: la página publica qué será el módulo
// y sus reglas, sin filas, sin precios de ejemplo y sin consultar la base de
// datos (la migración 044 que lo modela NO está aplicada). CHT no carga los
// precios de los participantes; nada de aquí sustituye al precio informativo
// del oro de /precios. Server component ES-only; todo el copy con consecuencia
// jurídica se importa de lib/content/copy-legal.ts.

import type { Metadata } from 'next'
import Link from 'next/link'
import PublicNav from '@/components/landing/PublicNav'
import SiteFooter from '@/components/landing/SiteFooter'
import {
  MARKETPLACE_ESTADO_NOTA,
  MARKETPLACE_INTRO,
  MARKETPLACE_REGLAS,
  MARKETPLACE_TITULO,
} from '@/lib/content/copy-legal'

export const metadata: Metadata = {
  title: 'Publicaciones de los participantes — todavía no está abierto',
  description:
    'Un espacio abierto donde cada participante publicará su producción estimada y los precios a los que compra o vende oro. CHT no carga esos precios ni intermedia. Todavía no está abierto y no hay publicaciones.',
  alternates: { canonical: '/publicaciones' },
  robots: { index: true, follow: true },
  openGraph: {
    type: 'website',
    locale: 'es_HN',
    title: 'Publicaciones de los participantes · MAPE.LEGAL',
    description:
      'Producción y precios publicados por cada participante. Todavía no está abierto.',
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
  fontSize: 11,
  fontWeight: 600,
  letterSpacing: '0.14em',
  textTransform: 'uppercase',
}

export default function PublicacionesPage() {
  return (
    <>
      <PublicNav />

      <section className="mape-section" style={{ background: 'var(--bg-soft)' }}>
        <div className="section-label">Marketplace abierto</div>
        <h1 className="section-title" style={{ maxWidth: 760 }}>
          {MARKETPLACE_TITULO}.
        </h1>
        <p className="section-sub" style={{ maxWidth: 680 }}>
          {MARKETPLACE_INTRO}
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 40, maxWidth: 760, marginTop: 40 }}>
          {/* Estado — señal ámbar (DESIGN.md §1.3: pendiente), no decoración */}
          <div
            role="status"
            style={{
              ...CARD,
              background: 'color-mix(in oklch, var(--amber) 10%, white)',
              border: '1px solid color-mix(in oklch, var(--amber) 30%, white)',
            }}
          >
            <div style={{ ...MONO, color: 'var(--amber)', marginBottom: 8 }}>Todavía no está abierto</div>
            <p style={{ fontSize: 14, color: 'var(--t2)', lineHeight: 1.7 }}>{MARKETPLACE_ESTADO_NOTA}</p>
          </div>

          {/* Qué llevará cada publicación — en una frase, sin tabla vacía */}
          <section style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <h2 style={SECTION_TITLE}>Qué llevará cada publicación.</h2>
            <p style={BODY}>
              El nombre de quien publica, si es productor o comprador, lo que ofrece o busca
              (producción estimada, precio al que compra o precio al que vende) y hasta
              cuándo vale.
            </p>
          </section>

          {/* Reglas */}
          <section style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <h2 style={SECTION_TITLE}>Las reglas.</h2>
            <div style={CARD}>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: 10, paddingLeft: 18 }}>
                {MARKETPLACE_REGLAS.map((r) => (
                  <li key={r} style={{ fontSize: 14, color: 'var(--t2)', lineHeight: 1.7 }}>
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Mientras tanto */}
          <section style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <h2 style={SECTION_TITLE}>Mientras tanto.</h2>
            <p style={BODY}>
              Puede ver el precio informativo del oro de cada día en{' '}
              <Link href="/precios" style={{ color: 'var(--moss)', fontWeight: 600, textDecoration: 'none' }}>
                mape.legal/precios
              </Link>
              . Si es una municipalidad, vea{' '}
              <Link href="/municipalidades" style={{ color: 'var(--moss)', fontWeight: 600, textDecoration: 'none' }}>
                Para municipalidades
              </Link>
              .
            </p>
          </section>
        </div>
      </section>

      <SiteFooter />
    </>
  )
}
