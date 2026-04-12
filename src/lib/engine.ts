/**
 * Atmosfera SDK — Theme Engine
 * Pure, zero-dependency consciousness-aware theme generator.
 * Works in any browser. No React required.
 *
 * Usage:
 *   import { Atmosfera } from '@alrehla/atmosfera';
 *   const theme = Atmosfera.generate({ emotion: { state: 'stable', tension: 30, shadow: 20, engagement: 70 } });
 *   Atmosfera.apply(theme);
 */

import type {
  EmotionalState,
  AnimationLevel,
  LayoutMode,
  TimeOfDay,
  ThemeMode,
  AtmosferaTheme,
  AtmosferaParams,
} from "./types";

// ─── Design Constants ─────────────────────────────────

const HUE_MAP: Record<EmotionalState, number> = {
  crisis: 220,
  struggling: 200,
  stable: 180,
  thriving: 160,
  flow: 280,
};

const BASE_INTENSITY: Record<EmotionalState, number> = {
  crisis: 0.2, struggling: 0.4, stable: 0.7, thriving: 0.9, flow: 1.0,
};

const BASE_RADIUS: Record<EmotionalState, number> = {
  crisis: 24, struggling: 20, stable: 16, thriving: 12, flow: 8,
};

const BASE_SPACING: Record<EmotionalState, number> = {
  crisis: 1.8, struggling: 1.4, stable: 1.0, thriving: 0.9, flow: 0.8,
};

const BASE_CONTRAST: Record<EmotionalState, number> = {
  crisis: 1.1, struggling: 1.2, stable: 1.3, thriving: 1.4, flow: 1.5,
};

const BASE_BLUR: Record<EmotionalState, number> = {
  crisis: 12, struggling: 8, stable: 4, thriving: 0, flow: 0,
};

const BASE_SATURATION: Record<EmotionalState, number> = {
  crisis: 0.3, struggling: 0.5, stable: 0.7, thriving: 0.9, flow: 1.0,
};

// ─── Engine ───────────────────────────────────────────

function detectTimeOfDay(): TimeOfDay {
  const h = new Date().getHours();
  if (h < 12) return "morning";
  if (h < 17) return "afternoon";
  if (h < 21) return "evening";
  return "night";
}

function calcColorIntensity(state: EmotionalState, tension: number): number {
  return Math.max(0.1, Math.min(1.0, BASE_INTENSITY[state] * ((100 - tension) / 100)));
}

function calcBorderRadius(state: EmotionalState, shadow: number): number {
  return Math.round(BASE_RADIUS[state] + (shadow / 100) * 8);
}

function calcSpacing(state: EmotionalState, tension: number): number {
  return BASE_SPACING[state] + (tension / 100) * 0.5;
}

function calcContrast(state: EmotionalState, timeOfDay: TimeOfDay): number {
  return BASE_CONTRAST[state] * (timeOfDay === "night" ? 0.9 : 1.0);
}

function calcBlur(state: EmotionalState, shadow: number): number {
  return Math.round(BASE_BLUR[state] + (shadow / 100) * 6);
}

function calcSaturation(state: EmotionalState, tension: number): number {
  return Math.max(0.2, Math.min(1.0, BASE_SATURATION[state] * ((100 - tension) / 100)));
}

function calcAnimations(state: EmotionalState, sessionMinutes: number): AnimationLevel {
  if (state === "crisis" || sessionMinutes > 60) return "minimal";
  if (state === "flow" && sessionMinutes < 30) return "rich";
  return "normal";
}

function calcLayout(state: EmotionalState, engagement: number): LayoutMode {
  if (state === "crisis") return "zen";
  if (state === "flow" && engagement > 80) return "information-dense";
  return "balanced";
}

function calcColors(
  state: EmotionalState,
  colorIntensity: number,
  saturation: number,
  timeOfDay: TimeOfDay,
  mode: ThemeMode,
): { colors: AtmosferaTheme["colors"]; isDark: boolean } {
  const isDark =
    mode === "dark" ||
    (mode === "auto" && (timeOfDay === "evening" || timeOfDay === "night"));

  const hue = HUE_MAP[state];
  const sat = Math.round(saturation * 100);
  const lightness = isDark ? 20 : 95;
  const textLightness = isDark ? 95 : 20;

  return {
    colors: {
      primary: `hsl(${hue}, ${sat}%, ${50 + colorIntensity * 20}%)`,
      background: `hsl(${hue}, ${sat * 0.2}%, ${lightness}%)`,
      text: `hsl(${hue}, ${sat * 0.3}%, ${textLightness}%)`,
      accent: `hsl(${(hue + 30) % 360}, ${sat}%, 60%)`,
    },
    isDark,
  };
}

function buildCSSVariables(params: {
  borderRadius: number; spacing: number; contrast: number;
  blur: number; colors: AtmosferaTheme["colors"]; animations: AnimationLevel;
  vignette: number; grain: number; aberration: number;
}): Record<string, string> {
  const durationMap: Record<AnimationLevel, string> = {
    minimal: "600ms", normal: "300ms", rich: "180ms",
  };

  return {
    "--atm-primary": params.colors.primary,
    "--atm-background": params.colors.background,
    "--atm-text": params.colors.text,
    "--atm-accent": params.colors.accent,
    "--atm-border-radius": `${params.borderRadius}px`,
    "--atm-spacing": `${params.spacing}rem`,
    "--atm-blur": `${params.blur}px`,
    "--atm-contrast": params.contrast.toString(),
    "--atm-animation-duration": durationMap[params.animations],
    "--atm-transition": "2s cubic-bezier(0.4, 0, 0.2, 1)",
    "--atm-vignette": params.vignette.toString(),
    "--atm-grain": params.grain.toString(),
    "--atm-aberration": params.aberration.toString(),
  };
}

// ─── Public API ───────────────────────────────────────

/**
 * Generate a theme based on emotional parameters.
 * Pure function — no side effects.
 */
export function generate(params: AtmosferaParams): AtmosferaTheme {
  const { emotion, mode = "auto" } = params;
  const timeOfDay = params.timeOfDay ?? detectTimeOfDay();
  const sessionMinutes = params.sessionMinutes ?? 0;
  const state = emotion.state;

  const colorIntensity = calcColorIntensity(state, emotion.tension);
  const borderRadius = calcBorderRadius(state, emotion.shadow);
  const spacing = calcSpacing(state, emotion.tension);
  const contrast = calcContrast(state, timeOfDay);
  const blur = calcBlur(state, emotion.shadow);
  const saturation = calcSaturation(state, emotion.tension);
  const animations = calcAnimations(state, sessionMinutes);
  const layout = calcLayout(state, emotion.engagement);
  const { colors, isDark } = calcColors(state, colorIntensity, saturation, timeOfDay, mode);

  const cssVariables = buildCSSVariables({
    borderRadius, spacing, contrast, blur, colors, animations,
    vignette: borderRadius > 16 ? 0.3 : 0.1,
    grain: blur > 4 ? 0.15 : 0.05,
    aberration: state === "crisis" ? 0.05 : 0,
  });

  return {
    state, colorIntensity, borderRadius, spacing, contrast,
    blur, saturation, animations, layout, colors, cssVariables, isDark,
  };
}

/**
 * Apply a generated theme to a DOM element (defaults to document root).
 * Optionally animate the transition smoothly.
 */
export function apply(theme: AtmosferaTheme, options?: { root?: HTMLElement; smooth?: boolean }): void {
  if (typeof window === "undefined") return;
  const root = options?.root ?? document.documentElement;
  const smooth = options?.smooth ?? true;

  if (smooth) {
    root.style.transition = `
      background-color 2s cubic-bezier(0.4, 0, 0.2, 1),
      color 2s cubic-bezier(0.4, 0, 0.2, 1),
      border-radius 2s cubic-bezier(0.4, 0, 0.2, 1)
    `.trim();
    setTimeout(() => { root.style.transition = ""; }, 2200);
  }

  requestAnimationFrame(() => {
    Object.entries(theme.cssVariables).forEach(([k, v]) => root.style.setProperty(k, v));
    root.setAttribute("data-atm-state", theme.state);
    root.setAttribute("data-atm-animation", theme.animations);
    root.setAttribute("data-atm-layout", theme.layout);
    if (theme.isDark) {
      root.setAttribute("data-atm-dark", "true");
    } else {
      root.removeAttribute("data-atm-dark");
    }
    window.dispatchEvent(new CustomEvent("atmosfera-changed", { detail: theme }));
  });
}
