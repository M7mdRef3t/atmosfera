/**
 * POST /api/v1/generate
 * Stateless theme generation endpoint.
 *
 * Body: { state, tension, shadow, engagement, timeOfDay?, mode? }
 * Returns: { success: true, theme: AtmosferaTheme }
 */

import { NextResponse } from "next/server";
import { generate } from "@/lib/engine";
import type { AtmosferaParams, EmotionalState, TimeOfDay, ThemeMode } from "@/lib/types";

const VALID_STATES: EmotionalState[] = ["crisis", "struggling", "stable", "thriving", "flow"];
const VALID_TIMES: TimeOfDay[] = ["morning", "afternoon", "evening", "night"];
const VALID_MODES: ThemeMode[] = ["light", "dark", "auto"];

function percentage(value: unknown, fallback: number) {
  if (typeof value !== "number" && (typeof value !== "string" || !value.trim())) return fallback;
  const n = Number(value);
  return Number.isFinite(n) ? Math.max(0, Math.min(100, n)) : fallback;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    const state: EmotionalState = body.state ?? "stable";
    if (!VALID_STATES.includes(state)) {
      return NextResponse.json({ success: false, error: `Invalid state. Must be one of: ${VALID_STATES.join(", ")}` }, { status: 400 });
    }

    const tension = percentage(body.tension, 50);
    const shadow = percentage(body.shadow, 30);
    const engagement = percentage(body.engagement, 60);

    const timeOfDay: TimeOfDay | undefined =
      body.timeOfDay && VALID_TIMES.includes(body.timeOfDay) ? body.timeOfDay : undefined;

    const mode: ThemeMode =
      body.mode && VALID_MODES.includes(body.mode) ? body.mode : "auto";

    const params: AtmosferaParams = {
      emotion: { state, tension, shadow, engagement },
      timeOfDay,
      sessionMinutes: Number(body.sessionMinutes) || 0,
      mode,
    };

    const theme = generate(params);

    return NextResponse.json({
      success: true,
      theme,
      meta: {
        generatedAt: new Date().toISOString(),
        version: "1.0.0",
      }
    });

  } catch (error) {
    console.error("[Atmosfera API] Generation error:", error);
    return NextResponse.json({ success: false, error: "Internal Server Error" }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({
    service: "Atmosfera Theme Engine",
    version: "1.0.0",
    docs: "/docs",
    usage: "POST /api/v1/generate with { state, tension, shadow, engagement }",
  });
}
