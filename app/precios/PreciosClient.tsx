'use client';

// Public /precios page — a focused, shareable live-prices tool for gold miners.
// Unlike the institutional landing (buyers/regulators/press), this surface is
// miner-facing, so a WhatsApp CTA is appropriate here. Reads the ES/EN toggle
// from the same localStorage key ('ml_lang') the landing uses.

import { useState, useEffect } from 'react';
import Link from 'next/link';
import TopoBand from '@/components/decor/TopoBand';
import MariaWidget from '@/components/landing/MariaWidget';
import SiteFooter from '@/components/landing/SiteFooter';
import LivePricesWidget, {
  PriceSourcesPanel,
  type LivePrices,
} from '@/components/precios/LivePricesWidget';
import KaratPricesTable from '@/components/precios/KaratPricesTable';
import CalculadoraOro from '@/components/precios/CalculadoraOro';
import PriceHistoryChart from '@/components/precios/PriceHistoryChart';
import { PRECIOS_REFERENCIA_COMERCIAL } from '@/lib/content/copy-legal';

type Lang = 'es' | 'en';

const WHATSAPP_HREF =
  'https://wa.me/50497373139?text=' +
  encodeURIComponent('Hola, tengo una consulta sobre el precio informativo del oro publicado en mape.legal.');

export default function PreciosClient() {
  const [lang, setLang] = useState<Lang>('es');
  // Snapshot bubbled up from LivePricesWidget so the "Fuentes y actualización"
  // panel (relocated to the bottom of the page) shares the same data without a
  // second fetch/poll.
  const [prices, setPrices] = useState<LivePrices | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('ml_lang');
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (saved === 'es' || saved === 'en') setLang(saved);
    } catch {}
  }, []);

  const changeLang = (l: Lang) => {
    setLang(l);
    try {
      localStorage.setItem('ml_lang', l);
    } catch {}
  };

  const t = (es: string, en: string) => (lang === 'es' ? es : en);

  return (
    <>
      {/* NAV */}
      <nav className="nav">
        <Link href="/" className="nav-logo">
          <span className="nav-logo-text">MAPE LEGAL</span>
        </Link>
        <div className="nav-links">
          <Link href="/" className="nav-link">
            {t('Inicio', 'Home')}
          </Link>
          <Link href="/verificar" className="nav-link">
            {t('Verificar', 'Verify')}
          </Link>
        </div>
        <div className="lang-toggle" style={{ marginLeft: 'auto' }}>
          <button
            className={`lang-btn${lang === 'es' ? ' active' : ''}`}
            onClick={() => changeLang('es')}
          >
            ES
          </button>
          <button
            className={`lang-btn${lang === 'en' ? ' active' : ''}`}
            onClick={() => changeLang('en')}
          >
            EN
          </button>
        </div>
      </nav>

      {/* HEADER + WIDGET */}
      <section
        className="mape-section"
        style={{ background: 'var(--bg-soft)', position: 'relative' }}
      >
        <TopoBand variant="light" position="overlay" />
        <div style={{ position: 'relative', maxWidth: 960, margin: '0 auto' }}>
          <div className="section-label">{t('Precios del día', 'Daily prices')}</div>
          <h1
            className="section-title"
            style={{ maxWidth: 720 }}
          >
            {t(
              'Precio del oro, ',
              'Gold price, ',
            )}
            <em>{t('hoy en Honduras.', 'today in Honduras.')}</em>
          </h1>
          {/* Precios primero: el widget va inmediatamente después del título
              para que las cifras y la gráfica sean lo primero visible. El
              párrafo descriptivo se movió debajo de la gráfica. */}
          <div style={{ marginTop: 24 }}>
            <LivePricesWidget lang={lang} onData={setPrices} />
          </div>

          {/* Calculadora de oro — usa el mismo snapshot (precio del oro y tipo
              de cambio de compra del BCH), sin segundo fetch. */}
          <div style={{ marginTop: 16 }}>
            <CalculadoraOro lang={lang} data={prices} />
          </div>

          {/* Conversión por kilates — misma data del snapshot diario (bubbled
              up vía onData), sin segundo fetch. Va junto a las demás cifras,
              antes de la gráfica ("los números arriba"). */}
          <div style={{ marginTop: 16 }}>
            <KaratPricesTable lang={lang} data={prices} />
          </div>

          {/* Historial — daily 8 AM snapshots plotted over time so the price
              of any past day is verifiable, not just today's. */}
          <div style={{ marginTop: 32 }}>
            <PriceHistoryChart lang={lang} />
          </div>

          <p
            style={{
              marginTop: 32,
              maxWidth: 640,
              fontSize: 16,
              lineHeight: 1.6,
              color: 'var(--t2)',
            }}
          >
            {t(
              'Aquí puede ver el precio internacional del oro y cuánto es en lempiras por gramo de oro fino, con el tipo de cambio de compra del Banco Central de Honduras (BCH) y la fecha de cada dato. Sirve para comparar la oferta que usted reciba.',
              'Here you can see the international gold price and what it comes to in lempiras per gram of fine gold, at the Central Bank of Honduras (BCH) buying exchange rate, with the date of each figure. Use it to compare any offer you receive.',
            )}
          </p>
          <p style={{ marginTop: 10, fontSize: 14, lineHeight: 1.6 }}>
            <Link href="/precio" style={{ color: 'var(--moss)', fontWeight: 600, textDecoration: 'none' }}>
              {t(
                `${PRECIOS_REFERENCIA_COMERCIAL} →`,
                'How the informative price is calculated →',
              )}
            </Link>
          </p>

          {/* CTA — miner-facing WhatsApp */}
          <div
            style={{
              marginTop: 32,
              padding: 'clamp(20px, 4vw, 28px)',
              borderRadius: 12,
              background: 'var(--bg)',
              border: '1px solid var(--border)',
              boxShadow: '0 2px 6px rgba(31,42,56,0.05)',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 16,
            }}
          >
            <div style={{ minWidth: 0 }}>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 600,
                  fontSize: 20,
                  color: 'var(--ink)',
                  marginBottom: 4,
                }}
              >
                {t('¿Tiene dudas sobre el precio?', 'Questions about the price?')}
              </div>
              <div style={{ fontSize: 14, color: 'var(--t2)', lineHeight: 1.5 }}>
                {t(
                  'Escríbanos por WhatsApp si tiene dudas sobre cómo se calcula el precio o sobre la conversión por kilates. Es información general: no hacemos ofertas ni intermediamos ventas.',
                  'Message us on WhatsApp with questions about how the price is calculated or about the karat conversion. General information only: we make no offers and broker no sales.',
                )}
              </div>
            </div>
            <a
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                padding: '12px 20px',
                borderRadius: 8,
                background: 'var(--moss)',
                color: '#fff',
                textDecoration: 'none',
                fontFamily: 'var(--font-body)',
                fontSize: 15,
                fontWeight: 600,
                flexShrink: 0,
              }}
            >
              {t('Escribir por WhatsApp', 'Message on WhatsApp')}
            </a>
          </div>

          {/* El aviso literal del precio informativo va UNA sola vez en la
              página: junto a la cifra, dentro de LivePricesWidget. */}

          {/* Fuentes y actualización — al final de la página por pedido del
              operador: la procedencia sigue publicada (contrato de
              transparencia de la página) pero sin separar precios y gráfica. */}
          <div style={{ marginTop: 32 }}>
            <PriceSourcesPanel lang={lang} data={prices} />
          </div>
        </div>
      </section>

      {/* FOOTER — el compartido: descargo corto + enlace al aviso legal. ES-only. */}
      <SiteFooter />

      {/* María — chat widget */}
      <MariaWidget lang={lang} />
    </>
  );
}
