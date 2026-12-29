"use strict";
const DATA = { chapters: window.ICT_META || [] };
const $ = (s, el=document) => el.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const nl = s => esc(s).split("\n").map(line=>{
  const m=line.match(/^( +)(.*)$/);
  const body=m?("&nbsp;".repeat(m[1].length*2)+m[2]):line;
  return /^(\s*)(print|for |while |if |elif|else|def |return|import|class |SELECT|INSERT|UPDATE|DELETE|CREATE|<)/.test(line)||m
    ? `<span class="code-line">${body}</span>` : body;
}).join("<br>");
const store = {
  get(k, d){ try{ const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; }catch(e){ return d; } },
  set(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} if(window.ictSyncProgress && k.startsWith("iq_")) window.ictSyncProgress(); }
};
let lang = store.get("iq_lang", "bn");
const T = {
  bn:{home:"হোম",assessment:"MCQ Assessment",progress:"আমার প্রোগ্রেস",login:"Gmail Login",
    "brand-sub":"HSC ICT সহজ পাঠ","footer-note":"NCTB Class XI–XII ICT · HSC 2028 · সহজ বাংলায়, ধাপে ধাপে।",
    "footer-source":"বোর্ড প্রশ্নে বোর্ড/সাল শুধু যাচাই করা হলে দেওয়া হয়; বাকি প্রশ্ন “তৈরি প্রশ্ন (বোর্ড প্যাটার্ন)” হিসেবে চিহ্নিত।",
    heroTitle:"HSC ICT, একদম সহজ করে",heroText:"বইয়ের ৬টি অধ্যায়ের প্রতিটি টপিক — সহজ ব্যাখ্যা, একাধিক উদাহরণ, তারপর MCQ ও CQ প্র্যাকটিস। প্রতিবার assessment-এ নতুন প্রশ্ন, যাতে মুখস্থ না করে সত্যিই শেখা হয়।",
    chapters:"অধ্যায়",topics:"টপিক",mcqs:"MCQ",cqs:"CQ",search:"টপিক খুঁজো… যেমন: লজিক গেট, HTML, loop",
    chapter:"অধ্যায়",open:"পড়া শুরু করো",done:"সম্পন্ন",markDone:"পড়া শেষ — সম্পন্ন হিসেবে রাখো",markedDone:"সম্পন্ন হিসেবে রাখা হয়েছে",
    examples:"উদাহরণ",keyPoints:"মনে রাখো",practiceTopic:"এই টপিকের MCQ practice",cqPractice:"সৃজনশীল প্রশ্ন (CQ) প্র্যাকটিস",
    model:"মডেল উত্তর দেখো",importance:"গুরুত্ব",
    assessTitle:"MCQ Assessment",assessText:"Chapter-wise, topic-wise বা mixed — প্রতিবার নতুন প্রশ্ন। প্রতি MCQ-এর জন্য ১ মিনিট, কোনো negative marking নেই।",
    mode:"পরীক্ষার ধরন",modeChapter:"Chapter-wise",modeTopic:"Topic-wise",modeMixed:"Mixed (সব অধ্যায়)",
    selectChapter:"অধ্যায় বেছে নাও",selectTopic:"টপিক বেছে নাও",count:"প্রশ্নের সংখ্যা",start:"পরীক্ষা শুরু করো",
    poolNote:"এই সিলেকশনে মোট প্রশ্ন আছে",question:"প্রশ্ন",of:"এর মধ্যে",next:"পরের প্রশ্ন",prev:"আগের প্রশ্ন",submit:"জমা দাও",
    result:"তোমার ফলাফল",correct:"সঠিক",wrong:"ভুল",unanswered:"উত্তর দাওনি",review:"প্রশ্নগুলো আবার দেখো",
    yourAnswer:"তোমার উত্তর",rightAnswer:"সঠিক উত্তর",retryWrong:"শুধু ভুলগুলো আবার practice করো",again:"আবার পরীক্ষা দাও",
    progressTitle:"আমার প্রোগ্রেস",topicsDone:"সম্পন্ন টপিক",examsTaken:"দেওয়া পরীক্ষা",avgScore:"গড় স্কোর",wrongBank:"ভুল প্রশ্নের ব্যাংক",
    noData:"এখনো কোনো তথ্য নেই। একটা টপিক পড়ে assessment দাও!",resetProgress:"প্রোগ্রেস মুছে ফেলো",
    loginTitle:"Gmail দিয়ে Login",loginBody:"GitHub Pages-এ hosting করেও Gmail login সম্ভব — Firebase Authentication (free) ব্যবহার করে। Site owner-কে একবার Firebase project খুলে Google sign-in চালু করে config বসাতে হবে। ততদিন guest হিসেবে সব পড়া ও practice করা যাবে; প্রোগ্রেস এই device-এই save থাকবে।",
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

let chapters = DATA.chapters.slice().sort((a,b)=>a.chapter-b.chapter);
let allTopics = [];
chapters.forEach(ch => (ch.topics||[]).forEach(tp => allTopics.push({...tp, chapter: ch.chapter, chapterTitle_bn: ch.title_bn, chapterTitle_en: ch.title_en})));
const topicById = id => allTopics.find(x => x.id === id);
let mcqPool = [];
allTopics.forEach(tp => (tp.mcqs||[]).forEach((q,i) => mcqPool.push({...q, qid: tp.id+"-q"+i, topicId: tp.id, chapter: tp.chapter})));
let totalCQ = allTopics.reduce((s,tp)=>s+(tp.cqs?tp.cqs.length:tp.cqCount||0),0);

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

/* ---------- Fun: streak / XP / daily challenge / board simulator ---------- */
function playerStats(){
  const done = doneSet().size;
  const results = store.get("iq_results", []);
  const list = Array.isArray(results) ? results : [];
  const correctTotal = list.reduce((s,r)=>s+(Number(r&&r.correct)||0),0);
  const xp = done*10 + correctTotal;
  const dayKey = d => { const x=new Date(d); return isNaN(x) ? null :
    x.getFullYear()+"-"+String(x.getMonth()+1).padStart(2,"0")+"-"+String(x.getDate()).padStart(2,"0"); };
  const days = new Set(list.map(r=>dayKey(r&&r.date)).filter(Boolean));
  let streak = 0; const cur = new Date();
  if(!days.has(dayKey(cur))) cur.setDate(cur.getDate()-1); // streak survives until end of today
  while(days.has(dayKey(cur))){ streak++; cur.setDate(cur.getDate()-1); }
  return { done, xp, streak, level: Math.floor(xp/100)+1, levelPct: xp%100, exams: list.length };
}
function funCardHTML(){
  const s = playerStats(); const bn = lang==="bn";
  return `<section class="fun-card" aria-label="${bn?"তোমার প্রোগ্রেস ও চ্যালেঞ্জ":"Your progress and challenges"}">
    <div class="fun-stats">
      <div class="fun-stat"><span class="fun-ico">🔥</span><strong>${s.streak}</strong>
        <small>${bn?"দিনের streak":"day streak"}</small></div>
      <div class="fun-stat"><span class="fun-ico">⭐</span><strong>${s.xp} XP</strong>
        <small>${bn?"Level":"Level"} ${s.level}</small>
        <div class="xp-bar" role="progressbar" aria-valuenow="${s.levelPct}" aria-valuemin="0" aria-valuemax="100"><div style="width:${s.levelPct}%"></div></div></div>
      <div class="fun-stat"><span class="fun-ico">✅</span><strong>${s.done}</strong>
        <small>${bn?"টপিক শেষ":"topics done"}</small></div>
    </div>
    <div class="fun-actions">
      <button class="btn gold" id="daily-btn">🎯 ${bn?"আজকের ৫ প্রশ্নের চ্যালেঞ্জ":"Today's 5-question challenge"}</button>
      <button class="btn" id="board-btn">🏆 ${bn?"বোর্ড সিমুলেটর: ২৫ MCQ · ২৫ মিনিট":"Board simulator: 25 MCQ · 25 min"}</button>
    </div>
    <p class="muted fun-note">${bn?"প্রতিদিন চ্যালেঞ্জ দিলে streak বাড়বে। টপিক শেষে +১০ XP, প্রতিটা সঠিক উত্তরে +১ XP।":"Play the daily challenge to grow your streak. +10 XP per topic done, +1 XP per correct answer."}</p>
  </section>`;
}
async function loadAllChapters(){
  const rs = await Promise.all([1,2,3,4,5,6].map(loadChapter));
  return rs.every(Boolean) && mcqPool.length>0;
}
function seededDailyPool(){
  const now = new Date();
  const seedStr = now.getFullYear()+"-"+(now.getMonth()+1)+"-"+now.getDate();
  let h = 2166136261;
  for(const c of seedStr){ h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
  const rng = () => { h = Math.imul(h ^ (h>>>15), 2246822519); h ^= h>>>13;
    h = Math.imul(h, 3266489917); h ^= h>>>16; return (h>>>0)/4294967296; };
  const pool = mcqPool.slice();
  for(let i=pool.length-1;i>0;i--){ const j=Math.floor(rng()*(i+1)); [pool[i],pool[j]]=[pool[j],pool[i]]; }
  const picked=[], usedCh=new Set();
  for(const q of pool){ if(picked.length>=5) break;
    if(!usedCh.has(q.chapter)){ picked.push(q); usedCh.add(q.chapter); } }
  for(const q of pool){ if(picked.length>=5) break; if(!picked.includes(q)) picked.push(q); }
  return picked;
}
function wireFunButtons(){
  const bn = lang==="bn";
  const launch = async (btn, make) => {
    if(!btn) return;
    btn.addEventListener("click", async () => {
      const label = btn.textContent; btn.disabled = true;
      btn.textContent = bn ? "লোড হচ্ছে…" : "Loading…";
      const ok = await loadAllChapters();
      if(!ok){ btn.disabled=false; btn.textContent=label;
        alert(bn?"প্রশ্ন লোড হয়নি — ইন্টারনেট দেখে আবার চেষ্টা করো।":"Questions did not load — check your connection and try again.");
        return; }
      make();
    });
  };
  launch($("#daily-btn"), () => startExam(seededDailyPool(), 5));
  launch($("#board-btn"), () => startExam(mcqPool, 25));
}

function viewHome(){
  const done = doneSet();
  $("#app").innerHTML = `
  <section class="hero">
    <h1>HSC ICT<br>Preparation</h1><p class="hero-batch">${lang==="bn"?"HSC 2028 ব্যাচের জন্য (নতুন বই: Chapter 5-এ Python)":"For HSC 2028 batch (new book: Python in Chapter 5)"}</p>
    <p style="margin-top:22px"><a class="btn gold" href="#/assessment">${t("assessment")} →</a></p>
  </section>
  ${continueBanner()}
  ${funCardHTML()}
  <div class="topic-picker">
    <select id="pick-chapter" aria-label="${t("selectChapter")}">
      <option value="">${lang==="bn"?"অধ্যায় বেছে নাও":"Choose chapter"}</option>
      ${chapters.map(ch=>`<option value="${ch.chapter}">${t("chapter")} ${ch.chapter}: ${esc(L(ch,"title"))}</option>`).join("")}
    </select>
    <select id="pick-topic" aria-label="${t("selectTopic")}" disabled>
      <option value="">${lang==="bn"?"আগে অধ্যায় বেছে নাও":"Choose a chapter first"}</option>
    </select>
  </div>
  <div class="topic-picker"><input id="topic-search" type="search" placeholder="${lang==="bn"?"🔍 টপিক খুঁজো (যেমন: logic gate, python list)":"🔍 Search topics"}" style="flex:1;padding:12px;border:2px solid var(--border);border-radius:10px;background:var(--surface);color:var(--text)"></div>
  <div id="search-results"></div>
  <div class="grid">
    ${chapters.map(ch => {
      const tps = ch.topics||[];
      const d = tps.filter(tp=>done.has(tp.id)).length;
      return `<article class="card chapter-card ch-${ch.chapter}">
        <span class="chapter-num">${t("chapter")} ${ch.chapter}</span>
        <h3>${esc(L(ch,"title"))}</h3>
        <p class="muted">${tps.length} ${t("topics")} · ${tps.reduce((s,x)=>s+(x.mcqs?x.mcqs.length:x.mcqCount||0),0)} ${t("mcqs")} · ${tps.reduce((s,x)=>s+(x.cqs?x.cqs.length:x.cqCount||0),0)} ${t("cqs")}${d?` · ${d}/${tps.length} ${t("done")}`:""}</p>
        <a class="btn secondary" href="#/chapter/${ch.chapter}">${t("open")} →</a>
      </article>`;}).join("")}
  </div>`;
  wireContinue(); wireFunButtons();
  const pickCh=$("#pick-chapter"), pickTp=$("#pick-topic");
  pickCh.addEventListener("change", () => {
    const ch = chapters.find(c=>c.chapter===Number(pickCh.value));
    if(!ch){ pickTp.disabled=true; pickTp.innerHTML=`<option value="">${lang==="bn"?"আগে অধ্যায় বেছে নাও":"Choose a chapter first"}</option>`; return; }
    pickTp.disabled=false;
    pickTp.innerHTML=`<option value="">${lang==="bn"?"টপিক বেছে নাও":"Choose topic"}</option>` +
      (ch.topics||[]).map(tp=>`<option value="${tp.id}">${esc(L(tp,"title"))}</option>`).join("");
    pickTp.focus();
  });
  pickTp.addEventListener("change", () => {
    if(pickTp.value) location.hash = "#/topic/" + pickTp.value;
  });
  const search=$("#topic-search");
  if(search) search.addEventListener("input",()=>{
    const q=search.value.trim().toLowerCase(); const box=$("#search-results");
    if(q.length<2){box.innerHTML="";return;}
    const SYN={lup:"loop",lope:"loop",luk:"look",paiton:"python",pyton:"python",pithon:"python",listt:"list",tupol:"tuple",tupple:"tuple",dikshonari:"dictionary",dict:"dictionary",stringg:"string",str:"string",fankshan:"function",fun:"function",logicgate:"logic gate",lozik:"logic",get:"gate",bainari:"binary",binari:"binary",oktal:"octal",heksa:"hexadecimal",hexa:"hexadecimal",sankhya:"number",shongkhya:"number",jog:"addition",biyog:"subtraction",puripurok:"complement",poripurok:"complement",satellitee:"satellite",setelaite:"satellite",netwark:"network",topoloz:"topology",databes:"database",detabes:"database",sqlq:"sql",koyeri:"query",web:"website",html5:"html",css3:"css",formm:"form",tebil:"table",chobi:"image",robotik:"robotics",krittim:"artificial intelligence",buddhimotta:"intelligence",nirapotta:"security",hek:"hacking",virus:"malware",cloud:"cloud computing",iot:"internet of things",bigdata:"big data",satelait:"satellite",fiber:"fibre optical",optical:"fibre",bandwith:"bandwidth",bandwidthh:"bandwidth",modem:"modulation",enkodar:"encoder",dikodar:"decoder",edar:"adder",flipflop:"flip-flop",rejistar:"register",kauntar:"counter",bolean:"boolean",buliyan:"boolean",karno:"karnaugh",kmap:"karnaugh",sotyo:"truth table","sotyo-saroni":"truth table"};
    const expand=w=>SYN[w]||w;
    const words=q.split(/\s+/).filter(Boolean).map(expand);
    // multi-word AND: every word (or its synonym expansion) must appear in title/chapter/id
    const hits=allTopics.filter(tp=>{
      const hay=(tp.title_bn+" "+tp.title_en+" "+(tp.chapterTitle_bn||"")+" "+(tp.chapterTitle_en||"")+" "+tp.id).toLowerCase();
      return words.every(w=>w.split(/\s+/).every(part=>hay.includes(part)));
    }).slice(0,10);
    box.innerHTML=hits.length?hits.map(tp=>topicRow(tp)).join(""):`<p class="muted">${lang==="bn"?"কিছু পাওয়া গেল না":"No match"}</p>`;
  });
}
function topicRow(tp){
  const done = doneSet().has(tp.id);
  const isLast = (store.get("iq_last",{})||{}).id===tp.id;
  return `<a class="topic-row${isLast?" last-read":""}" href="#/topic/${tp.id}">
    <span class="grow"><strong>${esc(L(tp,"title"))}</strong><br><small class="muted">${t("chapter")} ${tp.chapter} · ${(tp.mcqs?tp.mcqs.length:tp.mcqCount||0)} ${t("mcqs")} · ${(tp.cqs?tp.cqs.length:tp.cqCount||0)} ${t("cqs")}</small></span>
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
function labCfg(tp){ return (window.ICT_LABS||{})[tp.id] || null; }
function labHTML(tp){
  const bn = lang==="bn", cfg = labCfg(tp);
  const title = bn ? "🧪 নিজে করে দেখো (Interactive Lab)" : "🧪 Try it yourself (Interactive Lab)";
  if(!cfg){
    const steps=(bn?tp.visual_steps_bn:tp.visual_steps_en)||[];
    return `<section class="lab"><h3>${title}</h3>
    <div class="lab-steps">${steps.map((s,i)=>`<div class="lab-step"><strong>${i+1}.</strong> ${esc(s)}</div>`).join("")}</div>
    <div class="row"><button class="btn gold" id="steps-play">▶ ${bn?"অ্যানিমেশন চালাও":"Play animation"}</button></div></section>`;
  }
  const prompt = bn?cfg.prompt_bn:cfg.prompt_en;
  let body=`<p>${esc(prompt||"")}</p>`;
  if(cfg.kind==="choice"){
    body += cfg.items.map((it,i)=>`<div class="lab-q" data-q="${i}">
      <p><strong>${i+1}.</strong> ${esc(bn?it.q_bn:it.q_en)}</p>
      <div class="row">${(bn?it.options_bn:it.options_en).map((o,j)=>`<button class="btn secondary lab-opt" data-q="${i}" data-o="${j}">${esc(o)}</button>`).join("")}</div>
      <div class="lab-result" id="lab-why-${i}"></div></div>`).join("");
  } else if(cfg.kind==="calc"){
    body += `<div class="row"><label>${esc(bn?cfg.label_bn:cfg.label_en)}: <strong id="calc-v">${cfg.value}</strong> ${esc(cfg.unit||"")}</label>
      <input type="range" id="calc-x" min="${cfg.min}" max="${cfg.max}" value="${cfg.value}" style="flex:1"></div>
      <div class="lab-result" id="calc-r"></div>`;
  } else if(cfg.kind==="html"){
    body += `<textarea id="html-code">${esc(cfg.code)}</textarea><iframe id="html-preview" title="preview" sandbox="allow-scripts"></iframe>`;
  } else if(cfg.kind==="py"){
    body += `<div class="code-lines" id="code-lines">${cfg.lines.map(l=>`<div class="cl">${esc(l)}</div>`).join("")}</div>
      <div class="row"><button class="btn gold" id="code-play">▶ ${bn?"Code চালাও":"Run code"}</button></div>
      <div class="lab-result" id="code-out" style="font-family:Consolas,monospace"></div>`;
  } else if(cfg.kind==="sqlq"){
    body += `<div class="row">${cfg.queries.map((q,i)=>`<button class="btn secondary" data-sq="${i}">${esc(q.label)}</button>`).join("")}</div>
      <div id="sql-table"></div><div class="lab-result" id="sql-note"></div>`;
  } else if(cfg.kind==="binop"){
    body += `<div class="row"><label>${bn?"প্রথম সংখ্যা":"First number"} <input type="number" id="bin-a" value="12" min="-127" max="127"></label>
      <label>${bn?"দ্বিতীয় সংখ্যা":"Second number"} <input type="number" id="bin-b" value="21" min="-127" max="127"></label>
      <button class="btn gold" id="bin-play">▶ ${bn?"হিসাব দেখাও":"Show calculation"}</button></div>
      <div class="lab-result" id="bin-out" style="font-family:Consolas,monospace;white-space:pre-wrap"></div>`;
  } else if(cfg.kind==="gates"){
    body += `<div class="row"><button class="toggle-bit" id="gate-a">0</button><strong>A</strong>
      <button class="toggle-bit" id="gate-b">1</button><strong>B</strong></div><div class="lab-steps" id="gate-out"></div>`;
  } else if(cfg.kind==="encdec"){
    body += `<p><strong>${bn?"4-লাইন এনকোডার:":"4-line Encoder:"}</strong> Q₀=A₁+A₃, Q₁=A₂+A₃</p>
    <div class="row">${[0,1,2,3].map(i=>`<button class="btn secondary enc-in" data-i="${i}">A${i}</button>`).join("")}</div>
    <svg viewBox="0 0 640 240" style="width:100%">
      <text x="20" y="45" font-size="16">A0</text><line x1="55" y1="40" x2="120" y2="40" stroke="#999" stroke-width="2"/>
      <text x="20" y="95" font-size="16">A1</text><path id="wire-a1" d="M55,90 H180 V70 H300" fill="none" stroke="#999" stroke-width="2"/>
      <text x="20" y="155" font-size="16">A2</text><path id="wire-a2" d="M55,150 H180 V170 H300" fill="none" stroke="#999" stroke-width="2"/>
      <text x="20" y="215" font-size="16">A3</text><path id="wire-a3a" d="M55,210 H240 V95 H300" fill="none" stroke="#999" stroke-width="2"/>
      <path id="wire-a3b" d="M150,210 V195 H300" fill="none" stroke="#999" stroke-width="2"/>
      <path d="M300,45 q18,25 0,50 q35,-5 55,-25 q-20,-20 -55,-25" fill="#fff" stroke="#345" stroke-width="2"/><text x="312" y="75" font-size="12">OR</text>
      <circle id="lamp-q0" cx="385" cy="70" r="16" fill="#ddd" stroke="#345" stroke-width="2"/><text id="val-q0" x="380" y="76" font-size="16" font-weight="bold">0</text><text x="410" y="76" font-size="16">Q0</text>
      <path d="M300,155 q18,25 0,50 q35,-5 55,-25 q-20,-20 -55,-25" fill="#fff" stroke="#345" stroke-width="2"/><text x="312" y="185" font-size="12">OR</text>
      <circle id="lamp-q1" cx="385" cy="180" r="16" fill="#ddd" stroke="#345" stroke-width="2"/><text id="val-q1" x="380" y="186" font-size="16" font-weight="bold">0</text><text x="410" y="186" font-size="16">Q1</text>
    </svg>
    <div class="table-wrap"><table id="enc-table"><tr><th>A0</th><th>A1</th><th>A2</th><th>A3</th><th>Q1</th><th>Q0</th></tr>
    ${[0,1,2,3].map(i=>`<tr data-row="${i}">${[0,1,2,3].map(j=>`<td>${i===j?1:0}</td>`).join("")}<td>${(i>>1)&1}</td><td>${i&1}</td></tr>`).join("")}</table></div>
    <div class="lab-result" id="enc-out"></div>
    <p style="margin-top:18px"><strong>${bn?"ডিকোডার (উল্টো কাজ):":"Decoder (reverse):"}</strong> ${bn?"2টা bit বদলাও, দেখো কোন লাইনটা 1 হয়":"Toggle 2 bits"}</p>
    <div class="row">${[2,1].map(w=>`<button class="toggle-bit dec-bit" data-w="${w}">0</button>`).join("")}<span class="muted">Q1 Q0</span></div>
    <div class="enc-grid" id="dec-grid">${[0,1,2,3].map(i=>`<span class="dec-line" data-i="${i}">A${i}</span>`).join("")}</div>
    <div class="lab-result" id="dec-out"></div>`;
  } else if(cfg.kind==="flipflop"){
    body+=`<div class="row"><button class="toggle-bit" id="ff-s">0</button><strong>S</strong>
    <button class="toggle-bit" id="ff-r">0</button><strong>R</strong>
    <span class="dec-line" id="ff-q" style="padding:12px 20px">Q=0</span></div>
    <div class="table-wrap"><table id="ff-table"><tr><th>S</th><th>R</th><th>Q</th><th>${bn?"অবস্থা":"State"}</th></tr>
    <tr data-r="00"><td>0</td><td>0</td><td>${bn?"আগেরটা":"hold"}</td><td>Hold</td></tr>
    <tr data-r="10"><td>1</td><td>0</td><td>1</td><td>Set</td></tr>
    <tr data-r="01"><td>0</td><td>1</td><td>0</td><td>Reset</td></tr>
    <tr data-r="11"><td>1</td><td>1</td><td>?</td><td>${bn?"নিষিদ্ধ":"Invalid"}</td></tr></table></div>
    <div class="lab-result" id="ff-msg"></div>
    <div class="clk-lab"><h4>⏰ ${bn?"ক্লক পালস অ্যানিমেশন — কাউন্টার":"Clock Pulse Animation — Counter"}</h4>
    <div class="row"><span>${bn?"ফ্লিপ-ফ্লপ:":"Flip-flops:"}</span>${[2,3,4].map(n=>`<button class="btn clk-n" data-n="${n}">${n}</button>`).join("")}
    <button class="btn gold" id="clk-pulse">⚡ ${bn?"একটা ক্লক পালস দাও":"Give one clock pulse"}</button>
    <button class="btn" id="clk-auto">▶ ${bn?"নিজে নিজে চলুক":"Run automatically"}</button>
    <button class="btn" id="clk-reset">↺ ${bn?"শূন্য করো":"Reset"}</button></div>
    <div class="row" id="clk-bits" style="font-size:1.6em"></div>
    <div class="lab-result" id="clk-read"></div>
    <div id="clk-wave" style="overflow-x:auto"></div>
    <p class="muted">${bn?"লক্ষ করো: Q0 প্রতি পালসে বদলায়, Q1 প্রতি 2 পালসে, Q2 প্রতি 4 পালসে — এভাবেই বাইনারি গোনা হয়।":"Notice: Q0 toggles every pulse, Q1 every 2, Q2 every 4 — that is binary counting."}</p></div>`;
  } else if(cfg.kind==="truthtable"){
    body+=`<div class="row">${cfg.expressions.map((e,i)=>`<button class="btn secondary tt-expr" data-i="${i}">Y=${esc(e)}</button>`).join("")}</div>
    <div class="table-wrap"><table id="tt-table"><tr><th>A</th><th>B</th><th>C</th><th>Y</th></tr>
    ${Array.from({length:8},(_,i)=>`<tr data-r="${i}"><td>${(i>>2)&1}</td><td>${(i>>1)&1}</td><td>${i&1}</td><td class="tt-y">?</td></tr>`).join("")}</table></div>
    <div class="lab-result" id="tt-out"></div>`;
  } else if(cfg.kind==="grouping"){
    body+=`<div class="row"><input id="grp-in" value="110101101" style="font-family:Consolas,monospace;padding:10px">
    <button class="btn secondary" id="grp-oct">${bn?"অক্টাল (3 bit)":"Octal (3-bit)"}</button>
    <button class="btn secondary" id="grp-hex">${bn?"হেক্সা (4 bit)":"Hex (4-bit)"}</button></div>
    <div class="lab-result" id="grp-out" style="font-family:Consolas,monospace"></div>`;
  } else if(cfg.kind==="codelab"){
    body+=`<div class="row"><input id="code-in" value="A" maxlength="2" style="padding:10px;width:80px;text-align:center;font-size:1.2em"></div>
    <div class="lab-result" id="code-out" style="font-family:Consolas,monospace;line-height:2"></div>`;
  } else if(cfg.kind==="nandbuild"){
    body+=`<div class="row">${["NOT","AND","OR"].map(m=>`<button class="btn secondary nand-mode" data-m="${m}">${m}</button>`).join("")}
    <button class="toggle-bit" id="nand-a">0</button><strong>A</strong>
    <button class="toggle-bit" id="nand-b">1</button><strong>B</strong>
    <span class="dec-line" id="nand-y" style="padding:12px 20px">Y=0</span></div>
    <div class="lab-result" id="nand-out"></div>`;
  } else if(cfg.kind==="match"){
    const rights=cfg.pairs.map((p,i)=>({i,t:bn?p[2]:p[3]})).sort(()=>Math.random()-0.5);
    body += `<div class="match-grid"><div>${cfg.pairs.map((p,i)=>`<button class="btn secondary match-l" data-i="${i}">${esc(bn?p[0]:p[1])}</button>`).join("")}</div>
      <div>${rights.map(r=>`<button class="btn secondary match-r" data-i="${r.i}">${esc(r.t)}</button>`).join("")}</div></div>
      <div class="lab-result" id="match-msg"></div>`;
  } else if(cfg.kind==="classify"){
    body += cfg.items.map((it,i)=>`<div class="lab-q"><p><strong>${i+1}.</strong> ${esc(bn?it.t_bn:it.t_en)}</p>
      <div class="row">${cfg.cats.map((c,j)=>`<button class="btn secondary cls-btn" data-q="${i}" data-c="${j}">${esc(bn?c[0]:c[1])}</button>`).join("")}</div>
      <div class="lab-result" id="cls-msg-${i}"></div></div>`).join("")+`<div class="lab-result" id="cls-score"></div>`;
  } else if(cfg.kind==="order"){
    const shuffled=cfg.items.map((it,i)=>({i,t:bn?it.t_bn:it.t_en})).sort(()=>Math.random()-0.5);
    body += `<div class="row">${shuffled.map(s=>`<button class="btn secondary ord-btn" data-i="${s.i}">${esc(s.t)}</button>`).join("")}</div>
      <div class="lab-steps" id="ord-list"></div><div class="lab-result" id="ord-msg"></div>`;
  } else if(cfg.kind==="converter"){
    body += `<div class="row"><input type="number" id="lab-num" value="13.2" min="0" max="100000" step="any">
      <select id="lab-base"><option value="2">${bn?"বাইনারি (2)":"Binary (2)"}</option><option value="8">${bn?"অক্টাল (8)":"Octal (8)"}</option><option value="16">${bn?"হেক্সা (16)":"Hex (16)"}</option></select>
      <button class="btn gold" id="lab-play">▶ ${bn?"অ্যানিমেশন চালাও":"Play animation"}</button></div>
      <div class="lab-steps" id="lab-steps"></div><div class="lab-result" id="lab-result"></div>`;
  }
  return `<section class="lab"><h3>${title}</h3>${body}</section>`;
}
function wireLab(tp){
  const bn = lang==="bn", cfg = labCfg(tp);
  if(!cfg){
    const btn=$("#steps-play"); if(!btn) return;
    btn.onclick=()=>{ const els=[...document.querySelectorAll(".lab-step")];
      els.forEach(e=>e.classList.remove("on"));
      els.forEach((e,i)=>setTimeout(()=>e.classList.add("on"), i*700)); };
    btn.onclick(); return;
  }
  if(cfg.kind==="choice"){
    document.querySelectorAll(".lab-opt").forEach(btn=>btn.onclick=()=>{
      const it=cfg.items[Number(btn.dataset.q)], ok=Number(btn.dataset.o)===it.answer;
      btn.style.background=ok?"var(--ok)":"var(--danger)"; btn.style.color="#fff";
      $("#lab-why-"+btn.dataset.q).textContent=(ok?"✅ ":"❌ ")+(bn?it.why_bn:it.why_en);
    });
  }
  if(cfg.kind==="encdec"){
    const paint=(i)=>{
      document.querySelectorAll(".enc-in").forEach(x=>x.classList.toggle("matched",Number(x.dataset.i)===i));
      const q0=i&1,q1=(i>>1)&1;
      $("#lamp-q0").setAttribute("fill",q0?"#e33":"#ddd"); $("#val-q0").textContent=q0;
      $("#lamp-q1").setAttribute("fill",q1?"#e33":"#ddd"); $("#val-q1").textContent=q1;
      const hot="#c2185b", cold="#999";
      $("#wire-a1").setAttribute("stroke",i===1?hot:cold);
      $("#wire-a2").setAttribute("stroke",i===2?hot:cold);
      $("#wire-a3a").setAttribute("stroke",i===3?hot:cold);
      $("#wire-a3b").setAttribute("stroke",i===3?hot:cold);
      document.querySelectorAll("#enc-table tr[data-row]").forEach(r=>r.classList.toggle("row-on",Number(r.dataset.row)===i));
      $("#enc-out").innerHTML=bn?`A${i} লাইন সক্রিয় → আউটপুট Q₁Q₀ = <strong>${q1}${q0}</strong> (দশমিক ${i})`
        :`Line A${i} active → output Q1Q0 = <strong>${q1}${q0}</strong> (decimal ${i})`;
    };
    document.querySelectorAll(".enc-in").forEach(b=>b.onclick=()=>paint(Number(b.dataset.i)));
    paint(3);
    const decDraw=()=>{
      let v=0; document.querySelectorAll(".dec-bit").forEach(b=>{if(b.textContent==="1")v+=Number(b.dataset.w);});
      document.querySelectorAll(".dec-line").forEach(el=>el.classList.toggle("on",Number(el.dataset.i)===v));
      $("#dec-out").innerHTML=bn?`ইনপুট কোড <strong>${v.toString(2).padStart(2,"0")}</strong> → শুধু <strong>A${v}</strong> লাইনটা 1`
        :`Input code <strong>${v.toString(2).padStart(2,"0")}</strong> → only line <strong>A${v}</strong> is 1`;
    };
    document.querySelectorAll(".dec-bit").forEach(b=>b.onclick=()=>{b.textContent=b.textContent==="1"?"0":"1";decDraw();});
    decDraw();
  }
  if(cfg.kind==="flipflop"){
    let q=0,cnt=0;
    const draw=()=>{
      const s=$("#ff-s").textContent,r=$("#ff-r").textContent;
      if(s==="1"&&r==="0")q=1; else if(s==="0"&&r==="1")q=0;
      $("#ff-q").textContent="Q="+q; $("#ff-q").classList.toggle("on",q===1);
      document.querySelectorAll("#ff-table tr[data-r]").forEach(row=>row.classList.toggle("row-on",row.dataset.r===s+r));
      $("#ff-msg").textContent=(s==="1"&&r==="1")?(bn?"⚠️ S=R=1 নিষিদ্ধ অবস্থা!":"⚠️ S=R=1 is invalid!"):(bn?`Q এখন ${q}`:`Q is now ${q}`);
    };
    ["#ff-s","#ff-r"].forEach(id=>$(id).onclick=e=>{e.target.textContent=e.target.textContent==="1"?"0":"1";draw();});
    draw();
    let cn=3,timer=null; const cols=["#7c3aed","#0d9488","#d97706","#db2777"];
    const wave=()=>{const W=640,H=30*(cn+1)+26,cw=W/(1<<cn);let g=`<svg viewBox="0 0 ${W} ${H}" style="min-width:560px;width:100%">`;
      g+=`<rect x="${44+cnt*(W-48)/(1<<cn)}" width="${(W-48)/(1<<cn)}" y="0" height="${H-22}" fill="#fde68a" opacity=".55"/>`;
      const rows=[["CLK","#374151",i=>1]].concat(Array.from({length:cn},(_,k)=>["Q"+k,cols[k],i=>(i>>k)&1]));
      rows.forEach((r,ri)=>{const y=ri*30+8;g+=`<text x="2" y="${y+16}" font-size="12" font-weight="bold" fill="${r[1]}">${r[0]}</text>`;
        let d="";for(let i=0;i<(1<<cn);i++){const x=44+i*(W-48)/(1<<cn),w=(W-48)/(1<<cn),v=ri===0?1:r[2](i);
          if(ri===0){d+=`M${x} ${y+18} L${x} ${y+4} L${x+w/2} ${y+4} L${x+w/2} ${y+18} L${x+w} ${y+18} `;}
          else{d+=`M${x} ${v?y+4:y+18} L${x+w} ${v?y+4:y+18} `;}}
        g+=`<path d="${d}" fill="none" stroke="${r[1]}" stroke-width="2.5"/>`;});
      for(let i=0;i<(1<<cn);i++){const x=44+i*(W-48)/(1<<cn)+(W-48)/(1<<cn)/2;g+=`<text x="${x}" y="${H-6}" font-size="11" text-anchor="middle" font-weight="${i===cnt?"bold":"normal"}">${i}</text>`;}
      $("#clk-wave").innerHTML=g+"</svg>";};
    const cdraw=()=>{const bits=cnt.toString(2).padStart(cn,"0");
      $("#clk-bits").innerHTML=bits.split("").map((b,i)=>`<span class="dec-line ${b==="1"?"on":""}" style="padding:8px 16px">${b}<small style="display:block;font-size:.45em">Q${cn-1-i}</small></span>`).join(" ");
      $("#clk-read").innerHTML=(bn?`বাইনারি <strong>${bits}</strong> = দশমিক <strong>${cnt}</strong> · ${cn}টা ফ্লিপ-ফ্লপ · মডুলাস 2<sup>${cn}</sup> = ${1<<cn} · গোনে 0–${(1<<cn)-1}, তারপর আবার 0`:`Binary <strong>${bits}</strong> = decimal <strong>${cnt}</strong> · ${cn} flip-flops · modulus 2<sup>${cn}</sup> = ${1<<cn} · counts 0–${(1<<cn)-1} then wraps`);
      document.querySelectorAll(".clk-n").forEach(b=>b.classList.toggle("gold",+b.dataset.n===cn));wave();};
    const pulse=()=>{cnt=(cnt+1)%(1<<cn);cdraw();};
    $("#clk-pulse").onclick=pulse;
    $("#clk-reset").onclick=()=>{cnt=0;cdraw();};
    document.querySelectorAll(".clk-n").forEach(b=>b.onclick=()=>{cn=+b.dataset.n;cnt=0;cdraw();});
    $("#clk-auto").onclick=e=>{if(timer){clearInterval(timer);timer=null;e.target.textContent=bn?"▶ নিজে নিজে চলুক":"▶ Run automatically";}
      else{timer=setInterval(pulse,900);e.target.textContent=bn?"⏸ থামাও":"⏸ Stop";}};
    cdraw();
  }
  if(cfg.kind==="truthtable"){
    const fns=[(A,B,C)=>(A&B)|((A^1)&C),(A,B)=>A^B,(A,B)=>((A^1)&B)|(A&(B^1))];
    const draw=i=>{
      const min=[];
      document.querySelectorAll("#tt-table tr[data-r]").forEach(row=>{
        const n=Number(row.dataset.r),A=(n>>2)&1,B=(n>>1)&1,C=n&1,y=fns[i](A,B,C);
        row.querySelector(".tt-y").textContent=y; row.classList.toggle("row-on",y===1);
        if(y)min.push((A?"A":"Ā")+(B?"B":"B̄")+(i===0?(C?"C":"C̄"):""));
      });
      $("#tt-out").innerHTML=(bn?"Y=1 সারি থেকে SOP: ":"SOP from Y=1 rows: ")+"<strong>"+min.join(" + ")+"</strong>";
    };
    document.querySelectorAll(".tt-expr").forEach(b=>b.onclick=()=>draw(Number(b.dataset.i)));
    draw(0);
  }
  if(cfg.kind==="grouping"){
    const draw=size=>{
      const raw=$("#grp-in").value.replace(/[^01]/g,"")||"0";
      const pad=raw.padStart(Math.ceil(raw.length/size)*size,"0");
      const chunks=pad.match(new RegExp(".{"+size+"}","g"));
      const digits="0123456789ABCDEF";
      $("#grp-out").innerHTML=chunks.map(c=>`<span class="dec-line on">${c}</span>`).join(" ")+
        "<br>"+chunks.map(c=>digits[parseInt(c,2)]).join(" ")+" → <strong>"+chunks.map(c=>digits[parseInt(c,2)]).join("")+"</strong>";
    };
    $("#grp-oct").onclick=()=>draw(3); $("#grp-hex").onclick=()=>draw(4); draw(3);
  }
  if(cfg.kind==="codelab"){
    const draw=()=>{
      const ch=($("#code-in").value||"A")[0], cp=ch.codePointAt(0);
      const bcd=/[0-9]/.test(ch)?Number(ch).toString(2).padStart(4,"0"):(bn?"শুধু অঙ্কের জন্য":"digits only");
      $("#code-out").innerHTML=`${ch} → ASCII ${cp} = ${cp.toString(2).padStart(7,"0")} (7 bit)<br>Unicode U+${cp.toString(16).toUpperCase().padStart(4,"0")} = ${cp.toString(2).padStart(16,"0")} (16 bit)<br>BCD: ${bcd}`;
    };
    $("#code-in").oninput=draw; draw();
  }
  if(cfg.kind==="nandbuild"){
    let mode="NOT";
    const nand=(x,y)=>(x&y)^1;
    const draw=()=>{
      const A=Number($("#nand-a").textContent),B=Number($("#nand-b").textContent);
      let y,how;
      if(mode==="NOT"){y=nand(A,A);how=`Y=NAND(A,A)=NAND(${A},${A})=${y} (${bn?"1টা NAND":"1 NAND"})`;}
      else if(mode==="AND"){y=nand(nand(A,B),nand(A,B));how=`Y=NOT(NAND(A,B))=${y} (${bn?"2টা NAND":"2 NANDs"})`;}
      else{y=nand(nand(A,A),nand(B,B));how=`Y=NAND(Ā,B̄)=${y} (${bn?"3টা NAND, De Morgan":"3 NANDs, De Morgan"})`;}
      $("#nand-y").textContent="Y="+y; $("#nand-y").classList.toggle("on",y===1);
      $("#nand-out").textContent=how;
    };
    document.querySelectorAll(".nand-mode").forEach(b=>b.onclick=()=>{mode=b.dataset.m;draw();});
    ["#nand-a","#nand-b"].forEach(id=>$(id).onclick=e=>{e.target.textContent=e.target.textContent==="1"?"0":"1";draw();});
    draw();
  }
  if(cfg.kind==="match"){
    let sel=null, done=0;
    document.querySelectorAll(".match-l").forEach(b=>b.onclick=()=>{
      document.querySelectorAll(".match-l").forEach(x=>x.classList.remove("sel"));
      b.classList.add("sel"); sel=Number(b.dataset.i);
    });
    document.querySelectorAll(".match-r").forEach(b=>b.onclick=()=>{
      if(sel===null){ $("#match-msg").textContent=bn?"আগে বাম দিক থেকে একটা বেছে নাও":"Pick one from the left first"; return; }
      if(Number(b.dataset.i)===sel){
        b.disabled=true; b.classList.add("matched");
        const l=document.querySelector(`.match-l[data-i="${sel}"]`); l.disabled=true; l.classList.add("matched");
        done++; sel=null;
        $("#match-msg").textContent=done===cfg.pairs.length?(bn?"🎉 সব মিলে গেছে! দারুণ!":"🎉 All matched! Great!"):(bn?`ঠিক! ${done}/${cfg.pairs.length} মিলেছে`:`Correct! ${done}/${cfg.pairs.length}`);
      } else {
        b.classList.add("wrong"); setTimeout(()=>b.classList.remove("wrong"),600);
        $("#match-msg").textContent=bn?"হলো না, আবার চেষ্টা করো":"Not that one, try again";
      }
    });
  }
  if(cfg.kind==="classify"){
    let score=0; const answered=new Set();
    document.querySelectorAll(".cls-btn").forEach(b=>b.onclick=()=>{
      const q=Number(b.dataset.q), ok=Number(b.dataset.c)===cfg.items[q].cat;
      b.style.background=ok?"var(--ok)":"var(--danger)"; b.style.color="#fff";
      $("#cls-msg-"+q).textContent=ok?(bn?"✅ ঠিক!":"✅ Correct!"):(bn?"❌ ভুল, আবার ভাবো":"❌ Wrong, think again");
      if(ok&&!answered.has(q)){answered.add(q);score++;}
      $("#cls-score").textContent=bn?`স্কোর: ${score}/${cfg.items.length}`:`Score: ${score}/${cfg.items.length}`;
    });
  }
  if(cfg.kind==="order"){
    let next=0;
    document.querySelectorAll(".ord-btn").forEach(b=>b.onclick=()=>{
      if(Number(b.dataset.i)===next){
        b.disabled=true; b.classList.add("matched");
        $("#ord-list").innerHTML+=`<div class="lab-step on"><strong>${next+1}.</strong> ${esc(b.textContent)}</div>`;
        next++;
        $("#ord-msg").textContent=next===cfg.items.length?(bn?"🎉 পুরো ক্রম ঠিক!":"🎉 Perfect order!"):(bn?"ঠিক! পরেরটা বেছে নাও":"Correct! Pick the next");
      } else {
        b.classList.add("wrong"); setTimeout(()=>b.classList.remove("wrong"),600);
        $("#ord-msg").textContent=bn?"এটা এখন না — আগে কোনটা হবে ভাবো":"Not yet — think what comes first";
      }
    });
  }
  if(cfg.kind==="calc"){
    const calc=()=>{ const x=Number($("#calc-x").value); $("#calc-v").textContent=x;
      let r; try{ r=Function("x","return ("+cfg.formula+")")(x); }catch(e){ r="?"; }
      const rs=typeof r==="number"?(Math.round(r*100)/100):r;
      $("#calc-r").textContent=(bn?cfg.result_bn:cfg.result_en).replaceAll("{x}",x).replace("{r}",rs); };
    $("#calc-x").oninput=calc; calc();
  }
  if(cfg.kind==="html"){
    const ta=$("#html-code"), fr=$("#html-preview");
    const render=()=>{ fr.srcdoc=`<style>body{font-family:sans-serif;padding:12px}table{border-collapse:collapse}td,th{border:1px solid #999;padding:6px 10px}</style>`+ta.value; };
    ta.oninput=render; render();
  }
  if(cfg.kind==="py"){
    $("#code-play").onclick=()=>{
      const cls=[...document.querySelectorAll("#code-lines .cl")];
      cls.forEach(c=>c.classList.remove("on")); $("#code-out").innerHTML="";
      cfg.trace.forEach((step,i)=>setTimeout(()=>{
        cls.forEach(c=>c.classList.remove("on"));
        if(cls[step[0]]) cls[step[0]].classList.add("on");
        if(step[1]) $("#code-out").innerHTML+=esc(step[1])+"<br>";
      }, i*650));
    };
  }
  if(cfg.kind==="sqlq"){
    const data=[["Rahim","Dhaka",85],["Karim","Khulna",72],["Sadia","Dhaka",92],["Nusrat","Rajshahi",64],["Arif","Dhaka",78]];
    const draw=i=>{ const q=cfg.queries[i];
      const heads=q.cols||["name","city","marks"];
      $("#sql-table").innerHTML=q.rows.length?`<div class="table-wrap"><table><tr>${heads.map(h=>`<th>${esc(h)}</th>`).join("")}</tr>${
        q.rows.map(r=>`<tr class="hl">${r.map(c=>`<td>${esc(String(c))}</td>`).join("")}</tr>`).join("")}</table></div>`
        :`<p>${bn?"(কোনো সারি নেই / টেবিল নেই)":"(no rows)"}</p>`;
      $("#sql-note").textContent=(q.sql?q.sql+" — ":"")+(bn?q.note_bn:q.note_en); };
    document.querySelectorAll("[data-sq]").forEach(b=>b.onclick=()=>draw(Number(b.dataset.sq)));
    draw(0);
  }
  if(cfg.kind==="binop"){
    const b8=n=>(n&255).toString(2).padStart(8,"0");
    const run=()=>{
      const A=parseInt($("#bin-a").value||"0",10), B=parseInt($("#bin-b").value||"0",10);
      let out="";
      if(cfg.op==="complement"){
        out=`${A} = ${b8(A)}\n${bn?"উল্টে":"Flip"}: ${b8(~A)}\n+        1\n----------\n  ${b8(-A)}  = ${-A} (${bn?"2-এর পরিপূরক":"2's complement"})`;
      } else if(cfg.op==="encode"){
        const n=Math.max(0,Math.min(15,A));
        out=`${bn?"ইনপুট লাইন":"Input line"}: ${n}\n${bn?"আউটপুট (বাইনারি কোড)":"Output (binary code)"}: ${n.toString(2).padStart(4,"0")}\n${bn?"16টা লাইনের মধ্যে শুধু":"Only line"} ${n} ${bn?"নম্বর লাইনটাই 1":"is 1"}`;
      } else if(cfg.op==="decode"){
        const n=Math.max(0,Math.min(15,A));
        out=`${bn?"কোড":"Code"}: ${n.toString(2).padStart(4,"0")}\n${bn?"আউটপুট লাইন":"Output line"} ${n} = 1, ${bn?"বাকি সব 0":"all others 0"}`;
      } else if(cfg.op==="counter"){
        const n=Math.max(1,Math.min(16,A));
        out=Array.from({length:n},(_,i)=>`${i} → ${i.toString(2).padStart(4,"0")}`).join("\n");
      } else {
        const sub=cfg.op==="sub", res=sub?A-B:A+B;
        if(sub){
          out=`${A} - ${B} = ${A} + (${-B})\n${B} = ${b8(B)}\n${bn?"উল্টে":"Flip"}: ${b8(~B)}\n+        1\n----------\n  ${b8(-B)}  = ${-B}\n\n  ${b8(A)}  (${A})\n+ ${b8(-B)}  (${-B})\n----------\n  ${b8(res)}`;
          if(res<0) out+=`\n${bn?"বামে 1 = ঋণাত্মক। মান পড়তে আবার পরিপূরক":"Left bit 1 = negative. Complement again to read value"}:\n${bn?"উল্টে":"Flip"}: ${b8(~res)}\n+        1\n----------\n  ${b8(-res)} = ${-res}\n${bn?"উত্তর":"Answer"}: ${res}`;
          else out+=`\n${bn?"উত্তর":"Answer"}: ${res}`;
        } else {
          out=`  ${b8(A)}  (${A})\n+ ${b8(B)}  (${B})\n----------\n  ${b8(res)}  = ${res}`;
        }
      }
      $("#bin-out").textContent=out;
    };
    $("#bin-play").onclick=run; run();
  }
  if(cfg.kind==="gates"){
    let a=0,b=1;
    const render=()=>{ $("#gate-a").textContent=a; $("#gate-b").textContent=b;
      $("#gate-a").classList.toggle("on",!!a); $("#gate-b").classList.toggle("on",!!b);
      const rows=[["AND (A·B)",a&b],["OR (A+B)",a|b],["NOT A (Ā)",a?0:1],["NAND",(a&b)?0:1],["NOR",(a|b)?0:1],["XOR (A⊕B)",a^b],["XNOR",(a^b)?0:1]];
      $("#gate-out").innerHTML=rows.map(r=>`<div class="lab-step on"><strong>${r[0]}</strong> = <span class="rem">${r[1]}</span></div>`).join(""); };
    $("#gate-a").onclick=()=>{a=a?0:1;render();}; $("#gate-b").onclick=()=>{b=b?0:1;render();}; render();
  }
  if(cfg.kind==="converter"){
    const btn=$("#lab-play"); if(!btn) return;
    btn.onclick=()=>{
      const raw=parseFloat($("#lab-num").value||"0");
      const n=Math.max(0,isNaN(raw)?0:raw);
      const base=Number($("#lab-base").value), digits="0123456789ABCDEF";
      const intPart=Math.floor(n); let frac=n-intPart;
      const steps=[]; let x=intPart;
      if(x===0) steps.push({t:"0",r:"0"});
      while(x>0){ const q=Math.floor(x/base), r=x%base; steps.push({t:`${x} ÷ ${base} = ${q}`,r:digits[r],lab:bn?"ভাগশেষ":"remainder"}); x=q; }
      const intAns=intPart.toString(base).toUpperCase();
      let fracAns="";
      if(frac>0){
        steps.push({head:bn?"ভগ্নাংশের অংশ — বেস দিয়ে গুণ করে পূর্ণ অংশ নাও":"Fraction part — multiply by the base, take the whole part"});
        let f=frac, guard=0;
        while(f>0.0000001 && guard<8){
          const prod=f*base, whole=Math.floor(prod+1e-9);
          steps.push({t:`${Math.round(f*10000)/10000} × ${base} = ${Math.round(prod*10000)/10000}`,r:digits[whole],lab:bn?"পূর্ণ অংশ":"whole part"});
          fracAns+=digits[whole]; f=prod-whole; guard++;
        }
        if(f>0.0000001) fracAns+="…";
      }
      const ans=fracAns?intAns+"."+fracAns:intAns;
      const box=$("#lab-steps");
      box.innerHTML=steps.map(s=>s.head?`<div class="lab-step lab-head">${esc(s.head)}</div>`:`<div class="lab-step">${esc(s.t)} <span class="rem">${esc(s.lab)} ${esc(s.r)}</span></div>`).join("");
      $("#lab-result").textContent="";
      steps.forEach((s,i)=>setTimeout(()=>{ box.children[i].classList.add("on");
        if(i===steps.length-1) setTimeout(()=>{
          $("#lab-result").textContent=bn
            ?`পূর্ণ অংশ উল্টো করে, ভগ্নাংশ সোজা করে পড়ো → (${n})₁₀ = (${ans})${base}`
            :`Integer part upward, fraction downward → (${n})10 = (${ans})${base}`;
        },500);
      }, i*750));
    };
    btn.onclick();
  }
}

function mdLite(text){
  const lines=String(text||"").split("\n");
  let html="", inTable=false, tableRows=[], inCode=false, codeLines=[], listType=null, listItems=[];
  const inline=s=>esc(s)
    .replace(/`([^`]+)`/g,"<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>");
  const flushTable=()=>{
    if(!tableRows.length) return;
    const rows=tableRows.filter(r=>!/^\|[\s:|-]+\|$/.test(r.trim()));
    html+="<div class=\"table-wrap\"><table>"+rows.map((r,i)=>{
      const cells=r.trim().replace(/^\||\|$/g,"").split("|").map(c=>c.trim());
      const tag=i===0?"th":"td";
      return "<tr>"+cells.map(c=>`<${tag}>${inline(c)}</${tag}>`).join("")+"</tr>";
    }).join("")+"</table></div>";
    tableRows=[];
  };
  const flushList=()=>{
    if(!listItems.length) return;
    html+=`<${listType} class="lesson-list">`+listItems.map(i=>`<li>${inline(i)}</li>`).join("")+`</${listType}>`;
    listItems=[]; listType=null;
  };
  const flushCode=()=>{
    if(!codeLines.length && !inCode) return;
    html+=`<pre class="lesson-code">${esc(codeLines.join("\n"))}</pre>`;
    codeLines=[];
  };
  for(const raw of lines){
    const line=raw.replace(/\s+$/,"");
    if(line.trim().startsWith("```")){
      if(inCode){ inCode=false; flushCode(); }
      else { flushTable(); flushList(); inCode=true; codeLines=[]; }
      continue;
    }
    if(inCode){ codeLines.push(raw); continue; }
    if(line.trim().startsWith("|")){ flushList(); tableRows.push(line); continue; }
    flushTable();
    if(!line.trim()){ flushList(); continue; }
    const ul=line.match(/^\s*[-*]\s+(.*)$/);
    const ol=line.match(/^\s*(?:\d+|[০-৯]+)[.)]\s+(.*)$/);
    if(ul){ if(listType!=="ul"){flushList();listType="ul";} listItems.push(ul[1]); continue; }
    if(ol){ if(listType!=="ol"){flushList();listType="ol";} listItems.push(ol[1]); continue; }
    flushList();
    const trimmed=line.trim().replace(/^>\s*/,"");
    if(/^(\*\*)?(মনে রাখো|পরীক্ষার টিপ|সতর্কতা|Remember|Exam tip|Warning)/.test(trimmed)){
      const kind=/পরীক্ষার টিপ|Exam tip/.test(trimmed)?"tip-exam":/সতর্কতা|Warning/.test(trimmed)?"tip-warn":"tip-remember";
      html+=`<div class="tip-box ${kind}">${inline(trimmed)}</div>`;}
    else if(/^(সংজ্ঞা|Definition)[:：]?$/.test(trimmed))
      html+=`<p class="def-label">${inline(trimmed)}</p>`;
    else html+=`<p>${inline(trimmed)}</p>`;
  }
  if(inCode) flushCode();
  flushTable(); flushList();
  return html;
}
function diagramHTML(d){
  return `<figure class="diagram" onclick="this.classList.toggle(\'zoom\')"><h3>${esc(lang==="bn"?d.title_bn:d.title_en)}</h3>${d.svg}<figcaption>${esc(lang==="bn"?d.note_bn:d.note_en)}</figcaption></figure>`;
}
function sectionsHTML(tp){
  const secs = lang==="bn" ? tp.sections_bn : tp.sections_en;
  if(!secs || !secs.length) return "";
  const diags=(window.ICT_DIAGRAMS||{})[tp.id];
  const list=Array.isArray(diags)?diags:(diags?[diags]:[]);
  return secs.map((s,i)=>{
    const ds=list.filter(x=>(x.after??0)===i);
    return `<section class="lesson-sec"><h2>${esc(s.h)}</h2>${mdLite(s.body)}</section>`+ds.map(diagramHTML).join("");
  }).join("")+list.filter(x=>(x.after??0)>=secs.length).map(diagramHTML).join("");
}

function simHTML(tp){
  const cfg=(window.ICT_SIMS||{})[tp.id]; if(!cfg) return "";
  const bn=lang==="bn";
  return `<section class="lab sim"><h3>🎛️ ${esc(bn?cfg.title_bn:cfg.title_en)}</h3>
  <p>${esc(bn?cfg.prompt_bn:cfg.prompt_en)}</p>
  <div class="row" style="justify-content:space-between"><label>${esc(bn?cfg.label_bn:cfg.label_en)}</label>
  <strong><span id="sim-v">${cfg.value}</span> ${esc(bn?cfg.unit_bn:cfg.unit_en)}</strong></div>
  <input type="range" id="sim-x" min="${cfg.min}" max="${cfg.max}" value="${cfg.value}" step="1" style="width:100%">
  <div id="sim-visual"></div>
  <div class="tip-box" id="sim-result" style="text-align:center;font-size:1.1em"></div></section>`;
}
function wireSim(tp){
  const cfg=(window.ICT_SIMS||{})[tp.id]; if(!cfg) return;
  const bn=lang==="bn", slider=$("#sim-x"); if(!slider) return;
  const draw=()=>{
    const x=Number(slider.value); $("#sim-v").textContent=x;
    let r; try{ r=Function("x","return ("+cfg.formula+")")(x); }catch(e){ r="?"; }
    const rs=typeof r==="number"?(Math.round(r*100)/100).toLocaleString("en-US"):r;
    $("#sim-result").textContent=(bn?cfg.result_bn:cfg.result_en).replaceAll("{x}",x).replaceAll("{r}",rs);
    const box=$("#sim-visual"); const n=Math.min(Math.max(Math.round(x),0),16);
    if(cfg.visual==="nodes"&&n>=2){
      const cx=200,cy=110,rad=85,pts=[];
      for(let i=0;i<n;i++){const t=-Math.PI/2+i*2*Math.PI/n;pts.push([cx+rad*Math.cos(t),cy+rad*Math.sin(t)]);}
      let lines="";
      for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)lines+=`<line x1="${pts[i][0]}" y1="${pts[i][1]}" x2="${pts[j][0]}" y2="${pts[j][1]}" stroke="#c98" stroke-width="1"/>`;
      box.innerHTML=`<svg viewBox="0 0 400 220" style="width:100%;max-height:240px">${lines}${pts.map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="8" fill="#fff" stroke="#345" stroke-width="2"/>`).join("")}</svg>`;
    } else if(cfg.visual==="grid"){
      const cells=Math.min(typeof r==="number"?Math.round(r):n,100);
      box.innerHTML=`<div class="sim-grid">${"<span></span>".repeat(Math.max(cells,1))}</div>`;
    } else {
      const maxR=(()=>{try{return Function("x","return ("+cfg.formula+")")(cfg.max);}catch(e){return r;}})();
      const pct=maxR?Math.min(100,Math.abs(r/maxR)*100):0;
      box.innerHTML=`<div class="sim-bar-wrap"><div class="sim-bar" style="width:${pct}%"></div></div>`;
    }
  };
  slider.oninput=draw; draw();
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
    <div class="card toc"><strong>${lang==="bn"?"📑 সূচিপত্র":"📑 Contents"}</strong>
      <ol>${(lang==="bn"?tp.sections_bn:tp.sections_en||[]).map((s,i)=>`<li><a href="#" data-sec="${i}">${esc(s.h)}</a></li>`).join("")}</ol>
      <p class="muted">${lang==="bn"?"⏱️ ১ মিনিটের summary: ":"⏱️ 1-minute summary: "}${esc((L(tp,"key_points")||[]).slice(0,3).join(" · "))}</p>
    </div>
    <div class="read-progress"><div id="read-bar"></div></div>
    <button class="btn gold to-top" id="to-top">↑</button>
    ${visualHTML(tp)}
    ${tp.sections_bn ? sectionsHTML(tp) : `<div class="lecture-cards">${(L(tp,"lecture")||[]).map((p,i)=>`<div class="lecture-card"><span class="lc-num">${i+1}</span><p>${nl(p)}</p></div>`).join("")}</div>`}
    ${simHTML(tp)}
    ${labHTML(tp)}
    <h2>${t("examples")}</h2>
    ${(tp.examples||[]).map(ex=>`<div class="example">${nl(lang==="bn"?ex.bn:ex.en)}</div>`).join("")}
    <div class="keypoints"><h3 style="margin-top:0">${t("keyPoints")}</h3>
      <ul>${(L(tp,"key_points")||[]).map(k=>`<li>${nl(k)}</li>`).join("")}</ul></div>
    <p style="margin-top:20px;display:flex;gap:10px;flex-wrap:wrap">
      <button class="btn secondary" id="mark-done">${done?(lang==="bn"?"✓ সম্পন্ন — বাতিল করতে আবার চাপো":"✓ Done — tap again to undo"):t("markDone")}</button>
      <a class="btn" href="#/assessment?mode=topic&topic=${tp.id}">${t("practiceTopic")} →</a>
    </p>
    <div class="vote-row">
      <span>${lang==="bn"?"এই topic টা কেমন লাগল?":"How was this topic?"}</span>
      <button class="btn secondary vote-btn" id="vote-like">👍 <span id="like-count">…</span></button>
      <button class="btn secondary vote-btn" id="vote-dislike">👎 <span id="dislike-count">…</span></button>
      <span class="muted" id="vote-msg"></span>
    </div>
    <h2>${t("cqPractice")}</h2>
    ${(tp.cqs||[]).map((cq,i)=>`<details class="cq">
      <summary>CQ ${i+1} <span class="source-tag">${esc(cq.source||"")}</span></summary>
      <p>${nl(L(cq,"stimulus"))}</p>
      <div>${(L(cq,"parts")||[]).map((p,pi)=>`<p>${nl(p)} <span class="muted">[${[1,2,3,4][pi]||""}]</span></p>`).join("")}</div>
      <p><textarea rows="4" style="width:100%" placeholder="${lang==="bn"?"আগে নিজের উত্তর এখানে লেখো, তারপর মডেল উত্তর দেখো":"Write your own answer first, then check the model"}"></textarea></p>
      <details class="qa"><summary>${t("model")}</summary>${String(L(cq,"model")||"").split("\n").map(p=>`<p>${nl(p)}</p>`).join("")}</details>
      <p><a class="muted" href="#/feedback">🚩 ${lang==="bn"?"ভুল report করো":"Report a mistake"}</a></p>
    </details>`).join("")}
    <nav class="prev-next">
      ${prev?`<a class="btn secondary" href="#/topic/${prev.id}">← ${esc(L(prev,"title"))}</a>`:"<span></span>"}
      ${next?`<a class="btn" href="#/topic/${next.id}">${esc(L(next,"title"))} →</a>`:""}
    </nav>
  </article>
  </div>`;
  wireSideNav(); wireLab(tp); wireSim(tp);
  document.querySelectorAll("[data-sec]").forEach(l=>l.onclick=e=>{e.preventDefault();
    const el=document.querySelectorAll(".lesson-sec")[Number(l.dataset.sec)];
    if(el) el.scrollIntoView({behavior:"smooth"});});
  const tt=$("#to-top"); if(tt) tt.onclick=()=>window.scrollTo({top:0,behavior:"smooth"});
  window.onscroll=()=>{const bar=$("#read-bar"); if(!bar) return;
    const h=document.documentElement; const p=h.scrollTop/(h.scrollHeight-h.clientHeight||1)*100;
    bar.style.width=p+"%";}; wireVotes(tp);
  const btn = $("#mark-done");
  if(btn) btn.addEventListener("click", () => {
    const y = window.scrollY; // preserve scroll + lab/sim state: update in place, no re-render
    const s = doneSet();
    if(s.has(tp.id)){ s.delete(tp.id); btn.textContent = t("markDone"); }
    else { s.add(tp.id); btn.textContent = lang==="bn"?"✓ সম্পন্ন — বাতিল করতে আবার চাপো":"✓ Done — tap again to undo"; }
    store.set("iq_done", [...s]);
    window.scrollTo(0, y);
  });
}

/* ---------- Assessment ---------- */
let exam = null, timerId = null, examActive = false;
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
  <div class="card board-sim">
    <h2 style="margin-top:0">🏆 ${lang==="bn"?"বোর্ড সিমুলেটর":"Board simulator"}</h2>
    <p class="muted">${lang==="bn"?"আসল বোর্ড পরীক্ষার মতো: সব অধ্যায় মিশিয়ে ২৫টা MCQ, ২৫ মিনিট।":"Like the real board exam: 25 MCQs mixed from all chapters, 25 minutes."}</p>
    <button class="btn gold" id="board-btn">${lang==="bn"?"বোর্ড সিমুলেটর শুরু করো":"Start board simulator"} →</button>
  </div>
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
  wireFunButtons();
  refresh();
}
function startExam(pool, count){
  if(!Array.isArray(pool) || !pool.length){
    alert(lang==="bn"?"এই সিলেকশনে কোনো প্রশ্ন পাওয়া গেল না। অন্য chapter/topic বেছে আবার চেষ্টা করো।":"No questions found for this selection. Choose another chapter/topic and try again.");
    return;
  }
  const qs = pickQuestions(pool, Math.min(count||pool.length, pool.length));
  if(!qs.length){ alert(lang==="bn"?"প্রশ্ন লোড হয়নি, আবার চেষ্টা করো।":"Questions did not load, please try again."); return; }
  exam = { qs, idx: 0, answers: new Array(qs.length).fill(-1), marked:new Set(), secondsLeft: qs.length * 60, totalSeconds: qs.length * 60, startedAt: Date.now(), submitted: false }; examActive=true;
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
    <div class="q-grid">${exam.qs.map((_,i)=>`<button class="q-num ${i===exam.idx?"cur":""} ${exam.answers[i]!==-1?"done":""} ${exam.marked.has(i)?"marked":""}" data-qn="${i}">${i+1}</button>`).join("")}</div>
    <p style="display:flex;gap:10px;flex-wrap:wrap">
      <button class="btn secondary" id="mark-btn">🔖 ${lang==="bn"?"পরে দেখব":"Mark for later"}</button>
      <button class="btn secondary" id="prev-btn" ${exam.idx===0?"disabled":""}>← ${t("prev")}</button>
      ${exam.idx < exam.qs.length-1
        ? `<button class="btn" id="next-btn">${t("next")} →</button>`
        : `<button class="btn gold" id="submit-btn">${t("submit")}</button>`}
    </p>
  </div>`;
  document.querySelectorAll(".option").forEach(b=>b.addEventListener("click",()=>{
    exam.answers[exam.idx] = Number(b.dataset.opt); renderExam();
  }));
  document.querySelectorAll(".q-num").forEach(b=>b.onclick=()=>{exam.idx=Number(b.dataset.qn);renderExam();});
  const mb=$("#mark-btn"); if(mb) mb.onclick=()=>{exam.marked.has(exam.idx)?exam.marked.delete(exam.idx):exam.marked.add(exam.idx);renderExam();};
  const prev=$("#prev-btn"), next=$("#next-btn"), sub=$("#submit-btn");
  if(prev) prev.addEventListener("click",()=>{exam.idx--;renderExam();});
  if(next) next.addEventListener("click",()=>{exam.idx++;renderExam();});
  if(sub) sub.addEventListener("click",()=>{const left=exam.answers.filter(x=>x===-1).length;
    if(left && !confirm(lang==="bn"?`${left}টা প্রশ্ন বাকি আছে। তবু জমা দেবে?`:`${left} questions unanswered. Submit anyway?`)) return;
    submitExam(false);});
}
function submitExam(timeUp){
  if(!exam || exam.submitted) return;
  exam.submitted = true; examActive=false; clearInterval(timerId);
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
  const elapsed = Math.min(exam.totalSeconds||exam.qs.length*60,
    Math.max(0, Math.round(((Date.now()-(exam.startedAt||Date.now()))/1000)) || ((exam.totalSeconds||0)-exam.secondsLeft)));
  const confetti = pct>=80 ? `<div class="confetti" aria-hidden="true">${Array.from({length:28},(_,i)=>
    `<span style="left:${(i*37)%100}%;animation-delay:${(i%10)*0.18}s;font-size:${20+(i%4)*7}px">${["🎉","⭐","🏆","✨","🎊"][i%5]}</span>`).join("")}</div>` : "";
  $("#app").innerHTML = `
  ${confetti}
  <div class="card" style="text-align:center">
    ${pct>=80?`<p class="celebrate">${lang==="bn"?"🎉 দারুণ! বোর্ড পরীক্ষার জন্য তৈরি তুমি!":"🎉 Excellent! You are board-exam ready!"}</p>`:""}
    ${timeUp?`<p class="muted">${t("timeUp")}</p>`:""}
    <h1>${t("result")}</h1>
    <div class="score-big">${correct}/${exam.qs.length}</div>
    <p>${pct}% · ${t("correct")}: ${correct} · ${t("wrong")}: ${wrong} · ${t("unanswered")}: ${blank}</p>
    <p class="muted">⏱ ${lang==="bn"?"সময় লেগেছে":"Time taken"}: ${fmtTime(elapsed)} · ⭐ +${correct} XP</p>
    <p style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
      ${(wrong+blank)?`<button class="btn gold" id="retry-wrong">${t("retryWrong")}</button>`:""}
      <a class="btn" href="#/assessment">${t("again")}</a>
      <a class="btn secondary" href="#/">${t("backHome")}</a>
    </p>
  </div>
  <h2>${t("review")}</h2>
  ${exam.qs.map((q,i)=>{
    const opts = q.order.map(x=>(lang==="bn"?q.options_bn:q.options_en)[x]);
    return `<div class="card" style="margin-bottom:12px">
      <p><strong>${i+1}.</strong> ${nl(lang==="bn"?q.q_bn:q.q_en)} <span class="source-tag">${esc(q.source||"")}</span></p>
      <div class="options">${opts.map((o,j)=>`<button class="option ${j===q.answerShown?"correct":(j===exam.answers[i]?"wrong":"")}" disabled>${lang==="bn"?"কখগঘ"[j]:"ABCD"[j]}. ${nl(o)}</button>`).join("")}</div>
      <p class="muted">${nl(lang==="bn"?q.explanation_bn:q.explanation_en)}</p>
    </div>`;}).join("")}`;
  const rw = $("#retry-wrong");
  if(rw) rw.addEventListener("click", ()=>{
    const wrongQs = exam.qs.filter((q,i)=>exam.answers[i]!==q.answerShown);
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
    if(!confirm(lang==="bn"?"সব প্রোগ্রেস মুছে যাবে। নিশ্চিত?":"All progress will be erased. Are you sure?")) return;
    ["iq_done","iq_results","iq_wrong","iq_seen","iq_last"].forEach(k=>localStorage.removeItem(k));
    localStorage.setItem("iq_reset", JSON.stringify(Date.now())); // auth.js: clear remote instead of union-merging it back
    if(window.ictSyncProgress) window.ictSyncProgress();
    viewProgress();
  });
}

const loadedChapters=new Set();
function rebuildData(){
  allTopics=[]; chapters.forEach(ch=>(ch.topics||[]).forEach(tp=>allTopics.push({...tp,chapter:ch.chapter,chapterTitle_bn:ch.title_bn,chapterTitle_en:ch.title_en})));
  mcqPool=[]; allTopics.forEach(tp=>(tp.mcqs||[]).forEach((q,i)=>mcqPool.push({...q,qid:tp.id+"-q"+i,topicId:tp.id,chapter:tp.chapter})));
  totalCQ=allTopics.reduce((s,tp)=>s+(tp.cqs?tp.cqs.length:tp.cqCount||0),0);
}
/* Load a script with one retry. Resolves true only when check() passes.
   On timeout/error it retries once; a late-arriving script re-renders the
   current route instead of leaving a silent half-rendered page. */
function loadWithRetry(src, check, onLoaded){
  if(check()){ onLoaded && onLoaded(); return Promise.resolve(true); }
  const attempt = n => new Promise(res=>{
    const s=document.createElement("script");
    s.src = src + (n ? "&retry=1" : "");
    let settled=false;
    const finish = ok => { if(!settled){ settled=true; res(ok); } };
    s.onload=()=>{ if(check()){ onLoaded && onLoaded(); if(settled) route(); finish(true); } else finish(false); };
    s.onerror=()=>finish(false);
    setTimeout(()=>finish(false), 6000);
    document.head.appendChild(s);
  });
  return attempt(0).then(ok => ok || attempt(1));
}
function loadChapter(n){
  if(loadedChapters.has(n)) return Promise.resolve(true);
  return loadWithRetry(`data/chapter${n}.js?v=20261229a`,
    () => !!(window.ICT_CHAPTERS||{})[n],
    () => { loadedChapters.add(n);
      const full=(window.ICT_CHAPTERS||{})[n];
      const i=chapters.findIndex(c=>c.chapter===n); if(i>=0) chapters[i]=full; rebuildData(); });
}
const loadedScripts=new Set();
const scriptGlobals={"diagrams.js":"ICT_DIAGRAMS","sims.js":"ICT_SIMS","labs.js":"ICT_LABS"};
function loadScript(src){
  if(loadedScripts.has(src)) return Promise.resolve(true);
  return loadWithRetry(src+"?v=20261229a",
    () => !!window[scriptGlobals[src]],
    () => loadedScripts.add(src));
}
async function ensureForRoute(parts){
  const loading=()=>{ $("#app").innerHTML=`<p class="muted" style="padding:30px;text-align:center">${lang==="bn"?"লোড হচ্ছে…":"Loading…"}</p>`; };
  if(parts[0]==="chapter"){ loading(); return loadChapter(Number(parts[1])); }
  if(parts[0]==="topic"){ loading(); const m=String(parts[1]||"").match(/^ch(\d)-/);
    const rs=await Promise.all([m?loadChapter(Number(m[1])):Promise.resolve(true), loadScript("diagrams.js"), loadScript("sims.js"), loadScript("labs.js")]);
    return rs.every(Boolean); }
  if(parts[0]==="assessment"||parts[0]==="progress"){
    loading();
    const rs=await Promise.all([1,2,3,4,5,6].map(loadChapter));
    return rs.every(Boolean);
  }
  return true;
}
function viewLoadError(){
  document.title = (lang==="bn"?"লোড হয়নি":"Load failed") + " — ICT Queen";
  $("#app").innerHTML=`<div class="card" style="max-width:560px;margin:40px auto;text-align:center">
    <h1>${lang==="bn"?"😕 পেজটা লোড হয়নি":"😕 This page did not load"}</h1>
    <p class="muted">${lang==="bn"?"ইন্টারনেট ধীর হতে পারে। আবার চেষ্টা করো — অর্ধেক পেজ দেখানোর চেয়ে এটা ভালো।":"Your connection may be slow. Try again — better than showing a half-loaded page."}</p>
    <p><button class="btn gold" id="retry-load">${lang==="bn"?"আবার চেষ্টা করো":"Try again"}</button>
    <a class="btn secondary" href="#/">${t("backHome")}</a></p></div>`;
  const b=$("#retry-load"); if(b) b.onclick=()=>route();
}
function setRouteTitle(parts){
  const bn=lang==="bn"; let title="ICT Queen — HSC ICT";
  if(parts[0]==="chapter"){ const ch=chapters.find(c=>c.chapter===Number(parts[1]));
    if(ch) title=`${t("chapter")} ${ch.chapter}: ${L(ch,"title")} — ICT Queen`; }
  else if(parts[0]==="topic"){ const tp=topicById(parts[1]);
    if(tp) title=`${L(tp,"title")} — ICT Queen`; }
  else if(parts[0]==="assessment") title=(bn?"MCQ Assessment":"MCQ Assessment")+" — ICT Queen";
  else if(parts[0]==="progress") title=t("progressTitle")+" — ICT Queen";
  else if(parts[0]==="feedback") title=(bn?"ফিডব্যাক":"Feedback")+" — ICT Queen";
  else if(parts[0]==="about") title=(bn?"ICT Queen সম্পর্কে":"About ICT Queen")+" — ICT Queen";
  document.title=title;
}
async function route(){
  clearInterval(timerId);
  const hash = location.hash || "#/";
  const [path, query] = hash.slice(2).split("?");
  const parts = path.split("/").filter(Boolean);
  const loadedOk = await ensureForRoute(parts);
  if(!loadedOk) return viewLoadError();
  const params = new URLSearchParams(query || "");
  window.scrollTo(0,0);
  setRouteTitle(parts);
  if(parts[0]==="chapter") return viewChapter(Number(parts[1]));
  if(parts[0]==="topic") return viewTopic(parts[1]);
  if(parts[0]==="assessment") return viewAssessment(params);
  if(parts[0]==="progress") return viewProgress();
  if(parts[0]==="feedback") return viewFeedback();
  if(parts[0]==="about") return viewAbout();
  return viewHome();
}
let lastHash=location.hash;
window.addEventListener("hashchange", () => {
  if(examActive && exam && !exam.submitted){
    if(!confirm(lang==="bn"?"পরীক্ষা চলছে — বের হলে পরীক্ষা হারিয়ে যাবে। বের হবে?":"Exam in progress — leaving will lose it. Leave?")){
      history.replaceState(null,"",lastHash); return;
    }
    examActive=false; clearInterval(timerId);
  }
  lastHash=location.hash;
  route();
  if(window.gtag) gtag('event', 'page_view', { page_path: location.hash || '#/', page_title: document.title });
});
applyTheme(); applyI18n(); route();




function viewFeedback(){
  const bn=lang==="bn";
  $("#app").innerHTML=`
  <h1>💬 ${bn?"তোমার ফিডব্যাক দাও":"Send your feedback"}</h1>
  <p class="muted">${bn?"কোন topic কঠিন লাগছে? কোথায় ভুল আছে? কী থাকলে আরও ভালো হতো? লিখে পাঠাও — প্রতিটা ফিডব্যাক পড়া হয়।":"Which topic feels hard? Found a mistake? What would make it better? Write to us — every message is read."}</p>
  <div class="card" style="max-width:640px">
    <p><label>${bn?"নাম (না দিলেও চলবে)":"Name (optional)"}<br>
    <input id="fb-name" type="text" style="width:100%;padding:12px;border:2px solid var(--border);border-radius:10px;background:var(--surface);color:var(--text)"></label></p>
    <p><label>${bn?"তোমার ফিডব্যাক / পরামর্শ":"Your feedback / suggestion"}<br>
    <textarea id="fb-msg" rows="6" style="width:100%;padding:12px;border:2px solid var(--border);border-radius:10px;background:var(--surface);color:var(--text);font-family:inherit"></textarea></label></p>
    <button class="btn gold" id="fb-send">${bn?"পাঠিয়ে দাও":"Send"}</button>
    <div class="lab-result" id="fb-status"></div>
  </div>`;
  $("#fb-send").onclick=async()=>{
    const msg=$("#fb-msg").value.trim(), name=$("#fb-name").value.trim();
    const st=$("#fb-status");
    if(!msg){ st.textContent=bn?"আগে কিছু লেখো 🙂":"Write something first 🙂"; return; }
    st.textContent=bn?"পাঠানো হচ্ছে…":"Sending…";
    try{
      if(!window.ictSendFeedback) throw new Error("not-ready");
      await window.ictSendFeedback(name,msg);
      $("#fb-msg").value="";
      st.textContent=bn?"✅ ধন্যবাদ! তোমার ফিডব্যাক পৌঁছেছে।":"✅ Thank you! Your feedback was received.";
    }catch(e){
      st.textContent=bn?"দুঃখিত, এখন পাঠানো গেল না। একটু পরে আবার চেষ্টা করো।":"Sorry, could not send right now. Please try again later.";
    }
  };
}


function wireVotes(tp){
  const bn=lang==="bn";
  const votes=store.get("iq_votes",{});
  const paint=(counts)=>{
    const lc=$("#like-count"), dc=$("#dislike-count");
    if(lc) lc.textContent=counts?counts.like:0;
    if(dc) dc.textContent=counts?counts.dislike:0;
    const mine=store.get("iq_votes",{})[tp.id];
    const lb=$("#vote-like"), db=$("#vote-dislike");
    if(lb) lb.classList.toggle("voted", mine==="like");
    if(db) db.classList.toggle("voted", mine==="dislike");
  };
  paint(null);
  if(window.ictGetVotes) window.ictGetVotes(tp.id).then(paint).catch(()=>paint({like:0,dislike:0}));
  const cast=async(kind)=>{
    const mine=store.get("iq_votes",{})[tp.id];
    if(mine===kind) return;
    const msg=$("#vote-msg"); if(msg) msg.textContent=bn?"…":"…";
    try{
      const counts=await window.ictCastVote(tp.id, kind, mine||null);
      const v=store.get("iq_votes",{}); v[tp.id]=kind; store.set("iq_votes",v);
      paint(counts);
      if(msg) msg.textContent=bn?"ধন্যবাদ!":"Thanks!";
    }catch(e){ if(msg) msg.textContent=bn?"এখন vote দেওয়া গেল না":"Could not vote right now"; }
  };
  const lb=$("#vote-like"), db=$("#vote-dislike");
  if(lb) lb.onclick=()=>cast("like");
  if(db) db.onclick=()=>cast("dislike");
}

function viewAbout(){
  const bn=lang==="bn";
  $("#app").innerHTML=`<h1>${bn?"ICT Queen সম্পর্কে":"About ICT Queen"}</h1>
  <div class="card"><p>${bn?"HSC 2028 ব্যাচের জন্য সহজ বাংলায় ICT শেখার ফ্রি ওয়েবসাইট। প্রতিটা টপিকে বিস্তারিত lecture, diagram, হাতে-কলমে simulation, interactive lab, MCQ ও CQ।":"A free ICT learning site in easy Bangla for HSC 2028."}</p>
  <p>${bn?"শেষ update: ২৭ ডিসেম্বর ২০২৬। Board প্রশ্নে board ও সাল দেওয়া আছে; বাকিগুলো তৈরি প্রশ্ন (বোর্ড প্যাটার্ন)।":"Last updated: 27 December 2026."}</p>
  <h2>${bn?"Privacy":"Privacy"}</h2>
  <p>${bn?"Gmail login করলে তোমার progress (কোন টপিক শেষ, exam-এর ফল) তোমার account-এ save হয়। Guest mode-এ সব তথ্য তোমার browser-এই থাকে। Visitor সংখ্যা বোঝার জন্য Google Analytics ব্যবহার হয়। ফিডব্যাক পাঠালে সেটা আমাদের কাছে পৌঁছায়। তোমার তথ্য বিক্রি করা হয় না।":"Login saves your progress to your account. Guest data stays in your browser. Google Analytics counts visitors. We never sell your data."}</p></div>`;
}
