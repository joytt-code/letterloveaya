/**
 * Logique du site. Les textes viennent tous de content.js (SITE_CONTENT).
 * Ce fichier ne devrait normalement pas avoir besoin d'être modifié
 * pour personnaliser le contenu — voir content.js pour ça.
 */
(() => {
  "use strict";

  const C = window.SITE_CONTENT;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const staggerStep = reducedMotion ? 0 : 90;

  // ------------------------------------------------------------
  // Utilitaires
  // ------------------------------------------------------------
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const el = (tag, cls) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    return node;
  };

  function revealInOrder(nodes, baseDelay = staggerStep) {
    nodes.forEach((node, i) => {
      if (!node) return;
      window.setTimeout(() => node.classList.add("is-visible"), i * baseDelay);
    });
  }

  function loadPhoto(container, imgEl, photo) {
    if (!photo || !photo.src) {
      container.remove();
      return;
    }
    imgEl.decoding = "async";
    imgEl.loading = "lazy";
    imgEl.alt = photo.alt || "";
    imgEl.addEventListener("load", () => imgEl.classList.add("is-loaded"));
    imgEl.addEventListener("error", () => container.classList.add("is-placeholder"));
    imgEl.src = photo.src;
  }

  // ------------------------------------------------------------
  // Cœurs flottants légers
  // ------------------------------------------------------------
  const heartLayer = $("#heartLayer");
  function spawnHearts(count = 6) {
    if (reducedMotion) return;
    for (let i = 0; i < count; i++) {
      window.setTimeout(() => {
        const h = el("span", "floating-heart");
        h.textContent = "♥";
        h.style.left = `${8 + Math.random() * 84}%`;
        h.style.fontSize = `${10 + Math.random() * 10}px`;
        h.style.animationDuration = `${2200 + Math.random() * 900}ms`;
        h.addEventListener("animationend", () => h.remove());
        heartLayer.appendChild(h);
      }, i * 140);
    }
  }

  // Grand final : les cœurs se créent un par un jusqu'à saturer tout
  // l'écran, puis s'effacent tous ensemble avant que le message final
  // n'apparaisse.
  function floodHearts(onDone) {
    if (reducedMotion) {
      onDone();
      return;
    }

    const container = el("div", "heart-flood");
    heartLayer.appendChild(container);

    const count = 46;
    const nodes = [];

    for (let i = 0; i < count; i++) {
      const h = el("span", "flood-heart");
      h.textContent = "♥";
      h.style.left = `${Math.random() * 96}%`;
      h.style.top = `${Math.random() * 96}%`;
      h.style.fontSize = `${14 + Math.random() * 26}px`;
      h.style.setProperty("--flood-opacity", (0.5 + Math.random() * 0.4).toFixed(2));
      container.appendChild(h);
      nodes.push(h);
    }

    // apparition progressive, cœur par cœur, jusqu'à saturer l'écran
    nodes.forEach((h, i) => {
      window.setTimeout(() => h.classList.add("is-in"), i * 28);
    });

    const appearDuration = count * 28 + 550;
    const holdDuration = 750;
    const leaveDuration = 650;

    // un temps plein écran, puis tout s'efface ensemble
    window.setTimeout(() => {
      nodes.forEach((h) => h.classList.remove("is-in"));
      window.setTimeout(() => {
        container.remove();
        onDone();
      }, leaveDuration);
    }, appearDuration + holdDuration);
  }

  // ------------------------------------------------------------
  // Musique
  // ------------------------------------------------------------
  const audio = $("#bgAudio");
  const musicToggle = $("#musicToggle");
  let musicReady = false;

  if (C.music && C.music.src) {
    audio.addEventListener(
      "canplaythrough",
      () => {
        musicReady = true;
        musicToggle.hidden = false;
        requestAnimationFrame(() => musicToggle.classList.add("is-visible"));
      },
      { once: true }
    );
    audio.addEventListener("error", () => {
      // Pas de fichier audio fourni : le bouton reste caché, silencieusement.
    });
    audio.src = C.music.src;
    audio.load();
  }

  musicToggle.setAttribute("aria-label", C.ui.musicPlayLabel);
  musicToggle.addEventListener("click", () => {
    if (!musicReady) return;
    if (audio.paused) {
      audio.play().catch(() => {});
      musicToggle.classList.add("is-playing");
      musicToggle.setAttribute("aria-label", C.ui.musicPauseLabel);
    } else {
      audio.pause();
      musicToggle.classList.remove("is-playing");
      musicToggle.setAttribute("aria-label", C.ui.musicPlayLabel);
    }
  });

  // ------------------------------------------------------------
  // Gestion des écrans
  // ------------------------------------------------------------
  const screens = {
    landing: $('[data-screen="landing"]'),
    intro: $('[data-screen="intro"]'),
    letter: $('[data-screen="letter"]'),
    ending: $('[data-screen="ending"]'),
  };
  const backButton = $("#backButton");

  let current = "landing";
  screens.landing.classList.add("is-active");

  function goTo(name) {
    if (name === current) return;
    const from = screens[current];
    const to = screens[name];

    from.classList.add("is-leaving");
    from.classList.remove("is-active");
    from.setAttribute("aria-hidden", "true");

    window.setTimeout(() => from.classList.remove("is-leaving"), 420);

    to.classList.add("is-active");
    to.setAttribute("aria-hidden", "false");

    current = name;
    backButton.hidden = !(name === "letter" && letterIndex > 0);
    backButton.classList.toggle("is-visible", !backButton.hidden);

    if (name === "letter") renderLetterPage(letterIndex);
    if (name === "ending") renderEnding();
  }

  // ------------------------------------------------------------
  // Écran 1 — accueil
  // ------------------------------------------------------------
  $("#landingTitle").textContent = C.landing.title;
  $("#openButton").textContent = C.landing.openLabel;

  $("#openButton").addEventListener("click", () => {
    spawnHearts(4);
    goTo("intro");
    startIntro();
  });

  // ------------------------------------------------------------
  // Écran 2 — introduction
  // ------------------------------------------------------------
  const introLine1 = $("#introLine1");
  const introLine2 = $("#introLine2");
  const introContinue = $("#introContinue");

  introLine1.textContent = C.intro.line1;
  introLine2.textContent = C.intro.line2;
  introContinue.textContent = C.intro.continueLabel;

  let introStarted = false;
  function startIntro() {
    if (introStarted) return;
    introStarted = true;
    introLine1.classList.add("is-visible");
    const revealRest = () => {
      introLine2.classList.add("is-visible");
      introContinue.classList.add("is-visible");
    };
    const t = window.setTimeout(revealRest, 1400);
    // un tap sur l'écran peut accélérer la révélation
    screens.intro.addEventListener(
      "click",
      (e) => {
        if (e.target === introContinue) return;
        window.clearTimeout(t);
        revealRest();
      },
      { once: true }
    );
  }

  introContinue.addEventListener("click", () => {
    letterIndex = 0;
    goTo("letter");
  });

  // ------------------------------------------------------------
  // Écran 3 — la lettre
  // ------------------------------------------------------------
  const letterPageEl = $("#letterPage");
  const letterContinue = $("#letterContinue");
  const progressBar = $("#progressBar");
  const letterCounter = $("#letterCounter");
  const pages = C.letterPages || [];
  let letterIndex = 0;

  function renderLetterPage(index) {
    const page = pages[index];
    letterPageEl.innerHTML = "";
    letterPageEl.scrollTop = 0;

    const toReveal = [];

    const mark = el("div", "letter__mark");
    letterPageEl.appendChild(mark);
    toReveal.push(mark);

    (page.paragraphs || []).forEach((text) => {
      const p = el("p", "letter__paragraph");
      p.textContent = text;
      letterPageEl.appendChild(p);
      toReveal.push(p);
    });

    if (page.photo) {
      const wrap = el("div", "letter__photo");
      const img = el("img");
      wrap.appendChild(img);
      letterPageEl.appendChild(wrap);
      toReveal.push(wrap);
      loadPhoto(wrap, img, page.photo);
    }

    if (page.surprise) {
      const s = page.surprise;
      const wrap = el("div", "letter__surprise");

      const prompt = el("p", "letter__surprise-prompt");
      prompt.textContent = s.prompt;
      wrap.appendChild(prompt);

      const openBtn = el("button", "letter__surprise-open");
      openBtn.type = "button";
      openBtn.textContent = s.buttonLabel || "ouvrir ♡";
      wrap.appendChild(openBtn);

      const content = el("div", "letter__surprise-content");
      content.hidden = true;

      if (s.type === "photo" && s.photo) {
        const photoWrap = el("div", "letter__photo");
        const img = el("img");
        photoWrap.appendChild(img);
        content.appendChild(photoWrap);
        loadPhoto(photoWrap, img, s.photo);
      } else if (s.type === "text" && s.text) {
        const p = el("p", "letter__paragraph");
        p.textContent = s.text;
        content.appendChild(p);
      }
      wrap.appendChild(content);

      openBtn.addEventListener("click", () => {
        content.hidden = false;
        requestAnimationFrame(() => {
          content.querySelectorAll(".letter__photo, .letter__paragraph").forEach((n) =>
            n.classList.add("is-visible")
          );
        });
        openBtn.remove();
        spawnHearts(3);
      });

      letterPageEl.appendChild(wrap);
      toReveal.push(wrap);
    }

    if (page.heart) {
      const wrap = el("div", "letter__heart-wrap");
      const btn = el("button", "letter__heart is-pulsing");
      btn.type = "button";
      btn.textContent = "♥";
      btn.setAttribute("aria-label", "révéler une pensée");
      const text = el("p", "letter__heart-text");
      text.textContent = page.heart.text;

      btn.addEventListener("click", () => {
        text.classList.add("is-visible");
        btn.classList.remove("is-pulsing");
        btn.style.opacity = "1";
      });

      wrap.appendChild(btn);
      wrap.appendChild(text);
      letterPageEl.appendChild(wrap);
      toReveal.push(wrap);
    }

    revealInOrder(toReveal);

    letterContinue.textContent = C.ui.continueLabel;
    progressBar.style.width = `${((index + 1) / pages.length) * 100}%`;
    letterCounter.textContent = `${index + 1} / ${pages.length}`;

    backButton.hidden = index === 0;
    backButton.classList.toggle("is-visible", index !== 0);
  }

  letterContinue.addEventListener("click", () => {
    if (letterIndex < pages.length - 1) {
      letterIndex += 1;
      renderLetterPage(letterIndex);
    } else {
      goTo("ending");
    }
  });

  backButton.addEventListener("click", () => {
    if (current === "letter" && letterIndex > 0) {
      letterIndex -= 1;
      renderLetterPage(letterIndex);
    }
  });

  // swipe horizontal, léger, en complément du bouton
  let touchStartX = null;
  screens.letter.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].clientX;
    },
    { passive: true }
  );
  screens.letter.addEventListener(
    "touchend",
    (e) => {
      if (touchStartX === null) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      touchStartX = null;
      const threshold = 60;
      if (dx < -threshold) letterContinue.click();
      else if (dx > threshold && letterIndex > 0) backButton.click();
    },
    { passive: true }
  );

  // ------------------------------------------------------------
  // Écran final
  // ------------------------------------------------------------
  let endingRendered = false;
  function renderEnding() {
    if (!endingRendered) {
      endingRendered = true;

      const thanksEl = $("#endingThanks");
      const birthdayEl = $("#endingBirthday");
      const finalEl = $("#endingFinal");
      const photoContainer = $("#endingPhoto");

      thanksEl.textContent = C.ending.thanks;
      birthdayEl.textContent = C.ending.birthday || "";
      finalEl.textContent = C.ending.final;

      let photoImg = null;
      if (C.ending.photo && C.ending.photo.src) {
        photoImg = el("img");
        photoContainer.appendChild(photoImg);
      } else {
        photoContainer.remove();
      }

      const d1 = reducedMotion ? 0 : 250;
      const d2 = reducedMotion ? 0 : 1500;
      const d3 = reducedMotion ? 0 : 3000;

      window.setTimeout(() => thanksEl.classList.add("is-visible"), d1);
      if (C.ending.birthday) {
        window.setTimeout(() => birthdayEl.classList.add("is-visible"), d2);
      } else {
        birthdayEl.remove();
      }

      window.setTimeout(() => {
        floodHearts(() => {
          finalEl.classList.add("is-visible");
          if (photoImg) {
            window.setTimeout(() => {
              photoContainer.classList.add("is-visible");
              loadPhoto(photoContainer, photoImg, C.ending.photo);
            }, 500);
          }
        });
      }, d3);
    }

    backButton.hidden = true;
    backButton.classList.remove("is-visible");
  }
})();
