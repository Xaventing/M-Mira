# M-Mira — Interactive 3D Experience Plan

## User-approved first phase
The experience includes three connected exploration modes:
1. Complete building exterior with orbit, zoom and AR.
2. Facilities exploration for Level 1, Level 8 and Level 9.
3. Unit interior exploration for Type A, Type B and Type C, with A1/B1/C1 garden variants.

## Implemented in this review branch
- Responsive M-Mira project landing page.
- Dedicated Building / Facilities / Unit Interior tabs.
- Facility level selector with source-based facility descriptions.
- Unit type selector with areas, bedroom/bathroom counts and garden variant note.
- Model-viewer integration points for separate GLB and USDZ assets.
- Model asset configuration for building, facilities and each unit type.
- Honest preparation state when the corresponding 3D asset is not yet present.
- Black, olive and gold visual direction based on the supplied M-Mira Agent Brief.

## Source mapping
- Building exterior: Agent Brief page 4.
- Project facts: page 6.
- Level 1 facilities: pages 13–15.
- Level 8 facilities: pages 13, 16 and 18–21.
- Level 9 facilities: pages 13 and 17.
- Site/orientation: pages 22–23.
- Type A/A1: pages 32–33.
- Type B/B1: pages 34–35.
- Type C/C1: pages 36–37.

## Required modelling work
1. Exterior: reconstruct the tower and podium from the render and site/orientation references.
2. Facilities: build separate geometry for Levels 1, 8 and 9 using the facility plans and render references.
3. Interiors: create navigable interior shells for Types A, B and C from the floor plans; garden variants add 119 sq.ft. as stated in the brief.
4. Export optimised GLB files for web/Android and USDZ files for iOS Quick Look.
5. Test mobile performance, scale, orientation, camera controls and AR handoff.

## Important accuracy boundary
The Agent Brief includes marketing renderings, selected site visuals and floor plans, but not complete architectural elevations, structural BIM or a full interior specification. Unseen elevations, structural dimensions and unspecified interior finishes must remain approximations until the developer confirms them.

## Not included yet
- Actual validated 3D model assets.
- Verified WhatsApp contact number.
- Firebase, dynamic inventory, accounts, payments or native mobile app.
- Production deployment. This branch is for review only.
