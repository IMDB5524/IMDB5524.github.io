# Imam Muhammad Bukharey: Personal Portfolio

STEM Final Project: Build and Publish a Personal Portfolio Website
Pacific States University

**Live site:** https://imdb5524.github.io/
**Résumé:** [Imam_Muhammad_Bukharey_Resume.pdf](Imam_Muhammad_Bukharey_Resume.pdf)

## Files

| File | Purpose |
|---|---|
| `index.html` | Page content: Home, About, Gallery, Research, Projects, Contact |
| `style.css` | Design, dark-mode colors, mobile layout (media queries) |
| `script.js` | **All interactive features (my own code)** |
| `images/` | Photos for the slider and profile |
| `certificates/` | ETIC-2026 co-author certificates (PDF + preview images) |

## Interactive features (in `script.js`)

1. **Photo slider:** Next/Previous buttons, dots, swipe on phones, arrow keys, 5-second autoplay with Pause/Play.
   - Functions: `buildSlider()`, `showSlide()`, `nextSlide()`, `prevSlide()`, `togglePlay()`
   - Loop: `for` loop builds one slide and one dot per photo; `forEach` highlights the active dot
   - Conditional: `if / else if` in `showSlide()` wraps from the last photo back to the first
2. **Project filter:** All / Web Apps / Research buttons.
   - Function: `filterProjects(category)`
   - Loop: `forEach` over every project card
   - Conditional: `if (category === "all" || card.dataset.category === category)` shows or hides each card
3. **Dark-mode toggle:** `applyTheme()` and `toggleTheme()`, `if/else`, saved in `localStorage`
4. **Mobile menu:** `toggleMenu()` opens or closes the ☰ menu on small screens

### What happens when a visitor clicks "›" (Next)
1. The click listener calls `nextSlide()`, which calls `showSlide(currentIndex + 1)`.
2. `showSlide()` checks: if the index is past the last photo, it resets to 0.
3. It moves the slide strip with `translateX(-index * 100%)`, updates the caption and counter,
   and loops through the dots to highlight the right one.
4. `restartAutoPlay()` resets the 5-second timer so the photo doesn't change right away.

## Testing notes
- **Issue:** on a phone, the ☰ menu stayed open over the page after tapping a link.
  **Fix:** added a loop that gives each menu link a click listener that closes the menu.
- **Issue:** after clicking Next, autoplay sometimes jumped again a second later.
  **Fix:** `restartAutoPlay()` clears and restarts the timer on every manual click.
