/* Project facts transcribed from M-Mira Agent Brief (06 Oct 2026).
   Keep unverified marketing details out of this configuration until confirmed. */
window.PROJECT_CONFIG = {
  name: "M-Mira",
  tagline: "Step by step to your dream home.",
  location: "Wangsa Maju, Kuala Lumpur",
  developer: "Maxim Heights Sdn. Bhd.",
  propertyType: "Residential",
  tenure: "Leasehold",
  landSizeAcres: 2.792,
  storeys: 40,
  blocks: 1,
  totalUnits: 633,
  lifts: "5 passenger + 1 bomba",
  whatsappNumber: "",
  whatsappMessage: "Hi Xaven, I'm interested in M-Mira. Can you share more details?",
  models: {
    building: { glb: "assets/models/mmira-building.glb", usdz: "assets/models/mmira-building.usdz" },
    facilities: { glb: "assets/models/mmira-facilities.glb", usdz: "assets/models/mmira-facilities.usdz" },
    interiorA: { glb: "assets/models/mmira-type-a.glb", usdz: "assets/models/mmira-type-a.usdz" },
    interiorB: { glb: "assets/models/mmira-type-b.glb", usdz: "assets/models/mmira-type-b.usdz" },
    interiorC: { glb: "assets/models/mmira-type-c.glb", usdz: "assets/models/mmira-type-c.usdz" }
  },
  facilities: {
    level1: ["Urban farming", "Bio pond", "Grand entrance", "Lobby", "Parcel room", "E-hailing bay", "EV charging bay", "Bicycle bay", "Woodland path", "Picnic area"],
    level8: ["Swimming pool", "Jacuzzi", "Pool deck", "BBQ & dining area", "Playground", "Karaoke room", "Function room", "Multipurpose hall", "Family garden", "Wading pool"],
    level9: ["Lookout point", "Resting terrace", "Gymnasium", "Yoga & Pilates room", "Reading / co-working"]
  },
  unitTypes: {
    A: { areaSqFt: 800, bedrooms: 3, bathrooms: 2, gardenVariant: "A1", gardenAreaSqFt: 119 },
    B: { areaSqFt: 900, bedrooms: 4, bathrooms: 2, gardenVariant: "B1", gardenAreaSqFt: 119 },
    C: { areaSqFt: 1050, bedrooms: 5, bathrooms: 3, gardenVariant: "C1", gardenAreaSqFt: 119 }
  }
};