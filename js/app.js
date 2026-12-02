(() => {
  const config = window.PROJECT_CONFIG || {};
  const byId = (id) => document.getElementById(id);
  byId("project-name").textContent = config.name || "Property Showcase";
  byId("project-tagline").textContent = config.tagline || "";
  byId("project-location").textContent = config.location || "Location to be announced";
  byId("project-type").textContent = config.propertyType || "Residential";
  byId("year").textContent = new Date().getFullYear();

  const viewer = byId("building-viewer");
  const placeholder = byId("viewer-placeholder");
  const controls = byId("viewer-controls");
  const status = byId("viewer-status");
  const glb = config.modelGlb;
  const usdz = config.modelUsdz;

  // Keep the viewer in preparation mode until a real model file is supplied.
  if (glb) {
    fetch(glb, { method: "HEAD" }).then((response) => {
      if (!response.ok) throw new Error("Model file not found");
      viewer.src = glb;
      if (usdz) viewer.setAttribute("ios-src", usdz);
      viewer.hidden = false;
      placeholder.hidden = true;
      controls.hidden = false;
      status.textContent = "INTERACTIVE 3D READY";
    }).catch(() => {
      status.textContent = "MODEL PREPARATION";
    });
  }

  byId("reset-view").addEventListener("click", () => viewer.resetCameraOrbit());
  byId("fullscreen").addEventListener("click", async () => {
    if (!document.fullscreenElement) await viewer.requestFullscreen?.();
    else await document.exitFullscreen?.();
  });

  const wa = config.whatsappNumber;
  const link = byId("whatsapp-link");
  if (wa) {
    link.href = "https://wa.me/" + wa + "?text=" + encodeURIComponent(config.whatsappMessage || "Hi, I would like to know more.");
  } else {
    link.href = "mailto:?subject=" + encodeURIComponent("M-Mira enquiry") + "&body=" + encodeURIComponent(config.whatsappMessage || "Hi, I would like to know more.");
  }
})();