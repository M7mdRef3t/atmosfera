"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { generate } from "@/lib/engine";
import type { EmotionalState, ThemeMode } from "@/lib/types";

const STATES: { id: EmotionalState; label: string; emoji: string }[] = [
  { id: "crisis", label: "Crisis", emoji: "🌊" },
  { id: "struggling", label: "Struggling", emoji: "🌧️" },
  { id: "stable", label: "Stable", emoji: "☁️" },
  { id: "thriving", label: "Thriving", emoji: "🌤️" },
  { id: "flow", label: "Flow", emoji: "✨" },
];

// Theme generation reads the visitor's local time, which can differ from the server.
const subscribe = () => () => {};
const clientSnapshot = () => true;
const serverSnapshot = () => false;

export default function HomePage() {
  const [state, setState] = useState<EmotionalState>("stable");
  const [tension, setTension] = useState(30);
  const [shadow, setShadow] = useState(20);
  const [engagement, setEngagement] = useState(70);
  const [mode, setMode] = useState<ThemeMode>("dark");
  const [copyStatus, setCopyStatus] = useState<"idle" | "pending" | "success" | "error">("idle");
  const hydrated = useSyncExternalStore(subscribe, clientSnapshot, serverSnapshot);
  const theme = useMemo(() => {
    if (!hydrated) return null;
    return generate({
      emotion: { state, tension, shadow, engagement },
      mode,
    });
  }, [hydrated, state, tension, shadow, engagement, mode]);

  const copyCode = async () => {
    const code = `import { Atmosfera } from '@alrehla/atmosfera';

const theme = Atmosfera.generate({
  emotion: { state: '${state}', tension: ${tension}, shadow: ${shadow}, engagement: ${engagement} },
  mode: '${mode}',
});

Atmosfera.apply(theme);`;
    setCopyStatus("pending");
    try {
      await navigator.clipboard.writeText(code);
      setCopyStatus("success");
      setTimeout(() => setCopyStatus("idle"), 2000);
    } catch {
      setCopyStatus("error");
    }
  };

  const previewStyle = theme ? {
    background: theme.colors.background,
    color: theme.colors.text,
    borderRadius: `${theme.borderRadius}px`,
    filter: theme.blur > 0 ? `blur(0px)` : undefined,
    borderColor: theme.colors.primary,
  } : {};

  return (
    <>
      <div className="ambient" />

      {/* ─── Navigation ─── */}
      <nav className="nav">
        <div className="container nav__inner">
          <Link href="/" className="nav__logo">
            <div className="nav__logo-orb" />
            <span>Atmosfera</span>
          </Link>
          <div className="nav__links">
            <a href="#playground">Playground</a>
            <a href="#features">Features</a>
            <a href="#quickstart">Quick Start</a>
            <a href="/docs">Docs</a>
          </div>
        </div>
      </nav>

      {/* ─── Hero ─── */}
      <section className="hero">
        <div className="container hero__inner">
          <div className="hero__badge animate-in">
            🌍 World&apos;s First — Consciousness-Aware Theming
          </div>
          <h1 className="hero__title animate-in delay-1">
            Your App,<br />Alive.
          </h1>
          <p className="hero__subtitle animate-in delay-2">
            One SDK. Your UI adapts its colors, motion, and mood in real-time
            based on how your user <em>feels</em>. No design system rewrite needed.
          </p>
          <div className="hero__actions animate-in delay-3">
            <a href="#playground" className="btn btn--primary">
              Try It Live <span>↓</span>
            </a>
            <a href="#quickstart" className="btn btn--ghost">
              Quick Start
            </a>
          </div>
          <div className="hero__code animate-in delay-4">
            <code>npm install @alrehla/atmosfera</code>
          </div>
        </div>
      </section>

      {/* ─── Live Playground ─── */}
      <section id="playground" className="section">
        <div className="container">
          <h2 className="section__title">Live Playground</h2>
          <p className="section__desc">
            Move the sliders. Watch the panel transform. This is exactly what your users will experience.
          </p>

          <div className="preview">
            <div className="preview__grid">
              {/* Controls */}
              <div className="preview__controls">
                <div className="control">
                  <span className="control__label">Emotional State</span>
                  <div className="state-selector">
                    {STATES.map(s => (
                      <button
                        key={s.id}
                        className={`state-btn ${state === s.id ? 'state-btn--active' : ''}`}
                        onClick={() => setState(s.id)}
                      >
                        {s.emoji} {s.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="control">
                  <div className="control__header">
                    <span className="control__label">Tension</span>
                    <span className="control__value">{tension}</span>
                  </div>
                  <input type="range" className="control__input" min={0} max={100} value={tension} onChange={e => setTension(Number(e.target.value))} />
                </div>

                <div className="control">
                  <div className="control__header">
                    <span className="control__label">Shadow Depth</span>
                    <span className="control__value">{shadow}</span>
                  </div>
                  <input type="range" className="control__input" min={0} max={100} value={shadow} onChange={e => setShadow(Number(e.target.value))} />
                </div>

                <div className="control">
                  <div className="control__header">
                    <span className="control__label">Engagement</span>
                    <span className="control__value">{engagement}</span>
                  </div>
                  <input type="range" className="control__input" min={0} max={100} value={engagement} onChange={e => setEngagement(Number(e.target.value))} />
                </div>

                <div className="control">
                  <span className="control__label">Theme Mode</span>
                  <div className="state-selector">
                    {(["light", "dark", "auto"] as ThemeMode[]).map(m => (
                      <button
                        key={m}
                        className={`state-btn ${mode === m ? 'state-btn--active' : ''}`}
                        onClick={() => setMode(m)}
                      >
                        {m === "light" ? "☀️" : m === "dark" ? "🌙" : "🔄"} {m}
                      </button>
                    ))}
                  </div>
                </div>

                <button className="btn btn--ghost" onClick={copyCode} aria-live="polite" disabled={copyStatus === "pending" || copyStatus === "success"} style={{ width: '100%', justifyContent: 'center' }}>
                  {copyStatus === "error" ? "Copy failed. Try again" : copyStatus === "pending" ? "Copying..." : copyStatus === "success" ? '✅ Copied!' : '📋 Copy Code'}
                </button>
              </div>

              {/* Live Output */}
              {theme && (
                <div className="preview__output" style={previewStyle}>
                  <div style={{ fontSize: 48, marginBottom: 8 }}>
                    {STATES.find(s => s.id === theme.state)?.emoji}
                  </div>
                  <h3 style={{ fontSize: 24, fontWeight: 800, color: theme.colors.primary }}>
                    {theme.state.charAt(0).toUpperCase() + theme.state.slice(1)}
                  </h3>
                  <p style={{ fontSize: 14, color: theme.colors.text, opacity: 0.7, maxWidth: 300 }}>
                    Border radius: {theme.borderRadius}px · Blur: {theme.blur}px · Animation: {theme.animations}
                  </p>

                  {/* Mini UI Preview */}
                  <div style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 12, width: '100%', maxWidth: 280 }}>
                    <div style={{
                      padding: '12px 20px', borderRadius: `${theme.borderRadius}px`,
                      background: theme.colors.primary, color: theme.colors.background,
                      fontWeight: 700, textAlign: 'center', fontSize: 14,
                      transition: 'all 0.6s ease'
                    }}>
                      Primary Button
                    </div>
                    <div style={{
                      padding: '12px 20px', borderRadius: `${theme.borderRadius}px`,
                      background: 'transparent', border: `1px solid ${theme.colors.accent}`,
                      color: theme.colors.accent, fontWeight: 600, textAlign: 'center', fontSize: 14,
                      transition: 'all 0.6s ease'
                    }}>
                      Secondary Action
                    </div>
                    <div style={{
                      padding: '16px', borderRadius: `${Math.max(8, theme.borderRadius - 4)}px`,
                      background: theme.isDark ? 'hsla(0,0%,100%,0.04)' : 'hsla(0,0%,0%,0.04)',
                      border: `1px solid ${theme.isDark ? 'hsla(0,0%,100%,0.08)' : 'hsla(0,0%,0%,0.08)'}`,
                      fontSize: 12, color: theme.colors.text, opacity: 0.6,
                      transition: 'all 0.6s ease'
                    }}>
                      This card adapts to the user&apos;s emotional state in real-time. No manual theming needed.
                    </div>
                  </div>

                  {/* CSS Variables Output */}
                  <details style={{ marginTop: 24, width: '100%', fontSize: 11, color: theme.colors.text, opacity: 0.5 }}>
                    <summary style={{ cursor: 'pointer', marginBottom: 8 }}>View Generated CSS Variables</summary>
                    <pre style={{ textAlign: 'left', overflow: 'auto', maxHeight: 200, padding: 12, borderRadius: 8, background: 'hsla(0,0%,0%,0.2)' }}>
                      {Object.entries(theme.cssVariables).map(([k, v]) => `${k}: ${v};`).join('\n')}
                    </pre>
                  </details>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Features ─── */}
      <section id="features" className="section">
        <div className="container">
          <h2 className="section__title">Why Atmosfera?</h2>
          <p className="section__desc">
            Not another design system. A living layer that breathes with your users.
          </p>
          <div className="features">
            <div className="feature-card">
              <div className="feature-card__icon">🎨</div>
              <h3 className="feature-card__title">Emotional Color Science</h3>
              <p className="feature-card__desc">
                Colors shift based on 5 emotional states, tension levels, and time of day. Backed by HSL color theory — not random gradients.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-card__icon">⚡</div>
              <h3 className="feature-card__title">Zero Dependencies</h3>
              <p className="feature-card__desc">
                Pure TypeScript. No React, no framework lock-in. Works with Vue, Svelte, vanilla JS, or anything that has a DOM.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-card__icon">🔊</div>
              <h3 className="feature-card__title">Ambient Soundscape</h3>
              <p className="feature-card__desc">
                Optional audio layer syncs with the emotional state. Crossfade transitions. Custom track support. User-controlled volume.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-card__icon">🧠</div>
              <h3 className="feature-card__title">Layout Intelligence</h3>
              <p className="feature-card__desc">
                Automatically adjusts spacing, border radius, blur, and animation speed. Crisis mode → zen layout. Flow state → dense information.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-card__icon">🌗</div>
              <h3 className="feature-card__title">Smart Dark Mode</h3>
              <p className="feature-card__desc">
                Auto-detects time of day and user preference. Smooth 2-second transitions. No flash of unstyled content.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-card__icon">📡</div>
              <h3 className="feature-card__title">REST API</h3>
              <p className="feature-card__desc">
                Server-side theme generation via API. Perfect for SSR, email templates, or generating design tokens on the fly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Quick Start ─── */}
      <section id="quickstart" className="section">
        <div className="container">
          <h2 className="section__title">Quick Start</h2>
          <p className="section__desc">3 lines. That&apos;s all it takes.</p>

          <div className="code-block" style={{ maxWidth: 700, margin: '0 auto' }}>
            <pre>
              <code>
                <span className="cmt">{"// 1. Install"}</span>{"\n"}
                <span className="fn">npm install</span> <span className="str">@alrehla/atmosfera</span>{"\n\n"}
                <span className="cmt">{"// 2. Generate a theme"}</span>{"\n"}
                <span className="kw">import</span> {"{ "}<span className="fn">Atmosfera</span>{" }"} <span className="kw">from</span> <span className="str">&apos;@alrehla/atmosfera&apos;</span>;{"\n\n"}
                <span className="kw">const</span> theme = <span className="fn">Atmosfera.generate</span>({"{"}{"\n"}
                {"  "}emotion: {"{"} state: <span className="str">&apos;stable&apos;</span>, tension: <span className="num">30</span>, shadow: <span className="num">20</span>, engagement: <span className="num">70</span> {"}"},{"\n"}
                {"  "}mode: <span className="str">&apos;auto&apos;</span>,{"\n"}
                {"}"});{"\n\n"}
                <span className="cmt">{"// 3. Apply to your app"}</span>{"\n"}
                <span className="fn">Atmosfera.apply</span>(theme);{"\n\n"}
                <span className="cmt">{"// That's it. Your entire UI now breathes."}</span>
              </code>
            </pre>
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="cta">
        <div className="container">
          <h2 className="cta__title">Make Your App Feel.</h2>
          <p className="cta__desc">
            Join the waitlist for early access to the Atmosfera SDK and API.
          </p>
          <a href="mailto:atmosfera@alrehla.app" className="btn btn--primary btn--large">
            Request Early Access <span>→</span>
          </a>
        </div>
      </section>

      {/* ─── Footer ─── */}
      <footer className="footer">
        <div className="container">
          <nav className="footer__links" aria-label="Alrehla platforms">
            <a href="https://dawayir.alrehla.app/">Dawayir</a>
            <a href="https://masarat.alrehla.app/">Masarat</a>
            <a href="https://taqa.alrehla.app/">Taqa</a>
            <a href="https://ai.alrehla.app/" lang="ar">الرحّالة</a>
            <a href="https://rawaq.alrehla.app/">Rawaq</a>
            <a href="https://alrehla.app/#hub">Alrehla Hub</a>
          </nav>
          <p>
            Atmosfera — A product by <a href="https://alrehla.app">الرحلة (Alrehla)</a> · 
            © {new Date().getFullYear()}
          </p>
        </div>
      </footer>
    </>
  );
}
