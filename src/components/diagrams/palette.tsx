import React from 'react';

export const SVG_COLORS = {
  ink: 'var(--svg-ink)',
  muted: 'var(--svg-muted)',
  surface: 'var(--svg-surface)',
  border: 'var(--svg-border)',
  cobalt: 'var(--svg-cobalt)',
  amber: 'var(--svg-amber)',
  emerald: 'var(--svg-emerald)',
  rose: 'var(--svg-rose)',
  tintBlue: 'var(--svg-tint-blue)',
  tintBlueStrong: 'var(--svg-tint-blue-strong)',
  tintAmber: 'var(--svg-tint-amber)',
  tintGreen: 'var(--svg-tint-green)',
  tintRose: 'var(--svg-tint-rose)',
} as const;

export const FONT_DISPLAY = 'Space Grotesk, system-ui, sans-serif';
export const FONT_MONO = 'JetBrains Mono, ui-monospace, monospace';

/**
 * Renders uniquely-prefixed SVG arrowhead markers so multiple diagrams on the
 * same page (e.g. when "Expand all answers" is active) never collide on IDs.
 */
export const ArrowDefs: React.FC<{ prefix: string }> = ({ prefix }) => (
  <defs>
    <marker
      id={`${prefix}-c`}
      viewBox="0 0 10 10"
      refX="8.5"
      refY="5"
      markerWidth="6.5"
      markerHeight="6.5"
      orient="auto-start-reverse"
    >
      <path d="M 0 1.2 L 10 5 L 0 8.8 z" fill={SVG_COLORS.cobalt} />
    </marker>
    <marker
      id={`${prefix}-a`}
      viewBox="0 0 10 10"
      refX="8.5"
      refY="5"
      markerWidth="6.5"
      markerHeight="6.5"
      orient="auto-start-reverse"
    >
      <path d="M 0 1.2 L 10 5 L 0 8.8 z" fill={SVG_COLORS.amber} />
    </marker>
    <marker
      id={`${prefix}-e`}
      viewBox="0 0 10 10"
      refX="8.5"
      refY="5"
      markerWidth="6.5"
      markerHeight="6.5"
      orient="auto-start-reverse"
    >
      <path d="M 0 1.2 L 10 5 L 0 8.8 z" fill={SVG_COLORS.emerald} />
    </marker>
    <marker
      id={`${prefix}-r`}
      viewBox="0 0 10 10"
      refX="8.5"
      refY="5"
      markerWidth="6.5"
      markerHeight="6.5"
      orient="auto-start-reverse"
    >
      <path d="M 0 1.2 L 10 5 L 0 8.8 z" fill={SVG_COLORS.rose} />
    </marker>
    <marker
      id={`${prefix}-i`}
      viewBox="0 0 10 10"
      refX="8.5"
      refY="5"
      markerWidth="6.5"
      markerHeight="6.5"
      orient="auto-start-reverse"
    >
      <path d="M 0 1.2 L 10 5 L 0 8.8 z" fill={SVG_COLORS.ink} />
    </marker>
    <marker
      id={`${prefix}-m`}
      viewBox="0 0 10 10"
      refX="8.5"
      refY="5"
      markerWidth="6.5"
      markerHeight="6.5"
      orient="auto-start-reverse"
    >
      <path d="M 0 1.2 L 10 5 L 0 8.8 z" fill={SVG_COLORS.muted} />
    </marker>
  </defs>
);
