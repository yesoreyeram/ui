export const typography = {
  fonts: { sans: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif", mono: "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace" },
  sizes: { xs: '0.75rem', sm: '0.875rem', base: '1rem', md: '1.0625rem', lg: '1.125rem', xl: '1.25rem', '2xl': '1.5rem', '3xl': '1.875rem', '4xl': '2.25rem', '5xl': '3rem', display: '4rem' },
  weights: { regular: 400, medium: 500, semibold: 600, bold: 700 },
  lineHeights: { tight: 1.1, snug: 1.25, normal: 1.5, relaxed: 1.65 },
  letterSpacing: { tight: '-0.02em', normal: '0', wide: '0.02em' },
} as const;
