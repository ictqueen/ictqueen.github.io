"use strict";
const DATA = window.ICT_DATA || { chapters: [] };
const $ = (s, el=document) => el.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const nl = s => esc(s).replace(/\n/g, "<br>");
const store = {
  get(k, d){ try{ const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; }catch(e){ return d; } },
  set(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} if(window.ictSyncProgress && k.startsWith("iq_")) window.ictSyncProgress(); }
};
let lang = store.get("iq_lang", "bn");
const T = {
  bn:{home:"হোম",assessment:"MCQ Assessment",progress:"আমার অগ্রগতি",login:"Gmail Login",
    "brand-sub":"HSC ICT সহজ পাঠ","footer-note":"NCTB Class XI–XII ICT · HSC 2028 · সহজ বাংলায়, ধাপে ধাপে।",
    "footer-source":"বোর্ড প্রশ্নে বোর্ড/সাল শুধু যাচাই করা হলে দেওয়া হয়; বাকি প্রশ্ন “তৈরি প্রশ্ন (বোর্ড প্যাটার্ন)” হিসেবে চিহ্নিত।",
    heroTitle:"HSC ICT, একদম সহজ করে",heroText:"বইয়ের ৬টি অধ্যায়ের প্রতিটি টপিক — সহজ ব্যাখ্যা, একাধিক উদাহরণ, তারপর MCQ ও CQ অনুশীলন। প্রতিবার assessment-এ নতুন প্রশ্ন, যাতে মুখস্থ না করে সত্যিই শেখা হয়।",
    chapters:"অধ্যায়",topics:"টপিক",mcqs:"MCQ",cqs:"CQ",search:"টপিক খুঁজো… যেমন: লজিক গেট, HTML, loop",
    chapter:"অধ্যায়",open:"পড়া শুরু করো",done:"সম্পন্ন",markDone:"পড়া শেষ — সম্পন্ন হিসেবে রাখো",markedDone:"সম্পন্ন হিসেবে রাখা হয়েছে",
    examples:"উদাহরণ",keyPoints:"মনে রাখো",practiceTopic:"এই টপিকের MCQ practice",cqPractice:"সৃজনশীল প্রশ্ন (CQ) অনুশীলন",
    model:"মডেল উত্তর দেখো",importance:"গুরুত্ব",
    assessTitle:"MCQ Assessment",assessText:"Chapter-wise, topic-wise বা mixed — প্রতিবার নতুন প্রশ্ন। প্রতি MCQ-এর জন্য ১ মিনিট, কোনো negative marking নেই।",
    mode:"পরীক্ষার ধরন",modeChapter:"Chapter-wise",modeTopic:"Topic-wise",modeMixed:"Mixed (সব অধ্যায়)",
    selectChapter:"অধ্যায় বেছে নাও",selectTopic:"টপিক বেছে নাও",count:"প্রশ্নের সংখ্যা",start:"পরীক্ষা শুরু করো",
    poolNote:"এই সিলেকশনে মোট প্রশ্ন আছে",question:"প্রশ্ন",of:"এর মধ্যে",next:"পরের প্রশ্ন",prev:"আগের প্রশ্ন",submit:"জমা দাও",
    result:"তোমার ফলাফল",correct:"সঠিক",wrong:"ভুল",unanswered:"উত্তর দাওনি",review:"প্রশ্নগুলো আবার দেখো",
    yourAnswer:"তোমার উত্তর",rightAnswer:"সঠিক উত্তর",retryWrong:"শুধু ভুলগুলো আবার practice করো",again:"আবার পরীক্ষা দাও",
    progressTitle:"আমার অগ্রগতি",topicsDone:"সম্পন্ন টপিক",examsTaken:"দেওয়া পরীক্ষা",avgScore:"গড় স্কোর",wrongBank:"ভুল প্রশ্নের ব্যাংক",
    noData:"এখনো কোনো তথ্য নেই। একটা টপিক পড়ে assessment দাও!",resetProgress:"অগ্রগতি মুছে ফেলো",
    loginTitle:"Gmail দিয়ে Login",loginBody:"GitHub Pages-এ hosting করেও Gmail login সম্ভব — Firebase Authentication (free) ব্যবহার করে। Site owner-কে একবার Firebase project খুলে Google sign-in চালু করে config বসাতে হবে। ততদিন guest হিসেবে সব পড়া ও practice করা যাবে; অগ্রগতি এই device-এই save থাকবে।",
    guest:"Guest হিসেবে চালিয়ে যাও",lastRead:"তুমি শেষ পড়ছিলে",continueQ:"আগের জায়গা থেকে শুরু করবে?",continueBtn:"হ্যাঁ, সেখান থেকেই শুরু করি",startFresh:"না, নতুন করে দেখি",lastTopic:"শেষ পড়া টপিক",timeUp:"সময় শেষ!",backHome:"হোমে ফিরো",allChapters:"সব অধ্যায়"},
  en:{home:"Home",assessment:"MCQ Assessment",progress:"My Progress",login:"Gmail Login",
    "brand-sub":"Easy HSC ICT","footer-note":"NCTB Class XI–XII ICT · HSC 2028 · Easy Bangla & English, step by step.",
    "footer-source":"Board/year is shown only for verified board questions; other questions are labelled “Created question (board pattern)”.",
    heroTitle:"HSC ICT, made truly easy",heroText:"Every topic of all 6 chapters — easy explanation, multiple examples, then MCQ and CQ practice. Fresh questions in every assessment, so you learn instead of memorising.",
    chapters:"Chapters",topics:"Topics",mcqs:"MCQs",cqs:"CQs",search:"Search topics… e.g. logic gate, HTML, loop",
    chapter:"Chapter",open:"Start reading",done:"Done",markDone:"Mark topic as done",markedDone:"Marked as done",
    examples:"Examples",keyPoints:"Remember",practiceTopic:"Practice MCQs of this topic",cqPractice:"Creative Questions (CQ)",
    model:"Show model answer",importance:"Importance",
    assessTitle:"MCQ Assessment",assessText:"Chapter-wise, topic-wise or mixed — fresh questions every time. One minute per MCQ, no negative marking.",
    mode:"Exam type",modeChapter:"Chapter-wise",modeTopic:"Topic-wise",modeMixed:"Mixed (all chapters)",
    selectChapter:"Choose chapter",selectTopic:"Choose topic",count:"Number of questions",start:"Start exam",
    poolNote:"Questions available in this selection",question:"Question",of:"of",next:"Next",prev:"Previous",submit:"Submit",
    result:"Your result",correct:"Correct",wrong:"Wrong",unanswered:"Unanswered",review:"Review the questions",
    yourAnswer:"Your answer",rightAnswer:"Correct answer",retryWrong:"Practice only the wrong ones",again:"Take another exam",
    progressTitle:"My Progress",topicsDone:"Topics done",examsTaken:"Exams taken",avgScore:"Average score",wrongBank:"Wrong-question bank",
    noData:"No data yet. Read a topic and take an assessment!",resetProgress:"Reset progress",
    loginTitle:"Login with Gmail",loginBody:"Gmail login is possible even on GitHub Pages, using Firebase Authentication (free). The site owner needs to create a Firebase project once, enable Google sign-in, and add the config. Until then, everything works as a guest; progress is saved on this device.",
    guest:"Continue as guest",lastRead:"You last read",continueQ:"Continue from where you left off?",continueBtn:"Yes, continue there",startFresh:"No, start fresh",lastTopic:"Last topic read",timeUp:"Time up!",backHome:"Back to home",allChapters:"All chapters"}
};
const t = k => (T[lang] && T[lang][k]) || T.bn[k] || k;
const L = (obj, base) => obj[base + "_" + lang] ?? obj[base + "_bn"] ?? obj[base + "_en"] ?? "";

const chapters = DATA.chapters.slice().sort((a,b)=>a.chapter-b.chapter);
const allTopics = [];
chapters.forEach(ch => (ch.topics||[]).forEach(tp => allTopics.push({...tp, chapter: ch.chapter, chapterTitle_bn: ch.title_bn, chapterTitle_en: ch.title_en})));
const topicById = id => allTopics.find(x => x.id === id);
const mcqPool = [];
allTopics.forEach(tp => (tp.mcqs||[]).forEach((q,i) => mcqPool.push({...q, qid: tp.id+"-q"+i, topicId: tp.id, chapter: tp.chapter})));
const totalCQ = allTopics.reduce((s,tp)=>s+(tp.cqs||[]).length,0);

function applyI18n(){
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach(el => el.textContent = t(el.dataset.i18n));
  $("#brand-sub").textContent = t("brand-sub");
  $("#lang-btn").textContent = lang === "bn" ? "EN" : "বাং";
}
$("#lang-btn").addEventListener("click", () => { lang = lang === "bn" ? "en" : "bn"; store.set("iq_lang", lang); applyI18n(); route(); });
function applyTheme(){ const th = store.get("iq_theme","light"); document.documentElement.dataset.theme = th; }
$("#theme-btn").addEventListener("click", () => { const th = store.get("iq_theme","light") === "dark" ? "light" : "dark"; store.set("iq_theme", th); applyTheme(); });
$("#login-btn").addEventListener("click", async () => { if(window.ictAuthToggle && await window.ictAuthToggle()) return; showModal(`<h2>${t("loginTitle")}</h2><p>${t("loginBody")}</p><button class="btn" onclick="closeModal()">${t("guest")}</button>`); });
function showModal(html){ $("#modal-body").innerHTML = html; $("#modal").classList.remove("hidden"); }
function closeModal(){ $("#modal").classList.add("hidden"); }
window.closeModal = closeModal;
$("#modal-close").addEventListener("click", closeModal);
$("#modal").addEventListener("click", e => { if(e.target.id === "modal") closeModal(); });

const stars = n => "★".repeat(n||3) + "☆".repeat(5-(n||3));
const doneSet = () => new Set(store.get("iq_done", []));
const lastTopic = () => { const l = store.get("iq_last", null); return l && topicById(l.id) ? {...topicById(l.id), at:l.at} : null; };
function continueBanner(){
  const lt = lastTopic(); if(!lt) return "";
  return `<section class="continue-banner">
    <div class="grow"><small>${t("lastRead")} · ${t("chapter")} ${lt.chapter}</small>
    <h3>${esc(L(lt,"title"))}</h3><p>${t("continueQ")}</p></div>
    <a class="btn gold" href="#/topic/${lt.id}">${t("continueBtn")} →</a>
    <button class="btn secondary" id="dismiss-continue">${t("startFresh")}</button>
  </section>`;
}
function wireContinue(){ const b=$("#dismiss-continue"); if(b) b.onclick=()=>{ const el=$(".continue-banner"); if(el) el.remove(); }; }

function viewHome(){
  const done = doneSet();
  $("#app").innerHTML = `
  <section class="hero">
    <h1>HSC ICT<br>Preparation</h1>
    <p style="margin-top:22px"><a class="btn gold" href="#/assessment">${t("assessment")} →</a></p>
  </section>
  ${continueBanner()}
  <div class="howto-card">
    <h3>${lang==="bn"?"💡 পড়ার সময় নতুন শব্দ বুঝতে না পারলে?":"💡 Stuck on a new word while reading?"}</h3>
    <ol>
      <li>${lang==="bn"?"শব্দটি mouse দিয়ে <b>select</b> করো (মোবাইলে <b>double-tap</b> বা <b>long-press</b>)":"<b>Select</b> the word with your mouse (on mobile, <b>double-tap</b> or <b>long-press</b>)"}</li>
      <li>${lang==="bn"?"Keyboard-এ <b>Ctrl</b> চাপো":"Press <b>Ctrl</b> on the keyboard"}</li>
      <li>${lang==="bn"?"Popup-এ শব্দের <b>অর্থ, বিস্তারিত</b> আর সেই topic-এর <b>link</b> দেখাবে — যেমন Chapter 4-এ <b>router</b> পেলে Chapter 2-এর router topic-এ যাওয়া যাবে":"A popup shows the <b>meaning, details</b> and a <b>link</b> to that topic — e.g. find <b>router</b> in Chapter 4 and jump to the Chapter 2 router topic"}</li>
    </ol>
  </div>
  <div class="search-row"><input id="search" type="search" placeholder="${t("search")}"></div>
  <div id="search-results"></div>
  <div class="grid">
    ${chapters.map(ch => {
      const tps = ch.topics||[];
      const d = tps.filter(tp=>done.has(tp.id)).length;
      return `<article class="card">
        <span class="chapter-num">${t("chapter")} ${ch.chapter}</span>
        <h3>${esc(L(ch,"title"))}</h3>
        <p class="muted">${tps.length} ${t("topics")} · ${tps.reduce((s,x)=>s+(x.mcqs||[]).length,0)} ${t("mcqs")} · ${tps.reduce((s,x)=>s+(x.cqs||[]).length,0)} ${t("cqs")}${d?` · ${d}/${tps.length} ${t("done")}`:""}</p>
        <a class="btn secondary" href="#/chapter/${ch.chapter}">${t("open")} →</a>
      </article>`;}).join("")}
  </div>`;
  wireContinue();
  $("#search").addEventListener("input", e => {
    const q = e.target.value.trim().toLowerCase();
    const box = $("#search-results");
    if(!q){ box.innerHTML = ""; return; }
    const hits = allTopics.filter(tp => (tp.title_bn+" "+tp.title_en).toLowerCase().includes(q)).slice(0,12);
    box.innerHTML = hits.length ? `<div class="topic-list" style="margin-bottom:18px">${hits.map(tp=>topicRow(tp)).join("")}</div>` : "";
  });
}
function topicRow(tp){
  const done = doneSet().has(tp.id);
  const isLast = (store.get("iq_last",{})||{}).id===tp.id;
  return `<a class="topic-row${isLast?" last-read":""}" href="#/topic/${tp.id}">
    <span class="grow"><strong>${esc(L(tp,"title"))}</strong><br><small class="muted">${t("chapter")} ${tp.chapter} · ${(tp.mcqs||[]).length} ${t("mcqs")} · ${(tp.cqs||[]).length} ${t("cqs")}</small></span>
    ${isLast?`<span class="last-badge">▶ ${t("lastTopic")}</span>`:""}${done?`<span class="done-badge">${t("done")}</span>`:""}
    <span class="stars" title="${t("importance")}">${stars(tp.importance)}</span>
  </a>`;
}
function viewChapter(n){
  const ch = chapters.find(c=>c.chapter===n);
  if(!ch) return viewHome();
  $("#app").innerHTML = `
    <p><a href="#/">← ${t("allChapters")}</a></p>
    <span class="chapter-num">${t("chapter")} ${ch.chapter}</span>
    <h1>${esc(L(ch,"title"))}</h1>
    <div class="topic-list">${(ch.topics||[]).map(tp=>topicRow({...tp,chapter:ch.chapter})).join("")}</div>
    <p style="margin-top:22px"><a class="btn" href="#/assessment?mode=chapter&chapter=${ch.chapter}">${t("modeChapter")} ${t("assessment")} →</a></p>`;
}

function visualHTML(tp){
  const steps = (lang==="bn" ? tp.visual_steps_bn : tp.visual_steps_en) || (L(tp,"key_points")||[]).slice(0,4);
  const caption = (lang==="bn" ? tp.visual_caption_bn : tp.visual_caption_en) || L(tp,"title");
  const cx=[90,270,450,630];
  const nodes = cx.map((x,i)=>`
    <circle class="pulse" cx="${x}" cy="80" r="34" style="animation-delay:${i*0.6}s"/>
    <circle class="node" cx="${x}" cy="80" r="30"/>
    <text x="${x}" y="87" text-anchor="middle">${i+1}</text>`).join("");
  const wires = [0,1,2].map(i=>`<path class="wire" d="M ${cx[i]+32} 80 L ${cx[i+1]-32} 80"/>
    <circle class="packet" r="7"><animateMotion dur="2.4s" begin="${i*0.6}s" repeatCount="indefinite" path="M ${cx[i]+32} 80 L ${cx[i+1]-32} 80"/></circle>`).join("");
  return `<figure class="visual-card">
    <svg class="visual-svg" viewBox="0 0 720 160" role="img" aria-label="${esc(caption)}">${wires}${nodes}</svg>
    <div class="flow-steps">${steps.map((st,i)=>`<div class="flow-step"><span class="n">${i+1}</span><br>${esc(st)}</div>`).join("")}</div>
    <figcaption>${esc(caption)}</figcaption>
  </figure>`;
}


function sideNavHTML(current){
  const done = doneSet();
  return `<aside class="side-nav" aria-label="Chapter navigation">
    <button class="btn secondary side-toggle" id="side-toggle" aria-expanded="false">☰ ${lang==="bn"?"সব অধ্যায়":"All chapters"}</button>
    <nav class="side-nav-body" id="side-nav-body">
    ${DATA.chapters.map(ch=>`
      <div class="side-ch ${current && ch.chapter===current.chapter ? "open":""}">
        <a class="side-ch-title" href="#/chapter/${ch.chapter}">${t("chapter")} ${ch.chapter}: ${esc(lang==="bn"?ch.title_bn:ch.title_en)}</a>
        ${current && ch.chapter===current.chapter ? `<ul class="side-topics">${ch.topics.map(tp=>`
          <li><a class="${tp.id===current.id?"active":""}" href="#/topic/${tp.id}">${done.has(tp.id)?"✓ ":""}${esc(L(tp,"title"))}</a></li>`).join("")}</ul>`:""}
      </div>`).join("")}
    </nav>
  </aside>`;
}
function wireSideNav(){
  const b=$("#side-toggle"), body=$("#side-nav-body");
  if(!b||!body) return;
  b.onclick=()=>{ const open=body.classList.toggle("show"); b.setAttribute("aria-expanded",open); };
}


/* ---------- Interactive labs (V4): show, don't just tell ---------- */
function labType(tp){
  const id = tp.id;
  if(tp.chapter===3 && ["ch3-t2","ch3-t3","ch3-t1"].includes(id)) return "converter";
  if(tp.chapter===3 && ["ch3-t10","ch3-t11","ch3-t9","ch3-t7","ch3-t8"].includes(id)) return "gates";
  if(tp.chapter===3) return "converter";
  if(tp.chapter===2) return "bandwidth";
  if(tp.chapter===4) return "html";
  if(tp.chapter===5) return "code";
  if(tp.chapter===6) return "sql";
  return "steps";
}
function labHTML(tp){
  const bn = lang==="bn", type = labType(tp);
  const title = bn ? "🧪 নিজে করে দেখো (Interactive Lab)" : "🧪 Try it yourself (Interactive Lab)";
  let body = "";
  if(type==="converter"){
    body = `<p>${bn?"একটা সংখ্যা লেখো, বেস বেছে নাও — তারপর Play চাপো। ভাগের প্রতিটা ধাপ একে একে দেখাবে।":"Type a number, choose a base, press Play — every division step animates."}</p>
    <div class="row"><input type="number" id="lab-num" value="13" min="0" max="100000">
    <select id="lab-base"><option value="2">${bn?"বাইনারি (2)":"Binary (2)"}</option><option value="8">${bn?"অক্টাল (8)":"Octal (8)"}</option><option value="16">${bn?"হেক্সা (16)":"Hex (16)"}</option></select>
    <button class="btn gold" id="lab-play">▶ ${bn?"অ্যানিমেশন চালাও":"Play animation"}</button></div>
    <div class="lab-steps" id="lab-steps"></div><div class="lab-result" id="lab-result"></div>`;
  } else if(type==="gates"){
    body = `<p>${bn?"A আর B বোতামে click করে 0/1 বদলাও — সব গেটের output সাথে সাথে বদলে যাবে।":"Click A and B to toggle 0/1 — every gate output updates instantly."}</p>
    <div class="row"><button class="toggle-bit" id="gate-a">0</button><strong>A</strong>
    <button class="toggle-bit" id="gate-b">1</button><strong>B</strong></div>
    <div class="lab-steps" id="gate-out"></div>`;
  } else if(type==="bandwidth"){
    body = `<p>${bn?"ফাইলের আকার আর গতির slider নাড়াও — সময় নিজে নিজে হিসাব হয়ে যাবে।":"Move the sliders — download time calculates itself."}</p>
    <div class="row"><label>${bn?"ফাইল":"File"}: <strong id="bw-size-v">80</strong> MB</label>
    <input type="range" id="bw-size" min="1" max="1000" value="80" style="flex:1"></div>
    <div class="row"><label>${bn?"গতি":"Speed"}: <strong id="bw-speed-v">8</strong> Mbps</label>
    <input type="range" id="bw-speed" min="1" max="200" value="8" style="flex:1"></div>
    <div class="lab-result" id="bw-result"></div>`;
  } else if(type==="html"){
    body = `<p>${bn?"নিচের code বদলাও — পাশে সাথে সাথে result দেখবে।":"Edit the code — see the result instantly below."}</p>
    <textarea id="html-code"><h1>আমার প্রথম ওয়েবপেজ</h1>
<p>আমি <b>HTML</b> শিখছি!</p>
<ul>
  <li>Heading</li>
  <li>Paragraph</li>
  <li>List</li>
</ul></textarea>
    <iframe id="html-preview" title="preview"></iframe>`;
  } else if(type==="code"){
    body = `<p>${bn?"Play চাপো — Python code লাইন ধরে ধরে চলবে, output একে একে আসবে।":"Press Play — the Python code runs line by line."}</p>
    <div class="code-lines" id="code-lines"></div>
    <div class="row"><button class="btn gold" id="code-play">▶ ${bn?"Code চালাও":"Run code"}</button></div>
    <div class="lab-result" id="code-out" style="font-family:Consolas,monospace"></div>`;
  } else if(type==="sql"){
    body = `<p>${bn?"Query বোতাম চাপো — কোন row গুলো বেছে নেওয়া হলো, হলুদ হয়ে দেখাবে।":"Press a query — matching rows light up."}</p>
    <div class="row">
      <button class="btn secondary" data-q="all">SELECT *</button>
      <button class="btn secondary" data-q="marks">WHERE marks &gt;= 80</button>
      <button class="btn secondary" data-q="dhaka">WHERE city='Dhaka'</button>
      <button class="btn secondary" data-q="order">ORDER BY marks DESC</button>
    </div><div id="sql-table"></div><div class="lab-result" id="sql-note"></div>`;
  } else {
    const steps = (bn?tp.visual_steps_bn:tp.visual_steps_en)||[];
    body = `<p>${bn?"Play চাপো — ধাপগুলো একে একে জ্বলে উঠবে।":"Press Play — steps light up one by one."}</p>
    <div class="lab-steps">${steps.map((s,i)=>`<div class="lab-step" data-step="${i}"><strong>${i+1}.</strong> ${esc(s)}</div>`).join("")}</div>
    <div class="row"><button class="btn gold" id="steps-play">▶ ${bn?"অ্যানিমেশন চালাও":"Play animation"}</button></div>`;
  }
  return `<section class="lab"><h3>${title}</h3>${body}</section>`;
}
function wireLab(tp){
  const bn = lang==="bn", type = labType(tp);
  if(type==="converter"){
    const btn=$("#lab-play"); if(!btn) return;
    btn.onclick=()=>{
      let n=Math.max(0,parseInt($("#lab-num").value||"0",10));
      const base=Number($("#lab-base").value), digits="0123456789ABCDEF";
      const steps=[]; let x=n;
      if(x===0) steps.push({t:`0`,r:"0"});
      while(x>0){ const q=Math.floor(x/base), r=x%base;
        steps.push({t:`${x} ÷ ${base} = ${q}`, r:digits[r]}); x=q; }
      const box=$("#lab-steps"); box.innerHTML=steps.map(s=>
        `<div class="lab-step">${esc(s.t)} <span class="rem">${bn?"ভাগশেষ":"remainder"} ${esc(s.r)}</span></div>`).join("");
      const ans = n.toString(base).toUpperCase();
      $("#lab-result").textContent="";
      steps.forEach((s,i)=>setTimeout(()=>{
        box.children[i].classList.add("on");
        if(i===steps.length-1) setTimeout(()=>{
          $("#lab-result").textContent = bn
            ? `উল্টো করে পড়ো → (${n})₁₀ = (${ans})${base===2?"₂":base===8?"₈":"₁₆"}`
            : `Read remainders upward → (${n})10 = (${ans})${base}`;
        },500);
      }, i*750));
    };
    btn.onclick();
  }
  if(type==="gates"){
    let a=0,b=1;
    const render=()=>{
      $("#gate-a").textContent=a; $("#gate-b").textContent=b;
      $("#gate-a").classList.toggle("on",!!a); $("#gate-b").classList.toggle("on",!!b);
      const rows=[["AND (A·B)",a&b],["OR (A+B)",a|b],["NOT A (Ā)",a?0:1],["NAND", (a&b)?0:1],["NOR",(a|b)?0:1],["XOR (A⊕B)",a^b],["XNOR",(a^b)?0:1]];
      $("#gate-out").innerHTML=rows.map(r=>`<div class="lab-step on"><strong>${r[0]}</strong> = <span class="rem">${r[1]}</span></div>`).join("");
    };
    $("#gate-a").onclick=()=>{a=a?0:1;render();};
    $("#gate-b").onclick=()=>{b=b?0:1;render();};
    render();
  }
  if(type==="bandwidth"){
    const calc=()=>{
      const size=Number($("#bw-size").value), speed=Number($("#bw-speed").value);
      $("#bw-size-v").textContent=size; $("#bw-speed-v").textContent=speed;
      const sec=size*8/speed;
      $("#bw-result").textContent = bn
        ? `${size} MB × 8 = ${size*8} Mb ÷ ${speed} Mbps = ${sec.toFixed(1)} সেকেন্ড`
        : `${size} MB × 8 = ${size*8} Mb ÷ ${speed} Mbps = ${sec.toFixed(1)} seconds`;
    };
    $("#bw-size").oninput=calc; $("#bw-speed").oninput=calc; calc();
  }
  if(type==="html"){
    const ta=$("#html-code"), fr=$("#html-preview");
    const render=()=>{ fr.srcdoc = `<style>body{font-family:sans-serif;padding:12px}</style>`+ta.value; };
    ta.oninput=render; render();
  }
  if(type==="code"){
    const lines=["total = 0","for i in range(1, 6):","    total = total + i","    print(i, total)","print('Sum =', total)"];
    const outs=["1 1","2 3","3 6","4 10","5 15","Sum = 15"];
    $("#code-lines").innerHTML=lines.map(l=>`<div class="cl">${esc(l)}</div>`).join("");
    $("#code-play").onclick=()=>{
      const cls=[...document.querySelectorAll("#code-lines .cl")];
      cls.forEach(c=>c.classList.remove("on")); $("#code-out").innerHTML="";
      const seq=[0,1,2,3,1,2,3,1,2,3,1,2,3,1,2,3,4];
      seq.forEach((li,i)=>setTimeout(()=>{
        cls.forEach(c=>c.classList.remove("on")); cls[li].classList.add("on");
        if(li===3) $("#code-out").innerHTML += esc(outs.shift())+"<br>";
        if(li===4) $("#code-out").innerHTML += esc(outs.shift());
      }, i*550));
    };
  }
  if(type==="sql"){
    const data=[["Rahim","Dhaka",85],["Karim","Khulna",72],["Sadia","Dhaka",92],["Nusrat","Rajshahi",64],["Arif","Dhaka",78]];
    const draw=(rows,hl,note)=>{
      $("#sql-table").innerHTML=`<table><tr><th>name</th><th>city</th><th>marks</th></tr>${
        rows.map((r,i)=>`<tr class="${hl(i,r)?"hl":""}"><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join("")}</table>`;
      $("#sql-note").textContent=note;
    };
    const run=q=>{
      if(q==="all") draw(data,()=>true, bn?"সব ৫টা row-ই এলো":"All 5 rows returned");
      if(q==="marks") draw(data,(i,r)=>r[2]>=80, bn?"শুধু marks ≥ 80 এমন ২টা row":"Only 2 rows with marks ≥ 80");
      if(q==="dhaka") draw(data,(i,r)=>r[1]==="Dhaka", bn?"Dhaka-র ৩ জন ছাত্র":"3 students from Dhaka");
      if(q==="order") draw([...data].sort((a,b)=>b[2]-a[2]),()=>false, bn?"বড় marks আগে সাজানো হলো":"Sorted by marks, highest first");
    };
    document.querySelectorAll("[data-q]").forEach(b=>b.onclick=()=>run(b.dataset.q));
    run("all");
  }
  if(type==="steps"){
    const btn=$("#steps-play"); if(!btn) return;
    btn.onclick=()=>{ const els=[...document.querySelectorAll(".lab-step")];
      els.forEach(e=>e.classList.remove("on"));
      els.forEach((e,i)=>setTimeout(()=>e.classList.add("on"), i*700)); };
    btn.onclick();
  }
}

function viewTopic(id){
  const tp = topicById(id);
  if(!tp) return viewHome();
  const done = doneSet().has(tp.id);
  store.set("iq_last", {id: tp.id, chapter: tp.chapter, at: Date.now()});
  const flat = allTopics; const idx = flat.findIndex(x=>x.id===tp.id);
  const prev = flat[idx-1], next = flat[idx+1];
  $("#app").innerHTML = `
  <div class="topic-layout">
  ${sideNavHTML(tp)}
  <article class="lecture">
    <p><a href="#/chapter/${tp.chapter}">← ${t("chapter")} ${tp.chapter}: ${esc(lang==="bn"?tp.chapterTitle_bn:tp.chapterTitle_en)}</a></p>
    <h1>${esc(L(tp,"title"))}</h1>
    <p><span class="stars">${stars(tp.importance)}</span> <span class="muted">${t("importance")}</span></p>
    <p class="term-hint term-hint-big">${lang==="bn"?"💡 নতুন শব্দ বুঝতে না পারলে শব্দটি select করে <b>Ctrl</b> চাপো (মোবাইলে double-tap বা long-press) — অর্থ দেখাবে":"💡 Select any new term and press <b>Ctrl</b> (double-tap or long-press on mobile) to see its meaning"}</p>
    ${visualHTML(tp)}
    <div class="lecture-cards">${(L(tp,"lecture")||[]).map((p,i)=>`<div class="lecture-card"><span class="lc-num">${i+1}</span><p>${nl(p)}</p></div>`).join("")}</div>
    ${labHTML(tp)}
    <h2>${t("examples")}</h2>
    ${(tp.examples||[]).map(ex=>`<div class="example">${nl(lang==="bn"?ex.bn:ex.en)}</div>`).join("")}
    <div class="keypoints"><h3 style="margin-top:0">${t("keyPoints")}</h3>
      <ul>${(L(tp,"key_points")||[]).map(k=>`<li>${nl(k)}</li>`).join("")}</ul></div>
    <p style="margin-top:20px;display:flex;gap:10px;flex-wrap:wrap">
      <button class="btn secondary" id="mark-done" ${done?"disabled":""}>${done?t("markedDone"):t("markDone")}</button>
      <a class="btn" href="#/assessment?mode=topic&topic=${tp.id}">${t("practiceTopic")} →</a>
    </p>
    <h2>${t("cqPractice")}</h2>
    ${(tp.cqs||[]).map((cq,i)=>`<details class="cq">
      <summary>CQ ${i+1} <span class="source-tag">${esc(cq.source||"")}</span></summary>
      <p>${nl(L(cq,"stimulus"))}</p>
      <ol type="a">${(L(cq,"parts")||[]).map(p=>`<li>${nl(p)}</li>`).join("")}</ol>
      <details class="qa"><summary>${t("model")}</summary><p>${nl(L(cq,"model"))}</p></details>
    </details>`).join("")}
    <nav class="prev-next">
      ${prev?`<a class="btn secondary" href="#/topic/${prev.id}">← ${esc(L(prev,"title"))}</a>`:"<span></span>"}
      ${next?`<a class="btn" href="#/topic/${next.id}">${esc(L(next,"title"))} →</a>`:""}
    </nav>
  </article>
  </div>`;
  wireSideNav(); wireLab(tp);
  const btn = $("#mark-done");
  if(btn) btn.addEventListener("click", () => {
    const s = doneSet(); s.add(tp.id); store.set("iq_done", [...s]); viewTopic(id);
  });
}

/* ---------- Assessment ---------- */
let exam = null, timerId = null;
function shuffle(a){ const x=a.slice(); for(let i=x.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [x[i],x[j]]=[x[j],x[i]]; } return x; }
function pickQuestions(pool, count){
  let seen = new Set(store.get("iq_seen", []));
  let unseen = shuffle(pool.filter(q=>!seen.has(q.qid)));
  let picked = unseen.slice(0, count);
  if(picked.length < count){
    // pool exhausted: reset seen for this pool, then fill with fresh shuffle
    pool.forEach(q=>seen.delete(q.qid));
    const rest = shuffle(pool.filter(q=>!picked.includes(q)));
    picked = picked.concat(rest.slice(0, count - picked.length));
  }
  picked.forEach(q=>seen.add(q.qid));
  store.set("iq_seen", [...seen]);
  return picked.map(q => {
    const order = shuffle([0,1,2,3]);
    return {...q, order, answerShown: order.indexOf(q.answer)};
  });
}
function viewAssessment(params){
  const mode0 = params.get("mode") || "chapter";
  const ch0 = params.get("chapter") || "1";
  const tp0 = params.get("topic") || (allTopics[0] && allTopics[0].id);
  $("#app").innerHTML = `
  <h1>${t("assessTitle")}</h1><p class="muted">${t("assessText")}</p>
  <div class="card">
    <div class="form-row"><label>${t("mode")}</label>
      <div class="seg" id="mode-seg">
        <button data-mode="chapter">${t("modeChapter")}</button>
        <button data-mode="topic">${t("modeTopic")}</button>
        <button data-mode="mixed">${t("modeMixed")}</button>
      </div></div>
    <div class="form-row" id="chapter-row"><label>${t("selectChapter")}</label>
      <select id="sel-chapter">${chapters.map(ch=>`<option value="${ch.chapter}">${t("chapter")} ${ch.chapter}: ${esc(L(ch,"title"))}</option>`).join("")}</select></div>
    <div class="form-row" id="topic-row"><label>${t("selectTopic")}</label>
      <select id="sel-topic">${allTopics.map(tp=>`<option value="${tp.id}">${t("chapter")} ${tp.chapter} · ${esc(L(tp,"title"))}</option>`).join("")}</select></div>
    <div class="form-row"><label>${t("count")}</label>
      <div class="seg" id="count-seg"><button data-count="10">10</button><button data-count="25">25</button><button data-count="50">50</button></div></div>
    <p class="muted" id="pool-note"></p>
    <button class="btn" id="start-btn">${t("start")} →</button>
  </div>`;
  let mode = mode0, count = 10;
  const selCh = $("#sel-chapter"), selTp = $("#sel-topic");
  selCh.value = ch0; if(tp0) selTp.value = tp0;
  function pool(){
    if(mode==="chapter") return mcqPool.filter(q=>q.chapter===Number(selCh.value));
    if(mode==="topic") return mcqPool.filter(q=>q.topicId===selTp.value);
    return mcqPool;
  }
  function refresh(){
    document.querySelectorAll("#mode-seg button").forEach(b=>b.classList.toggle("active", b.dataset.mode===mode));
    document.querySelectorAll("#count-seg button").forEach(b=>b.classList.toggle("active", Number(b.dataset.count)===count));
    $("#chapter-row").style.display = mode==="chapter" ? "" : "none";
    $("#topic-row").style.display = mode==="topic" ? "" : "none";
    $("#pool-note").textContent = `${t("poolNote")}: ${pool().length}`;
  }
  document.querySelectorAll("#mode-seg button").forEach(b=>b.addEventListener("click",()=>{mode=b.dataset.mode;refresh();}));
  document.querySelectorAll("#count-seg button").forEach(b=>b.addEventListener("click",()=>{count=Number(b.dataset.count);refresh();}));
  selCh.addEventListener("change", refresh); selTp.addEventListener("change", refresh);
  $("#start-btn").addEventListener("click", () => startExam(pool(), count));
  refresh();
}
function startExam(pool, count){
  const qs = pickQuestions(pool, Math.min(count, pool.length));
  exam = { qs, idx: 0, answers: new Array(qs.length).fill(-1), secondsLeft: qs.length * 60, submitted: false };
  renderExam();
  clearInterval(timerId);
  timerId = setInterval(() => {
    if(!exam || exam.submitted){ clearInterval(timerId); return; }
    exam.secondsLeft--;
    const el = $("#timer");
    if(el){ el.textContent = fmtTime(exam.secondsLeft); el.classList.toggle("low", exam.secondsLeft <= 60); }
    if(exam.secondsLeft <= 0){ clearInterval(timerId); submitExam(true); }
  }, 1000);
}
const fmtTime = s => `${String(Math.floor(Math.max(s,0)/60)).padStart(2,"0")}:${String(Math.max(s,0)%60).padStart(2,"0")}`;
function renderExam(){
  const q = exam.qs[exam.idx];
  const opts = q.order.map(i => (lang==="bn"?q.options_bn:q.options_en)[i]);
  $("#app").innerHTML = `
  <div class="exam-head">
    <strong>${t("question")} ${exam.idx+1} ${t("of")} ${exam.qs.length}</strong>
    <div class="progressbar"><div style="width:${(exam.idx+1)/exam.qs.length*100}%"></div></div>
    <span class="timer" id="timer">${fmtTime(exam.secondsLeft)}</span>
  </div>
  <div class="card">
    <p><span class="source-tag">${esc(q.source||"")}</span></p>
    <h2 style="line-height:1.5">${nl(lang==="bn"?q.q_bn:q.q_en)}</h2>
    <div class="options">
      ${opts.map((o,i)=>`<button class="option ${exam.answers[exam.idx]===i?"selected":""}" data-opt="${i}">${"কখগঘ"[i] && lang==="bn" ? "কখগঘ"[i] : "ABCD"[i]}. ${nl(o)}</button>`).join("")}
    </div>
    <p style="display:flex;gap:10px;flex-wrap:wrap">
      <button class="btn secondary" id="prev-btn" ${exam.idx===0?"disabled":""}>← ${t("prev")}</button>
      ${exam.idx < exam.qs.length-1
        ? `<button class="btn" id="next-btn">${t("next")} →</button>`
        : `<button class="btn gold" id="submit-btn">${t("submit")}</button>`}
    </p>
  </div>`;
  document.querySelectorAll(".option").forEach(b=>b.addEventListener("click",()=>{
    exam.answers[exam.idx] = Number(b.dataset.opt); renderExam();
  }));
  const prev=$("#prev-btn"), next=$("#next-btn"), sub=$("#submit-btn");
  if(prev) prev.addEventListener("click",()=>{exam.idx--;renderExam();});
  if(next) next.addEventListener("click",()=>{exam.idx++;renderExam();});
  if(sub) sub.addEventListener("click",()=>submitExam(false));
}
function submitExam(timeUp){
  if(!exam || exam.submitted) return;
  exam.submitted = true; clearInterval(timerId);
  let correct=0, wrong=0, blank=0;
  const wrongIds = new Set(store.get("iq_wrong", []));
  exam.qs.forEach((q,i)=>{
    if(exam.answers[i]===-1) blank++;
    else if(exam.answers[i]===q.answerShown){ correct++; wrongIds.delete(q.qid); }
    else { wrong++; wrongIds.add(q.qid); }
  });
  store.set("iq_wrong", [...wrongIds]);
  const results = store.get("iq_results", []);
  results.push({date:new Date().toISOString(), total:exam.qs.length, correct});
  store.set("iq_results", results);
  const pct = Math.round(correct/exam.qs.length*100);
  $("#app").innerHTML = `
  <div class="card" style="text-align:center">
    ${timeUp?`<p class="muted">${t("timeUp")}</p>`:""}
    <h1>${t("result")}</h1>
    <div class="score-big">${correct}/${exam.qs.length}</div>
    <p>${pct}% · ${t("correct")}: ${correct} · ${t("wrong")}: ${wrong} · ${t("unanswered")}: ${blank}</p>
    <p style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
      ${wrong?`<button class="btn gold" id="retry-wrong">${t("retryWrong")}</button>`:""}
      <a class="btn" href="#/assessment">${t("again")}</a>
      <a class="btn secondary" href="#/">${t("backHome")}</a>
    </p>
  </div>
  <h2>${t("review")}</h2>
  ${exam.qs.map((q,i)=>{
    const opts = q.order.map(x=>(lang==="bn"?q.options_bn:q.options_en)[x]);
    return `<div class="card" style="margin-bottom:12px">
      <p><strong>${i+1}.</strong> ${nl(lang==="bn"?q.q_bn:q.q_en)} <span class="source-tag">${esc(q.source||"")}</span></p>
      <div class="options">${opts.map((o,j)=>`<button class="option ${j===q.answerShown?"correct":(j===exam.answers[i]?"wrong":"")}" disabled>${"ABCD"[j]}. ${nl(o)}</button>`).join("")}</div>
      <p class="muted">${nl(lang==="bn"?q.explanation_bn:q.explanation_en)}</p>
    </div>`;}).join("")}`;
  const rw = $("#retry-wrong");
  if(rw) rw.addEventListener("click", ()=>{
    const wrongQs = exam.qs.filter((q,i)=>exam.answers[i]!==q.answerShown && exam.answers[i]!==-1);
    startExam(wrongQs.map(q=>mcqPool.find(m=>m.qid===q.qid)).filter(Boolean), wrongQs.length);
  });
}
function viewProgress(){
  const done = doneSet(), results = store.get("iq_results", []), wrong = store.get("iq_wrong", []);
  const avg = results.length ? Math.round(results.reduce((s,r)=>s+r.correct/r.total,0)/results.length*100) : 0;
  $("#app").innerHTML = `
  <h1>${t("progressTitle")}</h1>
  ${continueBanner()}
  ${!done.size && !results.length ? `<p class="muted">${t("noData")}</p>` : ""}
  <div class="grid">
    <div class="card"><div class="score-big">${done.size}/${allTopics.length}</div><p>${t("topicsDone")}</p></div>
    <div class="card"><div class="score-big">${results.length}</div><p>${t("examsTaken")}</p></div>
    <div class="card"><div class="score-big">${avg}%</div><p>${t("avgScore")}</p></div>
    <div class="card"><div class="score-big">${wrong.length}</div><p>${t("wrongBank")}</p>
      ${wrong.length?`<button class="btn gold" id="wrong-practice">${t("retryWrong")}</button>`:""}</div>
  </div>
  <p style="margin-top:22px"><button class="btn secondary" id="reset-btn">${t("resetProgress")}</button></p>`;
  wireContinue();
  const wp = $("#wrong-practice");
  if(wp) wp.addEventListener("click", ()=>{
    const pool = mcqPool.filter(q=>wrong.includes(q.qid));
    startExam(pool, Math.min(25, pool.length));
  });
  $("#reset-btn").addEventListener("click", ()=>{
    ["iq_done","iq_results","iq_wrong","iq_seen","iq_last"].forEach(k=>localStorage.removeItem(k)); viewProgress();
  });
}
function route(){
  clearInterval(timerId);
  const hash = location.hash || "#/";
  const [path, query] = hash.slice(2).split("?");
  const parts = path.split("/").filter(Boolean);
  const params = new URLSearchParams(query || "");
  window.scrollTo(0,0);
  if(parts[0]==="chapter") return viewChapter(Number(parts[1]));
  if(parts[0]==="topic") return viewTopic(parts[1]);
  if(parts[0]==="assessment") return viewAssessment(params);
  if(parts[0]==="progress") return viewProgress();
  return viewHome();
}
window.addEventListener("hashchange", route);
applyTheme(); applyI18n(); route();


/* ---------- Term popup: select a term + press Ctrl ---------- */
const TERM_TOPIC={"global village": "ch1-t1", "virtual reality": "ch1-t2", "artificial intelligence": "ch1-t3", "machine learning": "ch1-t3", "deep learning": "ch1-t3", "neural network": "ch1-t3", "robotics": "ch1-t4", "robot": "ch1-t4", "iot": "ch1-t5", "big data": "ch1-t6", "software engineering": "ch1-t7", "sdlc": "ch1-t7", "biometrics": "ch1-t9", "cryosurgery": "ch1-t9", "laparoscopic surgery": "ch1-t9", "telemedicine": "ch1-t9", "nanotechnology": "ch1-t10", "genetic engineering": "ch1-t10", "bioinformatics": "ch1-t10", "cyber security": "ch1-t11", "phishing": "ch1-t11", "malware": "ch1-t11", "virus": "ch1-t11", "ransomware": "ch1-t11", "hacking": "ch1-t11", "firewall": "ch1-t11", "plagiarism": "ch1-t11", "copyright": "ch1-t11", "e-commerce": "ch1-t12", "e-governance": "ch1-t12", "outsourcing": "ch1-t12", "freelancing": "ch1-t12", "digital divide": "ch1-t12", "data communication": "ch2-t1", "bandwidth": "ch2-t1", "bit": "ch2-t1", "byte": "ch2-t1", "synchronous": "ch2-t2", "asynchronous": "ch2-t2", "simplex": "ch2-t3", "half duplex": "ch2-t3", "full duplex": "ch2-t3", "twisted pair": "ch2-t4", "coaxial cable": "ch2-t5", "optical fibre": "ch2-t5", "attenuation": "ch2-t5", "bluetooth": "ch2-t7", "wi-fi": "ch2-t7", "wimax": "ch2-t7", "mobile generation": "ch2-t8", "satellite": "ch2-t9", "artificial satellite": "ch2-t9", "gps": "ch2-t9", "lan": "ch2-t10", "wan": "ch2-t10", "man": "ch2-t10", "pan": "ch2-t10", "topology": "ch2-t11", "router": "ch2-t11", "switch": "ch2-t11", "hub": "ch2-t11", "modem": "ch2-t11", "nic": "ch2-t11", "mac address": "ch2-t11", "repeater": "ch2-t11", "gateway": "ch2-t11", "osi model": "ch2-t12", "cloud computing": "ch2-t12", "protocol": "ch2-t12", "tcp/ip": "ch2-t12", "packet": "ch2-t12", "noise": "ch2-t1", "number system": "ch3-t1", "binary": "ch3-t2", "decimal": "ch3-t2", "octal": "ch3-t2", "hexadecimal": "ch3-t2", "base": "ch3-t1", "msb": "ch3-t3", "lsb": "ch3-t3", "carry": "ch3-t4", "complement": "ch3-t5", "2's complement": "ch3-t5", "signed number": "ch3-t5", "ascii": "ch3-t6", "unicode": "ch3-t6", "bcd": "ch3-t6", "boolean algebra": "ch3-t7", "de morgan": "ch3-t8", "truth table": "ch3-t9", "logic gate": "ch3-t10", "and gate": "ch3-t10", "or gate": "ch3-t10", "not gate": "ch3-t10", "xor gate": "ch3-t10", "xnor gate": "ch3-t10", "nand gate": "ch3-t11", "nor gate": "ch3-t11", "universal gate": "ch3-t11", "encoder": "ch3-t12", "decoder": "ch3-t12", "adder": "ch3-t12", "half adder": "ch3-t12", "full adder": "ch3-t12", "flip-flop": "ch3-t13", "register": "ch3-t13", "counter": "ch3-t13", "internet": "ch4-t1", "www": "ch4-t1", "browser": "ch4-t1", "server": "ch4-t1", "client": "ch4-t1", "http": "ch4-t1", "webpage": "ch4-t2", "website": "ch4-t2", "static website": "ch4-t2", "dynamic website": "ch4-t2", "homepage": "ch4-t2", "ip address": "ch4-t3", "dns": "ch4-t3", "url": "ch4-t3", "domain": "ch4-t3", "hosting": "ch4-t3", "html": "ch4-t4", "tag": "ch4-t4", "element": "ch4-t4", "attribute": "ch4-t4", "hyperlink": "ch4-t7", "table": "ch4-t9", "form": "ch4-t10", "input": "ch4-t10", "css": "ch4-t12", "selector": "ch4-t12", "programming language": "ch5-t1", "compiler": "ch5-t1", "interpreter": "ch5-t1", "algorithm": "ch5-t3", "flowchart": "ch5-t3", "pseudocode": "ch5-t3", "variable": "ch5-t4", "data type": "ch5-t4", "operator": "ch5-t5", "condition": "ch5-t6", "loop": "ch5-t7", "list": "ch5-t9", "index": "ch5-t9", "tuple": "ch5-t10", "string": "ch5-t11", "dictionary": "ch5-t12", "set": "ch5-t12", "function": "ch5-t13", "file handling": "ch5-t14", "oop": "ch5-t14", "class": "ch5-t14", "object": "ch5-t14", "syntax": "ch5-t4", "bug": "ch5-t3", "database": "ch6-t1", "dbms": "ch6-t1", "data redundancy": "ch6-t1", "rdbms": "ch6-t2", "db table": "ch6-t2", "field": "ch6-t2", "record": "ch6-t2", "entity": "ch6-t2", "primary key": "ch6-t3", "foreign key": "ch6-t3", "candidate key": "ch6-t3", "composite key": "ch6-t3", "relationship": "ch6-t4", "sql": "ch6-t5", "ddl": "ch6-t5", "dml": "ch6-t6", "query": "ch6-t7", "join": "ch6-t8", "sqlite": "ch6-t9", "sorting": "ch6-t10", "db index": "ch6-t10", "encryption": "ch6-t11", "backup": "ch6-t11", "transaction": "ch6-t12", "acid": "ch6-t12", "nosql": "ch6-t12"};
const BN_ALIAS={"বাইনারি": "binary", "অক্টাল": "octal", "হেক্সা": "hexadecimal", "হেক্সাডেসিমাল": "hexadecimal", "দশমিক": "decimal", "সংখ্যা পদ্ধতি": "number system", "বিট": "bit", "বাইট": "byte", "পরিপূরক": "complement", "সত্যক সারণি": "truth table", "লজিক গেট": "logic gate", "এনকোডার": "encoder", "ডিকোডার": "decoder", "অ্যাডার": "adder", "ফ্লিপ-ফ্লপ": "flip-flop", "ফ্লিপফ্লপ": "flip-flop", "রেজিস্টার": "register", "কাউন্টার": "counter", "বুলিয়ান": "boolean algebra", "ইন্টারনেট": "internet", "ওয়েবসাইট": "website", "ওয়েবপেজ": "webpage", "ব্রাউজার": "browser", "সার্ভার": "server", "ক্লায়েন্ট": "client", "ডোমেইন": "domain", "হোস্টিং": "hosting", "রাউটার": "router", "সুইচ": "switch", "হাব": "hub", "মডেম": "modem", "ব্যান্ডউইথ": "bandwidth", "টপোলজি": "topology", "স্যাটেলাইট": "satellite", "অপটিক্যাল ফাইবার": "optical fibre", "ব্লুটুথ": "bluetooth", "ওয়াই-ফাই": "wi-fi", "ওয়াইফাই": "wi-fi", "প্রোটোকল": "protocol", "ক্লাউড": "cloud computing", "প্যাকেট": "packet", "হাইপারলিংক": "hyperlink", "ট্যাগ": "tag", "অ্যাট্রিবিউট": "attribute", "ফর্ম": "form", "ইনপুট": "input", "সিলেক্টর": "selector", "অ্যালগরিদম": "algorithm", "ফ্লোচার্ট": "flowchart", "ভেরিয়েবল": "variable", "লুপ": "loop", "ফাংশন": "function", "লিস্ট": "list", "টাপল": "tuple", "স্ট্রিং": "string", "ডিকশনারি": "dictionary", "কম্পাইলার": "compiler", "ইন্টারপ্রেটার": "interpreter", "ডেটাবেস": "database", "টেবিল": "db table", "ফিল্ড": "field", "রেকর্ড": "record", "প্রাইমারি কী": "primary key", "ফরেন কী": "foreign key", "কুয়েরি": "query", "এনক্রিপশন": "encryption", "ব্যাকআপ": "backup", "বিশ্বগ্রাম": "global village", "কৃত্রিম বুদ্ধিমত্তা": "artificial intelligence", "রোবট": "robot", "রোবোটিক্স": "robotics", "ভার্চুয়াল রিয়েলিটি": "virtual reality", "বায়োমেট্রিক্স": "biometrics", "ন্যানোটেকনোলজি": "nanotechnology", "ফায়ারওয়াল": "firewall", "ম্যালওয়্যার": "malware", "ভাইরাস": "virus", "হ্যাকিং": "hacking", "কপিরাইট": "copyright", "ই-কমার্স": "e-commerce", "ডেটা": "data communication", "তথ্য": "ict", "নেটওয়ার্ক": "lan", "কেবল": "twisted pair", "কোঅ্যাক্সিয়াল": "coaxial cable", "ইউনিকোড": "unicode", "কোড": "bcd", "শর্ত": "condition", "অপারেটর": "operator", "সিনট্যাক্স": "syntax", "ক্লাস": "class", "অবজেক্ট": "object", "সম্পর্ক": "relationship", "সর্টিং": "sorting", "ইনডেক্স": "db index", "লেনদেন": "transaction"};
function lookupTerm(raw){
  const g = window.ICT_GLOSSARY || {};
  let key = String(raw||"").trim().toLowerCase().replace(/[.,;:!?()\[\]{}"'“”‘’]/g,"").replace(/\s+/g," ");
  if(!key) return null;
  if(g[key]) return {...g[key], _topic: TERM_TOPIC[key]};
  if(BN_ALIAS[key] && g[BN_ALIAS[key]]) return {...g[BN_ALIAS[key]], _topic: TERM_TOPIC[BN_ALIAS[key]]};
  const words = key.split(" ");
  for(let n=Math.min(3,words.length); n>=1; n--){
    for(let i=0;i+n<=words.length;i++){
      const cand = words.slice(i,i+n).join(" ");
      if(g[cand]) return {...g[cand], _topic: TERM_TOPIC[cand]};
      if(BN_ALIAS[cand] && g[BN_ALIAS[cand]]) return {...g[BN_ALIAS[cand]], _topic: TERM_TOPIC[BN_ALIAS[cand]]};
    }
  }
  return null;
}
function closeTermPopup(){ const el=$("#term-popup"); if(el) el.remove(); }
function showTermPopup(entry, rect){
  closeTermPopup();
  if(!entry._topic && entry.term) entry={...entry,_topic:TERM_TOPIC[String(entry.term).toLowerCase()]};
  const bn = lang==="bn";
  const div=document.createElement("div");
  div.id="term-popup"; div.className="term-popup";
  div.innerHTML=`<button class="term-close" aria-label="Close">×</button>
    <h4>${esc(entry.term)}</h4>
    <p>${nl(bn?entry.bn:entry.en)}</p>
    <p class="muted">${nl(bn?(entry.bn_detail||""):(entry.en_detail||""))}</p>
    ${entry._topic && topicById(entry._topic) ? `<a class="btn term-topic-link" href="#/topic/${entry._topic}">📖 ${bn?"বিস্তারিত পড়ো":"Read in detail"}: ${t("chapter")} ${topicById(entry._topic).chapter} — ${esc(L(topicById(entry._topic),"title"))} →</a>` : ""}`;
  document.body.appendChild(div);
  const w=Math.min(360, window.innerWidth-24);
  div.style.width=w+"px";
  let x=Math.min(Math.max(12, rect.left), window.innerWidth-w-12);
  let y=rect.bottom+10;
  if(y+div.offsetHeight>window.innerHeight-12) y=Math.max(12, rect.top-div.offsetHeight-10);
  div.style.left=x+"px"; div.style.top=y+"px";
  div.querySelector(".term-close").onclick=closeTermPopup;
  const tl=div.querySelector(".term-topic-link"); if(tl) tl.onclick=closeTermPopup;
}
document.addEventListener("keydown", e=>{
  if(e.key!=="Control") return;
  const sel=window.getSelection();
  const text=sel?sel.toString().trim():"";
  if(!text) return;
  const entry=lookupTerm(text);
  e.preventDefault();
  const rect=sel.rangeCount?sel.getRangeAt(0).getBoundingClientRect():{left:20,bottom:80,top:60};
  if(entry){ showTermPopup(entry, rect); return; }
  showWebTermPopup(text, rect);
});
document.addEventListener("mousedown", e=>{ if(!e.target.closest("#term-popup")) closeTermPopup(); });
document.addEventListener("keydown", e=>{ if(e.key==="Escape") closeTermPopup(); });


/* Term not in glossary: fetch a short summary from Wikipedia (free, no key) */
async function showWebTermPopup(text, rect){
  const bn = lang==="bn";
  const title = text.trim().replace(/\s+/g," ");
  showTermPopup({term:title, bn:"খুঁজছি…", en:"Searching…", bn_detail:"", en_detail:""}, rect);
  const cacheKey="iq_term_"+title.toLowerCase();
  try{
    const cached=store.get(cacheKey,null);
    if(cached){ showTermPopup(cached, rect); return; }
    const langs = bn ? ["bn","en"] : ["en","bn"];
    let found=null;
    for(const L of langs){
      const url=`https://${L}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`;
      const r=await fetch(url);
      if(!r.ok) continue;
      const j=await r.json();
      if(j && j.extract){ found={j,L}; break; }
    }
    if(!found){
      // try search API for closest title
      const r=await fetch(`https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(title)}&format=json&origin=*&srlimit=1`);
      const j=await r.json();
      const hit=j&&j.query&&j.query.search&&j.query.search[0];
      if(hit){
        const r2=await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(hit.title)}`);
        if(r2.ok){ const j2=await r2.json(); if(j2.extract) found={j:j2,L:"en"}; }
      }
    }
    if(found){
      const entry={term:found.j.title||title,
        bn:found.j.extract, en:found.j.extract,
        bn_detail:"সূত্র: Wikipedia — বিস্তারিত পড়তে নিচের লিংকে যাও।",
        en_detail:"Source: Wikipedia — open the link below for details."};
      store.set(cacheKey, entry);
      showTermPopup(entry, rect);
      const pop=$("#term-popup");
      if(pop && found.j.content_urls){
        const a=document.createElement("a");
        a.href=found.j.content_urls.desktop.page; a.target="_blank"; a.rel="noopener";
        a.textContent=bn?"Wikipedia-তে বিস্তারিত →":"Read more on Wikipedia →";
        a.className="btn secondary"; a.style.marginTop="6px";
        pop.appendChild(a);
      }
    }else{
      showTermPopup({term:title,
        bn:"এই শব্দের অর্থ পাওয়া গেল না। বানান ঠিক আছে কিনা দেখো, বা শুধু মূল শব্দটি select করো।",
        en:"No meaning found. Check the spelling, or select just the main term.",
        bn_detail:"", en_detail:""}, rect);
    }
  }catch(err){
    showTermPopup({term:title,
      bn:"ইন্টারনেট থেকে অর্থ আনা গেল না। নেট সংযোগ ঠিক আছে কিনা দেখো।",
      en:"Could not fetch the meaning. Check your internet connection.",
      bn_detail:"", en_detail:""}, rect);
  }
}


/* Mobile: double-tap a word, or long-press select -> floating "meaning" button */
function popupForSelection(){
  const sel=window.getSelection();
  const text=sel?sel.toString().trim():"";
  if(!text) return false;
  const rect=sel.rangeCount?sel.getRangeAt(0).getBoundingClientRect():{left:20,bottom:80,top:60};
  const entry=lookupTerm(text);
  if(entry) showTermPopup(entry, rect); else showWebTermPopup(text, rect);
  return true;
}
document.addEventListener("dblclick", e=>{
  if(e.target.closest("#term-popup")||e.target.closest("input,textarea,select,a,button")) return;
  popupForSelection();
});
let selBtnTimer=null;
document.addEventListener("selectionchange", ()=>{
  clearTimeout(selBtnTimer);
  selBtnTimer=setTimeout(()=>{
    const old=$("#term-sel-btn"); if(old) old.remove();
    if(!window.matchMedia("(pointer: coarse)").matches) return;
    const sel=window.getSelection();
    const text=sel?sel.toString().trim():"";
    if(!text || text.length>60 || !sel.rangeCount) return;
    const rect=sel.getRangeAt(0).getBoundingClientRect();
    const btn=document.createElement("button");
    btn.id="term-sel-btn"; btn.className="term-sel-btn";
    btn.textContent=lang==="bn"?"💡 অর্থ দেখো":"💡 Meaning";
    btn.style.left=Math.min(Math.max(12,rect.left),window.innerWidth-130)+"px";
    btn.style.top=Math.max(12,rect.top-52)+"px";
    btn.onclick=()=>{ btn.remove(); popupForSelection(); };
    document.body.appendChild(btn);
    setTimeout(()=>{ if(btn.isConnected) btn.remove(); }, 6000);
  }, 450);
});
