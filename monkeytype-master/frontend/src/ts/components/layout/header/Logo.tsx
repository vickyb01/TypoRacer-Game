import { JSXElement } from "solid-js";

import { restartTestEvent } from "../../../events/test";
import { getActivePage } from "../../../states/core";
import { getFocus } from "../../../states/test";
import { cn } from "../../../utils/cn";

export function Logo(): JSXElement {
  return (
    <a
      href={`${location.origin}/`}
      class="-m-2 flex h-6 w-max items-center gap-2 rounded-[0.8rem] p-2"
      aria-label="TypoRacer Home"
      router-link
      style={{
        "box-sizing": "content-box",
        "font-family": "Lexend Deca ,sans-serif",
      }}
      data-ui-element="logo"
      onClick={() => {
        if (getActivePage() === "test") restartTestEvent.dispatch();
      }}
    >
      <div class="flex h-6 items-center text-[2rem] font-bold leading-none">
        <h1
          class={cn("flex items-center tracking-tight transition-opacity duration-250", {
            "opacity-50": getFocus(),
          })}
          data-ui-element="logoText"
        >
          <span class="bg-gradient-to-r from-[#FFFFFF] via-[#E2E8F0] to-[#94A3B8] bg-clip-text text-transparent">
            Typo
          </span>
          <span class="bg-gradient-to-r from-[#00F0FF] via-[#0099FF] to-[#0055FF] bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(0,240,255,0.4)]">
            Racer
          </span>
        </h1>
      </div>
    </a>
  );
}
