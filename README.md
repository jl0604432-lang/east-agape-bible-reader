# قارئ الكتاب المقدس العربي — East Agape

قارئ ويب مستقل يعمل على GitHub Pages ويمكن تضمينه في صفحة WordPress عبر iframe عند سماح خطة WordPress بذلك.

## النشر على GitHub
1. أنشئ مستودعاً عاماً جديداً باسم `east-agape-bible-reader`.
2. ارفع الملفات الثلاثة: `index.html` و`style.css` و`app.js` (وREADME).
3. افتح **Settings → Pages**.
4. في **Build and deployment** اختر **Deploy from a branch**، ثم الفرع `main` والمجلد `/ (root)`، واضغط Save.
5. انتظر حتى يظهر رابط GitHub Pages، غالباً `https://USERNAME.github.io/east-agape-bible-reader/`.

## إضافته إلى WordPress
إذا كان محرر موقعك يسمح بعنصر HTML مخصص ووسم iframe، أضف كتلة **Custom HTML** والصق، مع استبدال الرابط برابط GitHub Pages الخاص بك:

```html
<iframe
  src="https://USERNAME.github.io/east-agape-bible-reader/"
  title="قارئ الكتاب المقدس — ترجمة فاندايك"
  loading="lazy"
  style="width:100%;height:900px;border:0;border-radius:12px;max-width:100%;"
  allow="clipboard-write; web-share">
</iframe>
```

يمكنك زيادة الارتفاع إلى 1100px إذا رغبت. بعض خطط WordPress.com تمنع iframe أو HTML المخصص؛ راجع توثيق خطتك. إذا حذف WordPress الوسم عند الحفظ، فهذه قيود خطة/استضافة وليست مشكلة في ملفات القارئ. راجع:
https://wordpress.com/support/wordpress-editor/blocks/custom-html-block/

## مصدر النص
بيانات فاندايك العربية (SVD) تُحمّل عند الحاجة من ملفات JSON في مستودع:
https://github.com/midvash/bible-data
مسار البيانات المستخدم:
`https://raw.githubusercontent.com/midvash/bible-data/main/versions/ar/svd/books/{OSIS}.json`

مصدر ترجمة فاندايك ومعلومات الملكية العامة:
https://ebible.org/bible/details.php?id=arb-vd

## المزايا
- الأسفار الـ66 والإصحاحات.
- بحث في نص الكتاب المقدس (تحميل الأسفار عند البحث).
- حفظ الآيات محلياً في متصفح الزائر.
- نسخ ومشاركة الآيات.
- تكبير وتصغير الخط وتصميم متجاوب RTL.

ملاحظة: اتصال الإنترنت مطلوب لتحميل نصوص الأسفار. العلامات المحفوظة تبقى على الجهاز/المتصفح نفسه ولا تتم مزامنتها بين الأجهزة.
