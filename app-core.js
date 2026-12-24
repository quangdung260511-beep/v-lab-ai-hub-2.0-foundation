    // =========================================================================
    // 0. CORE STATE, METADATA, NAVIGATION & CANVAS UTILITIES
    // =========================================================================
    const TAB_META = {
      home:             { grade: 'Trang chủ',title: 'Tổng quan V-Lab 2026',                   formula: '22 Phân hệ • Lý & Hóa THPT' },
      curriculum:       { grade: 'SGK 2026', title: 'Trọn bộ Vật lí THPT 2026 (27 bài)',      formula: 'Lớp 10 • 11 • 12' },
      freefall:         { grade: 'Lớp 10',   title: '1. Rơi tự do & Ống Newton',              formula: 's = ½gt² • v = gt' },
      projectile:       { grade: 'Lớp 10',   title: '2. Ném xiên / Ném ngang',                formula: 'L = v₀²sin(2α)/g • H = v₀²sin²α/(2g)' },
      collision:        { grade: 'Lớp 10',   title: '3. Va chạm 1D & Bảo toàn động lượng',    formula: 'm₁v₁ + m₂v₂ = m₁v₁′ + m₂v₂′' },
      pendulum:         { grade: 'Lớp 11',   title: '4. Con lắc đơn & DĐĐH',                  formula: 'T = 2π√(l/g) • x = Acos(ωt+φ)' },
      young:            { grade: 'Lớp 11',   title: '5. Giao thoa khe Y-âng',                 formula: 'i = λD/a • x_s = k·i' },
      ohm:              { grade: 'Lớp 11',   title: '6. Định luật Ôm toàn mạch',              formula: 'I = E/(R_N + r) • U_N = E − Ir' },
      gas:              { grade: 'Lớp 12',   title: '7. Khí lí tưởng (pV = nRT)',             formula: 'pV = nRT • p₁V₁/T₁ = p₂V₂/T₂' },
      faraday:          { grade: 'Lớp 12',   title: '8. Cảm ứng điện từ Faraday',             formula: 'Φ = NBScosα • e_c = −ΔΦ/Δt' },
      decay:            { grade: 'Lớp 12',   title: '9. Phóng xạ & Chu kì bán rã',            formula: 'N(t) = N₀·2^(−t/T)' },
      resonance:        { grade: 'Đại học',  title: '10. Cộng hưởng cưỡng bức',               formula: 'A = F₀ / √[(ω₀²−ω²)² + (bω/m)²]' },
      photoelectric:    { grade: 'Đại học',  title: '11. Hiệu ứng Quang điện',                formula: 'hc/λ = A + K_max = A + eU_h' },
      michelson:        { grade: 'Đại học',  title: '12. Giao thoa kế Michelson',             formula: '2Δd = ΔN·λ' },
      lorentz:          { grade: 'Đại học',  title: '13. Khối phổ kế & Lực Lorentz',          formula: 'R = mv/(|q|B) = (1/B)√(2mU/|q|)' },
      aivision:         { grade: 'CORE AI',  title: '14. AI Phân tích Video (Computer Vision)', formula: 'Tracking CV • Linear Regression' },
      'chem-curriculum':{ grade: 'Hóa 2026', title: 'Trọn bộ Hóa học THPT 2026 (18 bài)',     formula: 'Hóa 10 • 11 • 12' },
      'chem-titration': { grade: 'Hóa 11',   title: '15. Chuẩn độ Acid – Base & pH',          formula: 'pH = −lg[H⁺] • CₐVₐ = C_bV_b' },
      'chem-kinetics':  { grade: 'Hóa 10',   title: '16. Tốc độ phản ứng hóa học',            formula: 'v = k·C_A·C_B • Thuyết va chạm' },
      'chem-electrochem':{ grade: 'Hóa 12',  title: '17. Pin điện hóa Galvani',               formula: 'E°_pin = E°_cathode − E°_anode' },
      'chem-3d':        { grade: '3D PRO',   title: '18. Phân tử & Nguyên tử Hóa học 3D',     formula: 'VSEPR • Cấu hình Electron' },
      challenges:       { grade: 'GAME PRO MAX', title: '19. Thử thách Thực hành STEM (10 Nhiệm vụ)', formula: 'Tích lũy 30★ & XP' },
      'youtube-lab':    { grade: 'VIDEO PRO',title: '20. Kho Video Thí nghiệm YouTube PRO',   formula: 'Video • Ghi chú mốc • Trắc nghiệm' }
    };

    let activeTab = 'home';
    let appInitialized = false;
    let lastLoopTime = performance.now();
    const visitedTabs = new Set();

    function escapeHTML(str) {
      return String(str || '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
    }

    function showToast(msg, type = 'info') {
      const box = document.getElementById('toast-container');
      if (!box) return;
      const el = document.createElement('div');
      const cls = type === 'success'
        ? 'bg-emerald-950/95 border-emerald-500/60 text-emerald-200'
        : type === 'error'
          ? 'bg-rose-950/95 border-rose-500/60 text-rose-200'
          : 'bg-slate-900/95 border-cyan-500/50 text-cyan-200';
      el.className = `px-3.5 py-2 rounded-xl border text-xs font-medium shadow-xl backdrop-blur-md transition-all duration-300 translate-y-2 opacity-0 ${cls}`;
      el.textContent = msg;
      box.appendChild(el);
      requestAnimationFrame(() => el.classList.remove('translate-y-2', 'opacity-0'));
      setTimeout(() => {
        el.classList.add('translate-y-2', 'opacity-0');
        setTimeout(() => el.remove(), 300);
      }, 2800);
    }

    function toggleSidebar(force) {
      const sb = document.getElementById('sidebar');
      const bd = document.getElementById('sidebar-backdrop');
      if (!sb || !bd) return;
      const open = typeof force === 'boolean' ? force : sb.classList.contains('-translate-x-full');
      sb.classList.toggle('-translate-x-full', !open);
      bd.classList.toggle('hidden', !open);
    }

    function navNormalizeVN(str) {
      return String(str || '')
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/đ/g, 'd');
    }

    function navToggleGroup(gid) {
      const body = document.getElementById('nav-body-' + gid);
      const chev = document.getElementById('nav-chev-' + gid);
      if (!body) return;
      const isHidden = body.classList.toggle('hidden');
      if (chev) chev.style.transform = isHidden ? 'rotate(-90deg)' : 'rotate(0deg)';
    }

    function navFilterSidebar() {
      const inp = document.getElementById('nav-search');
      const clr = document.getElementById('nav-search-clear');
      const empty = document.getElementById('nav-empty-msg');
      const q = navNormalizeVN(inp?.value || '').trim();
      if (clr) clr.classList.toggle('hidden', !q);
      let totalShown = 0;
      document.querySelectorAll('#sidebar .nav-group').forEach(grp => {
        let grpShown = 0;
        const body = grp.querySelector('[id^="nav-body-"]');
        grp.querySelectorAll('.nav-item').forEach(btn => {
          const hay = navNormalizeVN((btn.dataset.search || '') + ' ' + btn.textContent);
          const match = !q || hay.includes(q);
          btn.classList.toggle('hidden', !match);
          if (match) { grpShown++; totalShown++; }
        });
        grp.classList.toggle('hidden', grpShown === 0);
        if (q && grpShown > 0 && body) body.classList.remove('hidden');
      });
      if (empty) empty.classList.toggle('hidden', totalShown > 0);
    }

    function navClearSearch() {
      const inp = document.getElementById('nav-search');
      if (inp) inp.value = '';
      navFilterSidebar();
    }

    function navMarkVisited(tab) {
      if (tab && tab !== 'home') visitedTabs.add(tab);
      const total = Object.keys(TAB_META).filter(k => k !== 'home').length;
      const pct = Math.round((visitedTabs.size / total) * 100);
      const txt = document.getElementById('nav-progress-txt');
      const bar = document.getElementById('nav-progress-bar');
      if (txt) txt.textContent = `${visitedTabs.size}/${total} (${pct}%)`;
      if (bar) bar.style.width = `${pct}%`;
      visitedTabs.forEach(k => {
        const chk = document.querySelector(`#nav-${k} .nav-check`);
        if (chk) chk.classList.remove('hidden');
      });
    }

    function selectTab(tab) {
      if (!TAB_META[tab]) return;
      activeTab = tab;
      document.querySelectorAll('.tab-panel').forEach(el => {
        el.classList.add('hidden');
        el.classList.remove('grid');
      });
      const target = document.getElementById('tab-' + tab);
      if (target) {
        target.classList.remove('hidden', 'vlab-tab-enter');
        target.classList.add('grid');
        void target.offsetWidth;
        target.classList.add('vlab-tab-enter');
      }
      document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('nav-item-active'));
      document.getElementById('nav-' + tab)?.classList.add('nav-item-active');

      const meta = TAB_META[tab];
      const set = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
      set('header-grade-badge', meta.grade);
      set('header-exp-title', meta.title);
      set('header-formula', meta.formula);

      navMarkVisited(tab);
      if (typeof vlabRecordRecent === 'function') vlabRecordRecent(tab);
      if (typeof vlabSyncZoneNav === 'function') vlabSyncZoneNav(tab);
      if (window.innerWidth < 768) toggleSidebar(false);

      const loadPromise = vlabEnsureTabLoaded(tab).then(() => {
        if (activeTab !== tab) return;
        requestAnimationFrame(() => {
          resizeVisibleCanvases();
          if (tab === 'young' && typeof ygDraw === 'function') ygDraw();
          else if (tab === 'ohm' && typeof ohmDrawGraph === 'function') ohmDrawGraph();
          else if (tab === 'gas' && typeof gasDrawGraph === 'function') gasDrawGraph();
          else if (tab === 'faraday' && typeof farDrawGraph === 'function') farDrawGraph();
          else if (tab === 'decay' && typeof decDrawGraph === 'function') decDrawGraph();
          else if (tab === 'resonance' && typeof resDrawLeftGraph === 'function') { resDrawLeftGraph(); resDrawRightGraph(); }
          else if (tab === 'photoelectric' && typeof peDrawGraphs === 'function') peDrawGraphs();
          else if (tab === 'michelson' && typeof mcUpdate === 'function') mcUpdate();
          else if (tab === 'lorentz' && typeof lorUpdate === 'function') { lorUpdate(); lorDrawGraph(); }
          else if (tab === 'chem-titration' && typeof ctDrawGraph === 'function') ctDrawGraph();
          else if (tab === 'chem-kinetics' && typeof ckDrawGraph === 'function') ckDrawGraph();
          else if (tab === 'chem-electrochem' && typeof ceDrawGraph === 'function') ceDrawGraph();
          else if (tab === 'aivision' && typeof aiDrawScene === 'function') { aiDrawScene(); aiDrawCharts(); }
          else if (tab === 'chem-3d' && typeof initMol3D === 'function') { initMol3D(); resizeMol3D(); }
          else if (tab === 'challenges' && typeof chDraw === 'function') chDraw();
        });
        if (typeof updateAITutorContextUI === 'function') updateAITutorContextUI();
        if (typeof voiceRenderQuickChips === 'function' && voiceActive) voiceRenderQuickChips();
      });
      if (typeof updateAITutorContextUI === 'function') updateAITutorContextUI();
      if (typeof voiceRenderQuickChips === 'function' && voiceActive) voiceRenderQuickChips();
      return loadPromise;
    }

    function setupCanvas(id) {
      const cv = document.getElementById(id);
      if (!cv || !cv.parentElement) return null;
      const rect = cv.parentElement.getBoundingClientRect();
      const w = Math.floor(rect.width), h = Math.floor(rect.height);
      if (w <= 0 || h <= 0) return null;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const tw = Math.round(w * dpr), th = Math.round(h * dpr);
      if (cv.width !== tw || cv.height !== th) { cv.width = tw; cv.height = th; }
      const ctx = cv.getContext('2d');
      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      return { cv, ctx, w, h };
    }

    function resizeVisibleCanvases() {
      document.querySelectorAll('#tab-' + activeTab + ' canvas').forEach(cv => {
        if (cv.id) {
          const c = setupCanvas(cv.id);
          if (c) c.ctx.restore();
        }
      });
    }

    function drawMiniGraph(id, pts, opts = {}) {
      const c = setupCanvas(id); if (!c) return;
      const { ctx, w, h } = c;
      const padL = 34, padR = 12, padT = 12, padB = 22;
      const pw = Math.max(10, w - padL - padR), ph = Math.max(10, h - padT - padB);
      const minX = opts.minX ?? 0, maxX = Math.max(minX + 0.01, opts.maxX ?? 10);
      const minY = opts.minY ?? 0, maxY = Math.max(minY + 0.01, opts.maxY ?? 10);

      ctx.fillStyle = '#060a14'; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(51,65,85,0.4)'; ctx.lineWidth = 1;
      for (let i = 0; i <= 4; i++) {
        const gy = padT + (i / 4) * ph;
        ctx.beginPath(); ctx.moveTo(padL, gy); ctx.lineTo(padL + pw, gy); ctx.stroke();
      }
      ctx.strokeStyle = '#475569'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(padL, padT); ctx.lineTo(padL, padT + ph); ctx.lineTo(padL + pw, padT + ph); ctx.stroke();

      ctx.fillStyle = '#64748b'; ctx.font = '9px "Roboto Mono", monospace'; ctx.textAlign = 'right';
      ctx.fillText(maxY.toFixed(maxY < 5 ? 1 : 0), padL - 4, padT + 7);
      ctx.fillText(((minY + maxY) / 2).toFixed(maxY < 5 ? 1 : 0), padL - 4, padT + ph / 2 + 3);
      ctx.fillText(minY.toFixed(0), padL - 4, padT + ph + 3);
      ctx.textAlign = 'center';
      ctx.fillText(minX.toFixed(0) + (opts.unitX || ''), padL, h - 6);
      ctx.fillText(maxX.toFixed(1) + (opts.unitX || ''), padL + pw - 6, h - 6);

      const toX = x => padL + Math.max(0, Math.min(1, (x - minX) / (maxX - minX))) * pw;
      const toY = y => padT + ph - Math.max(0, Math.min(1, (y - minY) / (maxY - minY))) * ph;

      if (opts.dashedPts && opts.dashedPts.length > 1) {
        ctx.strokeStyle = opts.dashedColor || 'rgba(148,163,184,0.45)';
        ctx.lineWidth = 1.4; ctx.setLineDash([4, 4]); ctx.beginPath();
        opts.dashedPts.forEach((p, i) => i ? ctx.lineTo(toX(p.x), toY(p.y)) : ctx.moveTo(toX(p.x), toY(p.y)));
        ctx.stroke(); ctx.setLineDash([]);
      }
      if (pts && pts.length > 1) {
        ctx.strokeStyle = opts.color || '#22d3ee'; ctx.lineWidth = 2; ctx.beginPath();
        pts.forEach((p, i) => i ? ctx.lineTo(toX(p.x), toY(p.y)) : ctx.moveTo(toX(p.x), toY(p.y)));
        ctx.stroke();
        const last = pts[pts.length - 1];
        ctx.fillStyle = opts.color || '#22d3ee';
        ctx.beginPath(); ctx.arc(toX(last.x), toY(last.y), 3, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    function wavelengthToRGB(nm) {
      let r = 0, g = 0, b = 0;
      if (nm < 380) { r = 0.55; g = 0.25; b = 0.95; }
      else if (nm < 440) { r = -(nm - 440) / 60; b = 1; }
      else if (nm < 490) { g = (nm - 440) / 50; b = 1; }
      else if (nm < 510) { g = 1; b = -(nm - 510) / 20; }
      else if (nm < 580) { r = (nm - 510) / 70; g = 1; }
      else if (nm < 645) { r = 1; g = -(nm - 645) / 65; }
      else if (nm <= 780) { r = 1; }
      else { r = 0.65; }
      return `rgb(${Math.round(r * 255)},${Math.round(g * 255)},${Math.round(b * 255)})`;
    }



    // =========================================================================
    // BỘ NẠP MÔ-ĐUN TỰ ĐỘNG (LAZY LOADER + DYNAMIC THREE.JS 3D)
    // Chỉ tải mã nguồn từng phân hệ khi người dùng mở tab -> Giảm tải ban đầu >65%
    // =========================================================================
    const VLAB_THREE_CDN = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
    const VLAB_TAB_SCRIPTS = {
      freefall:           ['js/labs/physics-10.js'],
      projectile:         ['js/labs/physics-10.js'],
      collision:          ['js/labs/physics-10.js'],
      pendulum:           ['js/labs/physics-11.js'],
      young:              ['js/labs/physics-11.js'],
      ohm:                ['js/labs/physics-11.js'],
      gas:                ['js/labs/physics-12.js'],
      faraday:            ['js/labs/physics-12.js'],
      decay:              ['js/labs/physics-12.js'],
      resonance:          ['js/labs/university.js'],
      photoelectric:      ['js/labs/university.js'],
      michelson:          ['js/labs/university.js'],
      lorentz:            ['js/labs/university.js'],
      aivision:           ['js/labs/ai-vision.js'],
      curriculum:         ['js/data/sgk-physics.js'],
      'chem-titration':   ['js/labs/chemistry-labs.js'],
      'chem-kinetics':    ['js/labs/chemistry-labs.js'],
      'chem-electrochem': ['js/labs/chemistry-labs.js'],
      'chem-curriculum':  ['js/data/sgk-chemistry.js'],
      'chem-3d':          [VLAB_THREE_CDN, 'js/labs/studio-3d.js'],
      challenges:         ['js/labs/challenges.js'],
      'youtube-lab':      ['js/labs/youtube-lab.js']
    };

    const VLAB_SCRIPT_PROMISES = new Map();
    const VLAB_TAB_INITED = new Set();

    function vlabSetLazyLoadingUI(show) {
      const bar = document.getElementById('vlab-lazy-bar');
      if (bar) bar.classList.toggle('hidden', !show);
    }

    function vlabLoadScript(src) {
      if (src === VLAB_THREE_CDN && typeof THREE !== 'undefined') return Promise.resolve();
      if (VLAB_SCRIPT_PROMISES.has(src)) return VLAB_SCRIPT_PROMISES.get(src);
      const p = new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = src;
        s.async = false;
        s.onload = () => resolve();
        s.onerror = () => {
          VLAB_SCRIPT_PROMISES.delete(src);
          reject(new Error('Không thể tải mô-đun: ' + src));
        };
        document.head.appendChild(s);
      });
      VLAB_SCRIPT_PROMISES.set(src, p);
      return p;
    }

    function vlabInitTabOnce(tab) {
      if (VLAB_TAB_INITED.has(tab)) return;
      VLAB_TAB_INITED.add(tab);
      try {
        if (tab === 'freefall' && typeof ffUpdateParams === 'function') ffUpdateParams();
        else if (tab === 'projectile' && typeof pjUpdateUI === 'function') pjUpdateUI();
        else if (tab === 'collision' && typeof colReset === 'function') colReset();
        else if (tab === 'pendulum' && typeof pdReset === 'function') pdReset();
        else if (tab === 'young' && typeof ygDraw === 'function') ygDraw();
        else if (tab === 'ohm' && typeof ohmCalc === 'function') ohmCalc();
        else if (tab === 'gas' && typeof gasInitParticles === 'function') gasInitParticles();
        else if (tab === 'faraday' && typeof initFarDrag === 'function') initFarDrag();
        else if (tab === 'decay' && typeof decReset === 'function') decReset();
        else if (tab === 'resonance' && typeof resUpdate === 'function') resUpdate();
        else if (tab === 'photoelectric' && typeof peUpdate === 'function') peUpdate();
        else if (tab === 'michelson' && typeof mcUpdate === 'function') mcUpdate();
        else if (tab === 'lorentz' && typeof lorUpdate === 'function') lorUpdate();
        else if (tab === 'aivision' && typeof aiLoadDemo === 'function') aiLoadDemo('freefall');
        else if (tab === 'curriculum' && typeof currRenderList === 'function') { currRenderList(); currSelectLesson(0); }
        else if (tab === 'chem-titration' && typeof ctReset === 'function') ctReset();
        else if (tab === 'chem-kinetics' && typeof ckReset === 'function') ckReset();
        else if (tab === 'chem-electrochem' && typeof ceSelectPair === 'function') ceSelectPair('Zn-Cu');
        else if (tab === 'chem-curriculum' && typeof chemRenderList === 'function') { chemRenderList(); chemSelectLesson(0); }
        else if (tab === 'chem-3d' && typeof initMol3D === 'function') { initMol3D(); resizeMol3D(); }
        else if (tab === 'challenges' && typeof chInit === 'function') chInit();
        else if (tab === 'youtube-lab' && typeof ytInit === 'function') ytInit();
      } catch (err) {
        console.error('Init tab error:', tab, err);
      }
    }

    async function vlabEnsureTabLoaded(tab) {
      const files = VLAB_TAB_SCRIPTS[tab];
      if (!files || !files.length) return;
      const needLoad = files.some(f => !VLAB_SCRIPT_PROMISES.has(f) && !(f === VLAB_THREE_CDN && typeof THREE !== 'undefined'));
      if (needLoad) {
        vlabSetLazyLoadingUI(true);
        if (tab === 'chem-3d' && typeof THREE === 'undefined') {
          showToast('⚛️ Đang tải động cơ đồ họa 3D (Three.js)...', 'info');
        }
      }
      try {
        for (const src of files) {
          await vlabLoadScript(src);
        }
        vlabInitTabOnce(tab);
      } catch (err) {
        console.error(err);
        showToast('Không thể tải mô-đun phân hệ này. Kiểm tra kết nối mạng và thử lại!', 'error');
      } finally {
        if (needLoad) vlabSetLazyLoadingUI(false);
      }
    }

    // Dùng chung giữa Khe Y-âng, Đại học (Quang điện / Michelson) và Đấu trường 10 nhiệm vụ
    function ygWavelengthRGBObj(nm) {
      let r = 0, g = 0, b = 0;
      if (nm < 380) { r = 0.55; g = 0.2; b = 0.95; }
      else if (nm < 440) { r = -(nm - 440) / 60; b = 1; }
      else if (nm < 490) { g = (nm - 440) / 50; b = 1; }
      else if (nm < 510) { g = 1; b = -(nm - 510) / 20; }
      else if (nm < 580) { r = (nm - 510) / 70; g = 1; }
      else if (nm < 645) { r = 1; g = -(nm - 645) / 65; }
      else if (nm <= 780) { r = 1; }
      else { r = 0.65; }
      let factor = 1;
      if (nm >= 380 && nm < 420) factor = 0.35 + 0.65 * (nm - 380) / 40;
      else if (nm > 700 && nm <= 780) factor = 0.35 + 0.65 * (780 - nm) / 80;
      return { r: Math.round(r * factor * 255), g: Math.round(g * factor * 255), b: Math.round(b * factor * 255) };
    }

    const CE_METALS = {
      Mg: { sym: 'Mg', ion: 'Mg²⁺', salt: 'Mg(NO₃)₂', E0: -2.37, n: 2, M: 24.31, rodCol: '#CBD5E1', rodStroke: '#64748B', solRGB: [224, 242, 254], solAlpha: 0.35 },
      Zn: { sym: 'Zn', ion: 'Zn²⁺', salt: 'ZnSO₄',    E0: -0.76, n: 2, M: 65.38, rodCol: '#94A3B8', rodStroke: '#475569', solRGB: [224, 242, 254], solAlpha: 0.40 },
      Fe: { sym: 'Fe', ion: 'Fe²⁺', salt: 'FeSO₄',    E0: -0.44, n: 2, M: 55.85, rodCol: '#64748B', rodStroke: '#334155', solRGB: [167, 243, 208], solAlpha: 0.48 },
      Pb: { sym: 'Pb', ion: 'Pb²⁺', salt: 'Pb(NO₃)₂', E0: -0.13, n: 2, M: 207.2, rodCol: '#52525B', rodStroke: '#27272A', solRGB: [226, 232, 240], solAlpha: 0.42 },
      Cu: { sym: 'Cu', ion: 'Cu²⁺', salt: 'CuSO₄',    E0:  0.34, n: 2, M: 63.55, rodCol: '#D97706', rodStroke: '#92400E', solRGB: [56, 189, 248],  solAlpha: 0.56 },
      Ag: { sym: 'Ag', ion: 'Ag⁺',  salt: 'AgNO₃',    E0:  0.80, n: 1, M: 107.87,rodCol: '#E2E8F0', rodStroke: '#64748B', solRGB: [241, 245, 249], solAlpha: 0.38 }
    };


    // =========================================================================
    // SAAS UI ENGINE: 4 KHU VỰC • SÁNG/TỐI • SIDEBAR THU GỌN • HOẠT ĐỘNG GẦN ĐÂY
    // =========================================================================
    const VLAB_TAB_TO_ZONE = {
      home: 'home',
      freefall: 'labs', projectile: 'labs', collision: 'labs',
      pendulum: 'labs', young: 'labs', ohm: 'labs',
      gas: 'labs', faraday: 'labs', decay: 'labs',
      resonance: 'labs', photoelectric: 'labs', michelson: 'labs', lorentz: 'labs',
      'chem-titration': 'labs', 'chem-kinetics': 'labs', 'chem-electrochem': 'labs',
      curriculum: 'theory', 'chem-curriculum': 'theory', 'youtube-lab': 'theory',
      aivision: 'ai', challenges: 'ai',
      'chem-3d': 'studio3d'
    };

    const VLAB_ZONE_META = {
      home:     { label: 'Tổng quan',    pillCls: 'bg-slate-100 text-slate-700 border-slate-200' },
      labs:     { label: 'Thí nghiệm',   pillCls: 'bg-blue-50 text-blue-700 border-blue-200' },
      theory:   { label: 'Lý thuyết',    pillCls: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
      ai:       { label: 'AI & Game',    pillCls: 'bg-violet-50 text-violet-700 border-violet-200' },
      studio3d: { label: 'Studio 3D',    pillCls: 'bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200' }
    };

    const VLAB_LAST_TAB_BY_ZONE = {
      home: 'home',
      labs: 'freefall',
      theory: 'curriculum',
      ai: 'aivision',
      studio3d: 'chem-3d'
    };

    function vlabGetRecentTabs() {
      try {
        const arr = JSON.parse(localStorage.getItem('vlab2026_recent_tabs') || '[]');
        return Array.isArray(arr) ? arr.filter(t => t && t !== 'home' && TAB_META[t]) : [];
      } catch (_) { return []; }
    }

    function vlabRecordRecent(tab) {
      if (!tab || tab === 'home' || !TAB_META[tab]) return;
      const z = VLAB_TAB_TO_ZONE[tab];
      if (z) VLAB_LAST_TAB_BY_ZONE[z] = tab;
      try {
        const cur = vlabGetRecentTabs().filter(t => t !== tab);
        cur.unshift(tab);
        localStorage.setItem('vlab2026_recent_tabs', JSON.stringify(cur.slice(0, 5)));
      } catch (_) {}
    }

    function vlabSyncZoneNav(tab) {
      const z = VLAB_TAB_TO_ZONE[tab] || 'home';
      if (tab && tab !== 'home') VLAB_LAST_TAB_BY_ZONE[z] = tab;

      ['home', 'labs', 'theory', 'ai', 'studio3d'].forEach(k => {
        document.getElementById('topz-' + k)?.classList.toggle('vlab-topz-active', k === z);
        document.getElementById('mobz-' + k)?.classList.toggle('vlab-mobz-active', k === z);
      });

      const zp = document.getElementById('vlab-hero-zone-pill');
      const zm = VLAB_ZONE_META[z];
      if (zp && zm) {
        zp.textContent = zm.label;
        zp.className = `px-2 py-0.5 rounded-full text-[10px] font-bold border shrink-0 ${zm.pillCls}`;
      }
    }

    function vlabGoZone(zone) {
      if (zone === 'home') { selectTab('home'); return; }
      if (zone === 'studio3d') { selectTab('chem-3d'); return; }
      const currentZone = VLAB_TAB_TO_ZONE[activeTab];
      // Nếu đang ở chính khu vực đó trên trang chủ hoặc muốn xem danh sách -> lọc trên Home hoặc mở bài gần nhất
      if (activeTab === 'home' && (zone === 'labs' || zone === 'theory' || zone === 'ai')) {
        if (typeof homeFocusZone === 'function') { homeFocusZone(zone); return; }
      }
      if (currentZone === zone && zone !== 'studio3d') {
        selectTab('home');
        setTimeout(() => { if (typeof homeFocusZone === 'function') homeFocusZone(zone); }, 60);
        return;
      }
      const targetTab = VLAB_LAST_TAB_BY_ZONE[zone] || 'freefall';
      selectTab(targetTab);
    }

    function vlabApplyThemeUI() {
      const isDark = document.documentElement.classList.contains('vlab-dark');
      const ico = document.getElementById('theme-ico');
      const lbl = document.getElementById('theme-lbl');
      if (ico) ico.textContent = isDark ? '☀️' : '🌙';
      if (lbl) lbl.textContent = isDark ? 'Sáng' : 'Tối';
    }

    function vlabInitTheme() {
      try {
        const saved = localStorage.getItem('vlab2026_theme');
        const dark = saved === 'dark';
        document.documentElement.classList.toggle('vlab-dark', dark);
        document.documentElement.classList.toggle('dark', dark);
      } catch (_) {}
      vlabApplyThemeUI();
    }

    function vlabToggleTheme(forceDark) {
      const next = typeof forceDark === 'boolean'
        ? forceDark
        : !document.documentElement.classList.contains('vlab-dark');
      document.body.classList.add('vlab-theme-switching');
      document.documentElement.classList.toggle('vlab-dark', next);
      document.documentElement.classList.toggle('dark', next);
      try { localStorage.setItem('vlab2026_theme', next ? 'dark' : 'light'); } catch (_) {}
      vlabApplyThemeUI();
      if (typeof vlabRedrawAfterLayout === 'function') vlabRedrawAfterLayout();
      setTimeout(() => document.body.classList.remove('vlab-theme-switching'), 260);
      showToast(next ? '🌙 Đã bật Chế độ Tối (Scientific Dark)' : '☀️ Đã bật Chế độ Sáng (Scientific Light)', 'info');
    }

    function vlabInitSidebar() {
      try {
        const saved = localStorage.getItem('vlab2026_sidebar_collapsed');
        const isTablet = window.innerWidth >= 768 && window.innerWidth <= 1180;
        const shouldCollapse = saved !== null ? (saved === '1') : isTablet;
        document.body.classList.toggle('vlab-sb-collapsed', shouldCollapse);
      } catch (_) {}
    }

    function vlabToggleSidebarCollapse(forceState) {
      const next = typeof forceState === 'boolean'
        ? forceState
        : !document.body.classList.contains('vlab-sb-collapsed');
      document.body.classList.toggle('vlab-sb-collapsed', next);
      try { localStorage.setItem('vlab2026_sidebar_collapsed', next ? '1' : '0'); } catch (_) {}
      setTimeout(() => {
        if (typeof vlabRedrawAfterLayout === 'function') vlabRedrawAfterLayout();
      }, 240);
    }

    // Phím tắt SaaS chuẩn: Ctrl/Cmd+K (Tìm nhanh), Alt+B (Thu gọn Sidebar), Alt+D (Sáng/Tối)
    document.addEventListener('keydown', e => {
      if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) {
        e.preventDefault();
        if (activeTab === 'home') {
          const hs = document.getElementById('home-search');
          if (hs) { hs.focus(); hs.select(); return; }
        }
        if (document.body.classList.contains('vlab-sb-collapsed')) vlabToggleSidebarCollapse(false);
        if (window.innerWidth < 768) toggleSidebar(true);
        const ns = document.getElementById('nav-search');
        if (ns) { ns.focus(); ns.select(); }
        return;
      }
      if (e.altKey && (e.key === 'b' || e.key === 'B')) {
        e.preventDefault();
        if (window.innerWidth >= 768) vlabToggleSidebarCollapse();
        else toggleSidebar();
      } else if (e.altKey && (e.key === 'd' || e.key === 'D')) {
        e.preventDefault();
        vlabToggleTheme();
      }
    });
