# M-Mira — Xaven 3D Experience

A standalone, mobile-first property showcase prototype for M-Mira.

## Phase 1 status
- Responsive black-and-gold landing page: ready.
- 3D viewer integration using Google's open-source `<model-viewer>`: scaffolded.
- Android Scene Viewer / iOS Quick Look AR: scaffolded, requires model assets.
- Actual 3D model: not supplied yet; the page intentionally displays a preparation state.
- No changes to other Xaven repositories.
- Not deployed as part of this implementation.

## Add the 3D assets
Place `building.glb` in `assets/models/` for web 3D and Android AR. Place `building.usdz` there for iPhone AR. Update `js/project-config.js` with confirmed project facts and the WhatsApp number.

## Modelling inputs
Please provide the clearest available building images: front, rear, left, right, aerial/top, podium and facade close-ups. Floor plans and elevations help establish scale. Images alone cannot reveal unseen sides or exact dimensions; those parts must remain labelled as approximations until confirmed.

## Preview
Use a local static server for review. This branch is a review build and has not been deployed.
