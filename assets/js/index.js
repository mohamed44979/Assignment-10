// ^ Write your JavaScript code here


const navLinks = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll("section[id]");
const header = document.getElementById("header");

const headerHeight = header.offsetHeight;

window.addEventListener("scroll", () => {
  let currentSectionId = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - headerHeight - 20;
    const sectionHeight = section.offsetHeight;

    if (
      window.scrollY >= sectionTop &&
      window.scrollY < sectionTop + sectionHeight
    ) {
      currentSectionId = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("text-primary");
    link.classList.add("text-slate-600", "dark:text-slate-300");

    if (link.getAttribute("href") === `#${currentSectionId}`) {
      link.classList.add("text-primary");
      link.classList.remove("text-slate-600", "dark:text-slate-300");
    }
  });
});






const html = document.documentElement;
const btn = document.getElementById("theme-toggle-button");
btn.addEventListener("click", () => {
  html.classList.toggle("dark");
});
const filters = document.querySelectorAll(".portfolio-filter");
const items = document.querySelectorAll(".portfolio-item");

filters.forEach(btn => {
  btn.addEventListener("click", () => {

    filters.forEach(b => {
      b.classList.remove("active");
      b.setAttribute("aria-pressed", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-pressed", "true");

    const filter = btn.dataset.filter;

    items.forEach(item => {
      const category = item.dataset.category;

      if (filter === "all" || category.includes(filter)) {
        item.style.display = "block";
      } else {
        item.style.display = "none";
      }
    });

  });
});




const track = document.getElementById("testimonials-carousel");
const cards = document.querySelectorAll(".testimonial-card");
const nextBtn = document.getElementById("next-testimonial");
const prevBtn = document.getElementById("prev-testimonial");
const indicators = document.querySelectorAll(".carousel-indicator");

let currentIndex = 0;

function getCardWidth() {
  const style = window.getComputedStyle(cards[0]);
  const marginRight = parseInt(style.marginRight) || 16; 
  return cards[0].offsetWidth + marginRight;
}

function updateCarousel() {
  const width = getCardWidth();
  track.style.transform = `translateX(${currentIndex * width}px)`;

  indicators.forEach((ind, idx) => {
    if (idx === currentIndex) {
      ind.classList.add("bg-accent");
      ind.setAttribute("aria-selected", "true");
    } else {
      ind.classList.remove("bg-accent");
      ind.setAttribute("aria-selected", "false");
    }
  });
}
nextBtn.addEventListener("click", () => {
  if (currentIndex < cards.length - 3) {
    currentIndex++;
    updateCarousel();
  }
});
prevBtn.addEventListener("click", () => {
  if (currentIndex > 0) {
    currentIndex--;
    updateCarousel();
  }
});

indicators.forEach(ind => {
  ind.addEventListener("click", () => {
    const index = parseInt(ind.dataset.index);
    currentIndex = index;
    updateCarousel();
  });
});








const settingsToggle = document.getElementById("settings-toggle");
const settingsSidebar = document.getElementById("settings-sidebar");
const closeSettings = document.getElementById("close-settings");
const fontOptions = document.querySelectorAll(".font-option");
const resetBtn = document.getElementById("reset-settings");
const themeColorsGrid = document.getElementById("theme-colors-grid");

settingsToggle.addEventListener("click", () => {
  settingsSidebar.classList.toggle("translate-x-full");
});

closeSettings.addEventListener("click", () => {
  settingsSidebar.classList.add("translate-x-full");
});

fontOptions.forEach(option => {
  option.addEventListener("click", () => {
    fontOptions.forEach(opt => {
      opt.classList.remove("active");
      opt.setAttribute("aria-checked", "false");
    });

    option.classList.add("active");
    option.setAttribute("aria-checked", "true");

    const font = option.dataset.font;
    switch(font) {
      case "alexandria":
        document.body.style.fontFamily = "Alexandria, sans-serif";
        break;
      case "tajawal":
        document.body.style.fontFamily = "Tajawal, sans-serif";
        break;
      case "cairo":
        document.body.style.fontFamily = "Cairo, sans-serif";
        break;
    }
  });
});








const scrollToTopBtn = document.getElementById("scroll-to-top");

window.addEventListener("scroll", () => {
  if (window.scrollY > 400) {
    scrollToTopBtn.classList.remove("opacity-0", "invisible");
    scrollToTopBtn.classList.add("opacity-100", "visible");
  } else {
    scrollToTopBtn.classList.add("opacity-0", "invisible");
    scrollToTopBtn.classList.remove("opacity-100", "visible");
  }
});

scrollToTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});
