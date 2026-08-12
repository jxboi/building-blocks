/**
 * The single page measure. The header and the body of a page must share this
 * container, otherwise a screen reads with two competing left edges — which is
 * exactly what happened when settings sat at max-w-5xl under a max-w-6xl
 * header. Vertical rhythm stays with each surface; only the measure is shared.
 */
export const PAGE_MEASURE = "mx-auto w-full max-w-6xl px-4 md:px-8";

/**
 * Height of the shell's top rail. The sticky top bar and the sidebar's header
 * block both use it so the line across the top of the application is unbroken;
 * the sidebar footer matches it so the frame is symmetric top and bottom.
 */
export const SHELL_RAIL = "h-12";
