const BOOKS = [{"id": "Gen", "name": "التكوين", "chapters": 50, "testament": "العهد القديم"}, {"id": "Exod", "name": "الخروج", "chapters": 40, "testament": "العهد القديم"}, {"id": "Lev", "name": "اللاويين", "chapters": 27, "testament": "العهد القديم"}, {"id": "Num", "name": "العدد", "chapters": 36, "testament": "العهد القديم"}, {"id": "Deut", "name": "التثنية", "chapters": 34, "testament": "العهد القديم"}, {"id": "Josh", "name": "يشوع", "chapters": 24, "testament": "العهد القديم"}, {"id": "Judg", "name": "القضاة", "chapters": 21, "testament": "العهد القديم"}, {"id": "Ruth", "name": "راعوث", "chapters": 4, "testament": "العهد القديم"}, {"id": "1Sam", "name": "صموئيل الأول", "chapters": 31, "testament": "العهد القديم"}, {"id": "2Sam", "name": "صموئيل الثاني", "chapters": 24, "testament": "العهد القديم"}, {"id": "1Kgs", "name": "الملوك الأول", "chapters": 22, "testament": "العهد القديم"}, {"id": "2Kgs", "name": "الملوك الثاني", "chapters": 25, "testament": "العهد القديم"}, {"id": "1Chr", "name": "أخبار الأيام الأول", "chapters": 29, "testament": "العهد القديم"}, {"id": "2Chr", "name": "أخبار الأيام الثاني", "chapters": 36, "testament": "العهد القديم"}, {"id": "Ezra", "name": "عزرا", "chapters": 10, "testament": "العهد القديم"}, {"id": "Neh", "name": "نحميا", "chapters": 13, "testament": "العهد القديم"}, {"id": "Esth", "name": "أستير", "chapters": 10, "testament": "العهد القديم"}, {"id": "Job", "name": "أيوب", "chapters": 42, "testament": "العهد القديم"}, {"id": "Ps", "name": "المزامير", "chapters": 150, "testament": "العهد القديم"}, {"id": "Prov", "name": "الأمثال", "chapters": 31, "testament": "العهد القديم"}, {"id": "Eccl", "name": "الجامعة", "chapters": 12, "testament": "العهد القديم"}, {"id": "Song", "name": "نشيد الأنشاد", "chapters": 8, "testament": "العهد القديم"}, {"id": "Isa", "name": "إشعياء", "chapters": 66, "testament": "العهد القديم"}, {"id": "Jer", "name": "إرميا", "chapters": 52, "testament": "العهد القديم"}, {"id": "Lam", "name": "مراثي إرميا", "chapters": 5, "testament": "العهد القديم"}, {"id": "Ezek", "name": "حزقيال", "chapters": 48, "testament": "العهد القديم"}, {"id": "Dan", "name": "دانيال", "chapters": 12, "testament": "العهد القديم"}, {"id": "Hos", "name": "هوشع", "chapters": 14, "testament": "العهد القديم"}, {"id": "Joel", "name": "يوئيل", "chapters": 3, "testament": "العهد القديم"}, {"id": "Amos", "name": "عاموس", "chapters": 9, "testament": "العهد القديم"}, {"id": "Obad", "name": "عوبديا", "chapters": 1, "testament": "العهد القديم"}, {"id": "Jonah", "name": "يونان", "chapters": 4, "testament": "العهد القديم"}, {"id": "Mic", "name": "ميخا", "chapters": 7, "testament": "العهد القديم"}, {"id": "Nah", "name": "ناحوم", "chapters": 3, "testament": "العهد القديم"}, {"id": "Hab", "name": "حبقوق", "chapters": 3, "testament": "العهد القديم"}, {"id": "Zeph", "name": "صفنيا", "chapters": 3, "testament": "العهد القديم"}, {"id": "Hag", "name": "حجي", "chapters": 2, "testament": "العهد القديم"}, {"id": "Zech", "name": "زكريا", "chapters": 14, "testament": "العهد القديم"}, {"id": "Mal", "name": "ملاخي", "chapters": 4, "testament": "العهد القديم"}, {"id": "Matt", "name": "متى", "chapters": 28, "testament": "العهد الجديد"}, {"id": "Mark", "name": "مرقس", "chapters": 16, "testament": "العهد الجديد"}, {"id": "Luke", "name": "لوقا", "chapters": 24, "testament": "العهد الجديد"}, {"id": "John", "name": "يوحنا", "chapters": 21, "testament": "العهد الجديد"}, {"id": "Acts", "name": "أعمال الرسل", "chapters": 28, "testament": "العهد الجديد"}, {"id": "Rom", "name": "رومية", "chapters": 16, "testament": "العهد الجديد"}, {"id": "1Cor", "name": "كورنثوس الأولى", "chapters": 16, "testament": "العهد الجديد"}, {"id": "2Cor", "name": "كورنثوس الثانية", "chapters": 13, "testament": "العهد الجديد"}, {"id": "Gal", "name": "غلاطية", "chapters": 6, "testament": "العهد الجديد"}, {"id": "Eph", "name": "أفسس", "chapters": 6, "testament": "العهد الجديد"}, {"id": "Phil", "name": "فيلبي", "chapters": 4, "testament": "العهد الجديد"}, {"id": "Col", "name": "كولوسي", "chapters": 4, "testament": "العهد الجديد"}, {"id": "1Thess", "name": "تسالونيكي الأولى", "chapters": 5, "testament": "العهد الجديد"}, {"id": "2Thess", "name": "تسالونيكي الثانية", "chapters": 3, "testament": "العهد الجديد"}, {"id": "1Tim", "name": "تيموثاوس الأولى", "chapters": 6, "testament": "العهد الجديد"}, {"id": "2Tim", "name": "تيموثاوس الثانية", "chapters": 4, "testament": "العهد الجديد"}, {"id": "Titus", "name": "تيطس", "chapters": 3, "testament": "العهد الجديد"}, {"id": "Phlm", "name": "فليمون", "chapters": 1, "testament": "العهد الجديد"}, {"id": "Heb", "name": "العبرانيين", "chapters": 13, "testament": "العهد الجديد"}, {"id": "Jas", "name": "يعقوب", "chapters": 5, "testament": "العهد الجديد"}, {"id": "1Pet", "name": "بطرس الأولى", "chapters": 5, "testament": "العهد الجديد"}, {"id": "2Pet", "name": "بطرس الثانية", "chapters": 3, "testament": "العهد الجديد"}, {"id": "1John", "name": "يوحنا الأولى", "chapters": 5, "testament": "العهد الجديد"}, {"id": "2John", "name": "يوحنا الثانية", "chapters": 1, "testament": "العهد الجديد"}, {"id": "3John", "name": "يوحنا الثالثة", "chapters": 1, "testament": "العهد الجديد"}, {"id": "Jude", "name": "يهوذا", "chapters": 1, "testament": "العهد الجديد"}, {"id": "Rev", "name": "الرؤيا", "chapters": 22, "testament": "العهد الجديد"}];
const DATA_ROOT = "https://raw.githubusercontent.com/midvash/bible-data/main/versions/ar/svd/books/";
const $ = id => document.getElementById(id);
let currentBook=null,currentChapter=1,currentData=null,fontSize=23,searchMode=false;
const cache=new Map();
const savedKey="eastAgapeBibleSavedV1";
const saved=()=>{try{return JSON.parse(localStorage.getItem(savedKey)||"[]")}catch{return []}};
function status(s){$("status").textContent=s}
function init(){
  const sel=$("bookSelect");
  for(const testament of ["العهد القديم","العهد الجديد"]){
    const group=document.createElement("optgroup");group.label=testament;
    BOOKS.filter(b=>b.testament===testament).forEach(b=>{const o=document.createElement("option");o.value=b.id;o.textContent=b.name;group.append(o)});
    sel.append(group);
  }
  sel.addEventListener("change",()=>loadBook(sel.value,1));
  $("chapterSelect").addEventListener("change",()=>loadChapter(Number($("chapterSelect").value)));
  $("prevBtn").onclick=()=>goChapter(-1);$("nextBtn").onclick=()=>goChapter(1);
  $("fontDown").onclick=()=>setFont(-1);$("fontUp").onclick=()=>setFont(1);
  $("searchBtn").onclick=search;$("searchInput").addEventListener("keydown",e=>{if(e.key==="Enter")search()});
  $("savedToggle").onclick=showSaved;
  loadBook("Gen",1);
}
let bibleDataPromise = null;

async function fetchBook(id) {
  if (cache.has(id)) return cache.get(id);

  if (!bibleDataPromise) {
    bibleDataPromise = fetch("./data/svd/svd.json")
      .then(response => {
        if (!response.ok) {
          throw new Error("تعذر تحميل ملف الكتاب المقدس (" + response.status + ")");
        }
        return response.json();
      })
      .catch(error => {
        bibleDataPromise = null;
        throw error;
      });
  }

  const bible = await bibleDataPromise;
  const data = bible.books.find(book => book.book === id);

  if (!data) {
    throw new Error("لم يتم العثور على بيانات السفر: " + id);
  }

  cache.set(id, data);
  return data;

}
async function loadBook(id,chapter){
  searchMode=false;currentBook=BOOKS.find(b=>b.id===id);if(!currentBook)return;
  $("bookSelect").value=id;status("جارٍ تحميل سفر "+currentBook.name+"...");
  $("reading").innerHTML='<div class="empty">جارٍ تحميل النص...</div>';
  try{currentData=await fetchBook(id);const count=currentData.chapters.length;
    const cs=$("chapterSelect");cs.innerHTML="";
    for(let i=1;i<=count;i++){const o=document.createElement("option");o.value=i;o.textContent="الإصحاح "+i;cs.append(o)}
    cs.disabled=false;await loadChapter(Math.min(chapter,count));
  }catch(e){status("حدث خطأ أثناء تحميل النص. تحقق من اتصال الإنترنت ثم أعد المحاولة.");$("reading").innerHTML='<div class="empty">'+e.message+'</div>'}
}
async function loadChapter(n){
  if(!currentData)return;searchMode=false;currentChapter=n;$("chapterSelect").value=n;
  const ch=currentData.chapters.find(c=>c.chapter===n);if(!ch)return;
  $("chapterLabel").textContent=currentBook.name+" "+n;
  $("prevBtn").disabled=n<=1;$("nextBtn").disabled=n>=currentData.chapters.length;
  const head=document.createElement("div");head.className="chapter-heading";
  head.innerHTML='<div class="book-name">'+currentBook.name+'</div><h2>الإصحاح '+n+'</h2>';
  const wrap=document.createElement("div");wrap.append(head);
  const favorites=saved();
  ch.verses.forEach(v=>{
    const row=document.createElement("div");row.className="verse"+(favorites.some(x=>x.ref===`${currentBook.id}.${n}.${v.number}`)?" saved":"");
    row.id="v"+v.number;
    const num=document.createElement("span");num.className="vnum";num.textContent=v.number;
    const txt=document.createElement("span");txt.className="verse-text";txt.textContent=v.text;
    const tools=document.createElement("span");tools.className="verse-tools";
    const copy=document.createElement("button");copy.title="نسخ الآية";copy.textContent="⧉";copy.onclick=()=>copyVerse(v);
    const star=document.createElement("button");star.title="حفظ الآية";star.textContent=favorites.some(x=>x.ref===`${currentBook.id}.${n}.${v.number}`)?"★":"☆";star.onclick=()=>toggleSaved(v,star,row);
    const share=document.createElement("button");share.title="مشاركة";share.textContent="↗";share.onclick=()=>shareVerse(v);
    tools.append(copy,star,share);row.append(num,txt,tools);wrap.append(row);
  });
  $("reading").replaceChildren(wrap);$("reading").style.setProperty("--verse-size",fontSize+"px");
  status("سفر "+currentBook.name+" · "+ch.verses.length+" آية");window.scrollTo({top:0,behavior:"smooth"});
}
function goChapter(delta){if(!currentData)return;let n=currentChapter+delta;if(n>=1&&n<=currentData.chapters.length)loadChapter(n);else{let idx=BOOKS.findIndex(b=>b.id===currentBook.id)+delta;if(idx>=0&&idx<BOOKS.length){let b=BOOKS[idx];loadBook(b.id,delta>0?1:b.chapters)}}}
function setFont(d){fontSize=Math.max(17,Math.min(32,fontSize+d*2));$("reading").style.setProperty("--verse-size",fontSize+"px")}
function ref(v){return `${currentBook.id}.${currentChapter}.${v.number}`}
function copyVerse(v){const text=`${currentBook.name} ${currentChapter}:${v.number} — ${v.text}`;navigator.clipboard?.writeText(text).then(()=>status("تم نسخ الآية")).catch(()=>status("تعذر النسخ في هذا المتصفح"))}
async function shareVerse(v){const text=`${currentBook.name} ${currentChapter}:${v.number} — ${v.text}`;if(navigator.share){try{await navigator.share({text})}catch{}}else copyVerse(v)}
function toggleSaved(v,btn,row){const id=ref(v);let list=saved();const i=list.findIndex(x=>x.ref===id);if(i>=0){list.splice(i,1);btn.textContent="☆";row.classList.remove("saved");status("أزيلت الآية من المحفوظات")}else{list.push({ref:id,book:currentBook.name,chapter:currentChapter,verse:v.number,text:v.text});btn.textContent="★";row.classList.add("saved");status("تم حفظ الآية على هذا الجهاز")}localStorage.setItem(savedKey,JSON.stringify(list))}
function showSaved(){searchMode=true;const list=saved();const wrap=document.createElement("div");const h=document.createElement("div");h.className="chapter-heading";h.innerHTML='<h2>الآيات المحفوظة</h2>';wrap.append(h);if(!list.length){const p=document.createElement("div");p.className="empty";p.textContent="لم تحفظ أي آيات بعد.";wrap.append(p)}list.forEach(x=>{const row=document.createElement("div");row.className="result";const b=document.createElement("strong");b.textContent=`${x.book} ${x.chapter}:${x.verse}`;const p=document.createElement("div");p.textContent=x.text;row.append(b,p);row.onclick=()=>{const id=x.ref.split(".");loadBook(id[0],Number(id[1])).then(()=>setTimeout(()=>$("v"+id[2])?.scrollIntoView({behavior:"smooth",block:"center"}),200))};wrap.append(row)});$("reading").replaceChildren(wrap);$("chapterLabel").textContent="المحفوظات";$("prevBtn").disabled=$("nextBtn").disabled=true;status(`لديك ${list.length} آية محفوظة على هذا الجهاز`)}
function normalize(s){return s.replace(/[\u064B-\u065F\u0670\u0640]/g,"").replace(/[أإآ]/g,"ا").replace(/ى/g,"ي").toLowerCase()}
async function search(){
 const q=$("searchInput").value.trim();if(q.length<2){status("اكتب حرفين على الأقل للبحث.");return}
 searchMode=true;$("reading").innerHTML='<div class="empty">جارٍ البحث في الأسفار...</div>';status("يتم البحث في نص الكتاب المقدس، وقد يستغرق ذلك لحظات...");
 const needle=normalize(q),results=[];
 try{
  for(const b of BOOKS){const data=await fetchBook(b.id);for(const ch of data.chapters)for(const v of ch.verses)if(normalize(v.text).includes(needle)){results.push({book:b,chapter:ch.chapter,verse:v.number,text:v.text});if(results.length>=150)break}if(results.length>=150)break}
  const wrap=document.createElement("div"),head=document.createElement("div");head.className="chapter-heading";head.innerHTML='<h2>نتائج البحث</h2>';wrap.append(head);
  if(!results.length){const p=document.createElement("div");p.className="empty";p.textContent="لم يتم العثور على نتائج لهذه العبارة.";wrap.append(p)}
  results.forEach(x=>{const row=document.createElement("div");row.className="result";const b=document.createElement("strong");b.textContent=`${x.book.name} ${x.chapter}:${x.verse}`;const p=document.createElement("div");p.textContent=x.text;row.append(b,p);row.onclick=()=>loadBook(x.book.id,x.chapter).then(()=>setTimeout(()=>$("v"+x.verse)?.scrollIntoView({behavior:"smooth",block:"center"}),200));wrap.append(row)});
  $("reading").replaceChildren(wrap);$("chapterLabel").textContent="نتائج البحث";$("prevBtn").disabled=$("nextBtn").disabled=true;status(`عدد النتائج المعروضة: ${results.length}${results.length===150?" (تم تحديد النتائج بـ150)":""}`);
 }catch(e){status("تعذر إكمال البحث. يرجى المحاولة لاحقاً.");$("reading").textContent=e.message}
}
init();


// Read-only state exposed for the verse presentation module.
Object.defineProperties(window, {
  currentBook: { get: () => currentBook, configurable: true },
  currentChapter: { get: () => currentChapter, configurable: true },
  currentData: { get: () => currentData, configurable: true }
});
