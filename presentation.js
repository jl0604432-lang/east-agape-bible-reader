(() => {
  "use strict";
  const $ = id => document.getElementById(id);
  let initialized = false;

  function initPresentation() {
    if (initialized) return;
    const overlay = $("versePresentation");
    const openButton = $("slidesBtn");
    const closeButton = $("slidesClose");
    const prevButton = $("slidePrev");
    const nextButton = $("slideNext");
    const reference = $("slideReference");
    const verseText = $("slideVerse");
    const counter = $("slideCounter");
    const picker = $("slidesPicker");
    const stage = $("slidesStage");
    const list = $("slidesVerseList");
    const selectAllButton = $("slidesSelectAll");
    const clearAllButton = $("slidesClearAll");
    const applyButton = $("slidesApply");
    const pickerCloseButton = $("slidesPickerClose");
    const cancelButton = $("slidesCancel");
    const selectedCount = $("slidesSelectedCount");

    if (!overlay || !openButton || !closeButton || !prevButton || !nextButton ||
        !reference || !verseText || !counter || !picker || !stage || !list ||
        !selectAllButton || !clearAllButton || !applyButton) return;

    initialized = true;
    let chapterVerses = [];
    let verses = [];
    let index = 0;
    let previousFocus = null;
    let selectedNumbers = new Set();

    function bookName() {
      return (window.currentBook && window.currentBook.name) ||
        ($("bookSelect")?.selectedOptions?.[0]?.textContent || "").trim();
    }
    function chapterNumber() {
      return Number($("chapterSelect")?.value || window.currentChapter || 1);
    }
    function render() {
      const verse = verses[index];
      if (!verse) return;
      reference.textContent = `${bookName()} ${chapterNumber()} : ${verse.number}`;
      verseText.textContent = verse.text;
      counter.textContent = `الآية ${index + 1} من ${verses.length}`;
      counter.setAttribute("aria-label", `الآية ${index + 1} من ${verses.length}. اضغط لاختيار الآيات`);
      prevButton.disabled = index === 0;
      nextButton.disabled = index === verses.length - 1;
    }
    function showPicker() {
      stage.hidden = true;
      stage.style.display = "none";
      picker.hidden = false;
      picker.style.display = "flex";
    }
    function showStage() {
      picker.hidden = true;
      picker.style.display = "none";
      stage.hidden = false;
      stage.style.display = "flex";
    }
    function close() {
      overlay.hidden = true;
      overlay.style.display = "none";
      document.body.style.overflow = "";
      if (previousFocus && previousFocus.focus) previousFocus.focus();
    }
    function getChapter() {
      const chapterNo = chapterNumber();
      const data = window.currentData;
      const chapter = data?.chapters?.find(item => Number(item.chapter) === chapterNo);
      if (!chapter || !Array.isArray(chapter.verses) || !chapter.verses.length) {
        alert("لم يكتمل تحميل الإصحاح بعد. اختر السفر والإصحاح وانتظر ظهور الآيات، ثم حاول مرة أخرى.");
        return null;
      }
      return chapter.verses;
    }
    function openPresentation() {
      const loadedVerses = getChapter();
      if (!loadedVerses) return;
      chapterVerses = loadedVerses;
      verses = [...chapterVerses];
      selectedNumbers = new Set(chapterVerses.map(v => Number(v.number)));
      index = 0;
      previousFocus = document.activeElement;
      render();
      overlay.hidden = false;
      overlay.style.display = "flex";
      document.body.style.overflow = "hidden";
      showStage();
      closeButton.focus();
      if (overlay.requestFullscreen) overlay.requestFullscreen().catch(() => {});
    }
    function updateSelectedCount() {
      const count = list.querySelectorAll(".slides-thumb.is-selected").length;
      selectedCount.textContent = `تم اختيار ${count} من ${chapterVerses.length} آية`;
      applyButton.disabled = count === 0;
    }
    function buildThumbnails() {
      list.replaceChildren();
      chapterVerses.forEach(v => {
        const card = document.createElement("button");
        card.type = "button";
        card.className = "slides-thumb";
        card.dataset.verse = String(v.number);
        card.setAttribute("aria-pressed", selectedNumbers.has(Number(v.number)) ? "true" : "false");
        if (selectedNumbers.has(Number(v.number))) card.classList.add("is-selected");

        const number = document.createElement("span");
        number.className = "slides-thumb-number";
        number.textContent = `آية ${v.number}`;
        const excerpt = document.createElement("span");
        excerpt.className = "slides-thumb-text";
        excerpt.textContent = v.text;
        const mark = document.createElement("span");
        mark.className = "slides-thumb-mark";
        mark.textContent = selectedNumbers.has(Number(v.number)) ? "✓" : "+";
        card.append(number, excerpt, mark);
        card.addEventListener("click", () => {
          const n = Number(card.dataset.verse);
          if (selectedNumbers.has(n)) selectedNumbers.delete(n);
          else selectedNumbers.add(n);
          const chosen = selectedNumbers.has(n);
          card.classList.toggle("is-selected", chosen);
          card.setAttribute("aria-pressed", chosen ? "true" : "false");
          mark.textContent = chosen ? "✓" : "+";
          updateSelectedCount();
        });
        list.append(card);
      });
      updateSelectedCount();
    }
    function openPicker() {
      // Always show every verse from the current chapter. Preserve the active selection.
      buildThumbnails();
      $("slidesPickerReference").textContent =
        `${bookName()} ${chapterNumber()} — اضغط على مصغرات الآيات لتحديدها أو إلغاء تحديدها.`;
      showPicker();
    }
    function applySelection() {
      const chosen = chapterVerses.filter(v => selectedNumbers.has(Number(v.number)));
      if (!chosen.length) return;
      const currentNumber = Number(verses[index]?.number);
      verses = chosen;
      const keptIndex = verses.findIndex(v => Number(v.number) === currentNumber);
      index = keptIndex >= 0 ? keptIndex : 0;
      render();
      showStage();
    }
    function exitPresentation() {
      if (document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
      close();
    }

    openButton.addEventListener("click", openPresentation);
    closeButton.addEventListener("click", exitPresentation);
    counter.addEventListener("click", openPicker);
    pickerCloseButton?.addEventListener("click", showStage);
    cancelButton?.addEventListener("click", showStage);
    selectAllButton.addEventListener("click", () => {
      selectedNumbers = new Set(chapterVerses.map(v => Number(v.number)));
      buildThumbnails();
    });
    clearAllButton.addEventListener("click", () => {
      selectedNumbers.clear();
      buildThumbnails();
    });
    applyButton.addEventListener("click", applySelection);
    prevButton.addEventListener("click", () => { if (index > 0) { index--; render(); } });
    nextButton.addEventListener("click", () => { if (index < verses.length - 1) { index++; render(); } });

    document.addEventListener("keydown", event => {
      if (overlay.hidden) return;
      if (event.key === "Escape") {
        if (!picker.hidden) { showStage(); event.preventDefault(); }
        else exitPresentation();
        return;
      }
      if (!picker.hidden) return;
      if (["ArrowRight", "ArrowDown", "PageDown", " "].includes(event.key)) {
        event.preventDefault();
        if (index < verses.length - 1) { index++; render(); }
      } else if (["ArrowLeft", "ArrowUp", "PageUp", "Backspace"].includes(event.key)) {
        event.preventDefault();
        if (index > 0) { index--; render(); }
      }
    });

    document.addEventListener("fullscreenchange", () => {
      if (!document.fullscreenElement && !overlay.hidden) {
        if (!picker.hidden) showStage();
        close();
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initPresentation, { once: true });
  } else {
    initPresentation();
  }
})();
