/**
 * Atmosfera SDK — Type Definitions
 * Consciousness-Aware Theming as a Service
 * https://atmosfera.alrehla.app
 */

/** Emotional state of the user — drives all theme calculations */
export type EmotionalState = "crisis" | "struggling" | "stable" | "thriving" | "flow";

/** Animation intensity level */
export type AnimationLevel = "minimal" | "normal" | "rich";

/** Layout density mode */
export type LayoutMode = "zen" | "balanced" | "information-dense";

/** Time of day — affects color warmth and contrast */
export type TimeOfDay = "morning" | "afternoon" | "evening" | "night";

/** Theme mode preference */
export type ThemeMode = "light" | "dark" | "auto";

/** The generated theme object — ready to apply to any DOM */
export interface AtmosferaTheme {
  state: EmotionalState;
  colorIntensity: number;
  borderRadius: number;
  spacing: number;
  contrast: number;
  blur: number;
  saturation: number;
  animations: AnimationLevel;
  layout: LayoutMode;
  colors: {
    primary: string;
    background: string;
    text: string;
    accent: string;
  };
  cssVariables: Record<string, string>;
  isDark: boolean;
}

/** Parameters for theme generation */
export interface AtmosferaParams {
  /** Emotional context of the user */
  emotion: {
    state: EmotionalState;
    /** Tension/Emotional Index (0-100). Higher = more tension */
    tension: number;
    /** Shadow/depth pulse (0-100). Higher = more inner conflict */
    shadow: number;
    /** Engagement level (0-100). Higher = more engaged */
    engagement: number;
  };
  /** Current time of day */
  timeOfDay?: TimeOfDay;
  /** Minutes since session started */
  sessionMinutes?: number;
  /** Theme mode preference */
  mode?: ThemeMode;
}

/** Soundscape configuration */
export interface SoundscapeConfig {
  enabled: boolean;
  volume: number;
  tracks?: Partial<Record<EmotionalState, string>>;
}
