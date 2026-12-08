// Landing institucional (Fase 2C; copy humanizado el 2-dic-2026). En los
// primeros renglones el visitante entiende qué hace la plataforma y que aquí
// nadie le compra su oro. La fórmula del precio, las citas de artículos y el descargo
// largo viven en /politica-de-precios, /pequena-mineria y /aviso-legal.
// Server component: el copy con consecuencia jurídica se importa desde
// lib/content/copy-legal.ts; la interactividad vive en PublicNav y MariaWidget.

import type { Metadata } from 'next'
import Link from 'next/link'
import TopoBand from '@/components/decor/TopoBand'
import MariaWidget from '@/components/landing/MariaWidget'
import PublicNav from '@/components/landing/PublicNav'
import SiteFooter from '@/components/landing/SiteFooter'
import PriceTickerBar from '@/components/precios/PriceTickerBar'
import {
  CONTACTO,
  DOMICILIO_LINES,
  CALCULADORA_TITULO,
  PORTADA_ESTANDAR_ENLACE,
  PORTADA_ESTANDAR_FRASE,
  RAZON_SOCIAL,
  ROL_CHT,
} from '@/lib/content/copy-legal'

export const metadata: Metadata = {
  title: 'Legalización de permisos de pequeña minería de oro en Honduras',
  description:
    'Le acompañamos en el permiso de pequeña minería ante INHGEOMIN, la licencia ambiental y la trazabilidad de su oro. No compramos ni vendemos oro: usted vende a quien elija.',
  alternates: { canonical: '/' },
  openGraph: {
    // El merge de metadata de Next es shallow por segmento: sin `images`/
    // `locale`/`type` aquí, el override borra el og:image del layout.
    type: 'website',
    locale: 'es_HN',
    title: 'Legalización de permisos de pequeña minería de oro en Honduras',
    description:
      'Del permiso ante INHGEOMIN a la trazabilidad del oro: pequeña minería legal en Honduras.',
    images: [{ url: '/images/RIVER AND MOUNTAINS.png', width: 1200, height: 630, alt: 'MAPE LEGAL — territorio' }],
  },
}

const CARD_STYLE: React.CSSProperties = {
  background: 'var(--bg)',
  border: '1px solid var(--border)',
  borderRadius: 12,
  padding: 'clamp(20px, 4vw, 24px)',
  boxShadow: '0 2px 6px rgba(31,42,56,0.05)',
  display: 'flex',
  flexDirection: 'column',
  gap: 12,
}

const EYEBROW_STYLE: React.CSSProperties = {
  fontFamily: 'var(--font-mono)',
  fontSize: 11,
  fontWeight: 600,
  letterSpacing: '0.14em',
  textTransform: 'uppercase',
  color: 'var(--earth)',
}

/* Franja de clasificación — el visitante reconoce su caso en pocos segundos.
   Las citas de artículos viven en /pequena-mineria y /aviso-legal. */
const CLASIFICACION = [
  {
    pregunta: '¿Usa tromel, zaranda o bomba?',
    categoria: 'Pequeña minería',
    cuerpo: 'En la ley eso es pequeña minería. El permiso se tramita ante INHGEOMIN.',
    href: '/pequena-mineria',
    linkLabel: 'Ver requisitos y rutas',
  },
  {
    pregunta: '¿Trabaja solo con herramienta de mano?',
    categoria: 'Minería artesanal',
    cuerpo:
      'Eso puede ser minería artesanal, con permiso municipal. Si también usa bomba u otro equipo, su caso es de pequeña minería.',
    href: '/#contacto',
    linkLabel: 'Consultar su caso',
  },
  {
    pregunta: '¿Es dueño de la tierra y aún no tiene título?',
    categoria: 'Titulación y acuerdo con el operador',
    cuerpo:
      'Primero se ordena la titulación y, si hay un operador, el acuerdo entre ambos.',
    href: '/#contacto',
    linkLabel: 'Consultar su caso',
  },
] as const

/* En qué le acompañamos — cuatro bloques cortos. Nadie compra oro en esta
   página: el precio es solo informativo y su detalle vive en /precios. */
const SERVICIOS = [
  {
    titulo: 'El permiso ante INHGEOMIN',
    cuerpo:
      'Preparamos su expediente de pequeña minería y le damos seguimiento hasta la resolución, con un abogado colegiado que lo representa.',
    href: '/pequena-mineria#requisitos',
  },
  {
    titulo: 'La licencia ambiental',
    cuerpo:
      'Coordinamos al especialista ambiental, la licencia cuando hace falta y el plan de cierre.',
    href: '/pequena-mineria#requisitos',
  },
  {
    titulo: 'El rastro de su oro',
    cuerpo:
      'Ordenamos los documentos de su mina y llevamos un sello voluntario de trazabilidad que cualquiera puede comprobar en este sitio. El Certificado de Origen oficial lo sigue emitiendo usted, como titular, y lo autentica la autoridad.',
    href: '/mercados',
  },
  {
    titulo: 'Un precio para comparar',
    cuerpo:
      'Publicamos cada día un precio informativo del oro en lempiras, con su fuente y su fecha, para que pueda comparar. No es una oferta de compra.',
    href: '/precios',
  },
] as const

export default function LandingPage() {
  return (
    <>
      {/* Ticker de precios — publicación diaria, enlaza a /precios */}
      <PriceTickerBar lang="es" />
      <PublicNav belowTicker />

      {/* ENCABEZADO */}
      <section
        className="hero"
        style={{
          position: 'relative',
          gridTemplateColumns: '1fr',
          backgroundImage: 'url(/images/RIVER%20AND%20MOUNTAINS.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background: 'color-mix(in oklch, var(--bg-soft) 88%, transparent)',
            pointerEvents: 'none',
          }}
        />
        <TopoBand variant="light" position="overlay" />
        <div style={{ position: 'relative', maxWidth: 860 }}>
          <div className="hero-eyebrow">Pequeña minería · Honduras</div>
          <h1 className="hero-title">
            Legalizar la pequeña minería de oro en Honduras, y dejar rastro claro de su origen.
          </h1>
          <p className="hero-sub" style={{ maxWidth: 640, marginBottom: 12 }}>
            Le acompañamos en el permiso, la licencia ambiental y la trazabilidad de su oro.{' '}
            {RAZON_SOCIAL} opera esta plataforma. No compramos ni vendemos oro: usted vende a
            quien elija.
          </p>
          <p className="hero-sub" style={{ maxWidth: 640, fontSize: 15 }}>
            {PORTADA_ESTANDAR_FRASE}{' '}
            <Link href="/estandar" style={{ color: 'var(--moss)', fontWeight: 600 }}>
              {PORTADA_ESTANDAR_ENLACE}
            </Link>
          </p>
          <div className="hero-actions">
            <Link href="/pequena-mineria" className="btn-primary">
              Ver si mi caso califica
            </Link>
            <Link href="/verificar" className="btn-ghost">
              Verificar un sello
            </Link>
            <Link href="/precios#calculadora" className="btn-ghost">
              {CALCULADORA_TITULO}
            </Link>
          </div>
        </div>
      </section>

      {/* FRANJA DE CLASIFICACIÓN */}
      <section
        id="clasificacion"
        className="mape-section"
        style={{ background: 'var(--bg-soft)', borderBottom: '1px solid var(--border)', scrollMarginTop: 116 }}
      >
        <div className="section-label">Clasificación</div>
        <h2 className="section-title">¿Cuál es su caso?</h2>
        <p className="section-sub">
          La ley se fija en cómo trabaja usted, no en el tamaño de su operación.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 mt-10">
          {CLASIFICACION.map((card) => (
            <div key={card.pregunta} style={CARD_STYLE}>
              <div style={EYEBROW_STYLE}>{card.categoria}</div>
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 20,
                  fontWeight: 600,
                  color: 'var(--ink)',
                  letterSpacing: '-0.01em',
                }}
              >
                {card.pregunta}
              </h3>
              <p style={{ fontSize: 14, color: 'var(--t2)', lineHeight: 1.7, flexGrow: 1 }}>
                {card.cuerpo}
              </p>
              <Link
                href={card.href}
                style={{
                  color: 'var(--moss)',
                  fontSize: 14,
                  fontWeight: 600,
                  textDecoration: 'none',
                  alignSelf: 'flex-start',
                }}
              >
                {card.linkLabel} →
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* EN QUÉ LE ACOMPAÑAMOS */}
      <section
        id="servicios"
        className="mape-section"
        style={{ background: 'var(--bg)', borderBottom: '1px solid var(--border)', scrollMarginTop: 116 }}
      >
        <div className="section-label">En qué le acompañamos</div>
        <h2 className="section-title">Del permiso al rastro de su oro.</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 mt-12">
          {SERVICIOS.map((bloque) => (
            <div key={bloque.titulo} style={CARD_STYLE}>
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 18,
                  fontWeight: 600,
                  color: 'var(--ink)',
                  letterSpacing: '-0.01em',
                }}
              >
                {bloque.titulo}
              </h3>
              <p style={{ fontSize: 14, color: 'var(--t2)', lineHeight: 1.7, flexGrow: 1 }}>
                {bloque.cuerpo}
              </p>
              <Link
                href={bloque.href}
                style={{
                  color: 'var(--moss)',
                  fontSize: 14,
                  fontWeight: 600,
                  textDecoration: 'none',
                  alignSelf: 'flex-start',
                }}
              >
                Más detalle →
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* QUIÉNES SOMOS — una sola declaración; el detalle vive en /quienes-somos */}
      <section
        id="quienes-somos"
        className="mape-section"
        style={{ background: 'var(--bg-soft)', borderBottom: '1px solid var(--border)', scrollMarginTop: 116 }}
      >
        <div className="section-label">Quiénes somos</div>
        <h2 className="section-title">Quién está detrás de MAPE.LEGAL.</h2>
        <div style={{ maxWidth: 720, display: 'flex', flexDirection: 'column', gap: 18, marginTop: 24 }}>
          <p style={{ fontSize: 16, color: 'var(--t2)', lineHeight: 1.7 }}>
            {RAZON_SOCIAL} (CHT) {ROL_CHT}
          </p>
          <Link
            href="/quienes-somos"
            style={{
              color: 'var(--moss)',
              fontSize: 15,
              fontWeight: 600,
              textDecoration: 'none',
              alignSelf: 'flex-start',
            }}
          >
            Conozca qué hacemos y qué no →
          </Link>
        </div>
      </section>

      {/* EQUIPO MECÁNICO = PEQUEÑA MINERÍA */}
      <section
        id="brecha"
        className="mape-section"
        style={{ background: 'var(--bg-soft)', borderBottom: '1px solid var(--border)', scrollMarginTop: 116 }}
      >
        <div className="section-label">Lo que dice la ley</div>
        <h2 className="section-title">
          Si usa equipo mecánico, la ley ya no lo trata como minero artesanal.
        </h2>
        <div style={{ maxWidth: 720, display: 'flex', flexDirection: 'column', gap: 18, marginTop: 24 }}>
          <p style={{ fontSize: 16, color: 'var(--t2)', lineHeight: 1.7 }}>
            La ley distingue dos casos. La minería artesanal se hace solo con herramienta de
            mano y se autoriza con un permiso municipal. La pequeña minería usa equipo
            mecánico sencillo —tromel, zaranda, bomba— y necesita un permiso de INHGEOMIN.
          </p>
          <p style={{ fontSize: 16, color: 'var(--t2)', lineHeight: 1.7 }}>
            Muchos operadores trabajan hoy con equipo mecánico sin ese permiso. Sin derecho
            minero, la producción no se puede vender de forma legal. El primer paso es armar
            bien el expediente.
          </p>
          <Link
            href="/pequena-mineria"
            style={{
              color: 'var(--moss)',
              fontSize: 15,
              fontWeight: 600,
              textDecoration: 'none',
              alignSelf: 'flex-start',
            }}
          >
            Cómo se obtiene el permiso de pequeña minería →
          </Link>
        </div>
      </section>

      {/* CONTACTO */}
      <section
        id="contacto"
        className="mape-section"
        style={{ background: 'var(--bg)', borderBottom: '1px solid var(--border)', scrollMarginTop: 116 }}
      >
        <div className="section-label">Contacto</div>
        <h2 className="section-title">Cómo escribirnos.</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 mt-10">
          <div style={CARD_STYLE}>
            <div style={EYEBROW_STYLE}>WhatsApp institucional</div>
            <a
              href={CONTACTO.whatsappHref}
              style={{ color: 'var(--ink)', textDecoration: 'none', fontWeight: 500, fontSize: 16 }}
            >
              {CONTACTO.whatsapp}
            </a>
          </div>
          <div style={CARD_STYLE}>
            <div style={EYEBROW_STYLE}>Correo</div>
            <a
              href={CONTACTO.emailHref}
              style={{ color: 'var(--ink)', textDecoration: 'none', fontWeight: 500, fontSize: 16 }}
            >
              {CONTACTO.email}
            </a>
          </div>
          <div style={CARD_STYLE}>
            <div style={EYEBROW_STYLE}>Oficina</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {DOMICILIO_LINES.map((line) => (
                <span key={line} style={{ fontSize: 14, color: 'var(--t2)' }}>{line}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />

      {/* María — chat widget institucional (derivación a WhatsApp) */}
      <MariaWidget lang="es" />
    </>
  )
}
