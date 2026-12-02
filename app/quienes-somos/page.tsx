// /quienes-somos — identidad institucional (Etapa 2, brief v2.1, 12-nov-2026).
// Server component ES-only. Corporación Hondureña Tenka, S.A. (CHT) es
// desarrolladora y titular de la plataforma y del estándar privado de debida
// diligencia; no compra ni vende mineral. Ningún comprador se nombra. Todo el
// texto con consecuencia jurídica proviene de lib/content/copy-legal.ts y
// lib/content/estandar.ts.

import type { Metadata } from 'next'
import Link from 'next/link'
import PublicNav from '@/components/landing/PublicNav'
import SiteFooter from '@/components/landing/SiteFooter'
import {
  ALIANZAS_ITEMS,
  ALIANZAS_NOTA,
  ALIANZAS_TITULO,
  CONFLICTO_INTERES_CHT,
  CONTACTO,
  ESTANDAR_NATURALEZA,
  IDENTIDAD_FONDOS_TARIFAS,
  POSICIONAMIENTO_PLATAFORMA,
  RAZON_SOCIAL,
} from '@/lib/content/copy-legal'
import { CANAL_CORRECCIONES, ESTANDAR_ROTULO_BORRADOR } from '@/lib/content/estandar'

export const metadata: Metadata = {
  title: 'Quiénes somos',
  description:
    'Corporación Hondureña Tenka, S.A. (CHT) desarrolla y opera la plataforma MAPE.LEGAL y su estándar abierto de trazabilidad. No compra ni vende oro, no administra fondos y cobra tarifas fijas o por servicio.',
  alternates: { canonical: '/quienes-somos' },
  openGraph: {
    type: 'website',
    locale: 'es_HN',
    title: 'Quiénes somos · MAPE.LEGAL',
    description:
      'Quién está detrás de la plataforma y del estándar, qué hace y qué no, y cómo avisar de un error.',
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

const EYEBROW: React.CSSProperties = {
  fontFamily: 'var(--font-mono)',
  fontSize: 11,
  fontWeight: 600,
  letterSpacing: '0.14em',
  textTransform: 'uppercase',
  color: 'var(--earth)',
  marginBottom: 8,
}

const QUE_HACE = [
  'Desarrolla y mantiene la plataforma MAPE.LEGAL y su estándar abierto de trazabilidad.',
  'Lleva el registro de las fuentes del mineral y del recorrido de cada lote: cada lote deja una secuencia de pasos; nada se borra, una corrección es un paso nuevo.',
  'Presta servicios legales y mineros a los productores artesanales y de pequeña minería.',
  'Publica cada día un precio informativo del oro.',
  'Publica el estándar, la política de cadena y, cuando exista, el resumen de la auditoría externa.',
] as const

const QUE_NO_HACE = [
  'No da trato preferente ni exclusivo a ningún comprador.',
  'No es autoridad: no otorga permisos ni autentica certificados de origen.',
  'No tiene aval, certificación ni convenio de INHGEOMIN, SERNA, el BCH ni ningún organismo.',
  'No garantiza el resultado de ningún trámite ante la Autoridad Minera.',
] as const

export default function QuienesSomosPage() {
  return (
    <>
      <PublicNav />

      <section className="mape-section" style={{ background: 'var(--bg-soft)' }}>
        <div className="section-label">Quiénes somos</div>
        <h1 className="section-title" style={{ maxWidth: 760 }}>
          Quién está detrás de MAPE.LEGAL.
        </h1>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 48, maxWidth: 760, marginTop: 40 }}>
          {/* Identidad — la declaración económica se dice UNA vez */}
          <section style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <h2 style={SECTION_TITLE}>Una sola empresa.</h2>
            <p style={BODY}>
              {RAZON_SOCIAL} (CHT) es titular, desarrolladora y operadora de la plataforma
              MAPE.LEGAL, y presta servicios legales y mineros a los productores.
            </p>
            <div style={{ ...CARD, background: 'var(--concrete)' }}>
              <p style={{ fontSize: 14, color: 'var(--ink)', lineHeight: 1.7, fontWeight: 500 }}>{IDENTIDAD_FONDOS_TARIFAS}</p>
            </div>
          </section>

          {/* Propósito */}
          <section style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <h2 style={SECTION_TITLE}>Para qué existe la plataforma.</h2>
            <p style={BODY}>{POSICIONAMIENTO_PLATAFORMA}</p>
            <p style={BODY}>
              La plataforma guarda de dónde sale el mineral, por qué manos pasa cada lote, los
              pagos por banco y las autorizaciones del productor para que otros vean su
              expediente. Así, un lote de oro llega a su destino con el origen documentado,
              sea cual sea el comprador que el productor elija.
            </p>
            <p style={BODY}>{ESTANDAR_NATURALEZA}</p>
            <p style={BODY}>
              El estándar se publica hoy como borrador ({ESTANDAR_ROTULO_BORRADOR.toLowerCase()}):{' '}
              <Link href="/estandar" style={{ color: 'var(--moss)' }}>
                ver el estándar
              </Link>
              . El espacio de{' '}
              <Link href="/publicaciones" style={{ color: 'var(--moss)' }}>
                publicaciones de los participantes
              </Link>{' '}
              todavía no está abierto. Las municipalidades pueden adoptar el estándar:{' '}
              <Link href="/municipalidades" style={{ color: 'var(--moss)' }}>
                Para municipalidades
              </Link>
              .
            </p>
          </section>

          {/* Qué hace y qué no */}
          <section style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <h2 style={SECTION_TITLE}>Qué hace CHT y qué no.</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div style={CARD}>
                <div style={EYEBROW}>Hace</div>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: 8, paddingLeft: 18 }}>
                  {QUE_HACE.map((item) => (
                    <li key={item} style={{ fontSize: 14, color: 'var(--t2)', lineHeight: 1.7 }}>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div style={CARD}>
                <div style={EYEBROW}>No hace</div>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: 8, paddingLeft: 18 }}>
                  {QUE_NO_HACE.map((item) => (
                    <li key={item} style={{ fontSize: 14, color: 'var(--t2)', lineHeight: 1.7 }}>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Conflicto de interés — texto literal */}
          <section style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <h2 style={SECTION_TITLE}>Conflicto de interés.</h2>
            <div
              style={{
                ...CARD,
                background: 'var(--concrete)',
              }}
            >
              <p style={{ fontSize: 14, color: 'var(--t2)', lineHeight: 1.7 }}>{CONFLICTO_INTERES_CHT}</p>
            </div>
          </section>

          {/* Alianzas — solo la redacción calificada de copy-legal */}
          <section style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <h2 style={SECTION_TITLE}>{ALIANZAS_TITULO}.</h2>
            <p style={BODY}>{ALIANZAS_NOTA}</p>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: 10, paddingLeft: 18 }}>
              {ALIANZAS_ITEMS.map((a) => (
                <li key={a.entidad} style={{ fontSize: 14, color: 'var(--t2)', lineHeight: 1.7 }}>
                  <strong style={{ color: 'var(--ink)' }}>{a.entidad}:</strong> {a.estado}
                </li>
              ))}
            </ul>
          </section>

          {/* Correcciones */}
          <section style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <h2 style={SECTION_TITLE}>Cómo avisar de un error.</h2>
            <p style={BODY}>
              Cualquier persona puede avisar de un error en este sitio o en un registro público
              del sello. Escriba a{' '}
              <a href={`mailto:${CANAL_CORRECCIONES}`} style={{ color: 'var(--moss)' }}>
                {CANAL_CORRECCIONES}
              </a>
              . Toda corrección queda anotada con su fecha; el dato anterior no se borra.
            </p>
            <p style={{ fontSize: 13, color: 'var(--t3)', lineHeight: 1.7 }}>
              También atendemos por WhatsApp: {CONTACTO.whatsapp}. El texto legal completo está
              en el{' '}
              <Link href="/aviso-legal" style={{ color: 'var(--moss)' }}>
                aviso legal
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
