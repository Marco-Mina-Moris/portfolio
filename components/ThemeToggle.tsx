"use client";

import { Moon, Sun } from "lucide-react";

export type Theme = "light" | "dark";
export const THEME_KEY = "theme";

/** Colour of the mobile browser's bar in each theme. Same values as --bg in globals.css. */
const THEME_COLORS: Record<Theme, string> = { dark: "#050505", light: "#F7F7F5" };

/**
 * Runs before first paint: dark for everyone, unless the visitor chose light before.
 * Keeps the page and the mobile browser's bar from flashing the wrong theme on load.
 *
 * The theme-color tag is created here, not in Next's viewport export, which can only hold one fixed value
 * and is managed by React.
 */
export const themeInitScript = `(function(){var t="dark";try{if(localStorage.getItem("${THEME_KEY}")==="light")t="light"}catch(e){}document.documentElement.dataset.theme=t;var m=document.createElement("meta");m.name="theme-color";m.content=t==="light"?"${THEME_COLORS.light}":"${THEME_COLORS.dark}";document.head.appendChild(m)})();`;

/** Switches the page and the mobile browser's bar to a theme. */
function showTheme(theme: Theme) {
    document.documentElement.dataset.theme = theme;
    let meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (!meta) {
        meta = document.createElement("meta");
        meta.name = "theme-color";
        document.head.appendChild(meta);
    }
    meta.content = THEME_COLORS[theme];
}

function applyTheme(next: Theme) {
    showTheme(next);
    try {
        localStorage.setItem(THEME_KEY, next);
    } catch {
        /* private mode: theme still switches for this visit */
    }
}

/**
 * If React has to rebuild the page while hydrating, it drops the data-theme and theme-color that the inline script set.
 * Runs on mount to put the visitor's theme back before the next paint.
 */
export function restoreTheme() {
    if (document.documentElement.dataset.theme && document.querySelector('meta[name="theme-color"]')) return;
    let saved: string | null = null;
    try {
        saved = localStorage.getItem(THEME_KEY);
    } catch {
        /* storage blocked: stay on the dark default */
    }
    showTheme(saved === "light" ? "light" : "dark");
}

/** Sun/moon button. Both icons are rendered and CSS shows the right one, so server and client markup match. */
export default function ThemeToggle({ className = "" }: { className?: string }) {
    const toggle = (e: React.MouseEvent<HTMLButtonElement>) => {
        const next: Theme = document.documentElement.dataset.theme === "light" ? "dark" : "light";
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        if (reduce || !("startViewTransition" in document)) {
            applyTheme(next);
            return;
        }

        // Circular reveal of the new theme, growing from the button.
        const x = e.clientX || window.innerWidth - 40;
        const y = e.clientY || 36;
        const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
        const transition = document.startViewTransition(() => applyTheme(next));
        transition.ready.then(() => {
            document.documentElement.animate(
                { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
                { duration: 650, easing: "cubic-bezier(0.22, 1, 0.36, 1)", pseudoElement: "::view-transition-new(root)" },
            );
        });
    };

    return (
        <button type="button" className={`icon-btn theme-toggle ${className}`} onClick={toggle} aria-label="Toggle light and dark theme" title="Toggle theme">
            <Sun size={18} className="icon-sun" aria-hidden="true" />
            <Moon size={18} className="icon-moon" aria-hidden="true" />
        </button>
    );
}
