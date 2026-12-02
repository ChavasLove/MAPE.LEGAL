// /mercados — acceso a mercados que exigen Certificado de Origen oficial (Fase 2C,
// Tarea 6). El encuadre es siempre: la exigencia proviene del mercado
// comprador, no es una restricción impuesta al minero. Server component.

import type { Metadata } from 'next'
import Link from 'next/link'
import MariaWidget from '@/components/landing/MariaWidget'
import PublicNav from '@/components/landing/PublicNav'
import SiteFooter from '@/components/landing/SiteFooter'
import { CERTIFICADO_ORIGEN_NOTA, MERCADOS_ACCESO } from '@/lib/content/copy-legal'

export const metadata: Metadata = {
  title: 'Compradores que piden demostrar de dónde sale el oro',
  description:
    'Hay compradores que solo reciben oro si se puede demostrar de dónde sale. Qué piden y cómo MAPE.LEGAL ayuda a tener esa prueba en orden. Cualquiera puede comprobar un sello en este sitio.',
  alternates: { canonical: '/mercados' },
  openGraph: {
    type: 'website',
    locale: 'es_HN',
    title: 'Compradores que piden demostrar el origen del oro · MAPE.LEGAL',
    description:
      'Certificado de Origen oficial y documentos en orden para el oro de pequeña minería en Honduras.',
    images: [{ url: '/images/RIVER AND MOUNTAINS.png', width: 1200, height: 630, alt: 'MAPE LEGAL — territorio' }],
  },
}

/* [PENDIENTE: reparar el demo o no anunciarlo] El certificado demostrativo
   CO-2026-0001-DEMO (seed de la migración 020) devuelve "no encontrado" en
   producción, así que el enlace al demo se retiró de la página (10-nov-2026).
   Reactivar solo cuando el registro exista en la base real. */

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

const EXIGENCIAS_COMPRADOR = [
  'Quién es el titular y cuál es su derecho minero.',
  'Dónde está el sitio de extracción, con sus coordenadas.',
  'Fotos de la operación tomadas en el sitio, con ubicación y fecha.',
  'El Certificado de Origen o Certificación de Procedencia oficial, emitido por el titular y autenticado por la Autoridad Minera o Municipal.',
  'Un registro escrito de la venta.',
] as const

const PRODUCE_MAPE = [
  {
    titulo: 'Revisión de legalidad de cada mina',
    cuerpo:
      'Revisamos cinco cosas en cada mina: la tierra, el permiso de INHGEOMIN, la licencia ambiental, el permiso municipal y los documentos de origen.',
  },
  {
    titulo: 'Expediente digital',
    cuerpo:
      'Los documentos, las coordenadas y las fotos de cada mina quedan guardados en un solo expediente, que sirve para esta venta y para las siguientes.',
  },
  {
    titulo: 'Un sello que cualquiera puede comprobar',
    cuerpo:
      'Cada sello tiene un número. Cualquier persona puede escribirlo en este sitio y ver si está registrado y en qué estado, sin que aparezcan datos personales del productor.',
  },
] as const

export default function MercadosPage() {
  return (
    <>
      <PublicNav />

      <section className="mape-section" style={{ background: 'var(--bg-soft)' }}>
        <div className="section-label">Mercados</div>
        <h1 className="section-title" style={{ maxWidth: 820 }}>
          {MERCADOS_ACCESO}
        </h1>
        <p className="section-sub" style={{ maxWidth: 680 }}>
          Hay compradores que solo reciben oro si se puede demostrar de dónde sale.
          Nosotros le ayudamos a tener esa prueba en orden.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 56, maxWidth: 760, marginTop: 48 }}>
          {/* POR QUÉ IMPORTA */}
          <section style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <h2 style={SECTION_TITLE}>Por qué importa.</h2>
            <p style={BODY}>
              Esa exigencia no la pone la plataforma ni se la pone la autoridad al minero: la
              ponen los propios compradores, que deben revisar de dónde viene el oro que
              reciben. No importa qué tan puro sea: si no se puede demostrar su origen, ese
              oro no entra. Quien tiene sus documentos en orden convierte esa barrera en una
              ventaja.
            </p>
          </section>

          {/* QUÉ PIDEN */}
          <section style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <h2 style={SECTION_TITLE}>Qué piden esos compradores.</h2>
            <div style={CARD}>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: 10, paddingLeft: 18 }}>
                {EXIGENCIAS_COMPRADOR.map((item) => (
                  <li key={item} style={{ fontSize: 14, color: 'var(--t2)', lineHeight: 1.6 }}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* CÓMO AYUDA MAPE.LEGAL */}
          <section style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <h2 style={SECTION_TITLE}>Cómo le ayudamos.</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {PRODUCE_MAPE.map((bloque) => (
                <div key={bloque.titulo} style={CARD}>
                  <h3
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 18,
                      fontWeight: 600,
                      color: 'var(--ink)',
                      marginBottom: 8,
                    }}
                  >
                    {bloque.titulo}
                  </h3>
                  <p style={{ fontSize: 14, color: 'var(--t2)', lineHeight: 1.7 }}>{bloque.cuerpo}</p>
                </div>
              ))}
            </div>
            <p style={BODY}>
              Cualquiera puede comprobar un sello en{' '}
              <Link href="/verificar" style={{ color: 'var(--moss)', fontWeight: 600, textDecoration: 'none' }}>
                mape.legal/verificar
              </Link>
              .
            </p>
          </section>

          {/* NOTA DE ENCUADRE — una vez */}
          <div
            style={{
              ...CARD,
              background: 'var(--concrete)',
            }}
          >
            <p style={{ fontSize: 14, color: 'var(--t2)', lineHeight: 1.7 }}>
              Entrar a estos mercados depende de que el operador cumpla, no de tener una
              relación preferente con ningún comprador ni con la plataforma.{' '}
              {CERTIFICADO_ORIGEN_NOTA}
            </p>
          </div>
        </div>
      </section>

      <SiteFooter />
      <MariaWidget lang="es" />
    </>
  )
}
