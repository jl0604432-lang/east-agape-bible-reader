(() => {
  const installButton = document.getElementById("installAppBtn");
  const dialog = document.getElementById("installDialog");
  const instructions = document.getElementById("installInstructions");
  const closeButton = document.getElementById("closeInstallDialog");
  if (!installButton || !dialog || !instructions || !closeButton) return;

  let deferredPrompt = null;
  const isStandalone = window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true;
  const isIOS = /iphone|ipad|ipod/i.test(window.navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

  function showHelp(message) {
    instructions.textContent = message;
    dialog.hidden = false;
    closeButton.focus();
  }

  function closeHelp() {
    dialog.hidden = true;
    installButton.focus();
  }

  closeButton.addEventListener("click", closeHelp);
  dialog.addEventListener("click", event => {
    if (event.target === dialog) closeHelp();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !dialog.hidden) closeHelp();
  });

  if (isStandalone) {
    installButton.textContent = "✓ التطبيق مثبت";
    installButton.disabled = true;
    installButton.setAttribute("aria-label", "التطبيق مثبت بالفعل");
    return;
  }

  window.addEventListener("beforeinstallprompt", event => {
    event.preventDefault();
    deferredPrompt = event;
  });

  window.addEventListener("appinstalled", () => {
    deferredPrompt = null;
    installButton.textContent = "✓ تم تثبيت التطبيق";
    installButton.disabled = true;
  });

  installButton.addEventListener("click", async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      deferredPrompt = null;
      if (choice && choice.outcome === "accepted") {
        installButton.textContent = "✓ جارٍ تثبيت التطبيق";
      }
      return;
    }

    if (isIOS) {
      showHelp("لتثبيت التطبيق على iPhone أو iPad:\n\n1. افتح هذا الموقع في متصفح Safari.\n2. اضغط زر المشاركة (المربع مع السهم للأعلى).\n3. اختر «إضافة إلى الشاشة الرئيسية».\n4. اضغط «إضافة».\n\nإذا لم يظهر الخيار، تأكد أنك تستخدم Safari وليس متصفحاً آخر.");
      return;
    }

    showHelp("لتثبيت التطبيق:\n\n• على Android: افتح قائمة Chrome (⋮)، ثم اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».\n• على الكمبيوتر: افتح قائمة Chrome أو Edge وابحث عن «تثبيت East Agape» أو «تثبيت التطبيق».\n\nقد يختلف اسم الخيار حسب المتصفح. إذا لم يظهر، افتح الموقع في Chrome أو Edge وحدّث الصفحة.");
  });
})();
