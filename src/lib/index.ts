/**
 * Atmosfera SDK — Public Entry Point
 *
 * Usage:
 *   import { Atmosfera } from '@alrehla/atmosfera';
 *
 *   const theme = Atmosfera.generate({
 *     emotion: { state: 'stable', tension: 30, shadow: 20, engagement: 70 }
 *   });
 *
 *   Atmosfera.apply(theme);
 */

import { generate, apply } from "./engine";
import { soundscape } from "./soundscape";

export const Atmosfera = {
  generate,
  apply,
  soundscape,
};

// Named exports for tree-shaking
export { generate, apply } from "./engine";
export { soundscape } from "./soundscape";
export type {
  EmotionalState,
  AnimationLevel,
  LayoutMode,
  TimeOfDay,
  ThemeMode,
  AtmosferaTheme,
  AtmosferaParams,
  SoundscapeConfig,
} from "./types";
