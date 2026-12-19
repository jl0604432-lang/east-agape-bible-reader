/* =====================================================================
 * إضافة الدراسة المقارنة (عربي + يوناني + سترونج) و API.Bible
 * East Agape Bible Reader
 * ===================================================================== */

(function () {
  const GREEK_DATA_URLS = {
    greekNT: "./data/greek/gr-nt.json",
    strongsGreek: "./data/greek/strongs-greek.json"
  };

  // قاموس سترونج اليوناني المدمج (يعمل فوراً لإصحاح يوحنا 3)
  const EMBEDDED_STRONGS = {
    "G3779": { lemma: "οὕτω", translit: "houtōs", strongs_def: "هكذا، بهذه الكيفية أو الطريقة." },
    "G1063": { lemma: "γάρ", translit: "gar", strongs_def: "لأن، إذ؛ أداة تعليل وتفسير." },
    "G25":   { lemma: "ἀγαπάω", translit: "agapáō", strongs_def: "يُحب (محبة إلهية باذلة غير مشروطة)؛ يعتز بـ، يُفضّل." },
    "G26":   { lemma: "ἀγάπη", translit: "agápē", strongs_def: "محبة إلهية سامية باذلة لا تعتمد على الاستحقاق." },
    "G2316": { lemma: "θεός", translit: "theós", strongs_def: "الله، الإله الحق الخالق." },
    "G2889": { lemma: "κόσμος", translit: "kósmos", strongs_def: "العالم، الخليقة، البشرية جمعاء." },
    "G5620": { lemma: "ὥστε", translit: "hōste", strongs_def: "حتى إن، لذلك، وكنتيجة لذلك." },
    "G5207": { lemma: "υἱός", translit: "huiós", strongs_def: "ابن؛ الابن الوحيد المساوي للآب في الجوهر." },
    "G3439": { lemma: "μονογενής", translit: "monogenḗs", strongs_def: "الوحيد، الفريد من نوعه (لا مثيل له)." },
    "G1325": { lemma: "δίδωμι", translit: "dídōmi", strongs_def: "يُعطي، يبذل، يمنح." },
    "G3956": { lemma: "πᾶς", translit: "pas", strongs_def: "كل، جميع." },
    "G4100": { lemma: "πιστεύω", translit: "pisteúō", strongs_def: "يؤمن، يثق بـ، يسلم نفسه للثقة الكاملة." },
    "G622":  { lemma: "ἀπόλλυμι", translit: "apóllymi", strongs_def: "يهلك، يُدمر، يضيع." },
    "G2222": { lemma: "ζωή", translit: "zōḗ", strongs_def: "حياة (حياة إلهية حقيقية وروحية)." },
    "G166":  { lemma: "αἰώνιος", translit: "aiṓnios", strongs_def: "أبدي، سرمدي، لا ينتهي." },
    "G1080": { lemma: "γεννάω", translit: "gennáō", strongs_def: "يُولَد، يلد؛ في سياق يوحنا 3: الولادة الثانية الروحية." },
    "G509":  { lemma: "ἄνωθεν", translit: "ánōthen", strongs_def: "من فوق (من السماء) أو ثانيةً / من جديد." },
    "G932":  { lemma: "βασιλεία", translit: "basileía", strongs_def: "ملكوت، مملكة، سلطان ملكي." },
    "G4151": { lemma: "πνεῦμα", translit: "pneûma", strongs_def: "روح أو ريح؛ الروح القدس." },
    "G5204": { lemma: "ὕδωρ", translit: "hýdōr", strongs_def: "ماء." },
    "G281":  { lemma: "ἀμήν", translit: "amḗn", strongs_def: "آمين، الحق، يقيناً وصدقاً." },
    "G3004": { lemma: "λέγω", translit: "légō", strongs_def: "يقول، يتكلم." },
    "G2424": { lemma: "Ἰησοῦς", translit: "Iēsoûs", strongs_def: "يسوع (يهوه يخلص)." },
    "G5457": { lemma: "φῶς", translit: "phōs", strongs_def: "نور، ضياء." },
    "G4655": { lemma: "σκότος", translit: "skótos", strongs_def: "ظلمة، ظلام روحي." },
    "G225":  { lemma: "ἀλήθεια", translit: "alḗtheia", strongs_def: "حق، حقيقة." },
    "G907":  { lemma: "βαπτίζω", translit: "baptízō", strongs_def: "يُعمّد، يغمر." },
    "G4982": { lemma: "σῴζω", translit: "sṓzō", strongs_def: "يُخلّص، ينقذ." },
    "G2919": { lemma: "κρίνω", translit: "krínō", strongs_def: "يدين، يحكم، يفصل." },
    "G837":  { lemma: "αὐξάνω", translit: "auxánō", strongs_def: "ينمو، يزيد." },
    "G1642": { lemma: "ἐλαττόω", translit: "elattóō", strongs_def: "ينقص، يتضاءل." }
  };

  // بيانات يونانية تجريبية مدمجة لآيات يوحنا 3 (للمعاينة الفورية)
  const EMBEDDED_GREEK_SAMPLE = {
    "يوحنا": {
      "3": {
        "3": [
          { word: "Ἀμὴν", lemma: "ἀμήν", strong: "G281", morph: "HEB", translit: "Amēn" },
          { word: "ἀμὴν", lemma: "ἀμήν", strong: "G281", morph: "HEB", translit: "amēn" },
          { word: "λέγω", lemma: "λέγω", strong: "G3004", morph: "V-PAI-1S", translit: "legō" },
          { word: "γεννηθῇ", lemma: "γεννάω", strong: "G1080", morph: "V-APS-3S", translit: "gennēthē" },
          { word: "ἄνωθεν", lemma: "ἄνωθεν", strong: "G509", morph: "ADV", translit: "anōthen" },
          { word: "βασιλείαν", lemma: "βασιλεία", strong: "G932", morph: "N-ASF", translit: "basileian" },
          { word: "θεοῦ", lemma: "θεός", strong: "G2316", morph: "N-GSM", translit: "theou" }
        ],
        "5": [
          { word: "γεννηθῇ", lemma: "γεννάω", strong: "G1080", morph: "V-APS-3S", translit: "gennēthē" },
          { word: "ὕδατος", lemma: "ὕδωρ", strong: "G5204", morph: "N-GSN", translit: "hydatos" },
          { word: "πνεύματος", lemma: "πνεῦμα", strong: "G4151", morph: "N-GSN", translit: "pneumatos" },
          { word: "βασιλείαν", lemma: "βασιλεία", strong: "G932", morph: "N-ASF", translit: "basileian" }
        ],
        "16": [
          { word: "Οὕτως", lemma: "οὕτω", strong: "G3779", morph: "ADV", translit: "houtōs" },
          { word: "γὰρ", lemma: "γάρ", strong: "G1063", morph: "CONJ", translit: "gar" },
          { word: "ἠγάπησεν", lemma: "ἀγαπάω", strong: "G25", morph: "V-AAI-3S", translit: "ēgapēsen" },
          { word: "ὁ θεὸς", lemma: "θεός", strong: "G2316", morph: "N-NSM", translit: "ho theos" },
          { word: "τὸν κόσμον", lemma: "κόσμος", strong: "G2889", morph: "N-ASM", translit: "ton kosmon" },
          { word: "ὥστε", lemma: "ὥστε", strong: "G5620", morph: "CONJ", translit: "hōste" },
          { word: "τὸν υἱὸν", lemma: "υἱός", strong: "G5207", morph: "N-ASM", translit: "ton huion" },
          { word: "μονογενῆ", lemma: "μονογενής", strong: "G3439", morph: "A-ASM", translit: "monogenē" },
          { word: "ἔδωκεν", lemma: "δίδωμι", strong: "G1325", morph: "V-AAI-3S", translit: "edōken" },
          { word: "πᾶς", lemma: "πᾶς", strong: "G3956", morph: "A-NSM", translit: "pas" },
          { word: "πιστεύων", lemma: "πιστεύω", strong: "G4100", morph: "V-PAP-NSM", translit: "pisteuōn" },
          { word: "ἀπόληται", lemma: "ἀπόλλυμι", strong: "G622", morph: "V-AMS-3S", translit: "apolētai" },
          { word: "ζωὴν", lemma: "ζωή", strong: "G2222", morph: "N-ASF", translit: "zōēn" },
          { word: "αἰώνιον", lemma: "αἰώνιος", strong: "G166", morph: "A-ASF", translit: "aiōnion" }
        ]
      }
    }
  };

  let strongsDict = { ...EMBEDDED_STRONGS };
  let greekData = { ...EMBEDDED_GREEK_SAMPLE };

  function initGreekStudy() {
    const modeSelect = document.getElementById("studyModeSelect");
    const apiBtn = document.getElementById("apiSettingsBtn");
    const apiDialog = document.getElementById("apiSettingsDialog");
    const closeApiBtn = document.getElementById("closeApiSettings");
    const apiForm = document.getElementById("apiSettingsForm");
    const greekModal = document.getElementById("greekWordModal");
    const closeGreekBtn = document.getElementById("closeGreekModal");
    const readingEl = document.getElementById("reading");

    if (!modeSelect || !readingEl) return;

    // تحميل إعدادات API المحفوظة
    const keyInput = document.getElementById("apiBibleKeyInput");
    const idInput = document.getElementById("apiBibleIdInput");
    if (keyInput) keyInput.value = localStorage.getItem("ea_api_key") || "";
    if (idInput) idInput.value = localStorage.getItem("ea_api_bible_id") || "";

    // فتح/إغلاق نافذة API
    if (apiBtn && apiDialog) {
      apiBtn.addEventListener("click", () => { apiDialog.hidden = false; });
    }
    if (closeApiBtn && apiDialog) {
      closeApiBtn.addEventListener("click", () => { apiDialog.hidden = true; });
    }
    if (apiForm) {
      apiForm.addEventListener("submit", e => {
        e.preventDefault();
        localStorage.setItem("ea_api_key", (keyInput.value || "").trim());
        localStorage.setItem("ea_api_bible_id", (idInput.value || "").trim());
        apiDialog.hidden = true;
        if (modeSelect.value === "api-gnt") applyStudyMode("api-gnt");
      });
    }

    // إغلاق نافذة الكلمة اليونانية
    if (closeGreekBtn && greekModal) {
      closeGreekBtn.addEventListener("click", () => { greekModal.hidden = true; });
    }

    // تغيير وضع القراءة
    modeSelect.addEventListener("change", () => applyStudyMode(modeSelect.value));

    // النقر على أي كلمة يونانية
    readingEl.addEventListener("click", e => {
      const wordEl = e.target.closest(".greek-word");
      if (!wordEl) return;
      openGreekPopover(wordEl);
    });

    // مراقبة تغيير الإصحاح من app.js لإعادة حقن الكلمات اليونانية تلقائياً
    const observer = new MutationObserver(() => {
      if (modeSelect.value === "parallel") {
        injectGreekWords();
      }
    });
    observer.observe(readingEl, { childList: true });
  }

  function applyStudyMode(mode) {
    const readingEl = document.getElementById("reading");
    if (!readingEl) return;

    readingEl.classList.toggle("parallel-mode", mode === "parallel");
    // إزالة أي نص يوناني سابق
    readingEl.querySelectorAll(".greek-inline-box, .api-bible-notice").forEach(el => el.remove());

    if (mode === "parallel") {
      injectGreekWords();
    } else if (mode === "api-gnt") {
      const apiKey = localStorage.getItem("ea_api_key");
      const bibleId = localStorage.getItem("ea_api_bible_id");
      const notice = document.createElement("div");
      notice.className = "api-bible-notice";
      if (!apiKey || !bibleId) {
        notice.textContent = "لعرض الترجمة العربية المشتركة، اضغط على زر «إعدادات API» وأدخل API Key و Bible ID الخاصين بـ API.Bible.";
      } else {
        notice.textContent = "تم حفظ مفتاح API.Bible بنجاح. يمكنك ربط معرّف السفر والإصحاح لاستدعاء النص مباشرة وقت التشغيل.";
      }
      readingEl.prepend(notice);
    }
  }

  function injectGreekWords() {
    const readingEl = document.getElementById("reading");
    const bookSelect = document.getElementById("bookSelect");
    const chapterSelect = document.getElementById("chapterSelect");
    if (!readingEl || !bookSelect || !chapterSelect) return;

    const bookName = (bookSelect.options[bookSelect.selectedIndex]?.text || "").replace(/^إنجيل\s+/, "").trim();
    const chapterNum = String(chapterSelect.value || "");
    const chapterGreek = (greekData[bookName] && greekData[bookName][chapterNum]) || null;

    const verseEls = readingEl.querySelectorAll("[data-verse], .verse");
    verseEls.forEach((vEl, idx) => {
      if (vEl.querySelector(".greek-inline-box")) return;
      const vNum = String(vEl.dataset.verse || idx + 1);
      const words = chapterGreek && chapterGreek[vNum];
      if (!words || !words.length) return;

      const box = document.createElement("div");
      box.className = "greek-inline-box";
      box.setAttribute("dir", "ltr");
      box.innerHTML = words.map(w =>
        `<span class="greek-word" data-word="${w.word}" data-lemma="${w.lemma}" data-strong="${w.strong}" data-morph="${w.morph}" data-translit="${w.translit}">${w.word}</span>`
      ).join(" ");
      vEl.appendChild(box);
    });
  }

  function openGreekPopover(el) {
    const modal = document.getElementById("greekWordModal");
    if (!modal) return;
    const strong = el.dataset.strong || "—";
    const entry = strongsDict[strong] || {};

    document.getElementById("greekWordTitle").textContent = el.dataset.word || "—";
    document.getElementById("greekLemma").textContent = entry.lemma || el.dataset.lemma || "—";
    document.getElementById("greekTranslit").textContent = entry.translit || el.dataset.translit || "—";
    document.getElementById("greekStrong").textContent = strong;
    document.getElementById("greekMorph").textContent = el.dataset.morph || "—";
    document.getElementById("greekDef").textContent = entry.strongs_def || "لا يوجد شرح مدمج لهذا الرقم حالياً.";
    modal.hidden = false;
  }

  window.addEventListener("DOMContentLoaded", initGreekStudy);
})();