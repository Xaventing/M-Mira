# 3D Model Specification — M-Mira

## Required deliverables
- `assets/models/building.glb`: primary web model, preferably optimised for mobile.
- `assets/models/building.usdz`: recommended for iOS Quick Look AR.

## Suggested modelling inputs
Front and rear elevations, left and right elevations, aerial/roof view, podium and facade close-ups, floor plans, site plan and dimensions where available.

## Accuracy rules
- Do not present unseen architecture as verified fact.
- Mark hidden sides and details as approximations until confirmed.
- Confirm scale against plans or dimensions before making measurement-based claims.
- Optimise mesh complexity and textures for mobile performance.

## Suggested workflow
Use Blender to prepare the model, apply transforms, set a sensible origin and real-world scale, then export GLB. Create and validate USDZ separately for iOS AR compatibility.
