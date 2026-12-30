import Link from "next/link";

export const metadata = {
  title: "Atmosfera — Documentation",
  description: "Quick start guide and API reference for the Atmosfera SDK.",
};

export default function DocsPage() {
  return (
    <main style={{ minHeight: '100vh', padding: '120px 28px 80px' }}>
      <div style={{ maxWidth: 780, margin: '0 auto' }}>
        <Link href="/" style={{ color: 'var(--accent-teal)', fontSize: 14, marginBottom: 32, display: 'block' }}>
          ← Back to Home
        </Link>

        <h1 style={{ fontSize: 'clamp(24px, 8vw, 40px)', overflowWrap: 'anywhere', fontWeight: 900, marginBottom: 16 }}>Documentation</h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 48, fontSize: 16 }}>
          Everything you need to integrate Atmosfera into your application.
        </p>

        {/* Installation */}
        <section style={{ marginBottom: 48 }}>
          <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 16 }}>Installation</h2>
          <div className="code-block">
            <pre><code>npm install @alrehla/atmosfera</code></pre>
          </div>
        </section>

        {/* SDK Usage */}
        <section style={{ marginBottom: 48 }}>
          <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 16 }}>SDK Usage (Client-Side)</h2>
          <div className="code-block">
            <pre><code>{`import { Atmosfera } from '@alrehla/atmosfera';

// Generate theme from emotional state
const theme = Atmosfera.generate({
  emotion: {
    state: 'stable',   // 'crisis' | 'struggling' | 'stable' | 'thriving' | 'flow'
    tension: 30,       // 0-100
    shadow: 20,        // 0-100
    engagement: 70,    // 0-100
  },
  timeOfDay: 'evening', // optional, auto-detected
  mode: 'dark',         // 'light' | 'dark' | 'auto'
});

// Apply to DOM -- sets CSS variables on <html>
Atmosfera.apply(theme);

// Access generated values
console.log(theme.colors.primary);     // 'hsl(180, 49%, 64%)'
console.log(theme.cssVariables);       // { '--atm-primary': '...', ... }
console.log(theme.animations);         // 'normal'`}</code></pre>
          </div>
        </section>

        {/* API Usage */}
        <section style={{ marginBottom: 48 }}>
          <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 16 }}>API Usage (Server-Side)</h2>
          <div className="code-block">
            <pre><code>{`// POST /api/v1/generate
const response = await fetch('https://atmosfera.alrehla.app/api/v1/generate', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    state: 'thriving',
    tension: 20,
    shadow: 10,
    engagement: 90,
    mode: 'dark',
  }),
});

const { theme } = await response.json();
// theme.cssVariables -> ready for SSR injection`}</code></pre>
          </div>
        </section>

        {/* CSS Variables */}
        <section style={{ marginBottom: 48 }}>
          <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 16 }}>Generated CSS Variables</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 16, fontSize: 14 }}>
            Every call to <code>Atmosfera.apply()</code> sets these CSS custom properties on your root element:
          </p>
          <div className="code-block">
            <pre><code>{`--atm-primary          /* Primary color */
--atm-background       /* Background color */
--atm-text             /* Text color */
--atm-accent           /* Accent color */
--atm-border-radius    /* Corner radius (px) */
--atm-spacing          /* Base spacing (rem) */
--atm-blur             /* Blur intensity (px) */
--atm-contrast         /* Contrast multiplier */
--atm-animation-duration   /* Animation speed */
--atm-transition       /* Smooth transition curve */
--atm-vignette         /* Vignette overlay opacity */
--atm-grain            /* Film grain opacity */
--atm-aberration       /* Chromatic aberration */`}</code></pre>
          </div>
        </section>

        {/* Emotional States */}
        <section style={{ marginBottom: 48 }}>
          <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 16 }}>Emotional States</h2>
          <div role="region" aria-label="Emotional states" tabIndex={0} style={{ overflowX: "auto" }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-soft)' }}>
                <th style={{ padding: '12px 16px', textAlign: 'left', color: 'var(--text-muted)' }}>State</th>
                <th style={{ padding: '12px 16px', textAlign: 'left', color: 'var(--text-muted)' }}>Hue</th>
                <th style={{ padding: '12px 16px', textAlign: 'left', color: 'var(--text-muted)' }}>Layout</th>
                <th style={{ padding: '12px 16px', textAlign: 'left', color: 'var(--text-muted)' }}>Animation</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['🌊 Crisis', '220° (Cool Blue)', 'Zen', 'Minimal'],
                ['🌧️ Struggling', '200° (Steel)', 'Balanced', 'Normal'],
                ['☁️ Stable', '180° (Teal)', 'Balanced', 'Normal'],
                ['🌤️ Thriving', '160° (Emerald)', 'Balanced', 'Normal'],
                ['✨ Flow', '280° (Violet)', 'Dense', 'Rich'],
              ].map(([state, hue, layout, anim], i) => (
                <tr key={i} style={{ borderBottom: '1px solid var(--border-soft)' }}>
                  <td style={{ padding: '12px 16px' }}>{state}</td>
                  <td style={{ padding: '12px 16px', color: 'var(--text-secondary)' }}>{hue}</td>
                  <td style={{ padding: '12px 16px', color: 'var(--text-secondary)' }}>{layout}</td>
                  <td style={{ padding: '12px 16px', color: 'var(--text-secondary)' }}>{anim}</td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>
        </section>

        <footer style={{ borderTop: '1px solid var(--border-soft)', paddingTop: 32, marginTop: 64, textAlign: 'center', fontSize: 13, color: 'var(--text-muted)' }}>
          <p>Atmosfera — A product by <a href="https://alrehla.app" style={{ color: 'var(--accent-teal)' }}>الرحلة (Alrehla)</a></p>
        </footer>
      </div>
    </main>
  );
}
