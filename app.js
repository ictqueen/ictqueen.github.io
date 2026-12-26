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
    guest:"Guest হিসেবে চালিয়ে যাও",timeUp:"সময় শেষ!",backHome:"হোমে ফিরো",allChapters:"সব অধ্যায়"},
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
    guest:"Continue as guest",timeUp:"Time up!",backHome:"Back to home",allChapters:"All chapters"}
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

function viewHome(){
  const done = doneSet();
  $("#app").innerHTML = `
  <section class="hero">
    <h1>${t("heroTitle")}</h1><p>${t("heroText")}</p>
    <div class="stats">
      <span class="stat">${chapters.length} ${t("chapters")}</span>
      <span class="stat">${allTopics.length} ${t("topics")}</span>
      <span class="stat">${mcqPool.length} ${t("mcqs")}</span>
      <span class="stat">${totalCQ} ${t("cqs")}</span>
    </div>
    <p style="margin-top:18px"><a class="btn gold" href="#/assessment">${t("assessment")} →</a></p>
  </section>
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
  return `<a class="topic-row" href="#/topic/${tp.id}">
    <span class="grow"><strong>${esc(L(tp,"title"))}</strong><br><small class="muted">${t("chapter")} ${tp.chapter} · ${(tp.mcqs||[]).length} ${t("mcqs")} · ${(tp.cqs||[]).length} ${t("cqs")}</small></span>
    ${done?`<span class="done-badge">${t("done")}</span>`:""}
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
      <div class="side-ch ${current && ch.id===current.chapter ? "open":""}">
        <a class="side-ch-title" href="#/chapter/${ch.id}">${t("chapter")} ${ch.id}: ${esc(lang==="bn"?ch.title_bn:ch.title_en)}</a>
        ${current && ch.id===current.chapter ? `<ul class="side-topics">${ch.topics.map(tp=>`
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

function viewTopic(id){
  const tp = topicById(id);
  if(!tp) return viewHome();
  const done = doneSet().has(tp.id);
  const flat = allTopics(); const idx = flat.findIndex(x=>x.id===tp.id);
  const prev = flat[idx-1], next = flat[idx+1];
  $("#app").innerHTML = `
  <div class="topic-layout">
  ${sideNavHTML(tp)}
  <article class="lecture">
    <p><a href="#/chapter/${tp.chapter}">← ${t("chapter")} ${tp.chapter}: ${esc(lang==="bn"?tp.chapterTitle_bn:tp.chapterTitle_en)}</a></p>
    <h1>${esc(L(tp,"title"))}</h1>
    <p><span class="stars">${stars(tp.importance)}</span> <span class="muted">${t("importance")}</span></p>
    ${visualHTML(tp)}
    ${(L(tp,"lecture")||[]).map(p=>`<p>${nl(p)}</p>`).join("")}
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
  ${!done.size && !results.length ? `<p class="muted">${t("noData")}</p>` : ""}
  <div class="grid">
    <div class="card"><div class="score-big">${done.size}/${allTopics.length}</div><p>${t("topicsDone")}</p></div>
    <div class="card"><div class="score-big">${results.length}</div><p>${t("examsTaken")}</p></div>
    <div class="card"><div class="score-big">${avg}%</div><p>${t("avgScore")}</p></div>
    <div class="card"><div class="score-big">${wrong.length}</div><p>${t("wrongBank")}</p>
      ${wrong.length?`<button class="btn gold" id="wrong-practice">${t("retryWrong")}</button>`:""}</div>
  </div>
  <p style="margin-top:22px"><button class="btn secondary" id="reset-btn">${t("resetProgress")}</button></p>`;
  const wp = $("#wrong-practice");
  if(wp) wp.addEventListener("click", ()=>{
    const pool = mcqPool.filter(q=>wrong.includes(q.qid));
    startExam(pool, Math.min(25, pool.length));
  });
  $("#reset-btn").addEventListener("click", ()=>{
    ["iq_done","iq_results","iq_wrong","iq_seen"].forEach(k=>localStorage.removeItem(k)); viewProgress();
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
