'use client';

// Minimalist price ticker — a thin sticky bar at the very top of the home page,
// the first thing a visitor sees. Single line: gold in L per gram of fine gold
// (SOLO informativo, sin factor — the literal aviso lives in /precios),
// international gold (USD/oz), gold in Lempiras per troy ounce and the BCH
// buying exchange rate (DEC-2026-11-26-1). Any missing input renders "—" (dato
// no disponible), never an estimate. Responsive: figures that do not fit are
// hidden whole (lowest priority first); the "Ver precios" link is always visible.
// Data from /api/precios/live (polled, hidden-guarded).

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';

// Keep in sync with the inline `top` offsets applied to .nav and
// .nav-mobile-panel in app/page.tsx so the sticky stack lines up.
export const TICKER_HEIGHT = 36;

interface LivePrices {
  oro_usd_oz: number | null;
  oro_lps_oz: number | null;
  /** Tipo de cambio de COMPRA del BCH; null = dato no disponible. */
  tipo_cambio_compra_bch?: number | null;
  /** L por gramo de oro fino, sin factor. */
  oro_lps_gramo_fino?: number | null;
}

const POLL_MS = 60_000;
const FETCH_TIMEOUT_MS = 12_000;

function fmt(n: number | null | undefined, d = 2): string {
  if (n == null || !Number.isFinite(n)) return '—';
  return n.toLocaleString('es-HN', { minimumFractionDigits: d, maximumFractionDigits: d });
}

interface Props {
  lang: 'es' | 'en';
}

export default function PriceTickerBar({ lang }: Props) {
  const t = useCallback((es: string, en: string) => (lang === 'es' ? es : en), [lang]);

  const [data, setData] = useState<LivePrices | null>(null);
  const [error, setError] = useState(false);
  const mountedRef = useRef(true);
  const ctrlRef = useRef<AbortController | null>(null);

  const load = useCallback(async () => {
    ctrlRef.current?.abort();
    const ctrl = new AbortController();
    ctrlRef.current = ctrl;
    const timer = window.setTimeout(() => ctrl.abort(), FETCH_TIMEOUT_MS);
    try {
      const res = await fetch('/api/precios/live', { cache: 'no-store', signal: ctrl.signal });
      if (!res.ok) throw new Error(String(res.status));
      const json = (await res.json()) as LivePrices;
      if (!mountedRef.current) return;
      setData(json);
      setError(false);
    } catch {
      if (mountedRef.current) setError(true);
    } finally {
      window.clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    mountedRef.current = true;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
    return () => {
      mountedRef.current = false;
      ctrlRef.current?.abort();
    };
  }, [load]);

  useEffect(() => {
    const id = window.setInterval(() => {
      if (!document.hidden) load();
    }, POLL_MS);
    const onVis = () => {
      if (!document.hidden) load();
    };
    document.addEventListener('visibilitychange', onVis);
    return () => {
      window.clearInterval(id);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [load]);

  const lpsGramoFino = data?.oro_lps_gramo_fino ?? null;
  const tcBch = data?.tipo_cambio_compra_bch ?? null;
  // Orden = prioridad. Cuando la pantalla es angosta, las cifras del final son
  // las primeras en ocultarse (ver .ticker-cifras en globals.css).
  const items: Array<{ label: string; corto?: string; value: string; accent?: boolean }> = [
    {
      label: t('Oro por gramo fino', 'Gold per fine gram'),
      corto: t('Oro', 'Gold'),
      value: lpsGramoFino != null ? `L ${fmt(lpsGramoFino, 0)}/g fino` : '—',
      accent: true,
    },
    { label: t('Internacional', 'Intl.'), value: data?.oro_usd_oz != null ? `$${fmt(data.oro_usd_oz, 0)}/oz` : '—' },
    { label: t('Dólar (compra BCH)', 'USD (BCH buying)'), value: tcBch != null ? `L ${fmt(tcBch, 2)}` : '—' },
    { label: t('Por onza', 'Per ounce'), value: data?.oro_lps_oz != null ? `L ${fmt(data.oro_lps_oz, 0)}/oz` : '—' },
  ];

  return (
    <div
      role="region"
      aria-label={t('Precios del día', 'Today’s prices')}
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 101,
        height: TICKER_HEIGHT,
        background: 'var(--ink)',
        borderBottom: '1px solid color-mix(in oklch, var(--ink) 70%, black)',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <div className="ticker-inner">
        {/* Cifras: las que no caben pasan a una segunda línea que queda oculta,
            así ninguna sale cortada a la mitad. */}
        <div className="ticker-cifras">
          {/* Live dot (static — no continuous animation per DESIGN.md §4) */}
          <span className="ticker-item" style={{ gap: 7 }}>
            <span
              aria-hidden
              style={{
                width: 7,
                height: 7,
                borderRadius: '50%',
                background: error ? 'var(--red)' : 'var(--moss-2)',
              }}
            />
            <span
              className="ticker-rotulo"
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 10,
                fontWeight: 600,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: 'var(--slate-lt)',
              }}
            >
              {error ? t('Precios', 'Prices') : t('Del día · informativo', 'Daily · informative')}
            </span>
          </span>

          {items.map((it) => (
            <span
              key={it.label}
              className="ticker-item"
              style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}
            >
              <span style={{ color: 'var(--slate-lt)' }}>
                {it.corto ? (
                  <>
                    <span className="ticker-largo">{it.label}</span>
                    <span className="ticker-corto">{it.corto}</span>
                  </>
                ) : (
                  it.label
                )}
              </span>
              <span style={{ color: it.accent ? 'var(--sand)' : 'var(--bg)', fontWeight: 600 }}>
                {it.value}
              </span>
            </span>
          ))}
        </div>

        {/* Fuera de la zona de cifras: siempre visible, en cualquier ancho. */}
        <Link href="/precios" className="ticker-enlace">
          {t('Ver precios', 'See prices')} →
        </Link>
      </div>
    </div>
  );
}
