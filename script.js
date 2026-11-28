// =====================================================
// منصة اليوم المفتوح — كلية التمريض جامعة الكوفة
// =====================================================

// ----- Theme -----
const themeBtns = document.querySelectorAll('#themeBtn, .themeBtnSide');
function setTheme(t){
  document.documentElement.setAttribute('data-theme', t);
  localStorage.setItem('theme', t);
  themeBtns.forEach(b=>{
    b.textContent = t==='dark' ? '☀️ الوضع النهاري' : '🌙 الوضع الليلي';
  });
}
setTheme(localStorage.getItem('theme') || 'light');
themeBtns.forEach(b=> b.addEventListener('click', ()=>{
  setTheme(document.documentElement.getAttribute('data-theme')==='dark'?'light':'dark');
}));

// ----- Sidebar -----
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');
document.getElementById('menuToggle').onclick = ()=>{sidebar.classList.add('open');overlay.classList.add('show');};
document.getElementById('closeSidebar').onclick = closeSidebar;
overlay.onclick = closeSidebar;
function closeSidebar(){sidebar.classList.remove('open');overlay.classList.remove('show');}

// ----- Build Branches Grid -----
const branchesGrid = document.getElementById('branchesGrid');
BRANCHES.forEach(b=>{
  const card = document.createElement('div');
  card.className='branch-card';
  card.innerHTML = `
    <img src="${b.img}" alt="${b.title}">
    <div class="bc-body">
      <span class="num">${b.num}</span>
      <h3>${b.title}</h3>
      <p>${b.desc}</p>
    </div>`;
  card.onclick = ()=> openBranch(b.id);
  branchesGrid.appendChild(card);
});

// ----- Open Branch -----
let currentBranch = null;
const branchDetail = document.getElementById('branchDetail');
const branchesSection = document.getElementById('branches');

function openBranch(id){
  currentBranch = getBranchById(id);
  document.getElementById('branchTitle').textContent = currentBranch.title;
  document.getElementById('branchDesc').textContent = currentBranch.desc;

  const mods = document.getElementById('branchModules');
  mods.innerHTML = '';

  // Module 1: intro
  mods.appendChild(makeModule('01 — تعرّف على الفرع','فيديو تعريفي بالفرع وأهدافه ومواده الدراسية.','assets/buttons/intro.png', ()=>{
    openVideo(currentBranch.introVideo);
  }));
  // Module 2: practical
  mods.appendChild(makeModule('02 — الجانب العملي','فيديوهات المهارات والتطبيقات العملية.','assets/buttons/practical.png', ()=>{
    openVideo(currentBranch.practicalVideo);
  }));
  // Module 3: activities
  mods.appendChild(makeModule('03 — ساحة الفعاليات','ثلاث مراحل من الألعاب والتحديات التعليمية.','assets/buttons/activities.png', ()=>{
    openGame(currentBranch.id, null);
  }));

  // Module 4: critical (only for adults)
  if(currentBranch.critical){
    mods.appendChild(makeModule('04 — قسم الحالات الحرجة','تعرّف على رعاية المرضى ذوي الحالات الحرجة.','assets/buttons/activities.png', ()=>{
      openCritical(currentBranch);
    }, true));
  }

  branchesSection.classList.add('hidden');
  branchDetail.classList.remove('hidden');
  window.scrollTo({top:0,behavior:'smooth'});
}

function makeModule(title,desc,img,onclick,isCritical=false){
  const div = document.createElement('div');
  div.className='module-card'+(isCritical?' critical-card':'');
  div.innerHTML = `
    <img src="${img}" alt="${title}">
    <div class="mc-body"><h3>${title}</h3><p>${desc}</p></div>`;
  div.onclick = onclick;
  return div;
}

document.getElementById('backBtn').onclick = ()=>{
  branchDetail.classList.add('hidden');
  branchesSection.classList.remove('hidden');
  window.scrollTo({top:0,behavior:'smooth'});
};

// ----- Critical Section -----
function openCritical(branch){
  const c = branch.critical;
  const mods = document.getElementById('branchModules');
  mods.innerHTML = `
    <div style="grid-column:1/-1;background:var(--card);padding:30px;border-radius:18px;box-shadow:var(--shadow);line-height:2;white-space:pre-line;">
      <h2 style="color:#e11d48;margin-bottom:16px;">${c.title} — ${c.subtitle}</h2>
      <p>${c.text}</p>
    </div>`;
  const gameCard = document.createElement('div');
  gameCard.className='module-card';
  gameCard.style.gridColumn='1/-1';
  gameCard.innerHTML = `<div class="mc-body"><h3>🎮 01 — ساحة الفعاليات</h3><p>ثلاث مراحل من الألعاب والتحديات التعليمية.</p></div>`;
  gameCard.onclick = ()=> openGame(branch.id, 'critical');
  mods.appendChild(gameCard);
  window.scrollTo({top:0,behavior:'smooth'});
}

// ----- Video Modal -----
const videoModal = document.getElementById('videoModal');
const videoFrame = document.getElementById('videoFrame');
function openVideo(url){
  videoFrame.src = url + '?autoplay=1';
  videoModal.classList.add('show');
}
document.getElementById('closeVideo').onclick = ()=>{
  videoModal.classList.remove('show');
  videoFrame.src='';
};
videoModal.onclick = (e)=>{ if(e.target===videoModal) document.getElementById('closeVideo').click(); };

// =====================================================
// Game Logic
// =====================================================
let gameState = {
  branchId:null,
  critical:null,
  stage:1,
  matchScore:0, matchTotal:0,
  mcqScore:0, mcqTotal:0,
  tfScore:0, tfTotal:0,
  selections:{}
};

const gameSection = document.getElementById('gameSection');
const branchModulesEl = document.getElementById('branchModules');

function openGame(branchId, critical){
  const branch = getBranchById(branchId);
  gameState = {branchId, critical, stage:1, matchScore:0, matchTotal:0, mcqScore:0, mcqTotal:0, tfScore:0, tfTotal:0, selections:{}};

  // select dataset
  const data = critical ? branch.critical : branch;

  document.getElementById('gameTitle').textContent = critical
    ? `🎮 ${branch.critical.title} — ساحة الفعاليات`
    : `🎮 ${branch.title} — ساحة الفعاليات`;

  // reset all stages
  document.querySelectorAll('.stage').forEach(s=>s.classList.add('hidden'));
  document.getElementById('stage1').classList.remove('hidden');
  updateSteps(1);

  buildMatching(data.matchImages);
  buildMCQ(data.mcq);
  buildTF(data.tf);

  branchDetail.classList.add('hidden');
  branchesSection.classList.add('hidden');
  gameSection.classList.remove('hidden');
  window.scrollTo({top:0,behavior:'smooth'});
}

function updateSteps(n){
  document.querySelectorAll('.step').forEach(s=>{
    s.classList.remove('active','done');
    const sn = +s.dataset.step;
    if(sn===n) s.classList.add('active');
    else if(sn<n) s.classList.add('done');
  });
}

// ----- Stage 1: Matching -----
let matchSelectedImg = null;
let matchSelectedName = null;
let matchRemaining = 0;

function shuffle(a){ return a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]); }

function buildMatching(pairs){
  const imagesCol = document.getElementById('imagesCol');
  const namesCol  = document.getElementById('namesCol');
  imagesCol.innerHTML=''; namesCol.innerHTML='';
  matchSelectedImg=null; matchSelectedName=null;
  gameState.matchTotal = pairs.length;
  gameState.matchScore = 0;
  matchRemaining = pairs.length;

  shuffle(pairs).forEach((p,i)=>{
    const el = document.createElement('div');
    el.className='match-item';
    el.dataset.name = p.name;
    el.innerHTML = `<img src="${p.img}" alt=""><span>صورة ${i+1}</span>`;
    el.onclick = ()=> selectMatch(el,'img');
    imagesCol.appendChild(el);
  });

  shuffle(pairs).forEach(p=>{
    const el = document.createElement('div');
    el.className='match-item';
    el.dataset.name = p.name;
    el.innerHTML = `<span style="font-weight:700;">${p.name}</span>`;
    el.onclick = ()=> selectMatch(el,'name');
    namesCol.appendChild(el);
  });
}

function selectMatch(el,type){
  if(el.classList.contains('matched')) return;
  if(type==='img'){
    if(matchSelectedImg) matchSelectedImg.classList.remove('selected');
    matchSelectedImg = el;
  } else {
    if(matchSelectedName) matchSelectedName.classList.remove('selected');
    matchSelectedName = el;
  }
  el.classList.add('selected');

  if(matchSelectedImg && matchSelectedName){
    const a = matchSelectedImg, b = matchSelectedName;
    if(a.dataset.name === b.dataset.name){
      a.classList.add('matched'); b.classList.add('matched');
      a.classList.remove('selected'); b.classList.remove('selected');
      gameState.matchScore++;
      matchRemaining--;
      matchSelectedImg=null; matchSelectedName=null;
      if(matchRemaining===0){
        setTimeout(()=>{
          document.getElementById('stage1').classList.add('hidden');
          document.getElementById('stage2').classList.remove('hidden');
          updateSteps(2);
        },700);
      }
    } else {
      a.classList.add('wrong'); b.classList.add('wrong');
      setTimeout(()=>{
        a.classList.remove('wrong','selected'); b.classList.remove('wrong','selected');
      },500);
      matchSelectedImg=null; matchSelectedName=null;
    }
  }
}

// ----- Stage 2: MCQ -----
function buildMCQ(mcqs){
  const c = document.getElementById('mcqContainer');
  c.innerHTML='';
  gameState.mcqTotal = mcqs.length;
  mcqs.forEach((m,qi)=>{
    const card = document.createElement('div');
    card.className='mcq-card';
    card.innerHTML = `<h4>${qi+1}. ${m.q}</h4><div class="mcq-options"></div>`;
    const opts = card.querySelector('.mcq-options');
    m.options.forEach((o,oi)=>{
      const opt = document.createElement('div');
      opt.className='mcq-opt';
      opt.textContent = `${String.fromCharCode(65+oi)}) ${o}`;
      opt.onclick = ()=>{
        card.querySelectorAll('.mcq-opt').forEach(x=>x.classList.remove('selected'));
        opt.classList.add('selected');
        gameState.selections[qi] = oi;
      };
      opts.appendChild(opt);
    });
    c.appendChild(card);
  });
}

document.getElementById('submitMcq').onclick = ()=>{
  const data = gameState.critical ? getBranchById(gameState.branchId).critical : getBranchById(gameState.branchId);
  let score=0;
  document.querySelectorAll('.mcq-card').forEach((card,qi)=>{
    const correct = data.mcq[qi].correct;
    const opts = card.querySelectorAll('.mcq-opt');
    opts.forEach((o,oi)=>{
      o.style.pointerEvents='none';
      if(oi===correct) o.classList.add('correct');
      if(oi===gameState.selections[qi] && oi!==correct) o.classList.add('wrong');
    });
    if(gameState.selections[qi]===correct) score++;
  });
  gameState.mcqScore = score;

  setTimeout(()=>{
    document.getElementById('stage2').classList.add('hidden');
    document.getElementById('stage3').classList.remove('hidden');
    updateSteps(3);
  },1200);
};

// ----- Stage 3: True/False -----
function buildTF(tfs){
  const c = document.getElementById('tfContainer');
  c.innerHTML='';
  gameState.tfTotal = tfs.length;
  tfs.forEach((t,qi)=>{
    const card = document.createElement('div');
    card.className='tf-card';
    card.innerHTML = `<h4>${qi+1}. ${t.q}</h4>
      <div class="tf-buttons">
        <button class="tf-btn" data-val="true">✅ صح</button>
        <button class="tf-btn" data-val="false">❌ خطأ</button>
      </div>`;
    card.querySelectorAll('.tf-btn').forEach(btn=>{
      btn.onclick = ()=>{
        card.querySelectorAll('.tf-btn').forEach(b=>b.classList.remove('selected'));
        btn.classList.add('selected');
        gameState.selections['tf'+qi] = btn.dataset.val==='true';
      };
    });
    c.appendChild(card);
  });
}

document.getElementById('submitTf').onclick = ()=>{
  const data = gameState.critical ? getBranchById(gameState.branchId).critical : getBranchById(gameState.branchId);
  let score=0;
  document.querySelectorAll('.tf-card').forEach((card,qi)=>{
    const correct = data.tf[qi].correct;
    const btns = card.querySelectorAll('.tf-btn');
    btns.forEach(b=>{
      b.style.pointerEvents='none';
      const val = b.dataset.val==='true';
      if(val===correct) b.classList.add('correct');
      if(gameState.selections['tf'+qi]===val && val!==correct) b.classList.add('wrong');
    });
    if(gameState.selections['tf'+qi]===correct) score++;
  });
  gameState.tfScore = score;

  setTimeout(()=>{
    document.getElementById('stage3').classList.add('hidden');
    document.getElementById('stage4').classList.remove('hidden');
    updateSteps(4);
    showResults();
  },1200);
};

// ----- Results -----
function showResults(){
  const mTotal = gameState.matchTotal;
  const qTotal = gameState.mcqTotal;
  const tTotal = gameState.tfTotal;
  const mS = gameState.matchScore;
  const qS = gameState.mcqScore;
  const tS = gameState.tfScore;

  // weights: matching 30%, mcq 40%, tf 30%
  const pct = Math.round(
    (mS/mTotal)*30 + (qS/qTotal)*40 + (tS/tTotal)*30
  );

  const circle = document.querySelector('.score-circle');
  circle.style.setProperty('--score', pct);
  document.getElementById('finalScore').textContent = pct;

  let msg = '';
  if(pct>=90) msg='🏆 ممتاز! أداء استثنائي!';
  else if(pct>=75) msg='🌟 جيد جداً! واصل التميز';
  else if(pct>=60) msg='👍 جيد! تحتاج مراجعة بسيطة';
  else if(pct>=40) msg='📚 مقبول — راجع المحتوى وحاول مجدداً';
  else msg='💪 لا تستسلم! أعد المحاولة';
  document.getElementById('resultMessage').textContent = msg;

  document.getElementById('resultBreakdown').innerHTML = `
    <span>🧩 التطابق: ${mS}/${mTotal}</span>
    <span>❓ الخيارات: ${qS}/${qTotal}</span>
    <span>✅ صح/خطأ: ${tS}/${tTotal}</span>`;

  // save last score for certificate
  window.__lastScore = {
    branch: document.getElementById('gameTitle').textContent,
    pct, mS, mTotal, qS, qTotal, tS, tTotal
  };
}

// ----- Certificate -----
document.getElementById('downloadCert').onclick = ()=>{
  const d = window.__lastScore;
  if(!d) return;
  const canvas = document.createElement('canvas');
  canvas.width = 1200; canvas.height = 850;
  const ctx = canvas.getContext('2d');

  // background
  const g = ctx.createLinearGradient(0,0,1200,850);
  g.addColorStop(0,'#0d6efd'); g.addColorStop(1,'#00d1b2');
  ctx.fillStyle = g; ctx.fillRect(0,0,1200,850);
  ctx.fillStyle='#ffffff'; ctx.fillRect(40,40,1120,770);

  // border
  ctx.strokeStyle='#0d6efd'; ctx.lineWidth=6;
  ctx.strokeRect(60,60,1080,730);

  ctx.textAlign='center';
  ctx.fillStyle='#0d6efd';
  ctx.font='bold 42px Cairo, Arial';
  ctx.fillText('شهادة إنجاز', 600, 160);

  ctx.fillStyle='#1a1a2e';
  ctx.font='24px Cairo, Arial';
  ctx.fillText('كلية التمريض – جامعة الكوفة | اليوم المفتوح', 600, 210);

  ctx.font='28px Cairo, Arial';
  ctx.fillText('تشهد هذه الشهادة بأن الطالب/الطالبة قد أكمل/ت', 600, 290);

  ctx.fillStyle='#00a389';
  ctx.font='bold 34px Cairo, Arial';
  ctx.fillText(d.branch.replace('🎮 ','').replace(' — ساحة الفعاليات',''), 600, 350);

  ctx.fillStyle='#1a1a2e';
  ctx.font='26px Cairo, Arial';
  ctx.fillText(`بنتيجة نهائية: ${d.pct}%`, 600, 420);

  ctx.font='22px Cairo, Arial';
  ctx.fillText(`🧩 التطابق: ${d.mS}/${d.mTotal}   |   ❓ الخيارات: ${d.qS}/${d.qTotal}   |   ✅ صح/خطأ: ${d.tS}/${d.tTotal}`, 600, 470);

  ctx.font='20px Cairo, Arial';
  ctx.fillStyle='#6b7280';
  ctx.fillText('تاريخ الإنجاز: ' + new Date().toLocaleDateString('ar-EG'), 600, 540);

  ctx.fillStyle='#0d6efd';
  ctx.font='bold 22px Cairo, Arial';
  ctx.fillText('🎉 مبروك هذا الإنجاز!', 600, 640);
  ctx.fillText('استمر في رحلتك التعليمية في عالم التمريض', 600, 690);

  const link = document.createElement('a');
  link.download = `شهادة-${d.branch.replace(/[^\w\u0600-\u06FF]+/g,'-')}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
};

// ----- Retry & Back -----
document.getElementById('retryGame').onclick = ()=> openGame(gameState.branchId, gameState.critical);
document.getElementById('backFromGame').onclick = ()=>{
  gameSection.classList.add('hidden');
  if(gameState.critical){
    branchDetail.classList.remove('hidden');
    openCritical(getBranchById(gameState.branchId));
  } else {
    branchDetail.classList.remove('hidden');
  }
  window.scrollTo({top:0,behavior:'smooth'});
};

// =====================================================
// Sidebar nav links (smooth close)
// =====================================================
document.querySelectorAll('.sidebar a').forEach(a=>{
  a.addEventListener('click', ()=>{
    closeSidebar();
    // if navigating back to branches from detail view
    if(a.getAttribute('href')==='#branches'){
      branchDetail.classList.add('hidden');
      gameSection.classList.add('hidden');
      branchesSection.classList.remove('hidden');
    }
  });
});
