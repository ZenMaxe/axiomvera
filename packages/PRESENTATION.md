# Package presentation and branding

A package landing page should speak for that academy independently. Start with the [landing page scaffold](_template/README.md). Let Axiomvera endorse the package without dictating its accent colors. Keep all package visuals under its own `assets/` directory; the catalog links to them rather than copying them.

1. Name the audience, outcomes, and distinctive project. Choose a palette with high text contrast and a geometric mark with meaningful ties to the curriculum.
2. Adapt the [hero](_template/assets/hero.svg), [illustrated cards](_template/assets/feature-cards.svg) and [journey](_template/assets/journey.svg), or draw new assets. Their fixed `viewBox` establishes artboard dimensions; use a filled backdrop for reliable contrast in both GitHub themes. Change stops in `teal` and `glow`, grid stroke/opacity, surface and text fills together. Treat the color names as placeholders, not a required palette. Use a system sans-serif; leave room for narrower devices and fallback font widths.
3. Write an informative SVG title and Markdown alt text. Keep prerequisite relationships, full labels, outcomes and instructions in Markdown. Use static paths and text; no scripts, embedded remote images or CSS that depends on GitHub allowing page styling.
4. Link a curriculum visual, milestone diagram and project architecture illustrations to the corresponding Markdown. Derive counts from the curriculum and indicate which work is planned or experimental. Never use a diagram to imply a completed deployment.
5. Render each SVG locally, inspect bounds, contrast, text overlap and spacing at full and narrow widths, and check dark/light surrounds. Check relative links and local image references. Confirm actual GitHub rendering after publication is authorized.

[Aether](aether/README.md) shows this approach with a teal grid, parcel mark and package-local artwork. Its decorative engineering motifs accompany accessible course and milestone text rather than replacing it.
