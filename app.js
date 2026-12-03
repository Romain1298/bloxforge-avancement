(function () {
  const data = window.BLOXFORGE_DATA;
  if (!data) return;

  document.getElementById("updated-date").textContent = "MAJ " + data.updated;

  // Render compact top strip ("ce sur quoi on avance")
  const strip = document.getElementById("roadmap-strip");
  data.nextUp.forEach((item) => {
    const cell = document.createElement("div");
    cell.className = "strip-cell";
    cell.innerHTML = `
      <div class="strip-top">
        <span class="strip-label">${item.label}</span>
        <span class="strip-state">${item.state}</span>
      </div>
      <p class="strip-detail">${item.detail}</p>
    `;
    strip.appendChild(cell);
  });

  // Lightbox
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightbox-img");
  const lbTitle = document.getElementById("lightbox-title");
  const lbCap = document.getElementById("lightbox-caption");

  function openLightbox(src, title, caption) {
    lbImg.src = src;
    lbImg.alt = title || "";
    lbTitle.textContent = title || "";
    lbCap.textContent = caption || "";
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.hidden = true;
    lbImg.src = "";
    document.body.style.overflow = "";
  }

  document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !lightbox.hidden) closeLightbox();
  });

  // Before / After Slider builder
  function buildSlider(s) {
    const box = document.createElement("div");
    box.className = "ba-box" + (s.wide ? " wide" : "");
    box.innerHTML = `
      <div class="ba-stage" style="aspect-ratio: ${s.aspect || '4 / 3'};">
        <img src="${s.afterImg}" alt="${s.afterLabel}" loading="lazy" />
        <div class="ba-before">
          <img src="${s.beforeImg}" alt="${s.beforeLabel}" loading="lazy" />
        </div>
        <span class="ba-tag left">${s.beforeLabel}</span>
        <span class="ba-tag right">${s.afterLabel}</span>
        <div class="ba-line"><div class="ba-pill">↔</div></div>
      </div>
      <div class="ba-footer">
        <strong>${s.title}</strong>
        <span>GLISSER ↔</span>
      </div>
    `;

    const stage = box.querySelector(".ba-stage");
    const before = box.querySelector(".ba-before");
    const line = box.querySelector(".ba-line");

    function update(clientX) {
      const r = stage.getBoundingClientRect();
      const pct = Math.max(2, Math.min(98, ((clientX - r.left) / r.width) * 100));
      before.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
      line.style.left = `${pct}%`;
    }

    let down = false;
    stage.addEventListener("pointerdown", (e) => {
      down = true;
      stage.setPointerCapture(e.pointerId);
      update(e.clientX);
    });
    stage.addEventListener("pointermove", (e) => {
      if (down) update(e.clientX);
    });
    stage.addEventListener("pointerup", () => { down = false; });
    stage.addEventListener("pointercancel", () => { down = false; });

    return box;
  }

  // Feed Renderer
  const feedEl = document.getElementById("feed");

  function renderFeed(filter) {
    feedEl.innerHTML = "";
    data.feed
      .filter((b) => filter === "all" || b.category === filter)
      .forEach((block) => {
        const sec = document.createElement("section");
        sec.className = "feed-block";
        sec.innerHTML = `
          <div class="block-head">
            <div class="block-title-group">
              <span class="block-date">${block.date}</span>
              <h2 class="block-title">${block.title}</h2>
              <p class="block-lead">${block.lead}</p>
            </div>
          </div>
        `;

        // Turntables
        if (block.turntables && block.turntables.length) {
          const row = document.createElement("div");
          row.className = "turntables-row";
          block.turntables.forEach((v) => {
            const box = document.createElement("div");
            box.className = "media-box";
            box.innerHTML = `
              <video src="${v.src}" poster="${v.poster || ''}" autoplay loop muted playsinline controls></video>
              <div class="box-meta">
                <strong>${v.title}</strong>
                <span>${v.caption}</span>
              </div>
            `;
            row.appendChild(box);
          });
          sec.appendChild(row);
        }

        // Sliders
        if (block.sliders && block.sliders.length) {
          const sRow = document.createElement("div");
          sRow.className = "sliders-row";
          block.sliders.forEach((s) => sRow.appendChild(buildSlider(s)));
          sec.appendChild(sRow);
        }

        // Shots
        if (block.items && block.items.length) {
          const grid = document.createElement("div");
          grid.className = "items-grid " + (block.layout || "grid-3");
          block.items.forEach((it) => {
            const card = document.createElement("figure");
            card.className = "shot-card";
            card.innerHTML = `
              <div class="shot-img-wrap">
                <img src="${it.src}" alt="${it.title}" loading="lazy" />
              </div>
              <figcaption class="box-meta">
                <strong>${it.title}</strong>
                <span>${it.caption}</span>
              </figcaption>
            `;
            card.addEventListener("click", () => openLightbox(it.src, it.title, it.caption));
            grid.appendChild(card);
          });
          sec.appendChild(grid);
        }

        feedEl.appendChild(sec);
      });
  }

  renderFeed("all");

  document.querySelectorAll(".filter").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderFeed(btn.getAttribute("data-filter"));
    });
  });
})();
