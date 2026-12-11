// Responsive navigation
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav nav");
if (menuButton && nav) {
  menuButton.addEventListener("click", () => nav.classList.toggle("open"));
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => nav.classList.remove("open")));
}

// Scroll reveal animations
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

// Team profile popups
const teamLightbox = document.getElementById("team-lightbox");
if (teamLightbox) {
  const enlargedImage = document.getElementById("team-lightbox-img");
  const closeTeamLightbox = () => {
    teamLightbox.classList.remove("open");
    teamLightbox.setAttribute("aria-hidden", "true");
  };
  document.querySelectorAll(".person > img").forEach(image => image.addEventListener("click", event => {
    event.stopPropagation();
    enlargedImage.src = image.src;
    enlargedImage.alt = image.alt;
    teamLightbox.classList.add("open");
    teamLightbox.setAttribute("aria-hidden", "false");
  }));
  teamLightbox.querySelector(".lightbox-close").addEventListener("click", closeTeamLightbox);
  teamLightbox.addEventListener("click", event => { if (event.target === teamLightbox) closeTeamLightbox(); });
}

const profileModal = document.getElementById("profile-modal");
if (profileModal) {
  const close = profileModal.querySelector(".modal-close");
  document.querySelectorAll(".person").forEach(card => {
    const open = () => {
      document.getElementById("modal-photo").src = card.dataset.photo;
      document.getElementById("modal-name").textContent = card.dataset.name;
      document.getElementById("modal-role").textContent = card.dataset.role;
      document.getElementById("modal-bio").textContent = card.dataset.bio;
      profileModal.classList.add("open");
      profileModal.setAttribute("aria-hidden", "false");
    };
    card.addEventListener("click", open);
    card.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
  });
  const closeModal = () => { profileModal.classList.remove("open"); profileModal.setAttribute("aria-hidden", "true"); };
  close.addEventListener("click", closeModal);
  profileModal.addEventListener("click", e => { if (e.target === profileModal) closeModal(); });
}

// Gallery lightbox + locally selected photo previews
const lightbox = document.getElementById("lightbox");
if (lightbox) {
  const lightboxImg = document.getElementById("lightbox-img");
  const closeLightbox = () => { lightbox.classList.remove("open"); lightbox.setAttribute("aria-hidden", "true"); };
  let tiles = [];
  let current = 0;
  const refreshTiles = () => tiles = [...document.querySelectorAll(".gallery-tile")];
  const show = index => {
    refreshTiles();
    current = (index + tiles.length) % tiles.length;
    lightboxImg.src = tiles[current].dataset.src;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  };
  refreshTiles();
  tiles.forEach((tile, i) => tile.addEventListener("click", () => show(i)));
  lightbox.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
  lightbox.querySelector(".lightbox-prev").addEventListener("click", () => show(current - 1));
  lightbox.querySelector(".lightbox-next").addEventListener("click", () => show(current + 1));
  lightbox.addEventListener("click", e => { if (e.target === lightbox) closeLightbox(); });
  const upload = document.getElementById("photo-upload");
  if (upload) upload.addEventListener("change", e => {
    [...e.target.files].filter(file => file.type.startsWith("image/")).forEach(file => {
      const url = URL.createObjectURL(file);
      const tile = document.createElement("button");
      tile.className = "gallery-tile reveal visible";
      tile.dataset.src = url;
      tile.innerHTML = `<img alt=""><span></span>`;
      tile.querySelector("img").src = url;
      tile.querySelector("span").textContent = file.name;
      tile.addEventListener("click", () => show([...document.querySelectorAll(".gallery-tile")].indexOf(tile)));
      document.getElementById("gallery-grid").prepend(tile);
    });
    upload.value = "";
  });
}

// Escape key closes popups
document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    document.querySelectorAll(".modal.open, .lightbox.open").forEach(el => el.classList.remove("open"));
  }
});
