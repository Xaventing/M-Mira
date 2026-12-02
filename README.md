# M-Mira — Xaven Interactive 3D Experience

A standalone, mobile-first property showcase prototype for M-Mira, Wangsa Maju.

## Current review build
- Building / Facilities / Unit Interior experience tabs.
- Facilities selectors for Level 1, Level 8 and Level 9.
- Unit selectors for Type A, B and C, with garden variant information.
- Responsive black-and-olive / gold visual direction inspired by the supplied M-Mira Agent Brief.
- model-viewer integration scaffold for GLB and USDZ assets.
- No changes to other Xaven repositories.
- This branch has not been deployed.

## Model asset status
The current repository does not yet contain actual 3D model files. The viewer intentionally shows a preparation state rather than presenting a fake model as the real building. Required model outputs are documented in `assets/models/README.md`.

## Source references
The supplied Agent Brief (06 Oct 2026) supports:
- Building overview: page 4; project specifications: page 6.
- Entrance: page 15; facilities and deck plans: pages 13–18.
- Site and orientation references: pages 22–23.
- Type A / A1: pages 32–33; Type B / B1: pages 34–35; Type C / C1: pages 36–37.

## Model workflow
1. Reconstruct the exterior from the building render and site/orientation views.
2. Build Level 1, 8 and 9 facility deck geometry from the supplied plans.
3. Build Type A, B and C interior shells from the floor plans.
4. Export optimised GLB for web and Android AR; prepare USDZ for iOS Quick Look.
5. Test scale, orientation, loading and mobile AR before release.

## Accuracy notes
The Agent Brief provides renderings, floor plans and selected site visuals, not a complete set of architectural elevations or construction BIM. Hidden elevations, structural dimensions and unspecified interior finishes must be treated as approximations until confirmed. The garden unit variants add 119 sq.ft. as stated in the brief.

## Preview
Use a local static server to review this branch. Do not enable GitHub Pages for this branch until explicitly approved.
