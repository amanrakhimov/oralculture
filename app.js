let map;
let markerCluster;
let markerById = new Map();
let activeCategories = new Set(categories);
let searchQuery = "";
let currentLocations = [...locations];
let toastTimer;
let selectedLocationId = null;
let favoriteIds = loadFavorites();

const categoryMeta = {
  "тарихи ғимарат": { color: "#8f5f2e", icon: "🏛" },
  "музейлер": { color: "#2f7468", icon: "◆" },
  "қонақ үйлер": { color: "#9b5f8f", icon: "▣" },
  "шіркеулер": { color: "#5f6fa8", icon: "✦" },
  "театрлар": { color: "#b24f3f", icon: "◈" },
  "зираттар": { color: "#59605b", icon: "•" },
  "оқу орындары": { color: "#c19133", icon: "✎" }
};

const categoryImages = {
  "тарихи ғимарат": "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=900&q=80",
  "музейлер": "https://images.unsplash.com/photo-1565060169194-19fabf63012d?auto=format&fit=crop&w=900&q=80",
  "қонақ үйлер": "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80",
  "шіркеулер": "https://images.unsplash.com/photo-1519491050282-cf00c82424b4?auto=format&fit=crop&w=900&q=80",
  "театрлар": "https://images.unsplash.com/photo-1507924538820-ede94a04019d?auto=format&fit=crop&w=900&q=80",
  "зираттар": "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",
  "оқу орындары": "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=900&q=80"
};

const elements = {};

function loadFavorites() {
  try {
    const savedIds = JSON.parse(localStorage.getItem("oral-map-favorites") || "[]");
    return new Set(Array.isArray(savedIds) ? savedIds : []);
  } catch {
    localStorage.removeItem("oral-map-favorites");
    return new Set();
  }
}

document.addEventListener("DOMContentLoaded", () => {
  cacheElements();
  initializeMap();
  renderFilters();
  renderStats(locations);
  createMarkers(locations);
  renderLocationList(locations);
  updateCounts(locations.length);
  bindEvents();
  restoreTheme();

  window.setTimeout(() => {
    elements.loader.classList.add("is-hidden");
    showToast("51 нысан картаға қосылды");
  }, 850);
});

function cacheElements() {
  elements.loader = document.getElementById("loader");
  elements.toast = document.getElementById("toast");
  elements.searchInput = document.getElementById("searchInput");
  elements.categoryFilters = document.getElementById("categoryFilters");
  elements.locationList = document.getElementById("locationList");
  elements.resultCount = document.getElementById("resultCount");
  elements.visibleCount = document.getElementById("visibleCount");
  elements.statsGrid = document.getElementById("statsGrid");
  elements.themeToggle = document.getElementById("themeToggle");
  elements.sidebarToggle = document.getElementById("sidebarToggle");
  elements.sidebar = document.getElementById("sidebar");
  elements.resetFilters = document.getElementById("resetFilters");
  elements.detailsModal = document.getElementById("detailsModal");
  elements.modalClose = document.getElementById("modalClose");
  elements.modalImage = document.getElementById("modalImage");
  elements.modalCategory = document.getElementById("modalCategory");
  elements.modalFavorite = document.getElementById("modalFavorite");
  elements.modalTitle = document.getElementById("modalTitle");
  elements.modalCoordinates = document.getElementById("modalCoordinates");
  elements.modalCoordinateSource = document.getElementById("modalCoordinateSource");
  elements.modalDescription = document.getElementById("modalDescription");
  elements.modalSource = document.getElementById("modalSource");
  elements.modalFlyTo = document.getElementById("modalFlyTo");
  elements.modalRoute = document.getElementById("modalRoute");
  elements.photoViewer = document.getElementById("photoViewer");
  elements.photoViewerClose = document.getElementById("photoViewerClose");
  elements.photoViewerImage = document.getElementById("photoViewerImage");
  elements.photoViewerCaption = document.getElementById("photoViewerCaption");
}

function initializeMap() {
  const center = [51.2267, 51.3858];
  map = L.map("map", {
    center,
    zoom: 14,
    minZoom: 11,
    fullscreenControl: true,
    fullscreenControlOptions: {
      position: "topleft",
      title: "Толық экран",
      titleCancel: "Толық экраннан шығу"
    }
  });

  const baseLayers = {
    "OpenStreetMap": L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: "&copy; OpenStreetMap contributors"
    }),
    "Спутник": L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", {
      maxZoom: 19,
      attribution: "Tiles &copy; Esri"
    }),
    "Жарық": L.tileLayer("https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png", {
      maxZoom: 20,
      attribution: "&copy; OpenStreetMap contributors &copy; CARTO"
    }),
    "Қара": L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
      maxZoom: 20,
      attribution: "&copy; OpenStreetMap contributors &copy; CARTO"
    }),
    "Топографиялық": L.tileLayer("https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png", {
      maxZoom: 17,
      attribution: "&copy; OpenTopoMap contributors"
    })
  };

  baseLayers.OpenStreetMap.addTo(map);

  L.control.layers(baseLayers, null, {
    position: "topright",
    collapsed: true
  }).addTo(map);

  const miniTiles = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: ""
  });

  new L.Control.MiniMap(miniTiles, {
    toggleDisplay: true,
    minimized: false,
    position: "bottomright",
    width: 150,
    height: 110,
    zoomLevelOffset: -5
  }).addTo(map);

  L.control.scale({
    metric: true,
    imperial: false,
    position: "bottomleft"
  }).addTo(map);

  addLegend();
  Object.values(baseLayers).forEach((layer) => {
    layer.on("load", () => map.invalidateSize());
  });
}

function createMarkers(items) {
  if (markerCluster) {
    markerCluster.clearLayers();
    map.removeLayer(markerCluster);
  }

  markerById = new Map();
  markerCluster = L.markerClusterGroup({
    showCoverageOnHover: false,
    spiderfyOnMaxZoom: true,
    maxClusterRadius: 46
  });

  items.forEach((location) => {
    const marker = L.marker([location.lat, location.lng], {
      icon: createLocationIcon(location.category),
      title: location.name
    }).bindPopup(createPopupContent(location));

    marker.on("click", () => setActiveCard(location.id));
    markerById.set(location.id, marker);
    markerCluster.addLayer(marker);
  });

  map.addLayer(markerCluster);

  if (items.length > 0) {
    const bounds = L.latLngBounds(items.map((item) => [item.lat, item.lng]));
    map.fitBounds(bounds, { padding: [42, 42], maxZoom: 14 });
  }
}

function createLocationIcon(category) {
  const meta = categoryMeta[category] || categoryMeta["тарихи ғимарат"];
  return L.divIcon({
    className: "",
    html: `<div class="custom-marker" style="--marker-color: ${meta.color}"><span>${meta.icon}</span></div>`,
    iconSize: [34, 34],
    iconAnchor: [17, 34],
    popupAnchor: [0, -31]
  });
}

function createPopupContent(location) {
  const description = location.description || "Бұл нысан Орал қаласының тарихи және мәдени мұрасының маңызды бөлігі ретінде картаға енгізілді.";
  const image = getLocationImage(location);
  return `
    <article class="map-popup">
      <img class="popup-image js-photo-open" src="${image}" alt="${escapeHtml(location.name)}" loading="lazy" onclick="openPhotoViewer(${location.id})" onerror="this.src='${categoryImages[location.category] || categoryImages["тарихи ғимарат"]}'">
      <h3>${escapeHtml(location.name)}</h3>
      <p><strong>Координаттары:</strong> ${location.lat.toFixed(4)}, ${location.lng.toFixed(4)}</p>
      <p>${escapeHtml(description)}</p>
      <div class="popup-actions">
        <button class="popup-btn" type="button" onclick="openDetailsModal(${location.id})">Толығырақ</button>
        <button class="popup-btn popup-btn--secondary" type="button" onclick="openRoute(${location.id})">Маршрут</button>
      </div>
      <button class="favorite-inline ${isFavorite(location.id) ? "is-favorite" : ""}" type="button" onclick="toggleFavorite(${location.id})">
        ${getFavoriteLabel(location.id)}
      </button>
    </article>
  `;
}

function filterLocations() {
  currentLocations = locations.filter((location) => {
    const matchesCategory = activeCategories.has(location.category);
    const matchesSearch = normalize(location.name).includes(normalize(searchQuery));
    return matchesCategory && matchesSearch;
  });

  createMarkers(currentLocations);
  renderLocationList(currentLocations);
  renderStats(currentLocations);
  updateCounts(currentLocations.length);

  if (currentLocations.length === 0) {
    showToast("Сәйкес нысан табылмады");
  }
}

function searchLocations(value = elements.searchInput.value) {
  searchQuery = value.trim();
  filterLocations();
}

function flyToLocation(id) {
  const location = locations.find((item) => item.id === id);
  const marker = markerById.get(id);

  if (!location) return;

  if (!activeCategories.has(location.category) || !normalize(location.name).includes(normalize(searchQuery))) {
    activeCategories.add(location.category);
    syncFilterInputs();
    searchQuery = "";
    elements.searchInput.value = "";
    filterLocations();
  }

  map.flyTo([location.lat, location.lng], 17, { duration: 1.15 });
  setActiveCard(id);

  window.setTimeout(() => {
    const visibleMarker = markerById.get(id) || marker;
    if (visibleMarker) {
      markerCluster.zoomToShowLayer(visibleMarker, () => visibleMarker.openPopup());
    }
  }, 450);

  if (window.matchMedia("(max-width: 980px)").matches) {
    elements.sidebar.classList.remove("is-open");
  }
}

function toggleTheme() {
  const isDark = document.body.classList.toggle("dark");
  localStorage.setItem("oral-map-theme", isDark ? "dark" : "light");
  elements.themeToggle.querySelector(".theme-icon").textContent = isDark ? "☀" : "☾";
  showToast(isDark ? "Қараңғы режим қосылды" : "Жарық режим қосылды");
}

function renderFilters() {
  elements.categoryFilters.innerHTML = categories.map((category) => {
    const meta = categoryMeta[category];
    return `
      <label class="filter-chip">
        <input type="checkbox" value="${category}" checked>
        <span style="color: ${meta.color}">${meta.icon}</span>
        ${category}
      </label>
    `;
  }).join("");
}

function renderStats(items) {
  const total = items.length;
  const cards = [
    { label: "барлық нысан", value: total },
    { label: "таңдаулы", value: items.filter((item) => isFavorite(item.id)).length },
    ...categories.map((category) => ({
      label: category,
      value: items.filter((item) => item.category === category).length
    }))
  ];

  elements.statsGrid.innerHTML = cards.map((card) => `
    <div class="stat-card">
      <strong>${card.value}</strong>
      <span>${card.label}</span>
    </div>
  `).join("");
}

function renderLocationList(items) {
  elements.locationList.innerHTML = items.map((location, index) => `
    <article class="location-card" data-id="${location.id}" tabindex="0" style="animation-delay: ${Math.min(index * 18, 420)}ms">
      <img class="location-card__image js-photo-open" src="${getLocationImage(location)}" alt="${escapeHtml(location.name)}" loading="lazy" data-action="photo" onerror="this.src='${categoryImages[location.category] || categoryImages["тарихи ғимарат"]}'">
      <div class="location-card__content">
        <div class="location-card__top">
          <span class="category-badge">${location.category}</span>
          <button class="favorite-btn ${isFavorite(location.id) ? "is-favorite" : ""}" type="button" data-action="favorite" aria-label="Таңдаулыға қосу">
            ${isFavorite(location.id) ? "★" : "☆"}
          </button>
        </div>
        <h3>${escapeHtml(location.name)}</h3>
        <p>${location.lat.toFixed(4)}, ${location.lng.toFixed(4)}</p>
        <div class="location-card__actions">
          <button class="mini-btn" type="button" data-action="details">Толығырақ</button>
          <button class="mini-btn" type="button" data-action="route">Маршрут</button>
        </div>
      </div>
    </article>
  `).join("");
}

function bindEvents() {
  elements.searchInput.addEventListener("input", (event) => searchLocations(event.target.value));

  elements.categoryFilters.addEventListener("change", (event) => {
    if (event.target.matches("input[type='checkbox']")) {
      activeCategories = new Set(
        [...elements.categoryFilters.querySelectorAll("input:checked")].map((input) => input.value)
      );
      filterLocations();
    }
  });

  elements.locationList.addEventListener("click", (event) => {
    const card = event.target.closest(".location-card");
    if (!card) return;

    const id = Number(card.dataset.id);
    const action = event.target.closest("[data-action]")?.dataset.action;

    if (action === "favorite") {
      toggleFavorite(id);
      return;
    }

    if (action === "photo") {
      openPhotoViewer(id);
      return;
    }

    if (action === "details") {
      openDetailsModal(id);
      return;
    }

    if (action === "route") {
      openRoute(id);
      return;
    }

    flyToLocation(id);
  });

  elements.locationList.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && event.target.classList.contains("location-card")) {
      flyToLocation(Number(event.target.dataset.id));
    }
  });

  elements.resetFilters.addEventListener("click", () => {
    activeCategories = new Set(categories);
    searchQuery = "";
    elements.searchInput.value = "";
    syncFilterInputs();
    filterLocations();
    showToast("Сүзгілер тазартылды");
  });

  elements.themeToggle.addEventListener("click", toggleTheme);
  elements.sidebarToggle.addEventListener("click", () => elements.sidebar.classList.toggle("is-open"));
  elements.modalClose.addEventListener("click", closeDetailsModal);
  elements.detailsModal.addEventListener("click", (event) => {
    if (event.target.matches("[data-close-modal]")) closeDetailsModal();
  });
  elements.modalFavorite.addEventListener("click", () => {
    if (selectedLocationId) toggleFavorite(selectedLocationId);
  });
  elements.modalRoute.addEventListener("click", () => {
    if (selectedLocationId) openRoute(selectedLocationId);
  });
  elements.modalImage.addEventListener("click", () => {
    if (selectedLocationId) openPhotoViewer(selectedLocationId);
  });
  elements.modalFlyTo.addEventListener("click", () => {
    if (selectedLocationId) {
      closeDetailsModal();
      flyToLocation(selectedLocationId);
    }
  });
  elements.photoViewerClose.addEventListener("click", closePhotoViewer);
  elements.photoViewer.addEventListener("click", (event) => {
    if (event.target === elements.photoViewer) closePhotoViewer();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      elements.sidebar.classList.remove("is-open");
      closePhotoViewer();
      closeDetailsModal();
    }
  });
}

function openDetailsModal(id) {
  const location = locations.find((item) => item.id === id);
  if (!location) return;

  selectedLocationId = id;
  elements.modalImage.src = getLocationImage(location);
  elements.modalImage.alt = location.name;
  elements.modalCategory.textContent = location.category;
  elements.modalTitle.textContent = location.name;
  elements.modalCoordinates.textContent = `${location.lat.toFixed(4)}, ${location.lng.toFixed(4)}`;
  if (location.coordinateSourceUrl) {
    elements.modalCoordinateSource.href = location.coordinateSourceUrl;
    elements.modalCoordinateSource.textContent = `Координат дереккөзі: ${location.coordinateSourceLabel || "ашық дереккөз"}`;
    elements.modalCoordinateSource.hidden = false;
  } else {
    elements.modalCoordinateSource.hidden = true;
  }
  elements.modalDescription.textContent = location.description || "Бұл нысан Орал қаласының тарихи және мәдени мұрасының маңызды бөлігі ретінде картаға енгізілді.";
  elements.modalSource.href = location.sourceUrl || getRouteUrl(location);
  elements.modalSource.textContent = `Фото дереккөзі: ${location.sourceLabel || "ашық дереккөз"}`;
  updateModalFavorite();

  elements.detailsModal.classList.add("is-open");
  elements.detailsModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeDetailsModal() {
  elements.detailsModal.classList.remove("is-open");
  elements.detailsModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

function openPhotoViewer(id) {
  const location = locations.find((item) => item.id === id);
  if (!location) return;

  elements.photoViewerImage.src = getLocationImage(location);
  elements.photoViewerImage.alt = location.name;
  elements.photoViewerCaption.textContent = location.name;
  elements.photoViewer.classList.add("is-open");
  elements.photoViewer.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closePhotoViewer() {
  elements.photoViewer.classList.remove("is-open");
  elements.photoViewer.setAttribute("aria-hidden", "true");
  elements.photoViewerImage.src = "";
}

function openRoute(id) {
  const location = locations.find((item) => item.id === id);
  if (!location) return;

  window.open(getRouteUrl(location), "_blank", "noopener,noreferrer");
  showToast("Маршрут Google Maps-та ашылды");
}

function toggleFavorite(id) {
  const location = locations.find((item) => item.id === id);
  if (!location) return;

  if (favoriteIds.has(id)) {
    favoriteIds.delete(id);
    showToast("Таңдаулыдан алынды");
  } else {
    favoriteIds.add(id);
    showToast("Таңдаулыға қосылды");
  }

  localStorage.setItem("oral-map-favorites", JSON.stringify([...favoriteIds]));
  renderLocationList(currentLocations);
  renderStats(currentLocations);
  setActiveCard(id);
  refreshPopupContent();
  updateModalFavorite();
}

function isFavorite(id) {
  return favoriteIds.has(id);
}

function updateModalFavorite() {
  if (!selectedLocationId) return;
  elements.modalFavorite.textContent = isFavorite(selectedLocationId) ? "★ Таңдаулы" : "☆ Таңдаулы";
  elements.modalFavorite.classList.toggle("is-favorite", isFavorite(selectedLocationId));
}

function refreshPopupContent() {
  locations.forEach((location) => {
    const marker = markerById.get(location.id);
    if (marker) marker.setPopupContent(createPopupContent(location));
  });
}

function getFavoriteLabel(id) {
  return isFavorite(id) ? "★ Таңдаулыда" : "☆ Таңдаулыға қосу";
}

function getLocationImage(location) {
  return location.image || categoryImages[location.category] || categoryImages["тарихи ғимарат"];
}

function getRouteUrl(location) {
  const destination = `${location.lat},${location.lng}`;
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`;
}

function addLegend() {
  const legend = L.control({ position: "bottomleft" });
  legend.onAdd = () => {
    const div = L.DomUtil.create("div", "legend");
    div.innerHTML = `
      <strong>Санаттар</strong>
      ${categories.map((category) => `
        <div class="legend__row">
          <span class="legend__dot" style="background: ${categoryMeta[category].color}"></span>
          ${category}
        </div>
      `).join("")}
    `;
    L.DomEvent.disableClickPropagation(div);
    return div;
  };
  legend.addTo(map);
}

function updateCounts(count) {
  elements.resultCount.textContent = count;
  elements.visibleCount.textContent = count;
}

function setActiveCard(id) {
  elements.locationList.querySelectorAll(".location-card").forEach((card) => {
    card.classList.toggle("is-active", Number(card.dataset.id) === id);
    if (Number(card.dataset.id) === id) {
      card.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  });
}

function syncFilterInputs() {
  elements.categoryFilters.querySelectorAll("input[type='checkbox']").forEach((input) => {
    input.checked = activeCategories.has(input.value);
  });
}

function restoreTheme() {
  const savedTheme = localStorage.getItem("oral-map-theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const shouldUseDark = savedTheme ? savedTheme === "dark" : prefersDark;
  document.body.classList.toggle("dark", shouldUseDark);
  elements.themeToggle.querySelector(".theme-icon").textContent = shouldUseDark ? "☀" : "☾";
}

function showToast(message) {
  window.clearTimeout(toastTimer);
  elements.toast.textContent = message;
  elements.toast.classList.add("is-visible");
  toastTimer = window.setTimeout(() => {
    elements.toast.classList.remove("is-visible");
  }, 2600);
}

function normalize(value) {
  return value.toLocaleLowerCase("kk-KZ").trim();
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

window.flyToLocation = flyToLocation;
window.initializeMap = initializeMap;
window.createMarkers = createMarkers;
window.filterLocations = filterLocations;
window.searchLocations = searchLocations;
window.toggleTheme = toggleTheme;
window.openDetailsModal = openDetailsModal;
window.openRoute = openRoute;
window.toggleFavorite = toggleFavorite;
window.openPhotoViewer = openPhotoViewer;
