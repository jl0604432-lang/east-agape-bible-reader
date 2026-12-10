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
  if (!overlay || !openButton) return;

  let verses = [];
  let index = 0;
  let previousFocus = null;

  function render() {
    const verse = verses[index];
    if (!verse) return;
    const bookName = (window.currentBook && window.currentBook.name) ||
      (document.querySelector("#bookSelect option:checked") || {}).textContent || "";
    const chapter = window.currentChapter || Number($("chapterSelect")?.value || 1);
    reference.textContent = `${bookName} ${chapter} : ${verse.number}`;
    verseText.textContent = verse.text;
    counter.textContent = `الآية ${index + 1} من ${verses.length}`;
    prevButton.disabled = index === 0;
    nextButton.disabled = index === verses.length - 1;
  }

  function close() {
    overlay.hidden = true;
    document.body.style.overflow = "";
    if (previousFocus && previousFocus.focus) previousFocus.focus();
  }

  function open() {
    const chapterSelect = $("chapterSelect");
    const bookSelect = $("bookSelect");
    const bookId = bookSelect?.value;
    const chapterNumber = Number(chapterSelect?.value || 1);
    const data = window.currentData;
    const chapter = data?.chapters?.find(item => item.chapter === chapterNumber);

    if (!chapter || !chapter.verses?.length) {
      alert("يرجى اختيار سفر وإصحاح أولاً قبل عرض الآيات.");
      return;
    }
    verses = chapter.verses;
    index = 0;
    previousFocus = document.activeElement;
    render();
    overlay.hidden = false;
    document.body.style.overflow = "hidden";
    closeButton.focus();
    if (overlay.requestFullscreen) {
      overlay.requestFullscreen().catch(() => {});
    }
  }

  function exitPresentation() {
    if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
    close();
  }

  openButton.addEventListener("click", open);
  closeButton.addEventListener("click", exitPresentation);
  prevButton.addEventListener("click", () => { if (index > 0) { index--; render(); } });
  nextButton.addEventListener("click", () => { if (index < verses.length - 1) { index++; render(); } });

  document.addEventListener("keydown", event => {
    if (overlay.hidden) return;
    if (event.key === "Escape") { exitPresentation(); return; }
    if (["ArrowRight", "ArrowDown", "PageDown", " "].includes(event.key)) {
      event.preventDefault();
      if (index < verses.length - 1) { index++; render(); }
    } else if (["ArrowLeft", "ArrowUp", "PageUp", "Backspace"].includes(event.key)) {
      event.preventDefault();
      if (index > 0) { index--; render(); }
    }
  });

  document.addEventListener("fullscreenchange", () => {
    if (!document.fullscreenElement && !overlay.hidden) close();
  });
})();
