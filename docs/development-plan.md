# M-Mira — Phase 1 Development Plan

## Objective
Build an independent website prototype for interactive 3D property viewing and Web AR, without modifying other Xaven websites or deploying.

## Implemented in this branch
- Responsive project landing page with a black-and-gold visual system.
- Dedicated 3D viewer area with an honest model-preparation state.
- Google model-viewer integration hooks.
- Viewer reset and fullscreen controls when a model is available.
- Central project configuration file.

## Blocked by missing inputs
- GLB building model for browser 3D and Android AR.
- USDZ model for iPhone Quick Look AR.
- Confirmed project location, property facts, images and WhatsApp contact number.

## Next steps
1. Collect project images and any floor plans/elevations.
2. Reconstruct a reference 3D model in Blender; mark estimated geometry clearly.
3. Export and test GLB; prepare USDZ for iOS.
4. Test on Android Chrome and iPhone Safari.
5. Review visual and factual accuracy before deployment.

## Out of scope
Native app, Firebase/database, login, inventory, floor-by-floor configuration, payments and production deployment.
