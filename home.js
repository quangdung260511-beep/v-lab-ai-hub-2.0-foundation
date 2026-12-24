    // =========================================================================
    // ĐỒNG BỘ HERO BANNER & NÚT BÁO CÁO A4 / CSV TRÊN TOPBAR (KHÔNG ĐỔI LOGIC GỐC)
    // =========================================================================
    const VLAB_HERO_DESCS = {
      home:              'Trung tâm tổng quan Phòng thí nghiệm ảo Vật lí & Hóa học THPT 2026 tích hợp AI, 3D và điều khiển giọng nói.',
      curriculum:        'Hệ thống đầy đủ 27 bài học Vật lí THPT (10 – 11 – 12) với kiến thức 5 phần, thí nghiệm minh họa và trắc nghiệm nhanh.',
      freefall:          'Quan sát bi thép và lông vũ rơi trong các môi trường hành tinh và ống chân không Newton.',
      projectile:        'Khảo sát quỹ đạo parabol, tầm bay xa cực đại và so sánh các góc ném phụ nhau trong chuyển động ném xiên & ném ngang.',
      collision:         'Thử nghiệm va chạm đàn hồi, va chạm mềm 1D và kiểm chứng định luật bảo toàn động lượng – động năng.',
      pendulum:          'Khảo sát chu kì dao động điều hòa, chuyển hóa thế năng – động năng và đồ thị li độ góc của con lắc đơn.',
      young:             'Quan sát hệ vân giao thoa ánh sáng đơn sắc theo bước sóng quang phổ, khoảng cách khe a và màn D.',
      ohm:               'Mô phỏng mạch điện kín mắc nối tiếp / song song, cường độ dòng điện, công suất và hiệu suất nguồn.',
      gas:               'Quan sát chuyển động hỗn loạn của các phân tử khí trong xi-lanh và đường đẳng nhiệt p – V.',
      faraday:           'Kéo trực tiếp thanh nam châm qua ống dây để quan sát biến thiên từ thông và dòng điện cảm ứng Faraday – Lenz.',
      decay:             'Mô phỏng phân rã phóng xạ tự phát của các đồng vị và đối chiếu đồ thị thực nghiệm với lý thuyết bán rã.',
      resonance:         'Khảo sát dao động cưỡng bức có lực cản và hiện tượng cộng hưởng biên độ cực đại khi ω = ω₀.',
      photoelectric:     'Khảo sát ống quang điện chân không, hiệu điện thế hãm và đặc tuyến Vôn – Ampe theo bước sóng ánh sáng.',
      michelson:         'Dịch chuyển gương M₂ để quan sát hệ vân giao thoa đồng tâm và đo hiệu quang trình trong giao thoa kế Michelson.',
      lorentz:           'Phóng các hạt tích điện và đồng vị qua từ trường đều để quan sát bán kính quỹ đạo tròn do lực Lorentz.',
      aivision:          'Phân tích chuyển động vật lý trực tiếp từ video mẫu, video tải lên hoặc camera và xuất báo cáo thực hành.',
      'chem-curriculum': 'Hệ thống đầy đủ 18 bài học Hóa học THPT (10 – 11 – 12) kèm phương trình, thí nghiệm minh họa và trắc nghiệm.',
      'chem-titration':  'Thực hành chuẩn độ dung dịch Acid mạnh / yếu bằng NaOH trên buret và quan sát đường cong pH – V.',
      'chem-kinetics':   'Khảo sát ảnh hưởng của nhiệt độ, nồng độ và chất xúc tác đến tốc độ phản ứng theo thuyết va chạm hiệu quả.',
      'chem-electrochem':'Mô phỏng hoạt động của pin điện hóa Galvani, dòng electron, suất điện động chuẩn và vai trò cầu muối.',
      'chem-3d':         'Xoay 360° quan sát mô hình không gian 3D của 45 phân tử VSEPR và 118 nguyên tử/ion/đồng vị hóa học bằng Three.js.',
      challenges:        'Chinh phục 10 nhiệm vụ thực hành Vật lý – Hóa học (lớp 10–11–12 & ĐH) với tương tác trực tiếp trên Canvas để tích lũy đủ 30 ★ & XP.',
      'youtube-lab':     'Xem video thí nghiệm thực tế (YouTube & MP4), ghi chú mốc thời gian tua nhanh, kiểm tra trắc nghiệm và mở ngay phòng mô phỏng tương ứng.'
    };

    function vlabSyncHeroBanner(tab) {
      const heroCard = document.getElementById('vlab-hero-card');
      if (heroCard) heroCard.classList.toggle('hidden', tab === 'home');
      const meta = TAB_META[tab];
      if (!meta) return;
      const tEl = document.getElementById('vlab-hero-title');
      const dEl = document.getElementById('vlab-hero-desc');
      if (tEl) tEl.textContent = meta.title;
      if (dEl) dEl.textContent = VLAB_HERO_DESCS[tab] || 'Phòng thí nghiệm mô phỏng trực quan V-Lab 2026.';
      const pt = document.getElementById('vlab-proj-title');
      const pf = document.getElementById('vlab-proj-formula');
      if (pt) pt.textContent = meta.title || '';
      if (pf) pf.textContent = meta.formula || '';
      if (typeof vlabSyncProjectorUI === 'function' && vlabProjState.active) vlabSyncProjectorUI();
      if (tab === 'home' && typeof homeRefreshDashboard === 'function') homeRefreshDashboard();
    }


    // =========================================================================
    // TRANG CHỦ TỔNG QUAN (HOME DASHBOARD ENGINE)
    // =========================================================================
    const HOME_CATALOG = [
      { id: 'freefall',         zone: 'labs',     cat: 'p10',  icon: '🪂', badge: 'Lớp 10',   color: 'cyan',    desc: 'Bi thép, lông vũ, Ống Newton chân không & bảng số liệu tự động.' },
      { id: 'projectile',       zone: 'labs',     cat: 'p10',  icon: '🎯', badge: 'Lớp 10',   color: 'cyan',    desc: 'Quỹ đạo parabol, góc phụ 30°–60°, ném ngang & vectơ vận tốc.' },
      { id: 'collision',        zone: 'labs',     cat: 'p10',  icon: '💥', badge: 'Lớp 10',   color: 'cyan',    desc: 'Va chạm đàn hồi/mềm 1D, tâm khối COM & bảo toàn động lượng.' },
      { id: 'pendulum',         zone: 'labs',     cat: 'p11',  icon: '🕰️', badge: 'Lớp 11',   color: 'emerald', desc: 'Bộ giải RK4, kéo-thả trực tiếp, cổng quang đo g & giản đồ pha.' },
      { id: 'young',            zone: 'labs',     cat: 'p11',  icon: '🌈', badge: 'Lớp 11',   color: 'emerald', desc: 'Sóng Huygens 2D, trùng vân 2 bức xạ, ánh sáng trắng & chiết suất n.' },
      { id: 'ohm',              zone: 'labs',     cat: 'p11',  icon: '⚡', badge: 'Lớp 11',   color: 'emerald', desc: 'Mạch nối tiếp/song song/hỗn hợp, đo E–r hồi quy & công suất P max.' },
      { id: 'gas',              zone: 'labs',     cat: 'p12',  icon: '🌡️', badge: 'Lớp 12',   color: 'amber',   desc: 'Kéo piston trực tiếp, 3 đẳng quá trình, pV=nRT & phổ Maxwell.' },
      { id: 'faraday',          zone: 'labs',     cat: 'p12',  icon: '🧲', badge: 'Lớp 12',   color: 'amber',   desc: 'Kéo nam châm xuyên ống dây, định luật Lenz & máy phát điện AC.' },
      { id: 'decay',            zone: 'labs',     cat: 'p12',  icon: '☢️', badge: 'Lớp 12',   color: 'amber',   desc: '4 đồng vị α/β/γ, tấm chắn đâm xuyên, ống đếm Geiger & ln(N/N₀).' },
      { id: 'resonance',        zone: 'labs',     cat: 'uni',  icon: '📈', badge: 'Đại học',  color: 'rose',    desc: 'Lò xo giảm chấn RK4, quét tần số ω, cộng hưởng & độ trễ pha φ.' },
      { id: 'photoelectric',    zone: 'labs',     cat: 'uni',  icon: '💡', badge: 'Đại học',  color: 'rose',    desc: 'Ống quang điện chân không, vạch đèn Hg & đo hằng số Planck h.' },
      { id: 'michelson',        zone: 'labs',     cat: 'uni',  icon: '🔬', badge: 'Đại học',  color: 'rose',    desc: 'Kéo gương M₂ đếm vân Haidinger, đo λ & buồng khí đo chiết suất n.' },
      { id: 'lorentz',          zone: 'labs',     cat: 'uni',  icon: '🌀', badge: 'Đại học',  color: 'rose',    desc: 'Khối phổ kế tách chùm đồng vị ¹²C/¹⁴C, ²³⁵U/²³⁸U & bán kính R.' },
      { id: 'chem-titration',   zone: 'labs',     cat: 'chem', icon: '🧪', badge: 'Hóa 11',   color: 'teal',    desc: 'Buret nhỏ giọt pH, 4 acid, 4 chỉ thị, đạo hàm dpH/dV & mẫu ẩn.' },
      { id: 'chem-kinetics',    zone: 'labs',     cat: 'chem', icon: '⚗️', badge: 'Hóa 10',   color: 'teal',    desc: '5 yếu tố tốc độ phản ứng, dị thể bột mịn, xúc tác Eₐ & phổ E.' },
      { id: 'chem-electrochem', zone: 'labs',     cat: 'chem', icon: '🔋', badge: 'Hóa 12',   color: 'teal',    desc: 'Ghép tự do 6 kim loại, phương trình Nernst, cầu muối & phóng điện.' },
      { id: 'curriculum',       zone: 'theory',   cat: 'theory', icon: '📘', badge: 'SGK Lý', color: 'sky',     desc: 'Trọn bộ 27 bài Vật lí THPT 2026: 5 phần kiến thức + mô phỏng riêng.' },
      { id: 'chem-curriculum',  zone: 'theory',   cat: 'theory', icon: '📗', badge: 'SGK Hóa',color: 'teal',    desc: 'Trọn bộ 18 bài Hóa học THPT 2026: 5 phần kiến thức + thí nghiệm riêng.' },
      { id: 'youtube-lab',      zone: 'theory',   cat: 'theory', icon: '🎬', badge: 'VIDEO PRO', color: 'rose', desc: 'Video YouTube/MP4 PRO, tự lưu link oEmbed, ghi chú mốc thời gian & quiz.' },
      { id: 'aivision',         zone: 'ai',       cat: 'ai',   icon: '🎥', badge: 'CORE AI',  color: 'violet',  desc: 'Computer Vision bám vật thể video/camera, hồi quy & xuất báo cáo.' },
      { id: 'challenges',       zone: 'ai',       cat: 'ai',   icon: '🏆', badge: 'GAME 30★', color: 'amber',   desc: '10 thử thách thực hành Lý – Hóa tương tác trực tiếp, chấm 3 sao, XP & Streak.' },
      { id: 'chem-3d',          zone: 'studio3d', cat: 'studio3d', icon: '⚛️', badge: '3D PRO', color: 'fuchsia', desc: '45 phân tử VSEPR có cặp e tự do + 118 nguyên tố tạo Ion & Đồng vị.' }
    ];

    let homeCat = 'all';

    function homeFocusZone(zone) {
      homeSetCat(zone);
      const card = document.getElementById('home-explorer-card');
      if (card) {
        try { card.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (_) {}
      }
    }

    function homeSetCat(cat) {
      homeCat = cat;
      document.querySelectorAll('.home-cat-btn').forEach(b => {
        const active = b.id === 'home-cat-' + cat;
        b.className = active
          ? 'home-cat-btn px-3 py-1.5 rounded-xl bg-blue-600 text-white font-bold transition vlab-btn-solid-primary'
          : 'home-cat-btn px-2.5 py-1.5 rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200/70 font-semibold transition';
      });
      homeRenderGrid();
    }

    function homeRenderRecent() {
      const box = document.getElementById('home-recent-list');
      const resumeLbl = document.getElementById('home-resume-lbl');
      const recent = typeof vlabGetRecentTabs === 'function' ? vlabGetRecentTabs() : [];

      if (resumeLbl) {
        if (recent.length) {
          const tTitle = (TAB_META[recent[0]]?.title || recent[0]).replace(/^\d+\.\s*/, '');
          resumeLbl.textContent = `Tiếp tục: ${tTitle.length > 22 ? tTitle.slice(0, 22) + '…' : tTitle}`;
        } else {
          resumeLbl.textContent = 'Bắt đầu thí nghiệm ngay';
        }
      }
      if (!box) return;
      if (!recent.length) {
        box.innerHTML = `<div class="p-3 rounded-xl bg-slate-50 border border-slate-200/70 text-[11px] text-slate-500">Mở một thí nghiệm bất kỳ để hệ thống lưu lối tắt quay lại nhanh tại đây.</div>`;
        return;
      }
      box.innerHTML = recent.slice(0, 4).map(id => {
        const item = HOME_CATALOG.find(x => x.id === id) || { icon: '🧪', badge: '' };
        const meta = TAB_META[id] || { title: id, grade: '' };
        return `
          <button type="button" onclick="selectTab('${id}')" class="vlab-path-row w-full p-2 rounded-xl border border-slate-200/80 hover:border-blue-300 text-left flex items-center justify-between gap-2 transition">
            <span class="flex items-center gap-2 min-w-0">
              <span class="text-sm shrink-0">${item.icon}</span>
              <span class="min-w-0">
                <div class="font-bold text-slate-900 truncate text-[11.5px]">${escapeHTML(meta.title)}</div>
                <div class="text-[10px] text-slate-500 truncate">${escapeHTML(meta.grade)}</div>
              </span>
            </span>
            <span class="text-blue-600 font-bold text-xs shrink-0">→</span>
          </button>
        `;
      }).join('');
    }

    function vlabResumeLastOrStart() {
      const recent = typeof vlabGetRecentTabs === 'function' ? vlabGetRecentTabs() : [];
      selectTab(recent.length ? recent[0] : 'freefall');
    }

    function homeRenderGrid() {
      const grid = document.getElementById('home-modules-grid');
      const cntEl = document.getElementById('home-grid-count');
      if (!grid) return;
      const q = navNormalizeVN(document.getElementById('home-search')?.value || '').trim();
      const filtered = HOME_CATALOG.filter(item => {
        if (homeCat !== 'all') {
          if (['labs', 'theory', 'ai', 'studio3d'].includes(homeCat)) {
            if (item.zone !== homeCat) return false;
          } else if (item.cat !== homeCat) {
            return false;
          }
        }
        if (!q) return true;
        const meta = TAB_META[item.id] || {};
        const hay = navNormalizeVN(`${item.badge} ${item.zone} ${meta.title || ''} ${meta.formula || ''} ${item.desc}`);
        return hay.includes(q);
      });
      if (cntEl) cntEl.textContent = `${filtered.length} mô-đun`;
      if (!filtered.length) {
        grid.innerHTML = `<div class="sm:col-span-2 py-8 text-center text-xs text-slate-400">Không tìm thấy phân hệ phù hợp với từ khóa "<strong>${escapeHTML(q)}</strong>".</div>`;
        return;
      }
      grid.innerHTML = filtered.map(item => {
        const meta = TAB_META[item.id] || { title: item.id, formula: '' };
        const done = visitedTabs.has(item.id);
        return `
          <button onclick="selectTab('${item.id}')" class="vlab-home-card rounded-2xl p-3.5 text-left flex flex-col justify-between gap-2.5">
            <div class="space-y-1.5">
              <div class="flex items-center justify-between gap-2">
                <span class="inline-flex items-center gap-1.5">
                  <span class="text-base leading-none">${item.icon}</span>
                  <span class="px-2 py-0.5 rounded-full bg-${item.color}-500/15 text-${item.color}-300 border border-${item.color}-500/35 font-mono text-[10px] font-bold">${item.id === 'challenges' && typeof chState !== 'undefined' && Object.values(chState.stars).reduce((a,b)=>a+b,0) > 0 ? '★ ' + Object.values(chState.stars).reduce((a,b)=>a+b,0) + '/30' : item.badge}</span>
                </span>
                ${done
                  ? '<span class="px-1.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 font-mono text-[9px] font-bold">✓ Đã mở</span>'
                  : '<span class="text-[10px] text-slate-400 font-semibold">Mở →</span>'}
              </div>
              <div class="font-bold text-xs sm:text-[13px] text-slate-900 leading-snug">${escapeHTML(meta.title)}</div>
              <p class="text-[11px] text-slate-500 leading-snug line-clamp-2">${escapeHTML(item.desc)}</p>
            </div>
            <div class="pt-1.5 border-t border-slate-200/70 font-mono text-[10px] text-blue-600 truncate">${escapeHTML(meta.formula)}</div>
          </button>
        `;
      }).join('');
    }

    function homeRefreshDashboard() {
      const total = Object.keys(TAB_META).filter(k => k !== 'home').length;
      const pct = Math.round((visitedTabs.size / total) * 100);
      const setT = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
      setT('home-kpi-visited', `${visitedTabs.size} / ${total} (${pct}%)`);
      const bar = document.getElementById('home-kpi-visited-bar');
      if (bar) bar.style.width = `${pct}%`;
      const pViewed = typeof currState !== 'undefined' ? currState.viewed.size : 1;
      const cViewed = typeof chemState !== 'undefined' ? chemState.viewed.size : 1;
      setT('home-kpi-sgk', `${pViewed}/27 Lý • ${cViewed}/18 Hóa`);
      let totStars = 0, xp = 0;
      if (typeof chState !== 'undefined') {
        totStars = Object.values(chState.stars).reduce((a, b) => a + b, 0);
        xp = chState.xp || 0;
      } else {
        try {
          const saved = JSON.parse(localStorage.getItem('vlab2026_challenges_pro') || 'null');
          if (saved && saved.stars) totStars = Object.values(saved.stars).reduce((a, b) => a + (parseInt(b, 10) || 0), 0);
          if (saved && typeof saved.xp === 'number') xp = saved.xp;
        } catch (_) {}
      }
      const navXp = document.getElementById('nav-xp-badge');
      if (navXp) navXp.textContent = `${totStars}★`;
      setT('home-kpi-stars', `${totStars} / 30 ★ • ${xp} XP`);
      const starBar = document.getElementById('home-kpi-stars-bar');
      if (starBar) starBar.style.width = `${Math.round((totStars / 30) * 100)}%`;
      const rk = document.getElementById('ch-rank-title')?.textContent || '🌱 Tập sự STEM';
      setT('home-kpi-rank', `Danh hiệu: ${rk}`);
      homeRenderRecent();
      homeRenderGrid();
    }

    function homeStartPathway(grade) {
      if (grade === '10') { selectTab('freefall'); showToast('🚀 Bắt đầu Lộ trình Khối 10: Rơi tự do & Ống Newton!', 'success'); }
      else if (grade === '11') { selectTab('pendulum'); showToast('🚀 Bắt đầu Lộ trình Khối 11: Con lắc đơn & DĐĐH!', 'success'); }
      else { selectTab('gas'); showToast('🚀 Bắt đầu Lộ trình Khối 12: Khí lí tưởng (pV = nRT)!', 'success'); }
    }

    const _origSelectTab = selectTab;
    selectTab = function (tab) {
      const p = _origSelectTab(tab);
      vlabSyncHeroBanner(tab);
      return p;
    };
