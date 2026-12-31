# Semantics / 业务状态、图表与暗色

Read the relevant part only. Prefer product roles. [surfaces.css](surfaces.css) supplies **optional** tested starting pairs for the light and dark demos. Extract needed roles into existing theme APIs. No global selector, theme switcher or dependency is required in a product.

## Business states / 业务状态

Use the status foreground for small text, icon and essential edge against its matching background. Use a written label and a non-color cue. A colored dot alone is insufficient.

- success → completed, check mark and receipt or next step
- warning → unresolved or partial, count affected, provide a review path
- danger → blocking error or destructive action, explain consequence, retain draft and offer recovery
- info → neutral progress, timestamp and next update where relevant
- disabled → use native semantics, show the reason nearby, never signal solely through opacity
- overlay → put a solid elevated surface over a scrim, manage focus and dismissal, retest the final composite
- positive / negative → use explicit sign, unit, value and baseline. Inherit regional and business conventions. A positive cost delta can be adverse. Do not equate increase with success or red with loss.

## Charts / 图表

Categories need distinct hues plus shapes, line styles or direct labels. Prefer luminance steps for continuous data. Use two ordered arms around a meaningful midpoint for signed values. For many series highlight a selected comparison and offer filtering or small multiples. Mark thresholds with labeled lines, include units and time windows, and keep missing points separate from zero. Avoid unrelated rainbow ramps. Verify marks against the plot surface and adjacent series, including dark mode. Offer a concise summary or accessible data table and keyboard equivalents for hover.

## Dark surfaces / 暗色模式

Keep the user's choice and existing theme controls. For a new system without dark roles, use a nested dark scope inside a palette. See the dark block in surfaces.css. It separates canvas, elevated surface and selection, pairs bright actions with dark text and retains the palette's deep navigation. Validate hover, pressed, focus, overlays, borders and selected rows on every rendered layer. Do not invert art, photos or charts. Give translucent layers an opaque fallback. Adjust chart strokes and status pairs in both themes. Recheck forced colors. Respect system preference when implementing a new automatic theme, avoid flashing the wrong mode. 深色导航本身不代表全页暗色。
