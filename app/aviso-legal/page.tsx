// /aviso-legal — notas legales completas del sitio (Fase 2C, Tarea 8).
// Server component. Todo el texto con consecuencia jurídica proviene de
// lib/content/copy-legal.ts — este archivo solo lo presenta.

import type { Metadata } from 'next'
import Link from 'next/link'
import PublicNav from '@/components/landing/PublicNav'
import SiteFooter from '@/components/landing/SiteFooter'
import {
  ALIANZAS_ITEMS,
  ALIANZAS_NOTA,
  ALIANZAS_TITULO,
  AVISO_NATURALEZA_INFORMATIVA,
  AVISO_PRECIO_INFORMATIVO,
  AVISO_RESOLUCIONES,
  CITA_EN_REVISION,
  CITAS_LEGALES,
  CONFLICTO_INTERES_CHT,
  CONTACTO,
  ESTANDAR_NATURALEZA,
  FORMULA_PRECIO_INFORMATIVO,
  IDENTIDAD_FONDOS_TARIFAS,
  LIBERTAD_VENTA,
  RAZON_SOCIAL,
  SELLO_NOTA_COMPLETA,
  type CitaLegal,
} from '@/lib/content/copy-legal'
import { ESTANDAR_ROTULO_BORRADOR } from '@/lib/content/estandar'

export const metadata: Metadata = {
  title: 'Aviso legal',
  description:
    'El aviso legal completo de mape.legal: quién opera el sitio y qué no hace, el sello y el certificado oficial, el precio informativo, la libertad de venta, el conflicto de interés, la privacidad y las normas citadas.',
  alternates: { canonical: '/aviso-legal' },
  robots: { index: true, follow: true },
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

// Destino del texto largo del sitio (copy reorganizado el 2-dic-2026): cada
// tema aparece UNA vez. La plataforma no compra; sin "condición de compra" ni
// "política de precio" de comprador. El pie compartido no repite este aviso:
// solo lleva el descargo corto y el enlace a esta página.
const CITAS = Object.entries(CITAS_LEGALES) as Array<[string, CitaLegal]>

function Tema({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <section style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <h2 style={SECTION_TITLE}>{titulo}</h2>
      {children}
    </section>
  )
}

export default function AvisoLegalPage() {
  return (
    <>
      <PublicNav />

      <section className="mape-section" style={{ background: 'var(--bg-soft)' }}>
        <div className="section-label">Aviso legal</div>
        <h1 className="section-title" style={{ maxWidth: 720 }}>
          Aviso legal de mape.legal.
        </h1>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 48, maxWidth: 760, marginTop: 40 }}>
          <Tema titulo="1. Quién opera este sitio y qué no hace.">
            <p style={BODY}>
              {RAZON_SOCIAL} (CHT) es titular, desarrolladora y operadora de la plataforma
              MAPE.LEGAL. Presta servicios legales y mineros a los productores y lleva el sello
              voluntario de trazabilidad. MAPE.LEGAL es el nombre de la plataforma y del sello;
              no es una empresa aparte.
            </p>
            <p style={BODY}>{IDENTIDAD_FONDOS_TARIFAS}</p>
          </Tema>

          <Tema titulo="2. Esto no es asesoría para un caso concreto.">
            <p style={BODY}>{AVISO_NATURALEZA_INFORMATIVA}</p>
            <p style={BODY}>
              Si necesita asesoría sobre su caso, escríbanos por los canales de contacto de
              este sitio. Primero se evalúa el caso y se firma un acuerdo expreso de
              representación.
            </p>
            <p style={BODY}>{AVISO_RESOLUCIONES}</p>
          </Tema>

          <Tema titulo="3. El certificado oficial y el sello MAPE.LEGAL.">
            <p style={BODY}>{SELLO_NOTA_COMPLETA}</p>
          </Tema>

          <Tema titulo="4. El precio informativo.">
            <p style={BODY}>{AVISO_PRECIO_INFORMATIVO}</p>
            <p style={BODY}>
              La fórmula: {FORMULA_PRECIO_INFORMATIVO}. El detalle está en la{' '}
              <Link href="/politica-de-precios" style={{ color: 'var(--moss)' }}>
                política de publicación del precio
              </Link>
              .
            </p>
          </Tema>

          <Tema titulo="5. Libertad de venta.">
            <p style={BODY}>{LIBERTAD_VENTA}</p>
          </Tema>

          <Tema titulo="6. Conflicto de interés.">
            <p style={BODY}>{CONFLICTO_INTERES_CHT}</p>
          </Tema>

          <Tema titulo="7. Qué es el estándar.">
            <p style={BODY}>{ESTANDAR_NATURALEZA}</p>
            <p style={BODY}>
              Hoy se publica como borrador ({ESTANDAR_ROTULO_BORRADOR.toLowerCase()}); todavía
              no crea obligaciones. Puede leer{' '}
              <Link href="/estandar" style={{ color: 'var(--moss)' }}>
                el estándar
              </Link>{' '}
              y{' '}
              <Link href="/politica-de-cadena" style={{ color: 'var(--moss)' }}>
                la política de cadena
              </Link>
              .
            </p>
          </Tema>

          <Tema titulo={`8. ${ALIANZAS_TITULO}.`}>
            <p style={BODY}>{ALIANZAS_NOTA}</p>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: 8, paddingLeft: 18 }}>
              {ALIANZAS_ITEMS.map((a) => (
                <li key={a.entidad} style={BODY}>
                  <strong style={{ color: 'var(--ink)' }}>{a.entidad}:</strong> {a.estado}
                </li>
              ))}
            </ul>
          </Tema>

          <Tema titulo="9. Privacidad.">
            <p style={BODY}>
              En la solicitud de acceso pedimos solo su correo y, si quiere darlo, un nombre de
              contacto. Los usamos para responderle; enviar la solicitud no crea una cuenta.
            </p>
            <p style={BODY}>
              En la verificación pública de un sello solo se escribe el número del sello. No se
              piden datos personales, y la consulta muestra únicamente el número y su estado:
              no aparecen nombres, minas, pesos ni documentos.
            </p>
          </Tema>

          <Tema titulo="10. Normas citadas en este sitio.">
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 480 }}>
                <thead>
                  <tr>
                    {['Norma', 'Artículo', 'En resumen'].map((th) => (
                      <th
                        key={th}
                        scope="col"
                        style={{
                          background: 'var(--ink)',
                          color: '#fff',
                          textAlign: 'left',
                          padding: '10px 14px',
                          fontSize: 12,
                          fontWeight: 600,
                          textTransform: 'uppercase',
                          letterSpacing: '0.08em',
                        }}
                      >
                        {th}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {CITAS.map(([key, cita]) => (
                    <tr key={key} style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '10px 14px', fontSize: 13, color: 'var(--t1)', background: 'var(--bg)' }}>
                        {cita.norma}
                      </td>
                      <td style={{ padding: '10px 14px', fontSize: 13, color: 'var(--t1)', background: 'var(--bg)', fontFamily: 'var(--font-mono)', whiteSpace: 'nowrap' }}>
                        {cita.articulo}
                      </td>
                      <td style={{ padding: '10px 14px', fontSize: 13, color: 'var(--t2)', background: 'var(--bg)', lineHeight: 1.6 }}>
                        {cita.sintesis}
                        {cita.enRevision ? (
                          <em style={{ display: 'block', marginTop: 4, color: 'var(--slate)' }}>{CITA_EN_REVISION}</em>
                        ) : null}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p style={{ fontSize: 13, color: 'var(--t3)', lineHeight: 1.7 }}>
              Los resúmenes son orientativos. El texto que vale es el publicado en La Gaceta,
              Diario Oficial de la República de Honduras.
            </p>
          </Tema>

          <Tema titulo="11. Contacto y correcciones.">
            <p style={BODY}>
              Si encuentra un error en este sitio, o quiere hacernos una consulta, escriba a{' '}
              <a href={CONTACTO.emailHref} style={{ color: 'var(--moss)' }}>
                {CONTACTO.email}
              </a>{' '}
              o por WhatsApp al {CONTACTO.whatsapp}. Toda corrección queda anotada con su
              fecha.
            </p>
          </Tema>
        </div>
      </section>

      <SiteFooter descargo={false} />
    </>
  )
}
