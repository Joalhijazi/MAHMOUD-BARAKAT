(() => {
  document.documentElement.classList.add("js");
  const config = window.SITE_CONFIG || {};
  const setExternalDestination = (selector, destination) => {
    if (!destination) return;
    document.querySelectorAll(selector).forEach((link) => {
      link.href = destination;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    });
  };
  setExternalDestination(".broker-link", config.TRADING_BROKER_URL);
  setExternalDestination(".education-link", config.EDUCATIONAL_PLATFORM_URL);
  document.querySelectorAll("[data-contact]").forEach((link) => {
    const destination = config[link.dataset.contact];
    if (destination) {
      link.href = destination;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
  });

  document.getElementById("year").textContent = new Date().getFullYear();

  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  menuButton.addEventListener("click", () => {
    const open = menuButton.getAttribute("aria-expanded") !== "true";
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "إغلاق القائمة" : "فتح القائمة");
    nav.classList.toggle("is-open", open);
  });
  nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "فتح القائمة");
    nav.classList.remove("is-open");
  }));

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if ("IntersectionObserver" in window && !reduceMotion) {
    const observer = new IntersectionObserver((entries, instance) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          instance.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
    document.querySelectorAll(".reveal").forEach((element, index) => {
      element.style.transitionDelay = `${Math.min(index % 4, 3) * 65}ms`;
      observer.observe(element);
    });
  } else {
    document.querySelectorAll(".reveal").forEach((element) => element.classList.add("is-visible"));
  }

  const countNumber = (element, target) => {
    if (reduceMotion) { element.textContent = target.toLocaleString("en-US"); return; }
    const start = performance.now();
    const duration = 1500;
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      element.textContent = Math.floor(target * eased).toLocaleString("en-US");
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const statObserver = new IntersectionObserver((entries, instance) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const key = entry.target.dataset.countKey;
      const target = Number(entry.target.dataset.count || config.STATS?.[key] || 0);
      countNumber(entry.target, target);
      instance.unobserve(entry.target);
    });
  }, { threshold: 0.55 });
  const statKeys = ["students", "incomeAchievements", "trainers"];
  document.querySelectorAll(".stat-value").forEach((el, index) => {
    el.dataset.countKey = statKeys[index];
    const configured = Number(config.STATS?.[statKeys[index]]);
    if (configured) el.dataset.count = configured;
    statObserver.observe(el);
  });

  const dialog = document.querySelector(".video-dialog");
  const closeButton = document.querySelector(".dialog-close");
  const dialogTitle = document.getElementById("dialog-title");
  const placeholder = document.querySelector(".dialog-placeholder");
  const video = dialog.querySelector("video");
  const iframe = dialog.querySelector("iframe");
  const videoUrls = config.VIDEOS || {};

  const resetPlayer = () => {
    video.pause();
    video.removeAttribute("src");
    video.load();
    video.hidden = true;
    iframe.removeAttribute("src");
    iframe.hidden = true;
    placeholder.hidden = false;
  };
  document.querySelectorAll(".video-card").forEach((card) => card.addEventListener("click", () => {
    const source = videoUrls[card.dataset.video] || card.dataset.video;
    dialogTitle.textContent = card.dataset.title;
    resetPlayer();
    if (source && source !== card.dataset.video && !source.includes("_URL")) {
      placeholder.hidden = true;
      if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(source)) {
        video.src = source;
        video.hidden = false;
        video.play().catch(() => {});
      } else {
        iframe.src = source;
        iframe.hidden = false;
      }
    }
    dialog.showModal();
  }));
  closeButton.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener("close", resetPlayer);
})();
