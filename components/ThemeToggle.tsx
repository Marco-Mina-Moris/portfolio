"use client";

import { Moon, Sun } from "lucide-react";

export type Theme = "light" | "dark";
export const THEME_KEY = "theme";

/**
 * Runs in <head> before first paint: dark for everyone, unless the visitor chose light before.
 * Keeps the page from flashing the wrong theme on load.
 */
export const themeInitScript = `(function(){try{document.documentElement.dataset.theme=localStorage.getItem("${THEME_KEY}")==="light"?"light":"dark"}catch(e){document.documentElement.dataset.theme="dark"}})();`;

function applyTheme(next: Theme) {
    document.documentElement.dataset.theme = next;
    try {
        localStorage.setItem(THEME_KEY, next);
    } catch {
        /* private mode: theme still switches for this visit */
    }
}

/**
 * If React has to rebuild the page while hydrating, it drops the data-theme that the inline script set.
 * Runs on mount to put the visitor's theme back before the next paint.
 */
export function restoreTheme() {
    const root = document.documentElement;
    if (root.dataset.theme) return;
    let saved: string | null = null;
    try {
        saved = localStorage.getItem(THEME_KEY);
    } catch {
        /* storage blocked: stay on the dark default */
    }
    root.dataset.theme = saved === "light" ? "light" : "dark";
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
