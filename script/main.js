const XP_TABLE = { easy:20, medium:40, hard:70, expert:100 };
const CIRCUMFERENCE = 2 * Math.PI * 85;

const SUBJ_META = {
  math:  { label:'Mathematics',      color:'#8B6BE8', pale:'#EDE6FF' },
  sci:   { label:'Science',          color:'#3ECFB2', pale:'#E4FAF5' },
  hist:  { label:'History',          color:'#FF8C69', pale:'#FFF0EB' },
  eng:   { label:'English',          color:'#5BA8F5', pale:'#E8F3FF' },
  cs:    { label:'Computer Science', color:'#F26B8A', pale:'#FFE8EF' },
  art:   { label:'Art',              color:'#FFBE45', pale:'#FFF8E6' },
  lang:  { label:'Language',         color:'#A78BFA', pale:'#F3EEFF' },
  music: { label:'Music',            color:'#34D399', pale:'#ECFDF5' },
  phys:  { label:'P.E.',             color:'#FB923C', pale:'#FFF4ED' },
  geo:   { label:'Geography',        color:'#60A5FA', pale:'#EFF6FF' },
};

/* ── TIMER ─────────────────────────────────────────────────── */
let totalSecs = 25*60, remaining = 25*60, running = false, timerInt = null;
const ring = document.getElementById('ring');
const tDisp = document.getElementById('t-display');
const tSub  = document.getElementById('t-sub');
ring.style.strokeDasharray  = CIRCUMFERENCE;
ring.style.strokeDashoffset = 0;

function fmt(s) { return `${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`; }

function updateRing() {
  const pct = remaining / totalSecs;
  ring.style.strokeDashoffset = CIRCUMFERENCE * (1 - pct);
  ring.style.stroke = pct > .5 ? 'var(--primary)' : pct > .25 ? 'var(--sun)' : 'var(--rose)';
  ring.style.filter = `drop-shadow(0 0 6px ${pct > .5 ? 'rgba(139,107,232,.4)' : pct > .25 ? 'rgba(255,190,69,.4)' : 'rgba(242,107,138,.4)'})`;
}

function tick() { 
    if (remaining <= 0) { clearInterval(timerInt); running = false; setPlayIcon(false); return; }
    remaining--; tDisp.textContent = fmt(remaining); updateRing();
}

function toggleTimer() {
  running = !running;
  if (running) timerInt = setInterval(tick, 1000);
  else clearInterval(timerInt);
  setPlayIcon(running);
}

function setPlayIcon(p) {
  document.getElementById('play-icon').innerHTML = p
    ? '<rect x="4" y="3" width="3" height="10"/><rect x="9" y="3" width="3" height="10"/>'
    : '<path d="M6 3l8 5-8 5V3z"/>';
}

function resetTimer() {
  clearInterval(timerInt); running = false;
  remaining = totalSecs; tDisp.textContent = fmt(remaining);
  ring.style.strokeDashoffset = 0; ring.style.stroke = 'var(--primary)';
  ring.style.filter = 'drop-shadow(0 0 6px rgba(139,107,232,.4))';
  setPlayIcon(false);
}

function skipTimer() { if (remaining == 25*60){remaining = 50*60+1; totalSecs = 50*60+1; tick();}  else if (remaining == 50*60){remaining = 25*60+1; totalSecs = 25*60+1; tick();} else if (remaining == 5*60){remaining = 10*60+1; totalSecs = 10*60+1; tick();} else if (remaining == 10*60){remaining = 5*60+1; totalSecs = 5*60+1; tick();} else if (remaining == 15*60){remaining = 30*60+1; totalSecs = 30*60+1; tick();} else if (remaining == 30*60){remaining = 15*60+1; totalSecs = 15*60+1; tick();} }

function setMode(btn, label, mins) {
  document.querySelectorAll('.timer-mode-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  totalSecs = mins*60; remaining = totalSecs;
  clearInterval(timerInt); running = false; setPlayIcon(false);
  tDisp.textContent = fmt(remaining);
  tSub.textContent = label + ' Time';
  ring.style.strokeDashoffset = 0; ring.style.stroke = 'var(--primary)';
}

/* ── ADD FORM STATE ─────────────────────────────────────────── */
let selDiffVal = 'medium';

function toggleAddForm() {
  const f = document.getElementById('add-form');
  f.classList.toggle('visible');
  if (f.classList.contains('visible')) document.getElementById('new-task-text').focus();
}

function selDiff(btn) {
  document.querySelectorAll('.diff-btn').forEach(b => {
    b.className = 'diff-btn';
  });
  selDiffVal = btn.dataset.diff;
  btn.classList.add('diff-btn', `sel-${selDiffVal}`);
  document.getElementById('xp-preview').textContent = `+${XP_TABLE[selDiffVal]} XP`;
}

function confirmAddTask() {
  const text = document.getElementById('new-task-text').value.trim();
  if (!text) { document.getElementById('new-task-text').focus(); return; }
  const subj = document.getElementById('new-task-subj').value;
  tasks.push({ id: nextId++, text, subj, diff: selDiffVal, xp: XP_TABLE[selDiffVal], done: false });
  document.getElementById('new-task-text').value = '';
  document.getElementById('add-form').classList.remove('visible');
  renderTasks();
  renderSubjects();
}

/* ── TASKS STATE ────────────────────────────────────────────── */
let tasks = [
  { id:1, text:'Solve Chapter 5 integrals',      subj:'math', diff:'hard',   xp:70,  done:false },
  { id:2, text:'Read Newton\'s laws notes',       subj:'sci',  diff:'easy',   xp:20,  done:true  },
  { id:3, text:'Write essay outline',             subj:'eng',  diff:'medium', xp:40,  done:false },
  { id:4, text:'Review binary trees & recursion', subj:'cs',   diff:'expert', xp:100, done:false },
  { id:5, text:'Timeline: WW2 key events',        subj:'hist', diff:'medium', xp:40,  done:false },
];
let nextId = 6;
let totalXP = 1240;
const MAX_XP = 2000;

function tagHTML(subj) {
  const m = SUBJ_META[subj] || { label: subj, color:'#8B6BE8', pale:'#EDE6FF' };
  return `<span class="subj-tag" style="background:${m.pale};color:${m.color};border:1px solid ${m.color}33">${m.label}</span>`;
}

function diffHTML(diff) {
  return `<span class="diff-badge d-${diff}">${diff.charAt(0).toUpperCase()+diff.slice(1)}</span>`;
}

function renderTasks() {
  const list = document.getElementById('tasks-list');
  if (!tasks.length) { list.innerHTML = '<div class="tasks-empty">No tasks yet — add one above! 🌸</div>'; return; }
  list.innerHTML = tasks.map(t => `
    <div class="task-item${t.done?' done':''} fade-up" id="t-${t.id}">
      <div class="task-check${t.done?' checked':''}" onclick="toggleTask(${t.id})">
        ${t.done ? '<svg viewBox="0 0 12 12"><path d="M1 6l3.5 3.5L11 2" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/></svg>' : ''}
      </div>
      <input class="task-text" value="${escapeHtml(t.text)}" onchange="tasks.find(x=>x.id===${t.id}).text=this.value" ${t.done?'disabled':''}>
      ${tagHTML(t.subj)}
      ${diffHTML(t.diff)}
      <span class="task-xp">+${t.xp}</span>
      <button class="task-del" onclick="deleteTask(${t.id})">
        <svg viewBox="0 0 13 13"><line x1="2" y1="2" x2="11" y2="11" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><line x1="11" y1="2" x2="2" y2="11" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
      </button>
    </div>
  `).join('');
}

function escapeHtml(s) { return s.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;'); }

function toggleTask(id) {
  const t = tasks.find(x => x.id === id);
  t.done = !t.done;
  totalXP += t.done ? t.xp : -t.xp;
  updateXP();
  renderTasks();
  renderSubjects();
  document.getElementById('stat-tasks').textContent = 23 + tasks.filter(x=>x.done).length;
}

function deleteTask(id) {
  const el = document.getElementById('t-'+id);
  if (el) {
    el.style.transition = 'all .2s';
    el.style.opacity = '0'; el.style.transform = 'translateX(16px)';
    setTimeout(() => { tasks = tasks.filter(x => x.id !== id); renderTasks(); renderSubjects(); }, 200);
  }
}

/* ── XP ────────────────────────────────────────────────────── */
function updateXP() {
  const pct = Math.min(totalXP / MAX_XP * 100, 100);
  document.getElementById('xp-bar').style.width = pct + '%';
  document.getElementById('xp-pill-fill').style.width = pct + '%';
  document.getElementById('xp-nav-text').textContent = totalXP.toLocaleString() + ' XP';
  document.getElementById('xp-meta').textContent = `${totalXP.toLocaleString()} / ${MAX_XP.toLocaleString()} XP`;
  const gained = tasks.filter(t=>t.done).reduce((a,t)=>a+t.xp, 0);
  document.getElementById('stat-xp').textContent = `+${gained + 320}`;
}

/* ── SUBJECT BREAKDOWN ─────────────────────────────────────── */
function renderSubjects() {
    const counts = {};
    tasks.forEach(t => { counts[t.subj] = (counts[t.subj]||0) + 1; });
    const total = tasks.length || 1;
    const subjsUsed = Object.keys(counts);
    const container = document.getElementById('subjects-breakdown');
    if (!subjsUsed.length) { container.innerHTML = '<div style="color:var(--text-muted);font-size:13px;text-align:center;padding:8px">No tasks yet</div>'; return; }
    container.innerHTML = subjsUsed.map(s => {
    const m = SUBJ_META[s] || { label:s, color:'#8B6BE8', pale:'#EDE6FF' };
    const pct = Math.round(counts[s] / total * 100);
    return `
        <div class="subj-row">
        <div class="subj-row-left">
            <div class="subj-color-dot" style="background:${m.color}"></div>
            <span class="subj-row-name">${m.label}</span>
        </div>
        <div class="subj-bar-track">
            <div class="subj-bar-fill" style="width:${pct}%;background:${m.color}"></div>
        </div>
        <span class="subj-row-count">${counts[s]}</span>
        </div>
    `;
    }).join('');
}

/* ── INIT ──────────────────────────────────────────────────── */
renderTasks();
renderSubjects();
updateXP();