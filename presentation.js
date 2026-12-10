(() => {
  const $ = id => document.getElementById(id);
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
  const startButton = $("slidesStart");
  if (!overlay || !openButton || !picker || !stage || !list) return;

  let chapterVerses = [];
  let verses = [];
  let index = 0;
  let previousFocus = null;

  function bookName() {
    return (window.currentBook && window.currentBook.name) ||
      (document.querySelector("#bookSelect option:checked") || {}).textContent || "";
  }
  function chapterNumber() {
    return window.currentChapter || Number($("chapterSelect")?.value || 1);
  }
  function render() {
    const verse = verses[index];
    if (!verse) return;
    reference.textContent = `${bookName()} ${chapterNumber()} : ${verse.number}`;
    verseText.textContent = verse.text;
    counter.textContent = `الآية ${index + 1} من ${verses.length}`;
    prevButton.disabled = index === 0;
    nextButton.disabled = index === verses.length - 1;
  }
  function showPicker() {
    picker.hidden = false;
    stage.hidden = true;
  }
  function showStage() {
    picker.hidden = true;
    stage.hidden = false;
  }
  function close() {
    overlay.hidden = true;
    document.body.style.overflow = "";
    if (previousFocus && previousFocus.focus) previousFocus.focus();
  }
  function open() {
    const chapterSelect = $("chapterSelect");
    const bookSelect = $("bookSelect");
    const chapterNo = Number(chapterSelect?.value || 1);
    const data = window.currentData;
    const chapter = data?.chapters?.find(item => item.chapter === chapterNo);
    if (!chapter || !chapter.verses?.length) {
      alert("يرجى اختيار سفر وإصحاح أولاً قبل عرض الآيات.");
      return;
    }
    chapterVerses = chapter.verses;
    previousFocus = document.activeElement;
    $("slidesPickerReference").textContent = `${bookName()} ${chapterNo} — اختر آية واحدة أو أكثر للعرض.`;
    list.replaceChildren();
    chapterVerses.forEach(v => {
      const label = document.createElement("label");
      label.className = "slides-verse-option";
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.value = String(v.number);
      checkbox.checked = true;
      const number = document.createElement("strong");
      number.textContent = `الآية ${v.number}`;
      const excerpt = document.createElement("span");
      excerpt.textContent = v.text;
      label.append(checkbox, number, excerpt);
      list.append(label);
    });
    showPicker();
    overlay.hidden = false;
    document.body.style.overflow = "hidden";
    closeButton.focus();
  }
  function start() {
    const chosen = new Set([...list.querySelectorAll('input[type="checkbox"]:checked')].map(el => Number(el.value)));
    verses = chapterVerses.filter(v => chosen.has(v.number));
    if (!verses.length) {
      alert("اختر آية واحدة على الأقل قبل بدء العرض.");
      return;
    }
    index = 0;
    render();
    showStage();
    if (overlay.requestFullscreen) overlay.requestFullscreen().catch(() => {});
  }
  function exitPresentation() {
    if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(() => {});
    close();
  }
  openButton.addEventListener("click", open);
  closeButton.addEventListener("click", exitPresentation);
  $("slidesSelectAll").addEventListener("click", () => list.querySelectorAll('input[type="checkbox"]').forEach(el => { el.checked = true; }));
  $("slidesClearAll").addEventListener("click", () => list.querySelectorAll('input[type="checkbox"]').forEach(el => { el.checked = false; }));
  startButton.addEventListener("click", start);
  prevButton.addEventListener("click", () => { if (index > 0) { index--; render(); } });
  nextButton.addEventListener("click", () => { if (index < verses.length - 1) { index++; render(); } });
  document.addEventListener("keydown", event => {
    if (overlay.hidden || stage.hidden) return;
    if (event.key === "Escape") { exitPresentation(); return; }
    if (["ArrowRight", "ArrowDown", "PageDown", " "].includes(event.key)) {
      event.preventDefault(); if (index < verses.length - 1) { index++; render(); }
    } else if (["ArrowLeft", "ArrowUp", "PageUp", "Backspace"].includes(event.key)) {
      event.preventDefault(); if (index > 0) { index--; render(); }
    }
  });
  document.addEventListener("fullscreenchange", () => {
    if (!document.fullscreenElement && !overlay.hidden && !picker.hidden) return;
    if (!document.fullscreenElement && !overlay.hidden && !stage.hidden) close();
  });
})();
