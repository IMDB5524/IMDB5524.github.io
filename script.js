/* ============================================================
   Imam Muhammad Bukharey — Portfolio interactive features
   STEM Final Project

   This file has 4 features. Each one uses at least one FUNCTION
   and at least one CONDITIONAL (if/else) or LOOP (for / forEach).

     1. PHOTO SLIDER    – next/prev buttons, dots, swipe, arrow keys, autoplay
     2. PROJECT FILTER  – buttons that show/hide project cards by category
     3. DARK MODE       – toggle that remembers the visitor's choice
     4. MOBILE MENU     – hamburger menu for small screens
   ============================================================ */


/* ============================================================
   1. PHOTO SLIDER
   ============================================================ */

// Data for every slide: image file, title and short description.
const photos = [
  { src: "images/conference-podium.jpg", title: "Presenting at IEEE ETIC-2026",
    text: "At the podium of the Engineering, Technology & Innovation Conference, Pacific States University, December 2026." },
  { src: "images/etic-delegates.jpg", title: "Three Papers, One Conference",
    text: "With fellow delegates at ETIC-2026, where I was recognized as co-author of three research papers." },
  { src: "images/etic-chief-guest.jpg", title: "Meeting the Chief Guest",
    text: "With the conference chief guest at the ETIC-2026 welcome banner in Los Angeles." },
  { src: "images/california-coast.jpg", title: "California Sunshine",
    text: "A sunny afternoon by the ocean. Recharging between classes." },
  { src: "images/los-angeles-night.jpg", title: "Los Angeles Nights",
    text: "Exploring the city's street art. LA has been home for almost five years." },
  { src: "images/winter-trip.jpg", title: "Winter Adventure",
    text: "Snow, pine trees and fresh mountain air on a winter road trip." },
  { src: "images/business-suit.jpg", title: "Business Ready",
    text: "Business Statistics student with marketing experience and a data-driven mindset." },
  { src: "images/professional.jpg", title: "Always Learning",
    text: "Combining marketing, statistics and web development to solve real problems." }
];

const slidesBox    = document.getElementById("slides");
const dotsBox      = document.getElementById("dots");
const captionTitle = document.getElementById("caption-title");
const captionText  = document.getElementById("caption-text");
const counter      = document.getElementById("slide-counter");
const playBtn      = document.getElementById("play-btn");
const slider       = document.getElementById("slider");

let currentIndex = 0;     // which slide is showing
let autoPlayTimer = null; // holds the setInterval id
let isPlaying = true;

// Build the slides and dots with a LOOP so adding a photo only needs a new line in the array.
function buildSlider() {
  for (let i = 0; i < photos.length; i++) {
    const slide = document.createElement("div");
    slide.className = "slide";
    slide.innerHTML =
      `<img class="blur-bg" src="${photos[i].src}" alt="" aria-hidden="true">` +
      `<img class="photo" src="${photos[i].src}" alt="${photos[i].title}" ${i > 0 ? 'loading="lazy"' : ""}>`;
    slidesBox.appendChild(slide);

    const dot = document.createElement("button");
    dot.className = "dot";
    dot.setAttribute("aria-label", "Go to photo " + (i + 1));
    dot.addEventListener("click", function () {
      showSlide(i);
      restartAutoPlay();
    });
    dotsBox.appendChild(dot);
  }
}

// Show one slide. CONDITIONALS wrap the index around at both ends.
function showSlide(index) {
  if (index >= photos.length) {
    index = 0;                       // past the last photo -> back to the first
  } else if (index < 0) {
    index = photos.length - 1;       // before the first photo -> jump to the last
  }
  currentIndex = index;

  slidesBox.style.transform = `translateX(-${currentIndex * 100}%)`;
  captionTitle.textContent = photos[currentIndex].title;
  captionText.textContent  = photos[currentIndex].text;
  counter.textContent = `${currentIndex + 1} / ${photos.length}`;

  // LOOP over the dots and highlight only the active one.
  const dots = dotsBox.querySelectorAll(".dot");
  dots.forEach(function (dot, i) {
    if (i === currentIndex) {
      dot.classList.add("active");
    } else {
      dot.classList.remove("active");
    }
  });
}

function nextSlide() { showSlide(currentIndex + 1); }
function prevSlide() { showSlide(currentIndex - 1); }

// Autoplay: move to the next photo every 5 seconds.
function startAutoPlay() {
  stopAutoPlay();
  autoPlayTimer = setInterval(nextSlide, 5000);
}
function stopAutoPlay() {
  if (autoPlayTimer !== null) {
    clearInterval(autoPlayTimer);
    autoPlayTimer = null;
  }
}
// When the visitor clicks a control, reset the 5-second timer (only if autoplay is on).
function restartAutoPlay() {
  if (isPlaying) startAutoPlay();
}

// Pause / Play button
function togglePlay() {
  isPlaying = !isPlaying;
  if (isPlaying) {
    startAutoPlay();
    playBtn.textContent = "⏸ Pause";
  } else {
    stopAutoPlay();
    playBtn.textContent = "▶ Play";
  }
}

document.getElementById("next-btn").addEventListener("click", function () { nextSlide(); restartAutoPlay(); });
document.getElementById("prev-btn").addEventListener("click", function () { prevSlide(); restartAutoPlay(); });
playBtn.addEventListener("click", togglePlay);

// Keyboard arrows (after clicking or tabbing into the slider)
slider.addEventListener("keydown", function (event) {
  if (event.key === "ArrowRight") { nextSlide(); restartAutoPlay(); }
  else if (event.key === "ArrowLeft") { prevSlide(); restartAutoPlay(); }
});

// Swipe on phones: compare where the finger started and ended.
let touchStartX = 0;
slider.addEventListener("touchstart", function (event) {
  touchStartX = event.touches[0].clientX;
}, { passive: true });
slider.addEventListener("touchend", function (event) {
  const distance = event.changedTouches[0].clientX - touchStartX;
  if (distance < -50) {          // swiped left
    nextSlide(); restartAutoPlay();
  } else if (distance > 50) {    // swiped right
    prevSlide(); restartAutoPlay();
  }
});

buildSlider();
showSlide(0);
startAutoPlay();


/* ============================================================
   2. PROJECT FILTER
   ============================================================ */
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards  = document.querySelectorAll(".project-card");
const filterStatus  = document.getElementById("filter-status");

// Show only the cards whose data-category matches the chosen filter.
function filterProjects(category) {
  let shown = 0;

  // LOOP through every project card
  projectCards.forEach(function (card) {
    // CONDITIONAL: show the card if "all" is chosen or the category matches
    if (category === "all" || card.dataset.category === category) {
      card.classList.remove("hidden");
      shown++;
    } else {
      card.classList.add("hidden");
    }
  });

  // LOOP through the buttons to highlight the active one
  filterButtons.forEach(function (btn) {
    btn.classList.toggle("active", btn.dataset.filter === category);
  });

  // CONDITIONAL: grammar for 1 vs. many projects
  const word = shown === 1 ? "project" : "projects";
  filterStatus.textContent = `Showing ${shown} ${word}`;
}

filterButtons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    filterProjects(btn.dataset.filter);
  });
});
filterProjects("all");


/* ============================================================
   3. DARK MODE TOGGLE
   ============================================================ */
const themeToggle = document.getElementById("theme-toggle");

function applyTheme(theme) {
  if (theme === "dark") {
    document.body.classList.add("dark");
    themeToggle.textContent = "☀️";
    themeToggle.setAttribute("aria-label", "Switch to light mode");
  } else {
    document.body.classList.remove("dark");
    themeToggle.textContent = "🌙";
    themeToggle.setAttribute("aria-label", "Switch to dark mode");
  }
}

function toggleTheme() {
  const newTheme = document.body.classList.contains("dark") ? "light" : "dark";
  applyTheme(newTheme);
  try { localStorage.setItem("theme", newTheme); } catch (e) { /* storage blocked: ignore */ }
}

// On load, use the saved choice if there is one.
let savedTheme = null;
try { savedTheme = localStorage.getItem("theme"); } catch (e) { savedTheme = null; }
applyTheme(savedTheme === "dark" ? "dark" : "light");
themeToggle.addEventListener("click", toggleTheme);


/* ============================================================
   4. MOBILE MENU
   ============================================================ */
const menuToggle = document.getElementById("menu-toggle");
const navMenu    = document.getElementById("nav-menu");

function toggleMenu() {
  const isOpen = navMenu.classList.toggle("open");
  menuToggle.textContent = isOpen ? "✕" : "☰";
  menuToggle.setAttribute("aria-expanded", isOpen);
}
menuToggle.addEventListener("click", toggleMenu);

// Close the menu after a link is tapped (bug found while testing on a phone).
navMenu.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    if (navMenu.classList.contains("open")) toggleMenu();
  });
});

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();
