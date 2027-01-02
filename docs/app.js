'use strict';
const items = [...document.querySelectorAll('.choices a')];
function choose(active) {
  for(const a of items) {
    if(a===active) a.setAttribute('aria-current','true');
    else a.removeAttribute('aria-current');
    document.querySelector(a.hash).hidden=a!==active;
  }
}
const current=()=>items.find(a=>a.hash===(location.hash==='#suspect'?'#native':location.hash));
choose(current() || items[0]);
for (const a of items) a.addEventListener('click', e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey) return;
  e.preventDefault();
  choose(a);
  history.replaceState(null,'',a.hash);
  if(innerWidth<=850) document.querySelector(a.hash).scrollIntoView({block:'nearest'});
});
window.addEventListener('hashchange',()=>{
  const a=current();
  if(a) {choose(a);document.querySelector(a.hash).scrollIntoView();}
});
for (const btn of document.querySelectorAll('.path button')) {
  btn.hidden=false;
  btn.onclick=async()=>{
    const code=btn.previousElementSibling;
    try {
      await navigator.clipboard.writeText(code.textContent);
      btn.textContent='Αντιγράφηκε';
    } catch {
      const range=document.createRange();range.selectNodeContents(code);
      const s=window.getSelection();s.removeAllRanges();s.addRange(range);
      btn.textContent='Πατήστε Ctrl+C';
    }
    setTimeout(()=>btn.textContent='Αντιγραφή',2500);
  };
}
const input=document.querySelector('#file'),result=document.querySelector('#result');
if (window.crypto && crypto.subtle) {
  document.querySelector('#select').hidden=false;
  input.onchange=async()=>{
    const f=input.files[0];if(!f)return;
    if(![47187011,47507220,15551002,15553701,16519491,48180938,48180619,50878653,46123523].includes(f.size)){result.textContent='Διαφορετικό μέγεθος. Επίλεξε ένα από τα επίσημα ZIP της 0.8.2.';return;}
    result.textContent='Γίνεται σύγκριση…';input.disabled=true;
    try{
      const bytes=await crypto.subtle.digest('SHA-256',await f.arrayBuffer());
      const hex=Array.from(new Uint8Array(bytes),n=>n.toString(16).padStart(2,'0')).join('');
      if(hex===document.querySelector('#sum').textContent) result.textContent='Το αρχείο ταυτίζεται με το ZIP της ελληνικής μετάφρασης του Kudasai (0.8.2).';
      else if(hex===document.querySelector('#setup-sum')?.textContent) result.textContent='Το αρχείο ταυτίζεται με το ZIP του installer 0.8.2.';
      else if(hex===document.querySelector('#coroq-sum')?.textContent) result.textContent='Το αρχείο ταυτίζεται με το ZIP Coroq 0.8.2.';
      else if(hex===document.querySelector('#linux-native-sum')?.textContent) result.textContent='Το αρχείο ταυτίζεται με το ZIP Linux Native 0.8.2.';
      else if(hex===document.querySelector('#linux-proton-sum')?.textContent) result.textContent='Το αρχείο ταυτίζεται με το ZIP Linux Proton/Wine 0.8.2.';
      else if(hex==='17c02602f01b5c3a05156acd2ecc62130ffb90a42eabba1f07be1a94c3193685') result.textContent='Έχεις την ενημέρωση κειμένων της 0.8.1. Περιέχει τα ίδια κείμενα με την 0.8.2. Για νέα εγκατάσταση κατέβασε το πλήρες ZIP της 0.8.2.';
      else if(hex==='a1eafa0b57a200cbc25c72d67f31dfa96dfc3393ffe85d0f68b00594f89a6a70' || hex==='827dbeb8f760fc4465b1e15f31b54eec2f1e00a5bcfa8688be209b49a4aac7f6' || hex==='e9752b1232ccf75658c46191f224eacc9de1fdba6960b3d560c25af7591d69f1') result.textContent='Έχεις παλαιότερο πακέτο της 0.8.1. Για εγκατάσταση του τρέχοντος ZIP, ακολούθησε τις οδηγίες ενημέρωσης παρακάτω.';
      else result.textContent='Το αρχείο διαφέρει από τα γνωστά ZIP της μετάφρασης. Έλεγξε την προέλευσή του.';
    } catch {result.textContent='Ο έλεγχος δεν ολοκληρώθηκε. Δοκίμασε ξανά.';}
    finally{input.disabled=false;}
  };
}

// Keep the original image links usable even without dialog support.
const viewer = document.querySelector('#viewer');
if (viewer?.showModal) {
  const shots = [...document.querySelectorAll('.shots a')];
  const original = viewer.querySelector('#original-shot');
  const image = original.querySelector('img');
  const title = viewer.querySelector('#shot-title');
  let index = 0;
  function displayShot(n) {
    index = (n + shots.length) % shots.length;
    const shot = shots[index];
    const count = document.createElement('span');
    count.textContent = (index + 1) + ' / ' + shots.length;
    title.replaceChildren(count, shot.dataset.title);
    original.href = shot.href;
    image.alt = shot.querySelector('img').alt;
    image.src = shot.href;
  }
  shots.forEach((shot, n) => shot.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    displayShot(n);
    viewer.showModal();
  }));
  viewer.querySelector('#prev-shot').onclick = () => displayShot(index - 1);
  viewer.querySelector('#next-shot').onclick = () => displayShot(index + 1);
  viewer.querySelector('#close-shot').onclick = () => viewer.close();
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight') displayShot(index + 1);
    if (event.key === 'ArrowLeft') displayShot(index - 1);
  });
  let start;
  image.addEventListener('touchstart', event => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  }, {passive:true});
  image.addEventListener('touchend', event => {
    if (!start) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - start.clientX;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(end.clientY - start.clientY)) {
      event.preventDefault();
      displayShot(index + (dx < 0 ? 1 : -1));
    }
    start = null;
  }, {passive:false});
}

// Keep a direct link to the unaltered skyline if dialogs aren't supported.
const panorama = document.querySelector('#panorama');
if (panorama?.showModal) {
  const link = document.querySelector('.location');
  link.setAttribute('aria-haspopup', 'dialog');
  link.addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    panorama.showModal();
  });
  panorama.querySelector('button').onclick = () => panorama.close();
  panorama.addEventListener('click', e => {
    if (e.target === panorama) panorama.close();
  });
}

const toggle=document.querySelector('#menu');
const header=document.querySelector('header');
function navOpen(open) {
  header.classList.toggle('is-open',open);
  toggle.setAttribute('aria-expanded',open);
}
toggle.onclick=()=>navOpen(!header.classList.contains('is-open'));
document.addEventListener('click',e=>{if(!toggle.contains(e.target))navOpen(false)});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && header.classList.contains('is-open')){navOpen(false);toggle.focus()}
});
header.addEventListener('focusout',e=>{if(e.relatedTarget&&!header.contains(e.relatedTarget))navOpen(false)});

const strip=document.querySelector('.shots');
const controls=document.querySelector('.arrows');
const prev=document.querySelector('#back'), next=document.querySelector('#next');
function edges(){
  const max=strip.scrollWidth-strip.clientWidth;
  controls.hidden=max<2;
  prev.disabled=strip.scrollLeft<=1;
  next.disabled=strip.scrollLeft>=max-1;
}
function slide(direction){
  strip.scrollBy({left:direction*(strip.children[1].offsetLeft-strip.children[0].offsetLeft),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
}
prev.onclick=()=>slide(-1);
next.onclick=()=>slide(1);
strip.addEventListener('scroll',edges,{passive:true});
window.addEventListener('resize',edges);
edges();


const updateInstructions=document.querySelector('#refresh');
if(updateInstructions){
  const showUpdate=()=>{ if(location.hash==='#refresh')updateInstructions.open=true; };
  window.addEventListener('hashchange',showUpdate);
  showUpdate();
}
// Count uploaded ZIPs from every public release, independent of the current download link.
function trackReleaseDownloads(counter) {
  const repo = 'itskudasai/GTA6-Greek';
  const endpoint = 'https://api.github.com/repos/' + repo + '/releases';
  const cacheKey = 'downloads:all-zips:' + repo;
  // Before v0.8.2, replaced v0.8.1 ZIPs accounted for 7 downloads no longer in the API.
  const archived = 7;
  const interval = 5 * 60 * 1000;
  const format = new Intl.NumberFormat('el-GR');
  let lastAttempt = 0;
  let pending = false;
  const valid = n => Number.isSafeInteger(n) && n >= 0;
  const counts = new Map();
  function render() {
    if (!counts.size) return;
    let total = archived;
    for (const n of counts.values()) total += n;
    counter.querySelector('span').textContent = format.format(total) + ' συνολικές λήψεις';
    counter.hidden = false;
  }
  // A replaced file gets a new asset ID. Keep the last known total for each old ID.
  function merge(entries) {
    for (const [id, n] of entries) {
      if (valid(id) && valid(n)) counts.set(id, Math.max(counts.get(id) || 0, n));
    }
  }
  async function refresh() {
    const now = Date.now();
    if (document.hidden || pending || now - lastAttempt < interval) return;
    try {
      const saved = JSON.parse(localStorage.getItem(cacheKey));
      if (Array.isArray(saved?.entries) && valid(saved.time) && saved.time <= now) {
        merge(saved.entries);
        render();
        if (counts.size && now - saved.time < interval) return;
      }
    } catch { /* Storage may be unavailable. */ }
    lastAttempt = now;
    pending = true;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    try {
      const live = new Map();
      for (let page = 1; ; page++) {
        const response = await fetch(endpoint + '?per_page=100&page=' + page, {
          credentials: 'omit', referrerPolicy: 'no-referrer', signal: controller.signal
        });
        if (!response.ok) return;
        const releases = await response.json();
        if (!Array.isArray(releases)) return;
        for (const release of releases) {
          if (release.draft) continue;
          for (const asset of release.assets) {
            if (asset.state !== 'uploaded' || !/\.zip$/i.test(asset.name)) continue;
            if (!valid(asset.id) || !valid(asset.download_count)) return;
            live.set(asset.id, asset.download_count);
          }
        }
        if (releases.length < 100) break;
      }
      if (!live.size) return;
      merge(live);
      render();
      localStorage.setItem(cacheKey, JSON.stringify({entries: [...counts], time: now}));
    } catch { /* Leave the last complete result visible on transient failures. */ }
    finally {
      clearTimeout(timeout);
      pending = false;
    }
  }
  refresh();
  document.addEventListener('visibilitychange', refresh);
  setInterval(refresh, interval);
}
const downloadCount = document.querySelector('#download-count');
if (downloadCount) trackReleaseDownloads(downloadCount);
