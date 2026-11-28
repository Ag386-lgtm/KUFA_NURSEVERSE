// الوضع الليلي والنهاري
const themeBtns = document.querySelectorAll('.themeToggleBtn');
function setTheme(t) {
  document.documentElement.setAttribute('data-theme', t);
  localStorage.setItem('theme', t);
  themeBtns.forEach(b => b.innerHTML = t === 'dark' ? '☀️ الوضع النهاري' : '🌙 الوضع الليلي');
}
setTheme(localStorage.getItem('theme') || 'light');
themeBtns.forEach(b => b.onclick = () => setTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'));

// القائمة الجانبية
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');

function openSidebar() {
  sidebar.classList.add('open');
  overlay.classList.add('show');
}
function closeSidebar() {
  sidebar.classList.remove('open');
  overlay.classList.remove('show');
}

// بناء شبكة الفروع
const branchesGrid = document.getElementById('branchesGrid');
if(branchesGrid && branchesGrid.children.length === 0) {
  BRANCHES.forEach(b => {
    const card = document.createElement('div');
    card.className = 'branch-card';
    card.innerHTML = `
      <img src="${b.img}" alt="${b.title}" onerror="this.style.background='#ccc'; this.alt='صورة غير متوفرة';">
      <div class="bc-body">
        <span>${b.num}</span>
        <h3>${b.title}</h3>
        <p>${b.desc}</p>
      </div>`;
    card.onclick = () => openBranch(b.id);
    branchesGrid.appendChild(card);
  });
}

// إدارة التنقل بين الصفحات
const heroSection = document.getElementById('heroSection');
const branchesSection = document.getElementById('branchesSection');
const branchDetailSection = document.getElementById('branchDetailSection');
const criticalSection = document.getElementById('criticalSection');
const gameSection = document.getElementById('gameSection');
const aboutSection = document.getElementById('aboutSection');

function hideAllSections() {
  if(heroSection) heroSection.classList.add('hidden');
  if(branchesSection) branchesSection.classList.add('hidden');
  if(branchDetailSection) branchDetailSection.classList.add('hidden');
  if(criticalSection) criticalSection.classList.add('hidden');
  if(gameSection) gameSection.classList.add('hidden');
  if(aboutSection) aboutSection.classList.add('hidden');
}

function goHome() {
  closeSidebar();
  hideAllSections();
  if(heroSection) heroSection.classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showBranches() {
  closeSidebar();
  hideAllSections();
  if(branchesSection) branchesSection.classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showAbout() {
  closeSidebar();
  hideAllSections();
  if(aboutSection) aboutSection.classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// فتح الفرع
let currentBranch = null;
let currentVideoNextAction = null; // ماذا يحدث عند إغلاق الفيديو

function openBranch(id) {
  currentBranch = BRANCHES.find(b => b.id === id);
  if(!currentBranch) return;

  document.getElementById('branchTitle').textContent = currentBranch.title;
  document.getElementById('branchDesc').textContent = currentBranch.desc;
  
  const mods = document.getElementById('branchModules');
  mods.innerHTML = '';

  mods.innerHTML += `
    <div class="module-card" onclick="openVideo('${currentBranch.introVideo}', '${currentBranch.id}')">
      <img src="${currentBranch.btnIntro}" alt="تعرف" onerror="this.style.display='none'">
      <div class="mc-body"><h3>01 — تعرّف على الفرع</h3><p>فيديو تعريفي بالفرع وأهدافه ومواده الدراسية.</p></div>
    </div>
    <div class="module-card" onclick="openVideo('${currentBranch.practicalVideo}', '${currentBranch.id}')">
      <img src="${currentBranch.btnPractical}" alt="عملي" onerror="this.style.display='none'">
      <div class="mc-body"><h3>02 — الجانب العملي</h3><p>فيديوهات المهارات والتطبيقات العملية.</p></div>
    </div>
    <div class="module-card" onclick="startGame('${currentBranch.id}', false)">
      <img src="${currentBranch.btnActivity}" alt="فعاليات" onerror="this.style.display='none'">
      <div class="mc-body"><h3>03 — ساحة الفعاليات</h3><p>ثلاث مراحل من الألعاب والتحديات التعليمية.</p></div>
    </div>`;

  if (currentBranch.id === 'adults' && currentBranch.critical) {
    mods.innerHTML += `
      <div class="module-card critical" onclick="openCritical()">
        <img src="${currentBranch.btnActivity}" alt="حرجة" onerror="this.style.display='none'">
        <div class="mc-body"><h3>04 — قسم الحالات الحرجة</h3><p>تعرّف على رعاية المرضى ذوي الحالات الحرجة.</p></div>
      </div>`;
  }

  hideAllSections();
  if(branchDetailSection) branchDetailSection.classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// الحالات الحرجة
function openCritical() {
  if(!currentBranch || !currentBranch.critical) return;
  const c = currentBranch.critical;
  document.getElementById('criticalContent').innerHTML = `
    <h2>${c.title}</h2>
    <p>${c.text}</p>
    <div class="critical-btn">
      <button class="btn btn-primary btn-lg" onclick="startGame('adults', true)">🎮 ابدأ ساحة الفعاليات</button>
    </div>
  `;
  hideAllSections();
  if(criticalSection) criticalSection.classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// الفيديو
function openVideo(url, branchId) {
  document.getElementById('videoFrame').src = url + '?autoplay=1';
  document.getElementById('videoNextStepContainer').classList.add('hidden');
  document.getElementById('videoModal').classList.add('show');
  
  // إظهار زر الانتقال للخطوة التالية بعد 5 ثوانٍ كخيار
  setTimeout(() => {
    const nextContainer = document.getElementById('videoNextStepContainer');
    nextContainer.classList.remove('hidden');
    currentVideoNextAction = () => {
      closeVideo();
      if(url.includes('embed')) {
        // إذا كان فيديو تعريفي، ينقل للألعاب (أو يمكنك جعله ينقل للجانب العملي)
        startGame(branchId, false);
      }
    };
  }, 3000);
}

function closeVideo() {
  document.getElementById('videoModal').classList.remove('show');
  document.getElementById('videoFrame').src = '';
}

function goToNextFromVideo() {
  if(currentVideoNextAction) currentVideoNextAction();
}

// ==========================================
// منطق اللعبة (المراحل الثلاث معاً)
// ==========================================
let gameState = { branchId: null, isCritical: false, matchScore: 0, matchTotal: 0, mcqScore: 0, mcqTotal: 0, tfScore: 0, tfTotal: 0, selections: {} };
let matchSelectedImg = null;
let matchSelectedName = null;
let matchRemaining = 0;

function startGame(branchId, isCritical) {
  gameState = { branchId, isCritical, matchScore: 0, matchTotal: 0, mcqScore: 0, mcqTotal: 0, tfScore: 0, tfTotal: 0, selections: {} };
  const branch = BRANCHES.find(b => b.id === branchId);
  const data = isCritical ? branch.critical : branch;

  document.getElementById('gameTitle').textContent = `🎮 ${isCritical ? branch.critical.title : branch.title} - ساحة الفعاليات`;
  
  document.querySelectorAll('.stage').forEach(s => s.classList.add('hidden'));
  document.getElementById('stage1').classList.remove('hidden');
  document.getElementById('nextStageBtn').classList.add('hidden'); // إخفاء زر الانتقال حتى ينتهي
  updateSteps(1);

  buildMatching(data.match);
  buildMCQ(data.mcq);
  buildTF(data.tf);

  hideAllSections();
  if(gameSection) gameSection.classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateSteps(n) {
  document.querySelectorAll('.step').forEach(s => {
    s.classList.remove('active', 'done');
    if (+s.dataset.step === n) s.classList.add('active');
    else if (+s.dataset.step < n) s.classList.add('done');
  });
}

function shuffle(a) { return a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]); }

// المرحلة 1: المطابقة (بدون تصحيح فوري)
function buildMatching(pairs) {
  const imgCol = document.getElementById('imagesCol');
  const nameCol = document.getElementById('namesCol');
  imgCol.innerHTML = ''; nameCol.innerHTML = '';
  matchSelectedImg = null; matchSelectedName = null;
  gameState.matchTotal = pairs.length;
  matchRemaining = 0; // سنحسبها في النهاية

  shuffle(pairs).forEach((p, i) => {
    const el = document.createElement('div');
    el.className = 'match-item';
    el.dataset.name = p.name;
    el.dataset.type = 'img';
    el.innerHTML = `<img src="${p.img}" alt="" onerror="this.src='https://via.placeholder.com/90?text=?'"><span>صورة ${i + 1}</span>`;
    el.onclick = () => selectMatch(el, 'img');
    imgCol.appendChild(el);
  });

  shuffle(pairs).forEach(p => {
    const el = document.createElement('div');
    el.className = 'match-item';
    el.dataset.name = p.name;
    el.dataset.type = 'name';
    el.innerHTML = `<span style="font-weight:900; font-size:1.4rem;">${p.name}</span>`;
    el.onclick = () => selectMatch(el, 'name');
    nameCol.appendChild(el);
  });
}

function selectMatch(el, type) {
  if (type === 'img') {
    if (matchSelectedImg) matchSelectedImg.classList.remove('selected');
    matchSelectedImg = el;
  } else {
    if (matchSelectedName) matchSelectedName.classList.remove('selected');
    matchSelectedName = el;
  }
  el.classList.add('selected');

  if (matchSelectedImg && matchSelectedName) {
    const a = matchSelectedImg, b = matchSelectedName;
    // نقوم بتوصيلهما ونتركهما للتصحيح النهائي
    a.classList.remove('selected'); b.classList.remove('selected');
    a.classList.add('matched'); b.classList.add('matched');
    
    // حفظ الإجابة
    if(a.dataset.name === b.dataset.name) {
      gameState.matchScore++; // إجابة صحيحة
    } else {
      a.dataset.isWrong = "true"; // علامة خطأ
      b.dataset.isWrong = "true";
    }
    gameState.matchTotal++;
    
    matchSelectedImg = null; matchSelectedName = null;
    
    // إظهار زر الانتقال إذا انتهى الجميع
    const totalItems = document.querySelectorAll('#imagesCol .match-item').length;
    if (gameState.matchTotal === totalItems) {
      document.getElementById('nextStageBtn').classList.remove('hidden');
    }
  }
}

function goToStage2() {
  document.getElementById('stage1').classList.add('hidden');
  document.getElementById('stage2').classList.remove('hidden');
  updateSteps(2);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// المرحلة 2: MCQ
function buildMCQ(mcqs) {
  const container = document.getElementById('mcqContainer');
  container.innerHTML = '';
  gameState.mcqTotal = mcqs.length;
  mcqs.forEach((m, qi) => {
    const card = document.createElement('div');
    card.className = 'mcq-card';
    card.innerHTML = `<h4>${qi + 1}. ${m.q}</h4>`;
    m.options.forEach((o, oi) => {
      const opt = document.createElement('div');
      opt.className = 'mcq-opt';
      opt.textContent = `${String.fromCharCode(65 + oi)}) ${o}`;
      opt.onclick = () => {
        card.querySelectorAll('.mcq-opt').forEach(x => x.classList.remove('selected'));
        opt.classList.add('selected');
        gameState.selections[qi] = oi;
      };
      card.appendChild(opt);
    });
    container.appendChild(card);
  });
}

function goToStage3() {
  document.getElementById('stage2').classList.add('hidden');
  document.getElementById('stage3').classList.remove('hidden');
  updateSteps(3);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// المرحلة 3: TF
function buildTF(tfs) {
  const container = document.getElementById('tfContainer');
  container.innerHTML = '';
  gameState.tfTotal = tfs.length;
  tfs.forEach((t, qi) => {
    const card = document.createElement('div');
    card.className = 'tf-card';
    card.innerHTML = `<h4>${qi + 1}. ${t.q}</h4>
      <div class="tf-buttons">
        <button class="tf-btn" data-val="true">✅ صح</button>
        <button class="tf-btn" data-val="false">❌ خطأ</button>
      </div>`;
    card.querySelectorAll('.tf-btn').forEach(btn => {
      btn.onclick = () => {
        card.querySelectorAll('.tf-btn').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        gameState.selections['tf' + qi] = btn.dataset.val === 'true';
      };
    });
    container.appendChild(card);
  });
}

// التصحيح النهائي وعرض النتيجة
function submitFinalGame() {
  const branch = BRANCHES.find(b => b.id === gameState.branchId);
  const data = gameState.isCritical ? branch.critical : branch;
  
  // 1. تصحيح MCQ
  let mcqScore = 0;
  document.querySelectorAll('.mcq-card').forEach((card, qi) => {
    const correct = data.mcq[qi].correct;
    const opts = card.querySelectorAll('.mcq-opt');
    opts.forEach((o, oi) => {
      o.style.pointerEvents = 'none';
      if (oi === correct) o.classList.add('correct');
      if (oi === gameState.selections[qi] && oi !== correct) o.classList.add('wrong');
    });
    if (gameState.selections[qi] === correct) mcqScore++;
  });
  gameState.mcqScore = mcqScore;

  // 2. تصحيح TF
  let tfScore = 0;
  document.querySelectorAll('.tf-card').forEach((card, qi) => {
    const correct = data.tf[qi].correct;
    const btns = card.querySelectorAll('.tf-btn');
    btns.forEach(b => {
      b.style.pointerEvents = 'none';
      const val = b.dataset.val === 'true';
      if (val === correct) b.classList.add('correct');
      if (gameState.selections['tf' + qi] === val && val !== correct) b.classList.add('wrong');
    });
    if (gameState.selections['tf' + qi] === correct) tfScore++;
  });
  gameState.tfScore = tfScore;

  // 3. تصحيح المطابقة (تم بالفعل أثناء اللعب)
  // نظهر الألوان في المطابقة
  document.querySelectorAll('#imagesCol .match-item, #namesCol .match-item').forEach(el => {
    if(el.dataset.isWrong === "true") {
      el.classList.add('wrong');
      el.style.borderColor = '#ef4444';
      el.style.background = 'rgba(239,68,68,0.1)';
    } else if (el.classList.contains('matched')) {
      el.style.borderColor = '#10b981';
      el.style.background = 'rgba(16,185,129,0.1)';
    }
  });

  // عرض النتيجة
  setTimeout(() => {
    document.getElementById('stage3').classList.add('hidden');
    document.getElementById('stage4').classList.remove('hidden');
    updateSteps(4);
    showResults();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, 1000);
}

let lastResult = null;
function showResults() {
  const pct = Math.round((gameState.matchScore / gameState.matchTotal) * 30 + (gameState.mcqScore / gameState.mcqTotal) * 40 + (gameState.tfScore / gameState.tfTotal) * 30);
  document.getElementById('scoreCircle').style.setProperty('--score', pct);
  document.getElementById('finalScore').textContent = pct;
  
  let msg = pct >= 90 ? '🏆 ممتاز! أداء استثنائي!' : pct >= 75 ? '🌟 جيد جداً! واصل التميز' : pct >= 60 ? '👍 جيد! تحتاج مراجعة بسيطة' : '💪 لا تستسلم! أعد المحاولة';
  document.getElementById('resultMessage').textContent = msg;
  
  lastResult = {
    title: document.getElementById('gameTitle').textContent.replace('🎮 ', ''),
    pct, match: `${gameState.matchScore}/${gameState.matchTotal}`, mcq: `${gameState.mcqScore}/${gameState.mcqTotal}`, tf: `${gameState.tfScore}/${gameState.tfTotal}`
  };
}

function retryGame() { startGame(gameState.branchId, gameState.isCritical); }
function exitGame() {
  if (gameState.isCritical) { openCritical(); }
  else { openBranch(gameState.branchId); }
}

function downloadCert() {
  if (!lastResult) return;
  const canvas = document.createElement('canvas');
  canvas.width = 1200; canvas.height = 850;
  const ctx = canvas.getContext('2d');
  
  ctx.fillStyle = '#f8fafc'; ctx.fillRect(0, 0, 1200, 850);
  ctx.strokeStyle = '#0052cc'; ctx.lineWidth = 20; ctx.strokeRect(40, 40, 1120, 770);
  
  ctx.textAlign = 'center';
  ctx.fillStyle = '#0052cc'; ctx.font = 'bold 60px Cairo, Arial'; ctx.fillText('شهادة إنجاز', 600, 160);
  ctx.fillStyle = '#0f172a'; ctx.font = '35px Cairo, Arial'; ctx.fillText('كلية التمريض – جامعة الكوفة | اليوم المفتوح', 600, 230);
  ctx.font = '30px Cairo, Arial'; ctx.fillText('تشهد هذه الشهادة بأن الطالب/الطالبة قد أكمل/ت', 600, 320);
  
  ctx.fillStyle = '#00d2ff'; ctx.font = 'bold 45px Cairo, Arial'; ctx.fillText(lastResult.title, 600, 390);
  ctx.fillStyle = '#0f172a'; ctx.font = '35px Cairo, Arial'; ctx.fillText(`بنتيجة نهائية: ${lastResult.pct}%`, 600, 470);
  ctx.font = '26px Cairo, Arial'; ctx.fillText(`المطابقة: ${lastResult.match} | الخيارات: ${lastResult.mcq} | صح/خطأ: ${lastResult.tf}`, 600, 530);
  ctx.fillStyle = '#475569'; ctx.font = '24px Cairo, Arial'; ctx.fillText(`التاريخ: ${new Date().toLocaleDateString('ar-EG')}`, 600, 600);
  ctx.fillStyle = '#0052cc'; ctx.font = 'bold 30px Cairo, Arial'; ctx.fillText('🎉 مبروك هذا الإنجاز!', 600, 700);

  const link = document.createElement('a');
  link.download = `شهادة-${lastResult.title}.png`;
  link.href = canvas.toDataURL();
  link.click();
}
