// /estandar — estándar privado de debida diligencia MAPE.LEGAL (Etapa 2,
// brief v2.1, 12-nov-2026). Server component ES-only.
//
// Publica versión, fecha y estado; la ESTRUCTURA de las 12 secciones con el
// marcador de texto pendiente; el mapeo a los cinco pasos de la Guía OCDE; las
// referencias de diseño; y la nota del sello frente al documento oficial. No
// publica textos definitivos, umbrales, auditores ni resultados: no existen
// todavía. Todo el contenido viene de lib/content/estandar.ts y copy-legal.ts.

import type { Metadata } from 'next'
import Link from 'next/link'
import PublicNav from '@/components/landing/PublicNav'
import SiteFooter from '@/components/landing/SiteFooter'
import { ESTANDAR_NATURALEZA } from '@/lib/content/copy-legal'
import {
  BASE_LEGAL_REMISION,
  BASE_LEGAL_REMISION_ENLACE,
  CANAL_CORRECCIONES,
  ESTANDAR_AVISO_BORRADOR,
  ESTANDAR_ROTULO_BORRADOR,
  ESTANDAR_SECCIONES,
  MAPEO_OCDE,
  REFERENCIAS_DISENO,
  REFERENCIAS_DISENO_NOTA,
  SELLO_NOTA_ESTANDAR,
} from '@/lib/content/estandar'

export const metadata: Metadata = {
  title: 'Estándar de trazabilidad MAPE.LEGAL',
  description:
    'Un estándar privado, voluntario y abierto para documentar el origen del oro de la minería artesanal y de pequeña escala y su camino hasta el mercado. Alineado con las guías de la OCDE y de la LBMA como referencia de diseño; no es una certificación. Borrador.',
  alternates: { canonical: '/estandar' },
  openGraph: {
    type: 'website',
    locale: 'es_HN',
    title: 'Estándar de trazabilidad · MAPE.LEGAL',
    description:
      'Las doce secciones del estándar y cómo responde a los cinco pasos de la Guía de la OCDE. Publicado como borrador.',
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

const TH: React.CSSProperties = {
  background: 'var(--ink)',
  color: '#fff',
  textAlign: 'left',
  padding: '10px 14px',
  fontSize: 12,
  fontWeight: 600,
  textTransform: 'uppercase',
  letterSpacing: '0.08em',
}

export default function EstandarPage() {
  return (
    <>
      <PublicNav />

      <section className="mape-section" style={{ background: 'var(--bg-soft)' }}>
        <div className="section-label">Estándar privado</div>
        <h1 className="section-title" style={{ maxWidth: 760 }}>
          Estándar de trazabilidad MAPE.LEGAL.
        </h1>
        <p style={{ ...MONO, marginTop: 12 }}>{ESTANDAR_ROTULO_BORRADOR}</p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 48, maxWidth: 800, marginTop: 40 }}>
          {/* Aviso de borrador — estado, no decoración */}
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
            <p style={{ fontSize: 14, color: 'var(--t2)', lineHeight: 1.7 }}>{ESTANDAR_AVISO_BORRADOR}</p>
          </div>

          {/* Qué es */}
          <section style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <h2 style={SECTION_TITLE}>Qué es.</h2>
            <p style={BODY}>{ESTANDAR_NATURALEZA}</p>
          </section>

          {/* Estructura */}
          <section style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <h2 style={SECTION_TITLE}>Estructura del estándar.</h2>
            <p style={BODY}>
              Son doce secciones. Aquí está de qué trata cada una; el texto completo se
              publicará cuando esté aprobado.
            </p>
            <ol style={{ display: 'flex', flexDirection: 'column', gap: 12, paddingLeft: 0, listStyle: 'none' }}>
              {ESTANDAR_SECCIONES.map((s) => (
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
                  {s.fundamento ? (
                    <p style={{ ...MONO, fontSize: 12, marginTop: 8 }}>Base legal: {s.fundamento}</p>
                  ) : null}
                  {s.baseLegalEnAvisoLegal ? (
                    <p style={{ ...MONO, fontSize: 12, marginTop: 8 }}>
                      {BASE_LEGAL_REMISION}{' '}
                      <Link href="/aviso-legal" style={{ color: 'var(--moss)', fontWeight: 600 }}>
                        {BASE_LEGAL_REMISION_ENLACE}
                      </Link>
                      .
                    </p>
                  ) : null}
                  {s.texto ? (
                    <p style={{ fontSize: 14, color: 'var(--t2)', lineHeight: 1.7, marginTop: 8 }}>{s.texto}</p>
                  ) : null}
                </li>
              ))}
            </ol>
          </section>

          {/* Mapeo OCDE */}
          <section style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <h2 style={SECTION_TITLE}>Cómo responde a los cinco pasos de la Guía de la OCDE.</h2>
            <p style={BODY}>
              La Guía de Debida Diligencia de la OCDE ordena el trabajo en cinco pasos. La tabla
              muestra qué contempla la plataforma para cada uno.{' '}
              {REFERENCIAS_DISENO_NOTA}
            </p>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 520 }}>
                <thead>
                  <tr>
                    <th scope="col" style={TH}>Paso</th>
                    <th scope="col" style={TH}>Qué contempla la plataforma</th>
                  </tr>
                </thead>
                <tbody>
                  {MAPEO_OCDE.map((p) => (
                    <tr key={p.paso} style={{ borderBottom: '1px solid var(--border)' }}>
                      <td
                        style={{
                          padding: '10px 14px',
                          fontSize: 13,
                          color: 'var(--t1)',
                          background: 'var(--bg)',
                          verticalAlign: 'top',
                          minWidth: 180,
                        }}
                      >
                        <span style={{ ...MONO, color: 'var(--earth)', fontWeight: 600 }}>{p.paso}</span>{' '}
                        {p.titulo}
                      </td>
                      <td style={{ padding: '10px 14px', fontSize: 13, color: 'var(--t2)', background: 'var(--bg)', lineHeight: 1.6 }}>
                        <ul style={{ paddingLeft: 16, display: 'flex', flexDirection: 'column', gap: 4 }}>
                          {p.modulos.map((m) => (
                            <li key={m}>{m}</li>
                          ))}
                        </ul>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Referencias de diseño */}
          <section style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <h2 style={SECTION_TITLE}>Referencias de diseño.</h2>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: 10, paddingLeft: 18 }}>
              {REFERENCIAS_DISENO.map((r) => (
                <li key={r.nombre} style={BODY}>
                  <strong style={{ color: 'var(--ink)' }}>{r.nombre}.</strong> {r.detalle}{' '}
                  <span style={{ color: 'var(--t3)' }}>{REFERENCIAS_DISENO_NOTA}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Sello y documento oficial */}
          <section style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <h2 style={SECTION_TITLE}>El sello y el documento oficial.</h2>
            <p style={BODY}>{SELLO_NOTA_ESTANDAR}</p>
          </section>

          {/* Documentos relacionados */}
          <section style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <h2 style={SECTION_TITLE}>Para seguir leyendo.</h2>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: 8, paddingLeft: 18 }}>
              <li style={BODY}>
                <Link href="/politica-de-cadena" style={{ color: 'var(--moss)' }}>
                  Política de cadena de suministro
                </Link>{' '}
                — los compromisos de quienes adoptan el estándar (borrador).
              </li>
              <li style={BODY}>
                <Link href="/auditoria" style={{ color: 'var(--moss)' }}>
                  Resumen de auditoría externa anual
                </Link>{' '}
                — se publica cuando exista un informe real.
              </li>
              <li style={BODY}>
                <Link href="/quienes-somos" style={{ color: 'var(--moss)' }}>
                  Quiénes somos
                </Link>{' '}
                — quién está detrás y el conflicto de interés.
              </li>
              <li style={BODY}>
                <Link href="/municipalidades" style={{ color: 'var(--moss)' }}>
                  Para municipalidades
                </Link>{' '}
                — los municipios pueden adoptar el estándar; el procedimiento todavía se está construyendo.
              </li>
              <li style={BODY}>
                <Link href="/publicaciones" style={{ color: 'var(--moss)' }}>
                  Publicaciones de los participantes
                </Link>{' '}
                — producción y precios publicados por cada participante; todavía no está abierto.
              </li>
            </ul>
            <p style={{ fontSize: 13, color: 'var(--t3)', lineHeight: 1.7 }}>
              Para avisar de un error:{' '}
              <a href={`mailto:${CANAL_CORRECCIONES}`} style={{ color: 'var(--moss)' }}>
                {CANAL_CORRECCIONES}
              </a>
              .
            </p>
          </section>
        </div>
      </section>

      <SiteFooter />
    </>
  )
}
