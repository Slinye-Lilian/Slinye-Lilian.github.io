(function () {
  "use strict";

  const STORAGE_KEYS = {
    CUSTOM_WORKS: "skyline_studio_custom_works_v1",
    DIARY_EDITS: "skyline_studio_diary_edits_v1",
    LIKES: "skyline_studio_likes_v1"
  };

  const ICON_SVGS = {
    camera: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>',
    palette: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r="0.8" fill="currentColor"/><circle cx="17.5" cy="10.5" r="0.8" fill="currentColor"/><circle cx="8.5" cy="7.5" r="0.8" fill="currentColor"/><circle cx="6.5" cy="12.5" r="0.8" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.9 0 1.6-.7 1.6-1.6 0-.4-.2-.8-.4-1.1-.3-.3-.4-.7-.4-1.1 0-.9.7-1.6 1.6-1.6H16c3.3 0 6-2.7 6-6 0-4.9-4.5-8.6-10-8.6z"/></svg>'
  };

  const MAX_VISIBLE_WORKS = 5;
  const PAGES = ["about", "home", "virtual"];
  const baseData = window.SKYLINE_DATA;

  const state = {
    page: "about",
    collectionIndex: 0,
    homeWorkIndex: 0,
    virtualWorkIndex: 0,
    autoPlay: false,
    autoPlayTimer: null,
    activeModalWorkId: null,
    works: [],
    likes: {},
    diaryEdits: {}
  };

  const els = {
    navTabs: Array.from(document.querySelectorAll(".nav-tab")),
    navIndicator: document.getElementById("navIndicator"),
    pageViews: {
      about: document.getElementById("page-about"),
      home: document.getElementById("page-home"),
      virtual: document.getElementById("page-virtual")
    },
    aboutAvatar: document.getElementById("aboutAvatar"),
    aboutEyebrow: document.getElementById("aboutEyebrow"),
    aboutHeading: document.getElementById("aboutHeading"),
    aboutBio: document.getElementById("aboutBio"),
    disciplineBadges: document.getElementById("disciplineBadges"),
    browseWorksBtn: document.getElementById("browseWorksBtn"),
    aboutQuote: document.getElementById("aboutQuote"),
    homeBannerImage: document.getElementById("homeBannerImage"),
    homeBannerCaption: document.getElementById("homeBannerCaption"),
    homeOpenDetail: document.getElementById("homeOpenDetail"),
    homePrevWork: document.getElementById("homePrevWork"),
    homeNextWork: document.getElementById("homeNextWork"),
    prevDisciplineBtn: document.getElementById("prevDisciplineBtn"),
    nextDisciplineBtn: document.getElementById("nextDisciplineBtn"),
    disciplineLabel: document.getElementById("disciplineLabel"),
    thumbnailDock: document.getElementById("thumbnailDock"),
    virtualCardFan: document.getElementById("virtualCardFan"),
    virtualMetaTitle: document.getElementById("virtualMetaTitle"),
    virtualMetaSubtitle: document.getElementById("virtualMetaSubtitle"),
    virtualMetaOpen: document.getElementById("virtualMetaOpen"),
    virtualPrevCard: document.getElementById("virtualPrevCard"),
    virtualNextCard: document.getElementById("virtualNextCard"),
    virtualNoteBtn: document.getElementById("virtualNoteBtn"),
    virtualLikeBtn: document.getElementById("virtualLikeBtn"),
    virtualProfileBtn: document.getElementById("virtualProfileBtn"),
    ambientPlayBtn: document.getElementById("ambientPlayBtn"),
    addEntryTrigger: document.getElementById("addEntryTrigger"),
    detailModal: document.getElementById("detailModal"),
    closeDetailModal: document.getElementById("closeDetailModal"),
    modalImage: document.getElementById("modalImage"),
    modalCollection: document.getElementById("modalCollection"),
    modalDate: document.getElementById("modalDate"),
    modalTitle: document.getElementById("modalTitle"),
    modalMedium: document.getElementById("modalMedium"),
    modalDiaryInput: document.getElementById("modalDiaryInput"),
    modalLikeBtn: document.getElementById("modalLikeBtn"),
    modalLikeText: document.getElementById("modalLikeText"),
    saveDiaryBtn: document.getElementById("saveDiaryBtn"),
    addModal: document.getElementById("addModal"),
    closeAddModal: document.getElementById("closeAddModal"),
    cancelAddModal: document.getElementById("cancelAddModal"),
    addEntryForm: document.getElementById("addEntryForm"),
    entryTitle: document.getElementById("entryTitle"),
    entryCollection: document.getElementById("entryCollection"),
    entryDate: document.getElementById("entryDate"),
    entryMedium: document.getElementById("entryMedium"),
    entryImageFile: document.getElementById("entryImageFile"),
    entryDiary: document.getElementById("entryDiary")
  };

  function readStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }

  function sortWorksNewestFirst(list) {
    return [...list].sort((a, b) => {
      const timeA = a.createdAt || Date.parse(a.date) || 0;
      const timeB = b.createdAt || Date.parse(b.date) || 0;
      return timeB - timeA;
    });
  }

  function loadPersistedState() {
    state.likes = readStorage(STORAGE_KEYS.LIKES, {});
    state.diaryEdits = readStorage(STORAGE_KEYS.DIARY_EDITS, {});
    const customWorks = readStorage(STORAGE_KEYS.CUSTOM_WORKS, []);
    const merged = [...customWorks, ...baseData.works].map((item) => ({
      ...item,
      diary: state.diaryEdits[item.id] ?? item.diary
    }));
    state.works = sortWorksNewestFirst(merged);
  }

  function getFilteredHomeWorks() {
    const activeCollection = baseData.collections[state.collectionIndex];
    const pool = activeCollection === "ALL WORKS"
      ? state.works
      : state.works.filter((w) => w.collection === activeCollection);
    const source = pool.length > 0 ? pool : state.works;
    return source.slice(0, MAX_VISIBLE_WORKS);
  }

  function getVirtualWorks() {
    return state.works.slice(0, MAX_VISIBLE_WORKS);
  }

  function renderAbout() {
    const { profile } = baseData;
    els.aboutAvatar.src = profile.avatar;
    els.aboutEyebrow.textContent = profile.eyebrow;
    els.aboutHeading.textContent = profile.title;
    els.aboutBio.textContent = profile.bio;
    els.browseWorksBtn.textContent = profile.ctaLabel;
    els.aboutQuote.textContent = profile.footerQuote;

    els.disciplineBadges.innerHTML = "";
    profile.badges.forEach((badge) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "badge-circle";
      btn.title = badge.title;
      btn.setAttribute("aria-label", badge.title);
      if (badge.type === "icon" && ICON_SVGS[badge.icon]) {
        btn.innerHTML = ICON_SVGS[badge.icon];
      } else {
        btn.textContent = badge.label;
      }
      btn.addEventListener("click", () => {
        const idx = baseData.collections.indexOf(badge.filter);
        if (idx !== -1) {
          state.collectionIndex = idx;
          state.homeWorkIndex = 0;
        }
        setPage("home");
      });
      els.disciplineBadges.appendChild(btn);
    });
  }

  function renderHome() {
    const collectionName = baseData.collections[state.collectionIndex];
    const items = getFilteredHomeWorks();
    if (state.homeWorkIndex >= items.length) {
      state.homeWorkIndex = 0;
    }
    const current = items[state.homeWorkIndex];

    els.disciplineLabel.textContent = collectionName;
    els.homeBannerImage.src = current.image;
    els.homeBannerImage.alt = current.caption;
    els.homeBannerCaption.textContent = current.caption;

    els.thumbnailDock.innerHTML = "";
    items.forEach((work, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "thumb-btn" + (idx === state.homeWorkIndex ? " is-active" : "");
      btn.setAttribute("aria-label", `Select ${work.title}`);
      const img = document.createElement("img");
      img.src = work.image;
      img.alt = work.title;
      btn.appendChild(img);
      btn.addEventListener("click", () => {
        state.homeWorkIndex = idx;
        renderHome();
      });
      els.thumbnailDock.appendChild(btn);
    });
  }

  function computeCircularOffset(index, activeIndex, total) {
    let diff = index - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    if (Math.abs(diff) <= 2) return String(diff);
    return "hidden";
  }

  function renderVirtualSpace() {
    const visibleWorks = getVirtualWorks();
    const total = visibleWorks.length;
    if (total === 0) return;
    if (state.virtualWorkIndex >= total) {
      state.virtualWorkIndex = 0;
    }

    const existingKey = els.virtualCardFan.dataset.workIds || "";
    const nextKey = visibleWorks.map((w) => w.id).join("|");
    if (existingKey !== nextKey) {
      els.virtualCardFan.dataset.workIds = nextKey;
      els.virtualCardFan.innerHTML = "";
      visibleWorks.forEach((work, idx) => {
        const cardBtn = document.createElement("button");
        cardBtn.type = "button";
        cardBtn.className = "fan-card";
        cardBtn.setAttribute("aria-label", work.caption);
        const img = document.createElement("img");
        img.src = work.image;
        img.alt = work.title;
        cardBtn.appendChild(img);
        cardBtn.addEventListener("click", () => {
          if (state.virtualWorkIndex === idx) {
            openDetailModal(work.id);
          } else {
            state.virtualWorkIndex = idx;
            renderVirtualSpace();
          }
        });
        els.virtualCardFan.appendChild(cardBtn);
      });
    }

    const cards = els.virtualCardFan.querySelectorAll(".fan-card");
    cards.forEach((card, idx) => {
      const offset = computeCircularOffset(idx, state.virtualWorkIndex, total);
      card.setAttribute("data-offset", offset);
    });

    const active = visibleWorks[state.virtualWorkIndex];
    els.virtualMetaTitle.textContent = active.title;
    els.virtualMetaSubtitle.textContent = `${active.subtitle} · ${active.date}`;

    const isLiked = Boolean(state.likes[active.id]);
    els.virtualLikeBtn.classList.toggle("is-liked", isLiked);
    els.virtualLikeBtn.setAttribute("aria-pressed", String(isLiked));
  }

  function setPage(pageName) {
    if (!PAGES.includes(pageName)) return;
    state.page = pageName;

    const tabIndex = PAGES.indexOf(pageName);
    els.navIndicator.style.transform = `translateX(${tabIndex * 100}%)`;

    els.navTabs.forEach((tab) => {
      const active = tab.dataset.page === pageName;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-pressed", String(active));
    });

    PAGES.forEach((key) => {
      const section = els.pageViews[key];
      const active = key === pageName;
      section.hidden = !active;
      section.classList.toggle("is-active", active);
    });

    const showAmbient = pageName === "home" || pageName === "virtual";
    els.ambientPlayBtn.classList.toggle("is-hidden", !showAmbient);
    els.addEntryTrigger.classList.toggle("is-hidden", !showAmbient);
    if (!showAmbient && state.autoPlay) {
      toggleAutoPlay(false);
    }

    if (pageName === "home") renderHome();
    if (pageName === "virtual") renderVirtualSpace();

    if (window.location.hash !== `#${pageName}`) {
      history.replaceState(null, "", `#${pageName}`);
    }
  }

  function stepHomeWork(delta) {
    const items = getFilteredHomeWorks();
    state.homeWorkIndex = (state.homeWorkIndex + delta + items.length) % items.length;
    renderHome();
  }

  function stepCollection(delta) {
    const len = baseData.collections.length;
    state.collectionIndex = (state.collectionIndex + delta + len) % len;
    state.homeWorkIndex = 0;
    renderHome();
  }

  function stepVirtualCard(delta) {
    const len = getVirtualWorks().length;
    if (len === 0) return;
    state.virtualWorkIndex = (state.virtualWorkIndex + delta + len) % len;
    renderVirtualSpace();
  }

  function toggleAutoPlay(forceState) {
    const next = typeof forceState === "boolean" ? forceState : !state.autoPlay;
    state.autoPlay = next;
    els.ambientPlayBtn.classList.toggle("is-active", next);
    els.ambientPlayBtn.setAttribute("aria-pressed", String(next));

    if (state.autoPlayTimer) {
      clearInterval(state.autoPlayTimer);
      state.autoPlayTimer = null;
    }

    if (next) {
      state.autoPlayTimer = setInterval(() => {
        if (state.page === "home") stepHomeWork(1);
        else if (state.page === "virtual") stepVirtualCard(1);
      }, 3800);
    }
  }

  function toggleLike(workId) {
    state.likes[workId] = !state.likes[workId];
    writeStorage(STORAGE_KEYS.LIKES, state.likes);
    renderVirtualSpace();
    if (state.activeModalWorkId === workId) {
      syncModalLikeState(workId);
    }
  }

  function syncModalLikeState(workId) {
    const liked = Boolean(state.likes[workId]);
    els.modalLikeBtn.classList.toggle("is-liked", liked);
    els.modalLikeBtn.querySelector(".heart-glyph").textContent = liked ? "♥" : "♡";
    els.modalLikeText.textContent = liked ? "Favorited" : "Favorite";
  }

  function openDetailModal(workId) {
    const work = state.works.find((w) => w.id === workId);
    if (!work) return;
    state.activeModalWorkId = work.id;
    els.modalImage.src = work.image;
    els.modalImage.alt = work.title;
    els.modalCollection.textContent = work.collection;
    els.modalDate.textContent = work.date;
    els.modalTitle.textContent = work.title;
    els.modalMedium.textContent = work.medium;
    els.modalDiaryInput.value = work.diary || "";
    syncModalLikeState(work.id);
    els.detailModal.hidden = false;
  }

  function closeDetailModal() {
    els.detailModal.hidden = true;
    state.activeModalWorkId = null;
  }

  function openAddModal() {
    els.entryDate.value = new Date().toISOString().slice(0, 10);
    els.addModal.hidden = false;
  }

  function closeAddModal() {
    els.addModal.hidden = true;
    els.addEntryForm.reset();
  }

  function readFileAsDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  async function handleAddSubmit(event) {
    event.preventDefault();
    const title = els.entryTitle.value.trim();
    if (!title) return;

    const collection = els.entryCollection.value;
    const date = els.entryDate.value || new Date().toISOString().slice(0, 10);
    const medium = els.entryMedium.value.trim() || "Mixed Media / Studio Note";
    const diary = els.entryDiary.value.trim() || "记录今日的灵感与创作片段。";
    const file = els.entryImageFile.files && els.entryImageFile.files[0];

    let imageSrc = "assets/bg-sky.jpg";
    if (file) {
      imageSrc = await readFileAsDataUrl(file);
    }

    const now = Date.now();
    const newWork = {
      id: `custom-${now}`,
      createdAt: now,
      title,
      caption: `${title} — ${medium}`,
      subtitle: collection,
      collection,
      date,
      medium,
      image: imageSrc,
      diary
    };

    const existingCustom = readStorage(STORAGE_KEYS.CUSTOM_WORKS, []);
    existingCustom.unshift(newWork);
    writeStorage(STORAGE_KEYS.CUSTOM_WORKS, existingCustom);

    state.works = sortWorksNewestFirst([newWork, ...state.works]);
    els.virtualCardFan.dataset.workIds = "";

    const colIdx = baseData.collections.indexOf(collection);
    if (colIdx !== -1) state.collectionIndex = colIdx;
    state.homeWorkIndex = 0;
    state.virtualWorkIndex = 0;

    closeAddModal();
    setPage(state.page === "about" ? "home" : state.page);
  }

  function bindEvents() {
    els.navTabs.forEach((tab) => {
      tab.addEventListener("click", () => setPage(tab.dataset.page));
    });

    els.browseWorksBtn.addEventListener("click", () => setPage("home"));
    els.homePrevWork.addEventListener("click", () => stepHomeWork(-1));
    els.homeNextWork.addEventListener("click", () => stepHomeWork(1));
    els.prevDisciplineBtn.addEventListener("click", () => stepCollection(-1));
    els.nextDisciplineBtn.addEventListener("click", () => stepCollection(1));

    const openCurrentHomeWork = () => {
      const items = getFilteredHomeWorks();
      const current = items[state.homeWorkIndex];
      if (current) openDetailModal(current.id);
    };
    els.homeOpenDetail.addEventListener("click", openCurrentHomeWork);
    els.homeBannerImage.addEventListener("click", openCurrentHomeWork);

    els.virtualPrevCard.addEventListener("click", () => stepVirtualCard(-1));
    els.virtualNextCard.addEventListener("click", () => stepVirtualCard(1));
    els.virtualNoteBtn.addEventListener("click", () => {
      const active = getVirtualWorks()[state.virtualWorkIndex];
      if (active) openDetailModal(active.id);
    });
    els.virtualMetaOpen.addEventListener("click", () => {
      const active = getVirtualWorks()[state.virtualWorkIndex];
      if (active) openDetailModal(active.id);
    });
    els.virtualMetaOpen.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        const active = getVirtualWorks()[state.virtualWorkIndex];
        if (active) openDetailModal(active.id);
      }
    });
    els.virtualLikeBtn.addEventListener("click", () => {
      const active = getVirtualWorks()[state.virtualWorkIndex];
      if (active) toggleLike(active.id);
    });
    els.virtualProfileBtn.addEventListener("click", () => setPage("about"));

    els.ambientPlayBtn.addEventListener("click", () => toggleAutoPlay());
    els.addEntryTrigger.addEventListener("click", openAddModal);

    els.closeDetailModal.addEventListener("click", closeDetailModal);
    els.detailModal.addEventListener("click", (e) => {
      if (e.target === els.detailModal) closeDetailModal();
    });

    els.modalLikeBtn.addEventListener("click", () => {
      if (state.activeModalWorkId) toggleLike(state.activeModalWorkId);
    });

    els.saveDiaryBtn.addEventListener("click", () => {
      if (!state.activeModalWorkId) return;
      const updated = els.modalDiaryInput.value.trim();
      state.diaryEdits[state.activeModalWorkId] = updated;
      writeStorage(STORAGE_KEYS.DIARY_EDITS, state.diaryEdits);
      const target = state.works.find((w) => w.id === state.activeModalWorkId);
      if (target) target.diary = updated;
      els.saveDiaryBtn.textContent = "Saved ✓";
      setTimeout(() => {
        els.saveDiaryBtn.textContent = "Save Note";
      }, 1200);
    });

    els.closeAddModal.addEventListener("click", closeAddModal);
    els.cancelAddModal.addEventListener("click", closeAddModal);
    els.addModal.addEventListener("click", (e) => {
      if (e.target === els.addModal) closeAddModal();
    });
    els.addEntryForm.addEventListener("submit", handleAddSubmit);

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (!els.detailModal.hidden) closeDetailModal();
        if (!els.addModal.hidden) closeAddModal();
        return;
      }
      if (!els.detailModal.hidden || !els.addModal.hidden) return;
      if (e.key === "ArrowLeft") {
        if (state.page === "home") stepHomeWork(-1);
        if (state.page === "virtual") stepVirtualCard(-1);
      } else if (e.key === "ArrowRight") {
        if (state.page === "home") stepHomeWork(1);
        if (state.page === "virtual") stepVirtualCard(1);
      }
    });
  }

  function init() {
    loadPersistedState();
    renderAbout();
    renderHome();
    renderVirtualSpace();
    bindEvents();

    const hashPage = window.location.hash.replace("#", "");
    setPage(PAGES.includes(hashPage) ? hashPage : "about");
  }

  init();
})();
