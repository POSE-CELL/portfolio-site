const languageButton = document.querySelector(".language-toggle");
const languageLabels = [...languageButton.querySelectorAll("span")];
const translatedElements = [...document.querySelectorAll("[data-zh][data-en]")];
const pageTitles = {
  zh: document.body.dataset.titleZh,
  en: document.body.dataset.titleEn,
};

let language = "zh";

function setLanguage(nextLanguage) {
  language = nextLanguage;
  document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
  document.title = pageTitles[language] || document.title;

  translatedElements.forEach((element) => {
    element.textContent = element.dataset[language];
  });

  languageLabels[0].classList.toggle("active", language === "zh");
  languageLabels[1].classList.toggle("active", language === "en");
}

languageButton.addEventListener("click", () => {
  setLanguage(language === "zh" ? "en" : "zh");
});

const portfolioVideos = [...document.querySelectorAll(".portfolio-video")];

if (portfolioVideos.length) {
  const videoObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.play().catch(() => {});
        } else {
          entry.target.pause();
        }
      });
    },
    { threshold: 0.35 },
  );

  portfolioVideos.forEach((video) => videoObserver.observe(video));
}

const usesLocalVideoFallback = ["127.0.0.1", "localhost"].includes(window.location.hostname);

if (usesLocalVideoFallback) {
  const localVideoUrls = new Set();

  const prepareSeekableVideo = async (video) => {
    if (video.dataset.seekableState) return;

    const source = video.querySelector("source");
    const sourcePath = source?.getAttribute("src") || video.getAttribute("src");

    if (!sourcePath || sourcePath.startsWith("blob:")) return;

    video.dataset.seekableState = "loading";

    try {
      const response = await fetch(new URL(sourcePath, window.location.href));
      if (!response.ok) throw new Error(`Video request failed: ${response.status}`);

      const blobUrl = URL.createObjectURL(await response.blob());
      const resumeTime = video.currentTime;
      const shouldResume = !video.paused;

      localVideoUrls.add(blobUrl);
      video.src = blobUrl;
      video.load();

      await new Promise((resolve) => {
        if (video.readyState >= 1) {
          resolve();
          return;
        }

        video.addEventListener("loadedmetadata", resolve, { once: true });
        video.addEventListener("error", resolve, { once: true });
      });

      if (Number.isFinite(resumeTime) && resumeTime > 0 && video.duration) {
        video.currentTime = Math.min(resumeTime, video.duration);
      }

      if (shouldResume) video.play().catch(() => {});
      video.dataset.seekableState = "ready";
    } catch {
      video.dataset.seekableState = "error";
    }
  };

  const seekableVideoObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);
        prepareSeekableVideo(entry.target);
      });
    },
    { rootMargin: "900px 0px", threshold: 0 },
  );

  document.querySelectorAll("video[controls]").forEach((video) => {
    seekableVideoObserver.observe(video);
  });

  window.addEventListener("beforeunload", () => {
    localVideoUrls.forEach((url) => URL.revokeObjectURL(url));
  });
}

let progressTrack = document.querySelector(".scroll-progress");

if (!progressTrack) {
  progressTrack = document.createElement("div");
  progressTrack.className = "scroll-progress";
  progressTrack.setAttribute("aria-hidden", "true");
  progressTrack.innerHTML = "<span></span>";
  document.body.prepend(progressTrack);
}

const progressBar = progressTrack.querySelector("span");
const siteHeader = document.querySelector(".site-header");
const motionHero = document.querySelector(".hero, .case-hero");
const caseHero = document.querySelector(".case-hero");
const caseLocalNav = document.querySelector(".case-local-nav");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (progressBar) {
  const updateScrollProgress = () => {
    const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
    progressBar.style.transform = `scaleX(${Math.min(Math.max(progress, 0), 1)})`;
    siteHeader?.classList.toggle("is-scrolled", window.scrollY > 24);

    if (motionHero && !reduceMotion) {
      const heroProgress = Math.min(Math.max(window.scrollY / Math.max(motionHero.offsetHeight, 1), 0), 1);
      motionHero.style.setProperty("--hero-scale", (1 + heroProgress * 0.045).toFixed(4));
      motionHero.style.setProperty("--hero-shift", `${(heroProgress * 30).toFixed(1)}px`);
      motionHero.style.setProperty("--hero-opacity", (1 - heroProgress * 0.5).toFixed(3));
    }

    if (caseLocalNav && caseHero) {
      caseLocalNav.classList.toggle("is-visible", window.scrollY > caseHero.offsetHeight * 0.5);
    }
  };

  updateScrollProgress();
  window.addEventListener("scroll", updateScrollProgress, { passive: true });
  window.addEventListener("resize", updateScrollProgress);
}

const navigationLinks = [...document.querySelectorAll('nav a[href^="#"]')];
const navigationSections = navigationLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

if (navigationLinks.length && navigationSections.length) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      const visibleEntry = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

      if (!visibleEntry) return;

      navigationLinks.forEach((link) => {
        link.classList.toggle("is-active", link.getAttribute("href") === `#${visibleEntry.target.id}`);
      });
    },
    { rootMargin: "-25% 0px -60%", threshold: [0, 0.1, 0.3] },
  );

  navigationSections.forEach((section) => sectionObserver.observe(section));
}

const caseLocalLinks = [...document.querySelectorAll('.case-local-links a[href^="#"]')];
const caseLocalSections = caseLocalLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

if (caseLocalLinks.length && caseLocalSections.length) {
  const caseSectionObserver = new IntersectionObserver(
    (entries) => {
      const visibleEntry = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

      if (!visibleEntry) return;

      caseLocalLinks.forEach((link) => {
        link.classList.toggle(
          "is-active",
          link.getAttribute("href") === `#${visibleEntry.target.id}`,
        );
      });
    },
    { rootMargin: "-28% 0px -58%", threshold: [0, 0.1, 0.3] },
  );

  caseLocalSections.forEach((section) => caseSectionObserver.observe(section));
}

const videoCategoryRoots = [...document.querySelectorAll("[data-video-categories]")];

videoCategoryRoots.forEach((root) => {
  const tabs = [...root.querySelectorAll('[role="tab"]')];
  const panels = [...root.querySelectorAll('[role="tabpanel"]')];

  const activateTab = (nextTab) => {
    tabs.forEach((tab) => {
      const isActive = tab === nextTab;
      tab.setAttribute("aria-selected", String(isActive));
      tab.tabIndex = isActive ? 0 : -1;
    });

    panels.forEach((panel) => {
      const isActive = panel.id === nextTab.getAttribute("aria-controls");
      panel.hidden = !isActive;

      panel.querySelectorAll("video").forEach((video) => {
        if (!isActive) {
          video.pause();
          return;
        }

        const rect = video.getBoundingClientRect();
        if (
          video.classList.contains("portfolio-video") &&
          rect.top < window.innerHeight &&
          rect.bottom > 0
        ) {
          video.play().catch(() => {});
        }
      });
    });
  };

  tabs.forEach((tab, index) => {
    tab.tabIndex = tab.getAttribute("aria-selected") === "true" ? 0 : -1;
    tab.addEventListener("click", () => activateTab(tab));
    tab.addEventListener("keydown", (event) => {
      if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
      event.preventDefault();

      let nextIndex = index;
      if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
      if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
      if (event.key === "Home") nextIndex = 0;
      if (event.key === "End") nextIndex = tabs.length - 1;

      activateTab(tabs[nextIndex]);
      tabs[nextIndex].focus();
    });
  });
});

const revealElements = [
  ...document.querySelectorAll(
    ".section-heading, .project-case, .ai-video-study, .practice-feature, .practice-feature-info, .about-grid, .experience-item, .ai-workflow, .contact-grid, .case-intro, .case-chapter-heading, .case-gallery, .case-outro",
  ),
];

if (!reduceMotion && revealElements.length) {
  revealElements.forEach((element) => element.classList.add("reveal-target"));

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -8%", threshold: 0.08 },
  );

  revealElements.forEach((element) => revealObserver.observe(element));
}
