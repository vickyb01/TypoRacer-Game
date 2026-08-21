import { JSXElement } from "solid-js";
import { Button } from "../common/Button";
import { Fa } from "../common/Fa";
import { Page } from "../common/Page";

export function HeroPage(): JSXElement {
  return (
    <Page id="hero">
      <div class="flex h-full w-full flex-col items-center justify-center gap-10 py-12 px-4 text-center">
        {/* Top Badge */}
        <div class="inline-flex items-center gap-2 rounded-full border border-sub/30 bg-sub-alt/40 px-4 py-1.5 text-xs text-sub backdrop-blur-md shadow-sm transition-all hover:border-main/50">
          <span class="inline-block h-2 w-2 rounded-full bg-main animate-pulse"></span>
          <span>⚡ Next-Gen Speed Typing Platform</span>
        </div>

        {/* Hero Title & Subtitle */}
        <div class="flex max-w-3xl flex-col items-center gap-4">
          <h1 class="text-5xl font-extrabold tracking-tight text-text sm:text-6xl md:text-7xl">
            Master Your <span class="text-main">Typing Speed</span>
          </h1>
          <p class="max-w-xl text-lg text-sub leading-relaxed sm:text-xl">
            Elevate your accuracy, analyze keystroke dynamics, and challenge yourself with a sleek, distraction-free typing environment.
          </p>
        </div>

        {/* Primary Action Button (Start Typing Test) */}
        <div class="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Button
            href="/test"
            router-link
            variant="button"
            class="group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-xl bg-main px-10 py-5 text-xl font-bold text-bg shadow-lg shadow-main/20 transition-all duration-200 hover:scale-105 hover:bg-main hover:shadow-xl hover:shadow-main/30 active:scale-95"
          >
            <Fa icon="fa-keyboard" class="text-2xl transition-transform group-hover:-rotate-12" />
            <span>START TYPING TEST</span>
            <Fa icon="fa-arrow-right" class="text-base transition-transform group-hover:translate-x-1" />
          </Button>
        </div>

        {/* Features Highlights Grid */}
        <div class="mt-8 grid w-full max-w-4xl grid-cols-1 gap-6 md:grid-cols-3 text-left">
          <div class="flex flex-col gap-3 rounded-2xl border border-sub/20 bg-sub-alt/30 p-6 backdrop-blur-sm transition-all hover:border-main/40 hover:bg-sub-alt/50">
            <div class="flex h-12 w-12 items-center justify-center rounded-xl bg-main/10 text-main text-2xl">
              <Fa icon="fa-tachometer-alt" />
            </div>
            <h3 class="text-xl font-bold text-text">Realtime Feedback</h3>
            <p class="text-sm text-sub leading-relaxed">
              Instant WPM calculation, accuracy tracking, error heatmaps, and raw keystroke velocity analysis.
            </p>
          </div>

          <div class="flex flex-col gap-3 rounded-2xl border border-sub/20 bg-sub-alt/30 p-6 backdrop-blur-sm transition-all hover:border-main/40 hover:bg-sub-alt/50">
            <div class="flex h-12 w-12 items-center justify-center rounded-xl bg-main/10 text-main text-2xl">
              <Fa icon="fa-palette" />
            </div>
            <h3 class="text-xl font-bold text-text">Customization</h3>
            <p class="text-sm text-sub leading-relaxed">
              Over 100+ HSL color themes, custom soundpacks, quotes in 50+ languages, and test modifiers.
            </p>
          </div>

          <div class="flex flex-col gap-3 rounded-2xl border border-sub/20 bg-sub-alt/30 p-6 backdrop-blur-sm transition-all hover:border-main/40 hover:bg-sub-alt/50">
            <div class="flex h-12 w-12 items-center justify-center rounded-xl bg-main/10 text-main text-2xl">
              <Fa icon="fa-trophy" />
            </div>
            <h3 class="text-xl font-bold text-text">Leaderboards</h3>
            <p class="text-sm text-sub leading-relaxed">
              Compete on global daily and all-time leaderboards. Save progress and track your history.
            </p>
          </div>
        </div>

        {/* Shortcut Quick Tip */}
        <div class="mt-4 flex items-center gap-2 text-xs text-sub opacity-80">
          <Fa icon="fa-lightbulb" class="text-main" />
          <span>Tip: Press <kbd class="rounded bg-sub-alt px-1.5 py-0.5 font-mono text-text">Tab</kbd> + <kbd class="rounded bg-sub-alt px-1.5 py-0.5 font-mono text-text">Enter</kbd> anytime during a test to quickly restart.</span>
        </div>

        {/* Secondary Quick Nav Links */}
        <div class="flex items-center gap-6 pt-2">
          <Button
            href="/settings"
            router-link
            variant="text"
            fa={{ icon: "fa-cog" }}
            text="Settings"
            class="text-sm hover:text-main"
          />
          <span class="text-sub/40">•</span>
          <Button
            href="/leaderboards"
            router-link
            variant="text"
            fa={{ icon: "fa-trophy" }}
            text="Leaderboards"
            class="text-sm hover:text-main"
          />
          <span class="text-sub/40">•</span>
          <Button
            href="/about"
            router-link
            variant="text"
            fa={{ icon: "fa-info-circle" }}
            text="About"
            class="text-sm hover:text-main"
          />
        </div>
      </div>
    </Page>
  );
}
