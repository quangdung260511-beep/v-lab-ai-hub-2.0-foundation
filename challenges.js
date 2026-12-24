    // =========================================================================
    // 21. THỬ THÁCH THỰC HÀNH STEM PRO MAX (10 NHIỆM VỤ • 30★ • TƯƠNG TÁC CANVAS)
    // =========================================================================
    const CH_TOTAL_MISSIONS = 10;
    const CH_MAX_STARS = CH_TOTAL_MISSIONS * 3;
    const CH_R_GAS = 0.0821;
    const CH_C14_HALF = 5730;
    const CH_C14_H0 = 15.30;
    const CH_HC_EV_NM = 1239.84;

    const CH_MISSION_NAMES = {
      1: 'Sân tập Xạ thủ Parabol (Vật lí 10)',
      2: 'Phòng Thám tử Chuẩn độ Acid – Base (Hóa học 11)',
      3: 'Trạm Thợ săn Cộng hưởng cưỡng bức (Vật lí 11 / ĐH)',
      4: 'Phòng Kỹ sư Mạch điện Ôm toàn mạch (Vật lí 11)',
      5: 'Phòng tối Đo bước sóng Laser khe Y-âng (Vật lí 11)',
      6: 'Xưởng Chế tạo Pin điện hóa Galvani (Hóa học 12)',
      7: 'Trạm Đo gia tốc g bằng Con lắc đơn (Vật lí 11)',
      8: 'Phòng Giải mã Khí lí tưởng pV = nRT (Vật lí 12)',
      9: 'Viện Khảo cổ Định tuổi Carbon-14 (Vật lí 12)',
      10: 'Phòng Quang điện Đo công thoát & Uₕ (Vật lí 12 / ĐH)'
    };

    const CH_CANVAS_HINTS = {
      1: '🎯 <strong>Tương tác trực tiếp:</strong> Kéo nòng pháo hoặc đầu ngắm ◎ để chỉnh góc α &amp; vận tốc v₀',
      2: '💧 <strong>Tương tác trực tiếp:</strong> Nhấp vào khóa Buret hoặc nhãn trạng thái để Mở / Đóng • Nhấp đầu nhỏ thêm +1 giọt',
      3: '〰️ <strong>Tương tác trực tiếp:</strong> Kéo hoặc chạm ngay trên vùng dò cộng hưởng bên phải để quét nhanh ω',
      4: '🔌 <strong>Thực hành mạch kín:</strong> Đọc Ampe kế, Vôn kế &amp; thanh công suất P để tìm điện trở trong r',
      5: '↔ <strong>Tương tác trực tiếp:</strong> Kéo hoặc chạm ngay trên màn giao thoa để di chuyển kính ngắm đo tọa độ x',
      6: '🔋 <strong>Thực hành ghép pin:</strong> Chọn 2 cực kim loại để Vôn kế khớp suất điện động mục tiêu',
      7: '⏱️ <strong>Tương tác trực tiếp:</strong> Kéo trực tiếp quả nặng con lắc để thả góc nhỏ (≤ 15°) qua Cổng quang đo chu kì T',
      8: '↕ <strong>Tương tác trực tiếp:</strong> Kéo Piston lên / xuống để nén hoặc giãn thể tích V và đọc kim Áp kế',
      9: '📡 <strong>Tương tác trực tiếp:</strong> Kéo/chạm đầu dò Geiger vào cổ vật để quét mẫu • Kéo vạch thước trên đồ thị ước lượng tuổi',
      10: '🌈 <strong>Tương tác trực tiếp:</strong> Kéo vạch lăng kính trên dải quang phổ để đổi λ • Hạ U_AK âm đến khi dòng I về 0.00 mA'
    };

    const CH_HINTS = {
      1: '<strong>Công thức Parabol:</strong> Khi h₀ = 0, tầm bay xa <span class="font-mono text-cyan-300">L = v₀²·sin(2α) / g</span>. Chọn α = 45° ⇒ <span class="font-mono text-amber-300">v₀ = √(L·g)</span>. Khi có bệ cao h₀: <span class="font-mono">L = v₀cosα · [v₀sinα + √(v₀²sin²α + 2gh₀)] / g</span>.',
      2: '<strong>Công thức Chuẩn độ HCl + NaOH:</strong> Tại điểm tương đương (dung dịch vừa chớm hồng nhạt): <span class="font-mono text-emerald-300">Cₐ · 25 = 0.10 · V_NaOH</span> ⇒ <span class="font-mono text-amber-300">Cₐ = 0.004 · V_NaOH</span>.',
      3: '<strong>Nguyên tắc Cộng hưởng:</strong> Khi tần số ngoại lực <span class="font-mono text-rose-300">ω = ω₀</span>, biên độ đạt đỉnh cực đại. Quét chậm hoặc chạm trực tiếp trên đồ thị biên độ để chốt đúng đỉnh!',
      4: '<strong>Định luật Ôm toàn mạch:</strong> (1) Đọc 1 cặp số liệu bất kỳ: <span class="font-mono text-cyan-300">r = (12 − U_N) / I</span>; (2) Hoặc tìm vị trí công suất <strong>P cực đại</strong> ⇒ <span class="font-mono text-amber-300">R = r</span>!',
      5: '<strong>Giao thoa khe Y-âng:</strong> Đo tọa độ vân sáng bậc k để lấy <span class="font-mono text-cyan-300">i = x_k / k</span> (mm). Khi a(mm), D(m) thì <span class="font-mono text-amber-300">λ (nm) = (a · i / D) × 1000</span>.',
      6: '<strong>Pin Galvani:</strong> <span class="font-mono text-emerald-300">E°_pin = E°_lớn − E°_nhỏ</span>. Bảng thế chuẩn: Mg (−2.37V), Zn (−0.76V), Fe (−0.44V), Pb (−0.13V), Cu (+0.34V), Ag (+0.80V).',
      7: '<strong>Con lắc đơn (góc nhỏ ≤ 15°):</strong> Chu kì <span class="font-mono text-cyan-300">T = 2π·√(l / g)</span> ⇒ <span class="font-mono text-amber-300">g = 4π² · l / T² ≈ 39.48 · l / T²</span>. Nên đo trung bình 3–5 chu kì qua Cổng quang!',
      8: '<strong>Phương trình khí lí tưởng:</strong> <span class="font-mono text-cyan-300">p·V = n·R·T</span> ⇒ <span class="font-mono text-amber-300">n = (p·V) / (0.0821 · T)</span> với p (atm), V (L), T (K).',
      9: '<strong>Định tuổi bằng Carbon-14:</strong> <span class="font-mono text-emerald-300">H / H₀ = 2^(−t/T)</span> với T = 5730 năm, H₀ = 15.30 cpm/g ⇒ <span class="font-mono text-amber-300">t = 5730 · ln(H₀ / H) / ln(2)</span>.',
      10: '<strong>Phương trình Einstein (Quang điện):</strong> Chọn λ sao cho có dòng I &gt; 0, hạ U_AK âm tới khi I = 0 (điện áp hãm <span class="font-mono text-cyan-300">Uₕ = |U_AK|</span>). Khi đó <span class="font-mono text-amber-300">A (eV) = (1240 / λ_nm) − Uₕ</span>!'
    };

    const CH_RANKS = [
      [30, '🏆 Nhà Khoa Học Trẻ V-Lab 2026'],
      [22, '🎓 Chuyên gia Thực nghiệm'],
      [14, '⚙️ Kỹ thuật viên Phòng Lab'],
      [6,  '🔬 Thực tập sinh Khoa học'],
      [0,  '🌱 Tập sự STEM']
    ];

    const CH_GALVANI_GOALS = [
      { a: 'Mg', c: 'Ag', E: 3.17 }, { a: 'Mg', c: 'Cu', E: 2.71 }, { a: 'Mg', c: 'Pb', E: 2.24 },
      { a: 'Mg', c: 'Fe', E: 1.93 }, { a: 'Mg', c: 'Zn', E: 1.61 }, { a: 'Zn', c: 'Ag', E: 1.56 },
      { a: 'Fe', c: 'Ag', E: 1.24 }, { a: 'Zn', c: 'Cu', E: 1.10 }, { a: 'Pb', c: 'Ag', E: 0.93 },
      { a: 'Fe', c: 'Cu', E: 0.78 }, { a: 'Zn', c: 'Pb', E: 0.63 }, { a: 'Pb', c: 'Cu', E: 0.47 },
      { a: 'Cu', c: 'Ag', E: 0.46 }, { a: 'Zn', c: 'Fe', E: 0.32 }
    ];

    const CH_PLANETS = [
      { name: 'Mặt Trăng', g: 1.62 },
      { name: 'Sao Thủy', g: 3.70 },
      { name: 'Sao Hỏa', g: 3.72 },
      { name: 'Mặt Trăng Europa (mô phỏng)', g: 4.90 },
      { name: 'Hành tinh Kepler-22b (mô phỏng)', g: 6.40 },
      { name: 'Sao Thiên Vương', g: 8.69 },
      { name: 'Sao Kim', g: 8.87 },
      { name: 'Trái Đất', g: 9.81 },
      { name: 'Sao Thổ', g: 10.44 },
      { name: 'Sao Hải Vương', g: 11.15 },
      { name: 'Hành tinh Siêu Trái Đất (mô phỏng)', g: 14.20 }
    ];

    const CH_ARTIFACTS = [
      { name: 'Trống đồng cổ', kind: 'drum', col: '#B45309', acc: '#F59E0B' },
      { name: 'Gỗ thuyền cổ', kind: 'wood', col: '#78350F', acc: '#D97706' },
      { name: 'Mảnh gốm nung', kind: 'vase', col: '#C2410C', acc: '#FDBA74' },
      { name: 'Hóa thạch xương', kind: 'bone', col: '#D6D3D1', acc: '#78716C' },
      { name: 'Cuộn vải lanh cổ', kind: 'scroll', col: '#E7E5E4', acc: '#B45309' },
      { name: 'Tượng gỗ đền cổ', kind: 'statue', col: '#92400E', acc: '#FCD34D' }
    ];

    const CH_PE_METALS = [
      { sym: 'Cs', name: 'Xesi', A: 2.14 },
      { sym: 'Na', name: 'Natri', A: 2.28 },
      { sym: 'K',  name: 'Kali', A: 2.30 },
      { sym: 'Ca', name: 'Canxi', A: 2.87 },
      { sym: 'Mg', name: 'Magiê', A: 3.66 },
      { sym: 'Zn', name: 'Kẽm', A: 4.30 },
      { sym: 'Fe', name: 'Sắt', A: 4.50 },
      { sym: 'Cu', name: 'Đồng', A: 4.70 }
    ];

    const CH_BADGES = [
      { id: 'sniper',  icon: '🎯', title: 'Xạ thủ Bách phát',    desc: 'Đạt 3★ ở Nhiệm vụ 1 (Parabol)',               check: s => s.stars[1] === 3 },
      { id: 'chemist', icon: '🧪', title: 'Bậc thầy Phòng Hóa',  desc: 'Đạt 3★ cả Chuẩn độ (NV2) & Pin Galvani (NV6)', check: s => s.stars[2] === 3 && s.stars[6] === 3 },
      { id: 'emopt',   icon: '⚡', title: 'Chuyên gia Điện–Quang',desc: 'Đạt 3★ Mạch Ôm (NV4), Khe Y-âng (NV5) & Quang điện (NV10)', check: s => s.stars[4] === 3 && s.stars[5] === 3 && s.stars[10] === 3 },
      { id: 'streak5', icon: '🔥', title: 'Chuỗi Bất bại',        desc: 'Đạt chuỗi thắng Streak ≥ 5 liên tiếp',        check: s => s.bestStreak >= 5 },
      { id: 'sprinter',icon: '⏱️', title: 'Tia chớp STEM',        desc: 'Giải ≥ 3 bài trong 1 lượt Đua tốc độ 3 phút',  check: s => s.sprintRecords.some(r => r.solved >= 3) },
      { id: 'master',  icon: '🏆', title: 'Nhà Khoa Học Trẻ',     desc: 'Tích lũy từ 22/30 ★ trở lên',                  check: s => Object.values(s.stars).reduce((a, b) => a + b, 0) >= 22 }
    ];

    const chState = {
      mission: 1,
      stars: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0, 10: 0 },
      xp: 0, streak: 0, bestStreak: 0, attempts: 0,
      hardMode: false, filter: 'all',
      missionStartTs: Date.now(),
      bestTimes: {},
      badges: {},
      sprintRecords: [],
      sprint: { active: false, timeLeft: 180, solved: 0, score: 0, combo: 0, lastM: 0 },
      recTab: 'missions',
      confetti: [], audioCtx: null,
      eventsBound: false,
      drag: { active: false, kind: null, hover: null },
      m1: { diff: 'easy', target: 65, h0: 0, wind: 0, v0: 26, ang: 45, flying: false, t: 0, T: 0, curX: 0, curY: 0, trail: [], oldTrails: [], boom: 0 },
      m2: { secretCa: 0.12, Vb: 0, drops: [], stir: 0, flash: 0, tapOpen: false, tapTimer: 0, tapBox: { x: 0, y: 0, w: 0, h: 0 }, tipBox: { x: 0, y: 0, w: 0, h: 0 } },
      m3: { secretW0: 3.6, w: 2.0, amp: 0.45, peakAmp: 0.45, t: 0, hist: [], peakW: 2.0, curveBox: { x: 0, y: 0, w: 0, h: 0 } },
      m4: { E: 12.0, secretR: 2.5, R: 5.0, phase: 0 },
      m5: { a: 1.0, D: 2.0, secretLam: 550, probeX: 0 },
      m6: { left: 'Zn', right: 'Cu', targetE: 1.56, phase: 0 },
      m7: { planetIdx: 7, secretG: 9.81, l: 1.2, theta: 10 * Math.PI / 180, omega: 0, running: true, t: 0, lastCross: null, periods: [], gateFlash: 0, trail: [], prevTheta: 10 * Math.PI / 180 },
      m8: { species: 'N₂', M: 28, secretN: 0.16, V: 3.0, T: 300, particles: [], logs: [], phase: 0 },
      m9: { artifactIdx: 0, secretAge: 8600, scanned: false, scanning: false, scanProg: 0, probeX: 0.50, estAge: 5730, tickTimer: 0 },
      m10: { metalIdx: 5, secretA: 4.30, lam: 254, uAK: 1.20, particles: [], photons: [], logs: [], phase: 0 }
    };

    function ch1GetGeom(w, h) {
      const gY = h - 36, maxDist = 120, maxH = 65;
      const sx = x => 44 + (x / maxDist) * (w - 80);
      const sy = y => gY - (y / maxH) * (gY - 38);
      const bx = sx(0), by = sy(chState.m1.h0);
      const rad = chState.m1.ang * Math.PI / 180;
      const len = 42 + ((chState.m1.v0 - 12) / 30) * 96;
      return { gY, maxDist, maxH, sx, sy, bx, by, rad, len, hx: bx + Math.cos(rad) * len, hy: by - Math.sin(rad) * len };
    }

    function ch5GetGeom(w, h) {
      const pad = 28, spanW = Math.max(80, w - pad * 2);
      const scrTop = 48, scrH = 158, baseY = h - 48, amp = 98;
      const toPx = xm => pad + ((xm + 6.0) / 12.0) * spanW;
      const toXm = px => Math.round(Math.max(-6.0, Math.min(6.0, ((px - pad) / spanW - 0.5) * 12.0)) * 20) / 20;
      return { pad, spanW, scrTop, scrH, baseY, amp, toPx, toXm };
    }

    function ch7GetGeom(w, h) {
      const isWide = w >= 470;
      const px = isWide ? w * 0.38 : w * 0.50;
      const py = 36;
      const maxLpx = isWide ? Math.min(278, h - 106) : Math.min(248, h - 138);
      const Lpx = 88 + ((chState.m7.l - 0.5) / 2.0) * (maxLpx - 88);
      const bx = px + Math.sin(chState.m7.theta) * Lpx;
      const by = py + Math.cos(chState.m7.theta) * Lpx;
      return { isWide, px, py, Lpx, bx, by };
    }

    function ch8GetGeom(w, h) {
      const isWide = w >= 490;
      const cx = isWide ? w * 0.33 : w * 0.36;
      const cw = isWide ? Math.min(168, w * 0.30) : Math.min(126, w * 0.39);
      const yTop = 58, yBot = h - 44, chH = yBot - yTop;
      const frac = 0.20 + ((chState.m8.V - 1.0) / 4.0) * 0.72;
      const pistY = yBot - frac * chH;
      return { isWide, cx, cw, left: cx - cw / 2, right: cx + cw / 2, yTop, yBot, chH, pistY };
    }

    function ch9GetGeom(w, h) {
      const isWide = w >= 460;
      const ax = isWide ? w * 0.25 : w * 0.27, ay = 114;
      const gPad = 42, gTop = 236, gBot = h - 40, gW = Math.max(120, w - gPad - 24), gH = gBot - gTop;
      const maxAge = 25000;
      const ageToX = age => gPad + (age / maxAge) * gW;
      const xToAge = px => Math.max(0, Math.min(maxAge, Math.round(((px - gPad) / gW) * maxAge / 100) * 100));
      const fracToY = f => gBot - f * gH;
      return { isWide, ax, ay, gPad, gTop, gBot, gW, gH, maxAge, ageToX, xToAge, fracToY };
    }

    function ch10GetGeom(w, h) {
      const pad = 28, sTop = 18, sH = 26, sW = Math.max(120, w - pad * 2);
      const lamToX = lam => pad + ((lam - 180) / (650 - 180)) * sW;
      const xToLam = px => Math.round(Math.max(180, Math.min(650, 180 + ((px - pad) / sW) * (650 - 180))));
      return { pad, sTop, sH, sW, lamToX, xToLam };
    }

    function chUpdateHintStrip() {
      const el = document.getElementById('ch-canvas-hint');
      if (el) el.innerHTML = `<span>${CH_CANVAS_HINTS[chState.mission] || ''}</span><span class="font-mono text-[10px] text-blue-600 font-semibold shrink-0">Chuột / Cảm ứng</span>`;
      const cv = document.getElementById('cv-ch');
      if (cv) cv.style.touchAction = [1, 3, 5, 7, 8, 9, 10].includes(chState.mission) ? 'none' : 'manipulation';
    }

    function chApplyM1Aim(mx, my, w, h) {
      const gm = ch1GetGeom(w, h);
      const dx = mx - gm.bx, dy = gm.by - my;
      const ang = Math.max(10, Math.min(78, Math.round(Math.atan2(dy, Math.max(6, dx)) * 180 / Math.PI)));
      const v0 = Math.max(12, Math.min(42, Math.round((12 + ((Math.hypot(dx, dy) - 42) / 96) * 30) * 2) / 2));
      chState.m1.ang = ang; chState.m1.v0 = v0;
      const sV = document.getElementById('ch1-v0'), sA = document.getElementById('ch1-ang');
      if (sV) sV.value = String(v0);
      if (sA) sA.value = String(ang);
      const vVal = document.getElementById('ch1-v0-val'), aVal = document.getElementById('ch1-ang-val');
      if (vVal) vVal.textContent = v0.toFixed(1);
      if (aVal) aVal.textContent = String(ang);
      chDraw();
    }

    function chBindCanvasEvents() {
      if (chState.eventsBound) return;
      const cv = document.getElementById('cv-ch');
      if (!cv) return;
      chState.eventsBound = true;

      const getPos = e => {
        const r = cv.getBoundingClientRect();
        return { mx: e.clientX - r.left, my: e.clientY - r.top, w: r.width, h: r.height };
      };
      const inBox = (mx, my, b, pad = 8) =>
        b && b.w > 0 && mx >= b.x - pad && mx <= b.x + b.w + pad && my >= b.y - pad && my <= b.y + b.h + pad;

      // Chặn trôi trang tuyệt đối khi vuốt cảm ứng trên Canvas Đấu trường 10 nhiệm vụ
      cv.addEventListener('touchmove', e => { if (e.cancelable) e.preventDefault(); }, { passive: false });

      cv.addEventListener('pointerdown', e => {
        if (e.cancelable) e.preventDefault();
        const { mx, my, w, h } = getPos(e);
        if (w <= 0 || h <= 0) return;
        const m = chState.mission;
        const tPad = e.pointerType === 'touch' ? 14 : 0;

        if (m === 1 && !chState.m1.flying) {
          const gm = ch1GetGeom(w, h);
          if (Math.hypot(mx - gm.hx, my - gm.hy) <= 44 + tPad || Math.hypot(mx - gm.bx, my - gm.by) <= 72 + tPad || (mx >= gm.bx - 16 && mx <= w * 0.80 && my >= 8 && my <= gm.gY + 8)) {
            chState.drag.active = true; chState.drag.kind = 'm1-aim';
            try { cv.setPointerCapture(e.pointerId); } catch (_) {}
            cv.style.cursor = 'grabbing';
            chApplyM1Aim(mx, my, w, h);
          }
        } else if (m === 2) {
          if (inBox(mx, my, chState.m2.tapBox, 10 + tPad)) ch2ToggleTap();
          else if (inBox(mx, my, chState.m2.tipBox, 10 + tPad)) { ch2Drop(0.05); chPlaySfx('drop'); }
        } else if (m === 3) {
          const b = chState.m3.curveBox;
          if (inBox(mx, my, b, 8 + tPad)) {
            chState.drag.active = true; chState.drag.kind = 'm3-w';
            try { cv.setPointerCapture(e.pointerId); } catch (_) {}
            const rW = Math.round((1.2 + Math.max(0, Math.min(1, (mx - b.x) / b.w)) * 4.8) * 20) / 20;
            const sl = document.getElementById('ch3-w'); if (sl) sl.value = String(rW);
            ch3UpdateW(rW); chDraw();
          }
        } else if (m === 5) {
          const gm = ch5GetGeom(w, h);
          if (mx >= gm.pad - 18 - tPad && mx <= w - gm.pad + 18 + tPad && my >= 14 && my <= gm.baseY + 20 + tPad) {
            chState.drag.active = true; chState.drag.kind = 'm5-probe';
            try { cv.setPointerCapture(e.pointerId); } catch (_) {}
            cv.style.cursor = 'grabbing';
            const xm = gm.toXm(mx);
            const sl = document.getElementById('ch5-x'); if (sl) sl.value = String(xm);
            ch5MoveProbe(xm);
          }
        } else if (m === 7) {
          const gm = ch7GetGeom(w, h);
          if (Math.hypot(mx - gm.bx, my - gm.by) <= 48 + tPad || (mx >= gm.px - gm.Lpx - 28 - tPad && mx <= gm.px + gm.Lpx + 28 + tPad && my >= gm.py - 10 && my <= gm.py + gm.Lpx + 44 + tPad)) {
            chState.drag.active = true; chState.drag.kind = 'm7-bob';
            try { cv.setPointerCapture(e.pointerId); } catch (_) {}
            cv.style.cursor = 'grabbing';
            chState.m7.theta = Math.max(-0.62, Math.min(0.62, Math.atan2(mx - gm.px, Math.max(20, my - gm.py))));
            chState.m7.omega = 0; chState.m7.trail = [];
            chDraw();
          }
        } else if (m === 8) {
          const gm = ch8GetGeom(w, h);
          if (mx >= gm.left - 18 - tPad && mx <= gm.right + 18 + tPad && my >= gm.yTop - 42 - tPad && my <= gm.yBot + 16 + tPad) {
            chState.drag.active = true; chState.drag.kind = 'm8-piston';
            try { cv.setPointerCapture(e.pointerId); } catch (_) {}
            cv.style.cursor = 'ns-resize';
            const frac = (gm.yBot - my) / gm.chH;
            const V = Math.max(1.0, Math.min(5.0, Math.round((1.0 + ((frac - 0.20) / 0.72) * 4.0) * 20) / 20));
            ch8SetV(V, true);
          }
        } else if (m === 9) {
          const gm = ch9GetGeom(w, h);
          if (my <= 212) {
            chState.drag.active = true; chState.drag.kind = 'm9-probe';
            try { cv.setPointerCapture(e.pointerId); } catch (_) {}
            chState.m9.probeX = Math.max(0.14, Math.min(0.62, mx / w));
            if (Math.abs(chState.m9.probeX * w - gm.ax) < 62 && !chState.m9.scanned && !chState.m9.scanning) ch9StartScan();
            chDraw();
          } else if (my >= gm.gTop - 16 - tPad && my <= gm.gBot + 26 + tPad) {
            chState.drag.active = true; chState.drag.kind = 'm9-caliper';
            try { cv.setPointerCapture(e.pointerId); } catch (_) {}
            chState.m9.estAge = gm.xToAge(mx);
            ch9UpdateEstUI(); chDraw();
          }
        } else if (m === 10) {
          const gm = ch10GetGeom(w, h);
          if (mx >= gm.pad - 16 - tPad && mx <= w - gm.pad + 16 + tPad && my >= gm.sTop - 16 - tPad && my <= gm.sTop + gm.sH + 22 + tPad) {
            chState.drag.active = true; chState.drag.kind = 'm10-lam';
            try { cv.setPointerCapture(e.pointerId); } catch (_) {}
            ch10SetLam(gm.xToLam(mx));
          }
        }
      });

      cv.addEventListener('pointermove', e => {
        const { mx, my, w, h } = getPos(e);
        if (w <= 0 || h <= 0) return;
        const m = chState.mission;

        if (chState.drag.active) {
          if (e.cancelable) e.preventDefault();
          if (chState.drag.kind === 'm1-aim' && m === 1 && !chState.m1.flying) chApplyM1Aim(mx, my, w, h);
          else if (chState.drag.kind === 'm3-w' && m === 3) {
            const b = chState.m3.curveBox;
            const rW = Math.round((1.2 + Math.max(0, Math.min(1, (mx - b.x) / b.w)) * 4.8) * 20) / 20;
            const sl = document.getElementById('ch3-w'); if (sl) sl.value = String(rW);
            ch3UpdateW(rW); chDraw();
          } else if (chState.drag.kind === 'm5-probe' && m === 5) {
            const gm = ch5GetGeom(w, h), xm = gm.toXm(mx);
            const sl = document.getElementById('ch5-x'); if (sl) sl.value = String(xm);
            ch5MoveProbe(xm);
          } else if (chState.drag.kind === 'm7-bob' && m === 7) {
            const gm = ch7GetGeom(w, h);
            chState.m7.theta = Math.max(-0.62, Math.min(0.62, Math.atan2(mx - gm.px, Math.max(20, my - gm.py))));
            chState.m7.omega = 0; chState.m7.trail = [];
            chDraw();
          } else if (chState.drag.kind === 'm8-piston' && m === 8) {
            const gm = ch8GetGeom(w, h);
            const frac = (gm.yBot - my) / gm.chH;
            const V = Math.max(1.0, Math.min(5.0, Math.round((1.0 + ((frac - 0.20) / 0.72) * 4.0) * 20) / 20));
            ch8SetV(V, true);
          } else if (chState.drag.kind === 'm9-probe' && m === 9) {
            const gm = ch9GetGeom(w, h);
            chState.m9.probeX = Math.max(0.14, Math.min(0.62, mx / w));
            if (Math.abs(chState.m9.probeX * w - gm.ax) < 58 && !chState.m9.scanned && !chState.m9.scanning) ch9StartScan();
            chDraw();
          } else if (chState.drag.kind === 'm9-caliper' && m === 9) {
            const gm = ch9GetGeom(w, h);
            chState.m9.estAge = gm.xToAge(mx);
            ch9UpdateEstUI(); chDraw();
          } else if (chState.drag.kind === 'm10-lam' && m === 10) {
            ch10SetLam(ch10GetGeom(w, h).xToLam(mx));
          }
          return;
        }

        const prevHover = chState.drag.hover;
        let nextHover = null;
        if (m === 1 && !chState.m1.flying) {
          const gm = ch1GetGeom(w, h);
          if (Math.hypot(mx - gm.hx, my - gm.hy) <= 32 || Math.hypot(mx - gm.bx, my - gm.by) <= 44) { nextHover = 'm1-aim'; cv.style.cursor = 'grab'; }
          else cv.style.cursor = 'crosshair';
        } else if (m === 2) {
          if (inBox(mx, my, chState.m2.tapBox, 10)) { nextHover = 'm2-tap'; cv.style.cursor = 'pointer'; }
          else if (inBox(mx, my, chState.m2.tipBox, 10)) { nextHover = 'm2-tip'; cv.style.cursor = 'pointer'; }
          else cv.style.cursor = 'default';
        } else if (m === 3) {
          cv.style.cursor = inBox(mx, my, chState.m3.curveBox, 6) ? 'ew-resize' : 'default';
        } else if (m === 5) {
          const gm = ch5GetGeom(w, h);
          if (mx >= gm.pad - 14 && mx <= w - gm.pad + 14 && my >= 24 && my <= gm.baseY + 12) { nextHover = 'm5-probe'; cv.style.cursor = 'ew-resize'; }
          else cv.style.cursor = 'default';
        } else if (m === 7) {
          const gm = ch7GetGeom(w, h);
          cv.style.cursor = Math.hypot(mx - gm.bx, my - gm.by) <= 32 ? 'grab' : 'default';
        } else if (m === 8) {
          const gm = ch8GetGeom(w, h);
          cv.style.cursor = (mx >= gm.left - 12 && mx <= gm.right + 12 && Math.abs(my - gm.pistY) <= 28) ? 'ns-resize' : 'default';
        } else if (m === 9) {
          const gm = ch9GetGeom(w, h);
          cv.style.cursor = my <= 212 ? 'grab' : (my >= gm.gTop - 16 && my <= gm.gBot + 24 ? 'ew-resize' : 'default');
        } else if (m === 10) {
          const gm = ch10GetGeom(w, h);
          cv.style.cursor = (my >= gm.sTop - 10 && my <= gm.sTop + gm.sH + 14) ? 'ew-resize' : 'default';
        } else {
          cv.style.cursor = 'default';
        }
        if (prevHover !== nextHover) { chState.drag.hover = nextHover; chDraw(); }
      });

      const endDrag = () => {
        if (!chState.drag.active) return;
        const ended = chState.drag.kind;
        chState.drag.active = false; chState.drag.kind = null;
        if (ended === 'm7-bob' && chState.mission === 7) {
          chState.m7.omega = 0; chState.m7.running = true; chState.m7.lastCross = null; chState.m7.periods = []; chState.m7.t = 0; chState.m7.prevTheta = chState.m7.theta;
          ch7SyncRunUI(); ch7UpdateUI();
        }
        cv.style.cursor = chState.mission === 1 ? 'grab' : ([5, 10].includes(chState.mission) ? 'ew-resize' : 'default');
        chDraw();
      };

      cv.addEventListener('pointerup', endDrag);
      cv.addEventListener('pointercancel', endDrag);
      cv.addEventListener('pointerleave', () => {
        if (!chState.drag.active && chState.drag.hover) { chState.drag.hover = null; chDraw(); }
      });
    }

    function chPlaySfx(kind) {
      if (!document.getElementById('ch-sfx')?.checked) return;
      try {
        if (!chState.audioCtx) chState.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const ac = chState.audioCtx;
        if (ac.state === 'suspended') ac.resume();
        const now = ac.currentTime;
        if (kind === 'drop' || kind === 'tick') {
          const osc = ac.createOscillator(), g = ac.createGain();
          osc.type = kind === 'tick' ? 'square' : 'sine';
          osc.frequency.setValueAtTime(kind === 'tick' ? 1400 : 680, now);
          osc.frequency.exponentialRampToValueAtTime(kind === 'tick' ? 420 : 980, now + (kind === 'tick' ? 0.018 : 0.045));
          g.gain.setValueAtTime(kind === 'tick' ? 0.025 : 0.035, now);
          g.gain.exponentialRampToValueAtTime(0.001, now + (kind === 'tick' ? 0.022 : 0.06));
          osc.connect(g); g.connect(ac.destination);
          osc.start(now); osc.stop(now + (kind === 'tick' ? 0.026 : 0.065));
          return;
        }
        const notes = kind === 'win3' ? [523, 659, 784, 1046] : kind === 'win' ? [523, 659] : kind === 'shoot' ? [260, 140] : [220, 175];
        notes.forEach((freq, i) => {
          const osc = ac.createOscillator(), g = ac.createGain();
          osc.type = kind === 'shoot' ? 'sawtooth' : 'triangle';
          osc.frequency.setValueAtTime(freq, now + i * 0.08);
          g.gain.setValueAtTime(0.06, now + i * 0.08);
          g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.16);
          osc.connect(g); g.connect(ac.destination);
          osc.start(now + i * 0.08); osc.stop(now + i * 0.08 + 0.17);
        });
      } catch (e) {}
    }

    function chSpawnConfetti() {
      const cols = ['#F59E0B', '#10B981', '#2563EB', '#E11D48', '#8B5CF6', '#06B6D4'];
      for (let i = 0; i < 48; i++) {
        chState.confetti.push({
          x: 0.5 + (Math.random() - 0.5) * 0.34, y: 0.34,
          vx: (Math.random() - 0.5) * 1.15, vy: -0.45 - Math.random() * 0.72,
          col: cols[i % cols.length], life: 1.0, rot: Math.random() * Math.PI * 2
        });
      }
    }

    function chSaveProgress() {
      try {
        localStorage.setItem('vlab2026_challenges_pro', JSON.stringify({
          stars: chState.stars, xp: chState.xp, streak: chState.streak,
          bestStreak: chState.bestStreak, bestTimes: chState.bestTimes,
          badges: chState.badges, sprintRecords: chState.sprintRecords
        }));
      } catch (e) {}
    }

    function chLoadProgress() {
      try {
        const raw = localStorage.getItem('vlab2026_challenges_pro');
        if (!raw) return;
        const d = JSON.parse(raw);
        if (d && d.stars) {
          for (let i = 1; i <= CH_TOTAL_MISSIONS; i++) {
            chState.stars[i] = Math.max(0, Math.min(3, parseInt(d.stars[i] || 0, 10)));
          }
        }
        if (typeof d.xp === 'number') chState.xp = d.xp;
        if (typeof d.streak === 'number') chState.streak = d.streak;
        if (typeof d.bestStreak === 'number') chState.bestStreak = Math.max(d.bestStreak, chState.streak);
        if (d.bestTimes && typeof d.bestTimes === 'object') chState.bestTimes = d.bestTimes;
        if (d.badges && typeof d.badges === 'object') chState.badges = d.badges;
        if (Array.isArray(d.sprintRecords)) chState.sprintRecords = d.sprintRecords.slice(0, 8);
      } catch (e) {}
    }

    function chCheckBadges() {
      let unlockedNow = [];
      CH_BADGES.forEach(b => {
        if (!chState.badges[b.id] && b.check(chState)) {
          chState.badges[b.id] = Date.now();
          unlockedNow.push(b);
        }
      });
      if (unlockedNow.length) {
        chSaveProgress();
        unlockedNow.forEach(b => showToast(`🏅 Mở khóa huy hiệu: ${b.icon} ${b.title}!`, 'success'));
      }
    }

    function chResetAllProgress() {
      if (chState.sprint.active) chFinishSprint(true);
      for (let i = 1; i <= CH_TOTAL_MISSIONS; i++) chState.stars[i] = 0;
      chState.xp = 0; chState.streak = 0; chState.bestStreak = 0; chState.attempts = 0;
      chState.bestTimes = {}; chState.badges = {}; chState.sprintRecords = [];
      chSaveProgress();
      chUpdateScoreUI();
      showToast('Đã đặt lại toàn bộ thành tích Sao, XP & Huy hiệu!', 'info');
    }

    function chToggleHardMode() {
      chState.hardMode = !chState.hardMode;
      const btn = document.getElementById('ch-btn-hard');
      const lbl = document.getElementById('ch-hard-lbl');
      const tag = document.getElementById('ch-stage-hard-tag');
      if (btn) btn.className = chState.hardMode ? 'ch-h-btn ch-h-btn-active px-3 py-2 rounded-xl font-bold flex items-center gap-1.5' : 'ch-h-btn px-3 py-2 rounded-xl font-bold flex items-center gap-1.5';
      if (lbl) lbl.textContent = chState.hardMode ? 'Chế độ Khó: BẬT (+50%)' : 'Chế độ Khó: TẮT';
      if (tag) tag.classList.toggle('hidden', !chState.hardMode);
      chRetryMission();
      showToast(chState.hardMode ? '⚡ Đã bật Chế độ Khó: Gió ngang, nguồn biến thiên & sai số chặt (+50% XP)!' : 'Đã quay về Chế độ Tiêu chuẩn.', 'info');
    }

    function chFilterMissions(cat) {
      chState.filter = cat;
      ['all', 'p1011', 'p12', 'chem', 'todo'].forEach(k => {
        const b = document.getElementById('ch-flt-' + k);
        if (b) b.className = k === cat
          ? 'ch-flt-btn px-2.5 py-1 rounded-lg bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 font-bold transition'
          : 'ch-flt-btn px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 border border-slate-700 font-semibold transition';
      });
      for (let i = 1; i <= CH_TOTAL_MISSIONS; i++) {
        const card = document.getElementById('ch-btn-' + i);
        if (!card) continue;
        const cCat = card.getAttribute('data-cat');
        const show = cat === 'all' || (cat === 'todo' ? (chState.stars[i] || 0) < 3 : cCat === cat);
        card.classList.toggle('hidden', !show);
      }
    }

    function chToggleSprint() {
      if (chState.sprint.active) { chFinishSprint(false); return; }
      chState.sprint = { active: true, timeLeft: 180, solved: 0, score: 0, combo: 0, lastM: 0 };
      document.getElementById('ch-sprint-bar')?.classList.remove('hidden');
      const btn = document.getElementById('ch-btn-sprint');
      if (btn) btn.innerHTML = '<span>⏹</span><span>Đang đua 3 phút...</span>';
      chSprintSyncUI();
      chSprintNextRandom();
      chPlaySfx('win');
      showToast('🔥 BẮT ĐẦU ĐUA TỐC ĐỘ 3 PHÚT! Giải nhanh đạt ≥ 2★ để tích điểm Combo!', 'success');
    }

    function chSprintSyncUI() {
      const sp = chState.sprint;
      const mm = Math.floor(Math.max(0, sp.timeLeft) / 60);
      const ss = Math.floor(Math.max(0, sp.timeLeft) % 60);
      const setT = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
      setT('ch-sprint-timer', `${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`);
      setT('ch-sprint-solved', String(sp.solved));
      setT('ch-sprint-score', String(sp.score));
      const mult = (1 + Math.min(1.5, sp.combo * 0.25)).toFixed(2);
      setT('ch-sprint-combo', `×${mult}`);
    }

    function chSprintNextRandom() {
      const pool = [];
      for (let i = 1; i <= CH_TOTAL_MISSIONS; i++) if (i !== chState.sprint.lastM) pool.push(i);
      const nextM = pool[Math.floor(Math.random() * pool.length)];
      chState.sprint.lastM = nextM;
      chSelectMission(nextM);
      chRetryMission();
    }

    function chSprintSkip() {
      if (!chState.sprint.active) return;
      chState.sprint.combo = 0;
      chSprintSyncUI();
      chSprintNextRandom();
      showToast('⏭ Đã đổi sang nhiệm vụ mới (Combo về ×1.0)', 'info');
    }

    function chFinishSprint(silent) {
      const sp = chState.sprint;
      if (!sp.active) return;
      sp.active = false;
      document.getElementById('ch-sprint-bar')?.classList.add('hidden');
      const btn = document.getElementById('ch-btn-sprint');
      if (btn) btn.innerHTML = '<span>⏱️</span><span>Đua tốc độ 3 phút</span>';
      if (silent) return;

      if (sp.score > 0 || sp.solved > 0) {
        const nowStr = new Date().toLocaleDateString('vi-VN') + ' ' + new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
        chState.sprintRecords.push({ score: sp.score, solved: sp.solved, hard: chState.hardMode, date: nowStr });
        chState.sprintRecords.sort((a, b) => b.score - a.score);
        chState.sprintRecords = chState.sprintRecords.slice(0, 8);
        chState.xp += Math.round(sp.score * 0.25);
        chCheckBadges();
        chSaveProgress();
        chUpdateScoreUI();
      }
      chSpawnConfetti();
      chPlaySfx(sp.solved >= 3 ? 'win3' : 'win');
      const fb = document.getElementById('ch-feedback');
      if (fb) {
        fb.innerHTML = `<div class="space-y-2">
          <div class="font-extrabold text-amber-400">🏁 KẾT THÚC LƯỢT ĐUA 3 PHÚT!</div>
          <div>Bạn đã giải <strong>${sp.solved} nhiệm vụ</strong> • Tổng điểm Sprint: <strong class="text-emerald-400">${sp.score} điểm</strong>${chState.hardMode ? ' (Chế độ Khó)' : ''}!</div>
          <div class="flex flex-wrap gap-2 pt-1">
            <button onclick="chToggleSprint()" class="px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-rose-500 font-bold text-xs">⏱️ Đua lượt mới</button>
            <button onclick="chOpenRecordsModal('sprints')" class="px-3 py-1.5 rounded-xl bg-slate-800 border border-slate-700 font-semibold text-xs">🏅 Xem Bảng Kỷ lục</button>
          </div>
        </div>`;
      }
      showToast(`🏁 Kết thúc Đua 3 phút: ${sp.solved} bài • ${sp.score} điểm!`, 'success');
    }

    function chToggleCalc() {
      const box = document.getElementById('ch-calc-box');
      const btn = document.getElementById('ch-btn-calc');
      if (!box) return;
      const hidden = box.classList.toggle('hidden');
      if (btn) btn.className = !hidden
        ? 'px-2.5 py-1 rounded-lg bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 font-bold transition'
        : 'px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 font-bold transition';
      if (!hidden) document.getElementById('ch-calc-inp')?.focus();
    }
    function chCalcPress(tok) {
      const inp = document.getElementById('ch-calc-inp');
      if (!inp) return;
      inp.value += tok;
      inp.focus();
    }
    function chCalcClear() {
      const inp = document.getElementById('ch-calc-inp'); if (inp) inp.value = '';
      const res = document.getElementById('ch-calc-res'); if (res) res.textContent = '--';
    }
    function chCalcEval() {
      const inp = document.getElementById('ch-calc-inp');
      const res = document.getElementById('ch-calc-res');
      if (!inp || !res) return;
      const raw = (inp.value || '').trim();
      if (!raw) return;
      try {
        const cleaned = raw.replace(/,/g, '.').replace(/×/g, '*').replace(/÷/g, '/').replace(/π/g, 'Math.PI');
        if (!/^[0-9+\-*/().^\sA-Za-z_]+$/.test(cleaned)) throw new Error('Invalid');
        const expr = cleaned
          .replace(/\^/g, '**')
          .replace(/sqrt\(/gi, 'Math.sqrt(')
          .replace(/ln\(/gi, 'Math.log(')
          .replace(/log\(/gi, 'Math.log10(')
          .replace(/sin\(/gi, '((x)=>Math.sin(x*Math.PI/180))(')
          .replace(/cos\(/gi, '((x)=>Math.cos(x*Math.PI/180))(')
          .replace(/tan\(/gi, '((x)=>Math.tan(x*Math.PI/180))(')
          .replace(/pi/gi, 'Math.PI');
        const val = Function('"use strict"; return (' + expr + ')')();
        if (typeof val !== 'number' || !isFinite(val)) throw new Error('NaN');
        const out = Math.abs(val) >= 100 ? val.toFixed(1) : Math.abs(val) >= 1 ? val.toFixed(3) : val.toFixed(4);
        res.textContent = String(Number(out));
      } catch (e) {
        res.textContent = 'Lỗi cú pháp';
      }
    }
    function chCalcFillAnswer() {
      const val = parseFloat(document.getElementById('ch-calc-res')?.textContent);
      if (!isFinite(val)) { showToast('Hãy bấm "=" tính ra số trước khi điền!', 'info'); return; }
      const map = { 2: 'ch2-guess', 4: 'ch4-guess', 5: 'ch5-guess', 7: 'ch7-guess', 8: 'ch8-guess', 9: 'ch9-guess', 10: 'ch10-guess' };
      const targetId = map[chState.mission];
      if (!targetId) { showToast('Nhiệm vụ này dùng thanh trượt / kéo trực tiếp trên Canvas!', 'info'); return; }
      const el = document.getElementById(targetId);
      if (el) { el.value = String(val); el.focus(); showToast(`Đã điền ${val} vào ô đáp án!`, 'success'); }
    }

    function chOpenRecordsModal(tab = 'missions') {
      chCheckBadges();
      document.getElementById('ch-records-modal')?.classList.remove('hidden');
      chSetRecordTab(tab);
    }
    function chCloseRecordsModal() {
      document.getElementById('ch-records-modal')?.classList.add('hidden');
    }
    function chSetRecordTab(tab) {
      chState.recTab = tab;
      ['missions', 'sprints', 'badges'].forEach(k => {
        const b = document.getElementById('ch-rt-' + k);
        if (b) b.className = k === tab
          ? 'px-3 py-1.5 rounded-lg bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 font-bold'
          : 'px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 border border-slate-700 font-semibold';
      });
      const body = document.getElementById('ch-rec-body');
      if (!body) return;
      if (tab === 'missions') {
        let rows = '';
        for (let i = 1; i <= CH_TOTAL_MISSIONS; i++) {
          const s = chState.stars[i] || 0;
          const bt = chState.bestTimes[i] ? `${chState.bestTimes[i].toFixed(1)} s` : '--';
          rows += `<tr class="border-b border-slate-200">
            <td class="py-2 px-2 font-mono font-bold text-slate-500">#${i}</td>
            <td class="py-2 px-2 font-semibold text-slate-800">${CH_MISSION_NAMES[i]}</td>
            <td class="py-2 px-2 font-mono text-amber-400 font-bold text-center">${'★'.repeat(s)}${'☆'.repeat(3 - s)}</td>
            <td class="py-2 px-2 font-mono text-center text-cyan-400">${bt}</td>
            <td class="py-2 px-2 text-right"><button onclick="chCloseRecordsModal(); chSelectMission(${i});" class="px-2 py-1 rounded bg-cyan-500/15 text-cyan-300 font-bold text-[10px]">Mở →</button></td>
          </tr>`;
        }
        body.innerHTML = `<table class="w-full text-xs">
          <thead><tr class="text-left text-[10px] uppercase"><th class="py-2 px-2">STT</th><th class="py-2 px-2">Nhiệm vụ Thực hành</th><th class="py-2 px-2 text-center">Thành tích</th><th class="py-2 px-2 text-center">Nhanh nhất</th><th class="py-2 px-2 text-right">Thao tác</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>`;
      } else if (tab === 'sprints') {
        if (!chState.sprintRecords.length) {
          body.innerHTML = `<div class="py-10 text-center space-y-2 text-slate-500">
            <div class="text-3xl">⏱️</div>
            <div class="font-bold text-slate-700">Chưa có kỷ lục Đua tốc độ 3 phút nào!</div>
            <div>Hãy bấm nút <strong>⏱️ Đua tốc độ 3 phút</strong> để lập kỷ lục đầu tiên nhé.</div>
          </div>`;
        } else {
          const rows = chState.sprintRecords.map((r, idx) => `<tr class="border-b border-slate-200">
            <td class="py-2 px-2 font-mono font-extrabold text-center">${idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : '#' + (idx + 1)}</td>
            <td class="py-2 px-2 font-mono font-extrabold text-emerald-400 text-center">${r.score} điểm</td>
            <td class="py-2 px-2 font-mono text-center">${r.solved} bài</td>
            <td class="py-2 px-2 text-center">${r.hard ? '<span class="px-1.5 py-0.5 rounded bg-rose-500/15 text-rose-400 font-bold text-[10px]">Khó</span>' : '<span class="px-1.5 py-0.5 rounded bg-cyan-500/15 text-cyan-400 font-bold text-[10px]">Chuẩn</span>'}</td>
            <td class="py-2 px-2 font-mono text-[11px] text-slate-500 text-right">${r.date}</td>
          </tr>`).join('');
          body.innerHTML = `<table class="w-full text-xs">
            <thead><tr class="text-[10px] uppercase"><th class="py-2 px-2 text-center">Hạng</th><th class="py-2 px-2 text-center">Điểm Sprint</th><th class="py-2 px-2 text-center">Số bài</th><th class="py-2 px-2 text-center">Chế độ</th><th class="py-2 px-2 text-right">Thời gian</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>`;
        }
      } else {
        const cards = CH_BADGES.map(b => {
          const ok = !!chState.badges[b.id];
          return `<div class="p-3 rounded-xl border ${ok ? 'bg-emerald-500/10 border-emerald-500/40' : 'bg-slate-50 border-slate-200 opacity-75'} flex items-start gap-3">
            <div class="w-10 h-10 rounded-xl ${ok ? 'bg-amber-500/20 border-amber-500/40' : 'bg-slate-200 border-slate-300 grayscale'} border flex items-center justify-center text-xl shrink-0">${b.icon}</div>
            <div class="min-w-0 flex-1">
              <div class="flex items-center justify-between gap-1">
                <div class="font-extrabold text-slate-900">${b.title}</div>
                <span class="font-mono text-[9.5px] font-bold px-1.5 py-0.5 rounded ${ok ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-200 text-slate-500'}">${ok ? '✓ ĐÃ MỞ' : '🔒 CHƯA MỞ'}</span>
              </div>
              <div class="text-[11px] text-slate-500 mt-0.5">${b.desc}</div>
            </div>
          </div>`;
        }).join('');
        body.innerHTML = `<div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">${cards}</div>`;
      }
    }

    function chOpenCertModal() {
      chCheckBadges();
      const nEl = document.getElementById('ch-cert-name');
      const cEl = document.getElementById('ch-cert-cls');
      const sEl = document.getElementById('ch-cert-school');
      try {
        if (typeof vlabReportState !== 'undefined' && vlabReportState.meta) {
          if (nEl && !nEl.value && vlabReportState.meta.name) nEl.value = vlabReportState.meta.name;
          if (cEl && !cEl.value && vlabReportState.meta.cls) cEl.value = vlabReportState.meta.cls;
          if (sEl && !sEl.value && vlabReportState.meta.school) sEl.value = vlabReportState.meta.school;
        }
      } catch (_) {}
      document.getElementById('ch-cert-modal')?.classList.remove('hidden');
      chRenderCert();
    }
    function chCloseCertModal() {
      document.getElementById('ch-cert-modal')?.classList.add('hidden');
    }
    function chRenderCert() {
      const cv = document.getElementById('cv-ch-cert');
      if (!cv) return;
      const ctx = cv.getContext('2d');
      const W = cv.width, H = cv.height;
      const tot = Object.values(chState.stars).reduce((a, b) => a + b, 0);
      const rank = CH_RANKS.find(([minS]) => tot >= minS)?.[1] || '🌱 Tập sự STEM';
      const tier = tot >= 30 ? { name: 'HẠNG BẠCH KIM XUẤT SẮC', c1: '#0F766E', c2: '#1D4ED8', gold: '#D97706' }
                 : tot >= 22 ? { name: 'HẠNG VÀNG DANH DỰ',      c1: '#1E3A8A', c2: '#B45309', gold: '#D97706' }
                 : tot >= 6  ? { name: 'HẠNG BẠC THỰC NGHIỆM',   c1: '#1E40AF', c2: '#0E7490', gold: '#CA8A04' }
                 :             { name: 'CHỨNG NHẬN THAM GIA',    c1: '#334155', c2: '#1D4ED8', gold: '#D97706' };

      const noteEl = document.getElementById('ch-cert-tier-note');
      if (noteEl) noteEl.textContent = `Hạng hiện tại: ${tier.name} (${tot}/30 ★ • ${chState.xp} XP)`;

      const bg = ctx.createLinearGradient(0, 0, W, H);
      bg.addColorStop(0, '#FFFDF7'); bg.addColorStop(0.5, '#FFFFFF'); bg.addColorStop(1, '#F2F8FF');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

      ctx.strokeStyle = 'rgba(37,99,235,0.045)'; ctx.lineWidth = 1;
      for (let x = 60; x < W - 60; x += 44) { ctx.beginPath(); ctx.moveTo(x, 60); ctx.lineTo(x, H - 60); ctx.stroke(); }
      for (let y = 60; y < H - 60; y += 44) { ctx.beginPath(); ctx.moveTo(60, y); ctx.lineTo(W - 60, y); ctx.stroke(); }

      const fGrad = ctx.createLinearGradient(0, 0, W, H);
      fGrad.addColorStop(0, tier.c1); fGrad.addColorStop(1, tier.c2);
      ctx.strokeStyle = fGrad; ctx.lineWidth = 18; ctx.strokeRect(36, 36, W - 72, H - 72);
      ctx.strokeStyle = tier.gold; ctx.lineWidth = 4; ctx.strokeRect(58, 58, W - 116, H - 116);
      ctx.strokeStyle = 'rgba(217,119,6,0.35)'; ctx.lineWidth = 1.5; ctx.strokeRect(70, 70, W - 140, H - 140);

      [[58, 58, 1, 1], [W - 58, 58, -1, 1], [58, H - 58, 1, -1], [W - 58, H - 58, -1, -1]].forEach(([x, y, dx, dy]) => {
        ctx.fillStyle = tier.gold;
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + dx * 48, y); ctx.lineTo(x, y + dy * 48); ctx.closePath(); ctx.fill();
      });

      ctx.textAlign = 'center';
      ctx.fillStyle = tier.c1; ctx.font = '800 26px "Be Vietnam Pro", sans-serif';
      ctx.fillText('PHÒNG THÍ NGHIỆM ẢO V-LAB 2026 • VẬT LÝ & HÓA HỌC THPT', W / 2, 148);
      ctx.fillStyle = tier.gold; ctx.font = '700 20px "JetBrains Mono", monospace';
      ctx.fillText(`★  ${tier.name}  ★`, W / 2, 188);

      ctx.fillStyle = '#0F172A'; ctx.font = '800 66px "Be Vietnam Pro", sans-serif';
      ctx.fillText('GIẤY CHỨNG NHẬN', W / 2, 286);
      ctx.fillStyle = '#475569'; ctx.font = '600 24px "Be Vietnam Pro", sans-serif';
      ctx.fillText('Trân trọng vinh danh học sinh', W / 2, 344);

      const stuName = (document.getElementById('ch-cert-name')?.value || '').trim() || 'HỌC SINH V-LAB 2026';
      const stuCls = (document.getElementById('ch-cert-cls')?.value || '').trim();
      const stuSch = (document.getElementById('ch-cert-school')?.value || '').trim();
      ctx.fillStyle = '#1D4ED8'; ctx.font = '800 54px "Be Vietnam Pro", sans-serif';
      ctx.fillText(stuName.toUpperCase(), W / 2, 424);
      ctx.strokeStyle = '#F59E0B'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(W / 2 - 280, 444); ctx.lineTo(W / 2 + 280, 444); ctx.stroke();

      const metaLine = [stuCls ? `Lớp: ${stuCls}` : '', stuSch].filter(Boolean).join('  •  ') || 'Chương trình Giáo dục Phổ thông 2018 (Lớp 10 – 11 – 12)';
      ctx.fillStyle = '#334155'; ctx.font = '600 22px "Be Vietnam Pro", sans-serif';
      ctx.fillText(metaLine, W / 2, 486);

      ctx.fillStyle = '#334155'; ctx.font = '500 23px "Be Vietnam Pro", sans-serif';
      ctx.fillText('Đã hoàn thành xuất sắc Đấu trường Thử thách Thực hành STEM PRO MAX', W / 2, 548);
      ctx.fillStyle = '#B45309'; ctx.font = '800 32px "Be Vietnam Pro", sans-serif';
      ctx.fillText(`Danh hiệu: ${rank}`, W / 2, 602);

      const boxes = [
        ['TỔNG SỐ SAO', `${tot} / 30 ★`, '#D97706'],
        ['ĐIỂM KINH NGHIỆM', `${chState.xp} XP`, '#059669'],
        ['HUY HIỆU & CHUỖI', `${Object.keys(chState.badges).length}/6 • 🔥${chState.bestStreak}`, '#2563EB']
      ];
      boxes.forEach(([lbl, val, col], idx) => {
        const bx = 220 + idx * 400, by = 652, bw = 350, bh = 128;
        ctx.fillStyle = '#F8FAFC'; ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 18); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#64748B'; ctx.font = '700 17px "Be Vietnam Pro", sans-serif';
        ctx.fillText(lbl, bx + bw / 2, by + 42);
        ctx.fillStyle = col; ctx.font = '800 34px "JetBrains Mono", monospace';
        ctx.fillText(val, bx + bw / 2, by + 94);
      });

      for (let i = 1; i <= CH_TOTAL_MISSIONS; i++) {
        const sx = 355 + (i - 1) * 98, sy = 838, st = chState.stars[i] || 0;
        ctx.fillStyle = st === 3 ? '#D1FAE5' : st > 0 ? '#FEF3C7' : '#F1F5F9';
        ctx.strokeStyle = st === 3 ? '#059669' : st > 0 ? '#F59E0B' : '#CBD5E1'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(sx - 38, sy - 24, 76, 48, 10); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#334155'; ctx.font = '700 13px "JetBrains Mono", monospace';
        ctx.fillText(`NV ${i}`, sx, sy - 4);
        ctx.fillStyle = st > 0 ? '#D97706' : '#94A3B8'; ctx.font = '700 15px monospace';
        ctx.fillText('★'.repeat(st) + '☆'.repeat(3 - st), sx, sy + 16);
      }

      const dateStr = new Date().toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });
      const code = `VLAB26-${tot}S-${chState.xp}XP`;
      ctx.textAlign = 'left'; ctx.fillStyle = '#475569'; ctx.font = '600 20px "Be Vietnam Pro", sans-serif';
      ctx.fillText(`Ngày cấp: ${dateStr}`, 130, 965);
      ctx.font = '600 17px "JetBrains Mono", monospace'; ctx.fillStyle = '#64748B';
      ctx.fillText(`Mã xác thực: ${code}`, 130, 998);

      const sx = W / 2, sy = 968;
      ctx.save();
      ctx.strokeStyle = '#DC2626'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.arc(sx, sy, 62, 0, Math.PI * 2); ctx.stroke();
      ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(sx, sy, 52, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#DC2626'; ctx.textAlign = 'center';
      ctx.font = '800 16px "JetBrains Mono", monospace'; ctx.fillText('V-LAB 2026', sx, sy - 8);
      ctx.font = '700 13px "Be Vietnam Pro", sans-serif'; ctx.fillText('ĐÃ XÁC THỰC', sx, sy + 12);
      ctx.font = '800 15px monospace'; ctx.fillText('★ STEM PRO ★', sx, sy + 32);
      ctx.restore();

      ctx.textAlign = 'right'; ctx.fillStyle = '#0F172A'; ctx.font = '700 22px "Be Vietnam Pro", sans-serif';
      ctx.fillText('Ban Tổ Chức V-Lab AI Hub', W - 130, 965);
      ctx.fillStyle = '#64748B'; ctx.font = 'italic 19px "Be Vietnam Pro", sans-serif';
      ctx.fillText('Cuộc thi Học sinh với ý tưởng khởi nghiệp 2026', W - 130, 998);
    }

    function chDownloadCertPNG() {
      chRenderCert();
      const cv = document.getElementById('cv-ch-cert');
      if (!cv) return;
      const a = document.createElement('a');
      const slug = (document.getElementById('ch-cert-name')?.value || 'hoc-sinh').trim().replace(/\s+/g, '-').toLowerCase();
      a.download = `chung-nhan-vlab-2026-${slug}.png`;
      a.href = cv.toDataURL('image/png');
      a.click();
      showToast('🎓 Đã tải ảnh Giấy chứng nhận PNG sắc nét!', 'success');
    }

    function chToggleHint() {
      const box = document.getElementById('ch-hint-box');
      if (!box) return;
      box.innerHTML = CH_HINTS[chState.mission] || '';
      box.classList.toggle('hidden');
    }

    function chAskAI() { toggleAITutor(true); askAITutor('simple'); }

    function chFindNextIncomplete(afterM) {
      for (let off = 1; off <= CH_TOTAL_MISSIONS; off++) {
        const cand = ((afterM - 1 + off) % CH_TOTAL_MISSIONS) + 1;
        if ((chState.stars[cand] || 0) < 3) return cand;
      }
      return null;
    }

    function chGoNextMission() {
      const cur = chState.mission;
      if (cur < CH_TOTAL_MISSIONS) chSelectMission(cur + 1);
      else {
        const nextInc = chFindNextIncomplete(cur);
        if (nextInc) chSelectMission(nextInc);
        else selectTab('home');
      }
    }

    function chRetryMission() {
      const m = chState.mission;
      if (m === 1) ch1NewTarget();
      else if (m === 2) ch2NewMystery();
      else if (m === 3) ch3NewSecret();
      else if (m === 4) ch4NewSecret();
      else if (m === 5) ch5NewSecret();
      else if (m === 6) ch6NewTarget();
      else if (m === 7) ch7NewPlanet();
      else if (m === 8) ch8NewGas();
      else if (m === 9) ch9NewArtifact();
      else if (m === 10) ch10NewMetal();
      chDraw();
    }

    function chInit() {
      chLoadProgress();
      chBindCanvasEvents();
      ch1NewTarget();
      ch2NewMystery();
      ch3NewSecret();
      ch4NewSecret();
      ch5NewSecret();
      ch6NewTarget();
      ch7NewPlanet();
      ch8NewGas();
      ch9NewArtifact();
      ch10NewMetal();
      chSelectMission(1);
    }

    function chSelectMission(m) {
      chState.mission = m;
      chState.attempts = 0;
      chState.drag.active = false; chState.drag.kind = null; chState.drag.hover = null;
      if (chState.m2.tapOpen) { chState.m2.tapOpen = false; ch2SyncTapUI(); }
      document.getElementById('ch-hint-box')?.classList.add('hidden');
      chState.missionStartTs = Date.now();
      for (let i = 1; i <= CH_TOTAL_MISSIONS; i++) {
        document.getElementById('ch-panel-' + i)?.classList.toggle('hidden', i !== m);
        const b = document.getElementById('ch-btn-' + i);
        if (b) {
          const isHidden = b.classList.contains('hidden');
          const done3 = (chState.stars[i] || 0) === 3;
          b.className = 'ch-m-btn p-2.5 rounded-xl bg-slate-800 text-slate-300 border border-slate-700 text-left'
            + (i === m ? ' ch-m-btn-active font-bold' : done3 ? ' ch-m-btn-done font-semibold' : ' font-semibold')
            + (isHidden ? ' hidden' : '');
        }
      }
      document.getElementById('ch-stage-title').textContent = CH_MISSION_NAMES[m] || '';
      document.getElementById('ch-attempts-lbl').textContent = 'Lượt thử: 0';
      const curS = chState.stars[m] || 0;
      const fb = document.getElementById('ch-feedback');
      if (fb) {
        fb.innerHTML = curS > 0
          ? `Bạn đang giữ <strong>${'★'.repeat(curS)}${'☆'.repeat(3 - curS)}</strong> ở Nhiệm vụ ${m}/${CH_TOTAL_MISSIONS}. Thử đạt trọn <strong>3★</strong> hoặc chuyển sang nhiệm vụ tiếp theo nhé!`
          : `Chinh phục trọn bộ <strong>${CH_TOTAL_MISSIONS} nhiệm vụ (${CH_MAX_STARS} ★)</strong> để mở khóa danh hiệu cao nhất: <strong>🏆 Nhà Khoa Học Trẻ V-Lab 2026</strong>!`;
      }
      chUpdateHintStrip();
      chUpdateScoreUI();
      chDraw();
      updateAITutorContextUI();
    }

    function chAward(m, st, msg) {
      chState.attempts++;
      document.getElementById('ch-attempts-lbl').textContent = `Lượt thử: ${chState.attempts}`;
      const elapsed = Math.max(1, (Date.now() - (chState.missionStartTs || Date.now())) / 1000);
      const hardMult = chState.hardMode ? 1.5 : 1.0;
      let bonusXp = 0;
      if (st >= 2) {
        chState.streak++;
        if (chState.streak > chState.bestStreak) chState.bestStreak = chState.streak;
        if (!chState.bestTimes[m] || elapsed < chState.bestTimes[m]) chState.bestTimes[m] = elapsed;
        bonusXp = Math.round((st === 3 ? 120 + chState.streak * 15 : 60) * hardMult);
        if (st === 3) { chSpawnConfetti(); chPlaySfx('win3'); }
        else chPlaySfx('win');
      } else {
        chState.streak = 0;
        bonusXp = Math.round((st === 1 ? 25 : 0) * hardMult);
        chPlaySfx('fail');
      }
      if (st > chState.stars[m]) {
        chState.xp += Math.round((st - chState.stars[m]) * 100 * hardMult) + bonusXp;
        chState.stars[m] = st;
      } else if (st >= 2) {
        chState.xp += Math.round(bonusXp * 0.35);
      }

      let sprintNote = '';
      if (chState.sprint.active) {
        if (st >= 2) {
          chState.sprint.solved++;
          chState.sprint.combo++;
          const mult = 1 + Math.min(1.5, (chState.sprint.combo - 1) * 0.25);
          const pts = Math.round((st === 3 ? 150 : 85) * mult * hardMult);
          chState.sprint.score += pts;
          chSprintSyncUI();
          sprintNote = `<div class="mt-1 text-emerald-400 font-bold text-xs">🔥 Đua 3 phút: +${pts} điểm (Combo ×${mult.toFixed(2)}) — Chuyển bài mới sau 1.4s...</div>`;
          setTimeout(() => { if (chState.sprint.active) chSprintNextRandom(); }, 1400);
        } else {
          chState.sprint.combo = 0;
          chSprintSyncUI();
        }
      }

      chCheckBadges();
      chSaveProgress();
      chUpdateScoreUI();

      const totStars = Object.values(chState.stars).reduce((a, b) => a + b, 0);
      let actionHtml = '';
      if (st >= 1) {
        const nextM = m < CH_TOTAL_MISSIONS ? m + 1 : chFindNextIncomplete(m);
        const retryBtn = st < 3
          ? `<button type="button" onclick="chRetryMission()" class="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 font-semibold text-xs transition">↺ Thử đề mới (3★)</button>`
          : '';
        if (m < CH_TOTAL_MISSIONS) {
          actionHtml = `
            <div class="mt-2.5 pt-2.5 border-t border-slate-800 flex flex-wrap items-center gap-2">
              <button type="button" onclick="chGoNextMission()" class="flex-1 min-w-[165px] py-2 px-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 hover:brightness-110 font-bold text-xs shadow-sm transition">
                Nhiệm vụ tiếp theo (${nextM}/${CH_TOTAL_MISSIONS}) →
              </button>
              ${retryBtn}
            </div>`;
        } else if (totStars >= CH_MAX_STARS) {
          actionHtml = `
            <div class="mt-2.5 pt-2.5 border-t border-slate-800 space-y-2">
              <div class="text-emerald-400 font-bold text-xs">🎊 Xuất sắc! Bạn đã chinh phục trọn vẹn ${CH_MAX_STARS}/${CH_MAX_STARS} ★ và mở khóa danh hiệu cao nhất!</div>
              <button type="button" onclick="selectTab('home')" class="w-full py-2 px-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 hover:brightness-110 font-bold text-xs shadow-sm transition">
                🏆 Về Trang chủ xem thành tích →
              </button>
            </div>`;
        } else {
          actionHtml = `
            <div class="mt-2.5 pt-2.5 border-t border-slate-800 flex flex-wrap items-center gap-2">
              ${nextM ? `<button type="button" onclick="chSelectMission(${nextM})" class="flex-1 min-w-[165px] py-2 px-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 hover:brightness-110 font-bold text-xs shadow-sm transition">Chinh phục Nhiệm vụ ${nextM}/${CH_TOTAL_MISSIONS} →</button>` : ''}
              <button type="button" onclick="selectTab('home')" class="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 font-semibold text-xs transition">Trang chủ →</button>
            </div>`;
        }
      } else {
        actionHtml = `
          <div class="mt-2.5 pt-2 border-t border-slate-800 flex flex-wrap items-center gap-2">
            <button type="button" onclick="document.getElementById('ch-hint-box').innerHTML = CH_HINTS[chState.mission]; document.getElementById('ch-hint-box').classList.remove('hidden');" class="px-3 py-1.5 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/40 text-cyan-300 font-bold text-xs transition">💡 Xem gợi ý công thức</button>
            <button type="button" onclick="chRetryMission()" class="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 font-semibold text-xs transition">↺ Làm đề mới</button>
          </div>`;
      }

      document.getElementById('ch-feedback').innerHTML = `<div>${msg}</div>${sprintNote}${actionHtml}`;
      showToast(st === 3 ? `🎉 XUẤT SẮC 3★! (+${bonusXp} XP)` : st > 0 ? `Đạt ${st}★! Bạn có thể sang nhiệm vụ tiếp theo hoặc thử lại!` : 'Chưa trúng đích, thử điều chỉnh lại nhé!', st >= 2 ? 'success' : 'info');
      updateAITutorContextUI();
    }

    function chUpdateScoreUI() {
      const tot = Object.values(chState.stars).reduce((a, b) => a + b, 0);
      const setT = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
      setT('ch-total-stars', tot);
      setT('ch-total-xp', chState.xp);
      setT('ch-streak', chState.streak);
      setT('nav-xp-badge', tot + '★');
      const bar = document.getElementById('ch-star-bar');
      if (bar) bar.style.width = ((tot / CH_MAX_STARS) * 100) + '%';
      const rank = CH_RANKS.find(([minS]) => tot >= minS)?.[1] || '🌱 Tập sự STEM';
      setT('ch-rank-title', rank);
      for (let i = 1; i <= CH_TOTAL_MISSIONS; i++) {
        const s = chState.stars[i] || 0;
        setT('ch-card-s' + i, '★'.repeat(s) + '☆'.repeat(3 - s));
      }
      const curS = chState.stars[chState.mission] || 0;
      setT('ch-stage-stars', '★'.repeat(curS) + '☆'.repeat(3 - curS));
      setT('ch-badge-cnt', String(Object.keys(chState.badges || {}).length));
      const bestSp = chState.sprintRecords && chState.sprintRecords.length ? `${chState.sprintRecords[0].score}đ` : '--';
      setT('ch-best-sprint', bestSp);

      for (let i = 1; i <= CH_TOTAL_MISSIONS; i++) {
        const card = document.getElementById('ch-btn-' + i);
        if (!card) continue;
        card.classList.toggle('ch-m-btn-done', (chState.stars[i] || 0) === 3 && i !== chState.mission);
      }

      setT('home-kpi-stars', `${tot} / ${CH_MAX_STARS} ★ • ${chState.xp} XP`);
      setT('home-kpi-rank', `Danh hiệu: ${rank}`);
      const hBar = document.getElementById('home-kpi-stars-bar');
      if (hBar) hBar.style.width = `${Math.round((tot / CH_MAX_STARS) * 100)}%`;
      if (typeof homeRefreshDashboard === 'function') homeRefreshDashboard();
    }

    // --- NHIỆM VỤ 1: XẠ THỦ PARABOL ---
    function ch1SetDiff(d) {
      chState.m1.diff = d;
      const b1 = document.getElementById('ch1-d-easy'), b2 = document.getElementById('ch1-d-pro');
      if (b1) b1.className = d === 'easy' ? 'py-1.5 rounded-lg bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 font-bold' : 'py-1.5 rounded-lg bg-slate-800 text-slate-300 border border-slate-700 font-semibold';
      if (b2) b2.className = d === 'pro' ? 'py-1.5 rounded-lg bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 font-bold' : 'py-1.5 rounded-lg bg-slate-800 text-slate-300 border border-slate-700 font-semibold';
      ch1NewTarget();
    }
    function ch1ParamChange() {
      chState.m1.v0 = parseFloat(document.getElementById('ch1-v0').value);
      chState.m1.ang = parseFloat(document.getElementById('ch1-ang').value);
      document.getElementById('ch1-v0-val').textContent = chState.m1.v0.toFixed(1);
      document.getElementById('ch1-ang-val').textContent = chState.m1.ang;
      chDraw();
    }
    function ch1NewTarget() {
      chState.m1.h0 = (chState.m1.diff === 'pro' || chState.hardMode) ? Math.round(6 + Math.random() * 14) : 0;
      chState.m1.target = Math.round(35 + Math.random() * 68);
      chState.m1.wind = chState.hardMode ? Number(((Math.random() < 0.5 ? -1 : 1) * (0.6 + Math.random() * 1.2)).toFixed(1)) : 0;
      chState.m1.flying = false; chState.m1.trail = []; chState.m1.oldTrails = []; chState.m1.boom = 0;
      const hl = document.getElementById('ch1-h0-lbl'); if (hl) hl.textContent = chState.m1.h0.toFixed(1) + ' m';
      const tl = document.getElementById('ch1-target-lbl'); if (tl) tl.textContent = chState.m1.target.toFixed(1) + ' m';
      const wl = document.getElementById('ch1-wind-lbl');
      if (wl) {
        wl.classList.toggle('hidden', chState.m1.wind === 0);
        wl.textContent = `💨 Gió ngang (Chế độ Khó): a_gió = ${chState.m1.wind > 0 ? '+' : ''}${chState.m1.wind.toFixed(1)} m/s² (${chState.m1.wind > 0 ? 'Xuôi gió →' : 'Ngược gió ←'})`;
      }
      chDraw();
    }
    function ch1Shoot() {
      const m = chState.m1;
      m.v0 = parseFloat(document.getElementById('ch1-v0').value);
      m.ang = parseFloat(document.getElementById('ch1-ang').value);
      const rad = m.ang * Math.PI / 180, g = 9.81, vy0 = m.v0 * Math.sin(rad);
      m.T = (vy0 + Math.sqrt(vy0 * vy0 + 2 * g * m.h0)) / g;
      if (m.trail.length > 2) { m.oldTrails.push([...m.trail]); if (m.oldTrails.length > 3) m.oldTrails.shift(); }
      m.t = 0; m.curX = 0; m.curY = m.h0; m.trail = [{ x: 0, y: m.h0 }]; m.flying = true; m.boom = 0;
      chPlaySfx('shoot');
    }

    // --- NHIỆM VỤ 2: THÁM TỬ CHUẨN ĐỘ ---
    function ch2CalcPH() {
      const na = chState.m2.secretCa * 25, nb = 0.1 * chState.m2.Vb, Vt = 25 + chState.m2.Vb;
      const delta = (na - nb) / Vt;
      const h = 0.5 * (delta + Math.sqrt(delta * delta + 4e-14));
      return Math.max(0, Math.min(14, -Math.log10(Math.max(1e-15, h))));
    }
    function ch2SyncTapUI() {
      const btn = document.getElementById('ch2-btn-tap');
      if (!btn) return;
      if (chState.m2.tapOpen) {
        btn.innerHTML = '🔓 Khóa Buret: ĐANG MỞ (nhấp để Đóng ngay)';
        btn.className = 'w-full py-2 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-500 font-bold text-xs transition flex items-center justify-center gap-1.5';
      } else {
        btn.innerHTML = '🔒 Khóa Buret: ĐÓNG (nhấp hoặc bấm trên hình để Mở nhỏ giọt)';
        btn.className = 'w-full py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 font-bold text-xs transition flex items-center justify-center gap-1.5';
      }
    }
    function ch2ToggleTap() {
      if (chState.m2.Vb >= 50 && !chState.m2.tapOpen) { showToast('Buret đã hết 50 mL dung dịch NaOH! Bấm "Bình mới" để làm lại.', 'info'); return; }
      chState.m2.tapOpen = !chState.m2.tapOpen; chState.m2.tapTimer = 0.18;
      ch2SyncTapUI(); chPlaySfx('drop'); chDraw();
    }
    function ch2NewMystery() {
      chState.m2.secretCa = Number((0.055 + Math.random() * 0.125).toFixed(3));
      chState.m2.Vb = 0; chState.m2.drops = []; chState.m2.flash = 0; chState.m2.tapOpen = false; chState.m2.tapTimer = 0;
      ch2SyncTapUI();
      const inp = document.getElementById('ch2-guess'); if (inp) inp.value = '';
      ch2UpdateUI();
    }
    function ch2Drop(dv) {
      chState.m2.Vb = Math.min(50, +(chState.m2.Vb + dv).toFixed(2));
      chState.m2.drops.push({ y: 0 }); chState.m2.flash = 1.0;
      if (chState.m2.Vb >= 50 && chState.m2.tapOpen) {
        chState.m2.tapOpen = false; ch2SyncTapUI();
        showToast('Buret đã cạn 50.00 mL — đã tự khóa Buret!', 'info');
      }
      ch2UpdateUI();
    }
    function ch2UpdateUI() {
      document.getElementById('ch2-vb').textContent = chState.m2.Vb.toFixed(2) + ' mL';
      document.getElementById('ch2-ph').textContent = ch2CalcPH().toFixed(2);
      chDraw();
    }
    function ch2Submit() {
      if (chState.m2.tapOpen) { chState.m2.tapOpen = false; ch2SyncTapUI(); }
      const guess = parseFloat(document.getElementById('ch2-guess').value);
      if (!guess || guess <= 0) { showToast('Hãy nhập giá trị nồng độ Cₐ (M) bạn tính được!', 'error'); return; }
      const errPct = Math.abs(guess - chState.m2.secretCa) / chState.m2.secretCa * 100;
      const st = errPct < 3.0 ? 3 : errPct < 7.5 ? 2 : errPct < 14 ? 1 : 0;
      const vEq = (chState.m2.secretCa * 25) / 0.10;
      chAward(2, st, `Nồng độ thật: <strong>${chState.m2.secretCa.toFixed(3)} M</strong> (V_tđ = ${vEq.toFixed(2)} mL, sai số ${errPct.toFixed(1)}%) → <strong>${st} ★</strong>`);
    }

    // --- NHIỆM VỤ 3: THỢ SĂN CỘNG HƯỞNG ---
    function ch3CalcAmp(w, w0) {
      return 2.6 / Math.sqrt(Math.pow(w0 * w0 - w * w, 2) + Math.pow(0.42 * w, 2));
    }
    function ch3NewSecret() {
      chState.m3.secretW0 = Number((2.0 + Math.random() * 3.3).toFixed(2));
      chState.m3.peakAmp = 0; chState.m3.peakW = 2.0; chState.m3.hist = [];
      ch3UpdateW(document.getElementById('ch3-w')?.value || 2.0);
    }
    function ch3UpdateW(val) {
      chState.m3.w = parseFloat(val);
      document.getElementById('ch3-w-val').textContent = chState.m3.w.toFixed(2);
      chState.m3.amp = ch3CalcAmp(chState.m3.w, chState.m3.secretW0);
      if (chState.m3.amp > chState.m3.peakAmp) { chState.m3.peakAmp = chState.m3.amp; chState.m3.peakW = chState.m3.w; }
      document.getElementById('ch3-amp').textContent = chState.m3.amp.toFixed(2) + ' m';
      const pk = document.getElementById('ch3-peak'); if (pk) pk.textContent = chState.m3.peakAmp.toFixed(2) + ' m';
    }
    function ch3Submit() {
      const err = Math.abs(chState.m3.w - chState.m3.secretW0);
      const st = err <= 0.12 ? 3 : err <= 0.28 ? 2 : err <= 0.55 ? 1 : 0;
      chAward(3, st, `Tần số riêng bí mật ω₀ = <strong>${chState.m3.secretW0.toFixed(2)} rad/s</strong> (Bạn chốt ${chState.m3.w.toFixed(2)}, lệch ${err.toFixed(2)}) → <strong>${st} ★</strong>`);
    }

    // --- NHIỆM VỤ 4: KỸ SƯ MẠCH ĐIỆN ÔM ---
    function ch4NewSecret() {
      const eOpts = chState.hardMode ? [9.0, 12.0, 15.0, 18.0] : [12.0];
      chState.m4.E = eOpts[Math.floor(Math.random() * eOpts.length)];
      chState.m4.secretR = Number((1.0 + Math.random() * 5.0).toFixed(1));
      const el = document.getElementById('ch4-E-lbl'); if (el) el.textContent = `E = ${chState.m4.E.toFixed(1)} V`;
      const inp = document.getElementById('ch4-guess'); if (inp) inp.value = '';
      ch4UpdateR(document.getElementById('ch4-R')?.value || 5.0);
    }
    function ch4UpdateR(val) {
      chState.m4.R = parseFloat(val);
      const R = chState.m4.R, E = chState.m4.E, r = chState.m4.secretR;
      const I = E / (R + r), U = I * R, P = I * U;
      document.getElementById('ch4-R-val').textContent = R.toFixed(1);
      document.getElementById('ch4-I').textContent = I.toFixed(2) + ' A';
      document.getElementById('ch4-U').textContent = U.toFixed(2) + ' V';
      document.getElementById('ch4-P').textContent = P.toFixed(2) + ' W';
    }
    function ch4Submit() {
      const guess = parseFloat(document.getElementById('ch4-guess').value);
      if (!guess || guess <= 0) { showToast('Hãy nhập giá trị điện trở trong r (Ω)!', 'error'); return; }
      const err = Math.abs(guess - chState.m4.secretR);
      const st = err <= 0.15 ? 3 : err <= 0.40 ? 2 : err <= 0.80 ? 1 : 0;
      chAward(4, st, `Điện trở trong bí mật: <strong>r = ${chState.m4.secretR.toFixed(1)} Ω</strong> (P_max = ${((chState.m4.E * chState.m4.E) / (4 * chState.m4.secretR)).toFixed(2)} W, lệch ${err.toFixed(2)} Ω) → <strong>${st} ★</strong>`);
    }

    // --- NHIỆM VỤ 5: THỢ ĐO BƯỚC SÓNG LASER ---
    function ch5NewSecret() {
      const aOpts = [0.8, 1.0, 1.2], dOpts = [1.5, 2.0, 2.5];
      chState.m5.a = aOpts[Math.floor(Math.random() * aOpts.length)];
      chState.m5.D = dOpts[Math.floor(Math.random() * dOpts.length)];
      chState.m5.secretLam = Math.round(410 + Math.random() * 290);
      chState.m5.probeX = 0;
      const sl = document.getElementById('ch5-x'); if (sl) sl.value = 0;
      const inp = document.getElementById('ch5-guess'); if (inp) inp.value = '';
      const adLbl = document.getElementById('ch5-ad-lbl');
      if (adLbl) adLbl.textContent = `a = ${chState.m5.a.toFixed(1)} mm, D = ${chState.m5.D.toFixed(1)} m`;
      ch5MoveProbe(0);
    }
    function ch5MoveProbe(val) {
      chState.m5.probeX = parseFloat(val);
      const m = chState.m5;
      const iMm = (m.secretLam * 1e-3 * m.D) / m.a;
      const I = Math.pow(Math.cos(Math.PI * m.probeX / iMm), 2);
      document.getElementById('ch5-x-val').textContent = (m.probeX >= 0 ? '+' : '') + m.probeX.toFixed(2);
      const tag = I > 0.94 ? '★ Đỉnh Vân SÁNG' : I < 0.06 ? '● Đáy Vân TỐI' : 'Trung gian';
      document.getElementById('ch5-int').textContent = `${Math.round(I * 100)}% (${tag})`;
      chDraw();
    }
    function ch5Submit() {
      const guess = parseFloat(document.getElementById('ch5-guess').value);
      if (!guess) { showToast('Hãy nhập bước sóng λ (nm) bạn đo được!', 'error'); return; }
      const err = Math.abs(guess - chState.m5.secretLam);
      const st = err <= 15 ? 3 : err <= 35 ? 2 : err <= 65 ? 1 : 0;
      const iTrue = (chState.m5.secretLam * 1e-3 * chState.m5.D) / chState.m5.a;
      chAward(5, st, `Bước sóng Laser thật: <strong>λ = ${chState.m5.secretLam} nm</strong> (Khoảng vân i = ${iTrue.toFixed(2)} mm, lệch ${err.toFixed(0)} nm) → <strong>${st} ★</strong>`);
    }

    // --- NHIỆM VỤ 6: BẬC THẦY PIN GALVANI ---
    function ch6NewTarget() {
      const g = CH_GALVANI_GOALS[Math.floor(Math.random() * CH_GALVANI_GOALS.length)];
      chState.m6.targetE = g.E;
      document.getElementById('ch6-target-lbl').textContent = `E° = ${g.E.toFixed(2)} V`;
      ch6Pick('L', 'Zn'); ch6Pick('R', 'Cu');
    }
    function ch6Pick(side, sym) {
      if (side === 'L') chState.m6.left = sym; else chState.m6.right = sym;
      ['Mg', 'Zn', 'Fe', 'Pb', 'Cu', 'Ag'].forEach(k => {
        const bL = document.getElementById('ch6-L-' + k), bR = document.getElementById('ch6-R-' + k);
        if (bL) bL.className = k === chState.m6.left ? 'ch6-L-btn py-1 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 font-bold' : 'ch6-L-btn py-1 rounded bg-slate-800 border border-slate-700 font-semibold';
        if (bR) bR.className = k === chState.m6.right ? 'ch6-R-btn py-1 rounded bg-amber-500/20 text-amber-300 border border-amber-500/50 font-bold' : 'ch6-R-btn py-1 rounded bg-slate-800 border border-slate-700 font-semibold';
      });
      const mL = CE_METALS[chState.m6.left], mR = CE_METALS[chState.m6.right];
      const emf = Math.abs(mR.E0 - mL.E0);
      const flow = mL.E0 < mR.E0 ? `${mL.sym} → ${mR.sym}` : mR.E0 < mL.E0 ? `${mR.sym} → ${mL.sym}` : 'Cùng kim loại (0 V)';
      document.getElementById('ch6-cur-emf').textContent = `${emf.toFixed(2)} V (${flow})`;
      chDraw();
    }
    function ch6Submit() {
      const mL = CE_METALS[chState.m6.left], mR = CE_METALS[chState.m6.right];
      const emf = Math.abs(mR.E0 - mL.E0), err = Math.abs(emf - chState.m6.targetE);
      const st = err <= 0.02 ? 3 : err <= 0.18 ? 2 : err <= 0.45 ? 1 : 0;
      chAward(6, st, `Pin bạn ghép (${mL.sym}–${mR.sym}): <strong>${emf.toFixed(2)} V</strong> (Mục tiêu: ${chState.m6.targetE.toFixed(2)} V, lệch ${err.toFixed(2)} V) → <strong>${st} ★</strong>`);
    }

    // --- NHIỆM VỤ 7: ĐO GIA TỐC g BẰNG CON LẮC ĐƠN ---
    function ch7NewPlanet() {
      const pIdx = Math.floor(Math.random() * CH_PLANETS.length);
      chState.m7.planetIdx = pIdx;
      chState.m7.secretG = CH_PLANETS[pIdx].g;
      chState.m7.l = 1.2;
      const sl = document.getElementById('ch7-l'); if (sl) sl.value = '1.2';
      const lv = document.getElementById('ch7-l-val'); if (lv) lv.textContent = '1.20';
      const inp = document.getElementById('ch7-guess'); if (inp) inp.value = '';
      ch7Release(10);
    }
    function ch7SetLen(v) {
      chState.m7.l = parseFloat(v);
      const lv = document.getElementById('ch7-l-val'); if (lv) lv.textContent = chState.m7.l.toFixed(2);
      ch7ResetTimer(); chDraw();
    }
    function ch7Release(deg) {
      chState.m7.theta = deg * Math.PI / 180;
      chState.m7.prevTheta = chState.m7.theta;
      chState.m7.omega = 0; chState.m7.running = true; chState.m7.trail = [];
      ch7ResetTimer(); ch7SyncRunUI(); chDraw();
    }
    function ch7ToggleRun() { chState.m7.running = !chState.m7.running; ch7SyncRunUI(); }
    function ch7SyncRunUI() {
      const b = document.getElementById('ch7-btn-run');
      if (b) b.textContent = chState.m7.running ? '⏸ Tạm dừng' : '▶ Tiếp tục';
    }
    function ch7ResetTimer() {
      chState.m7.t = 0; chState.m7.lastCross = null; chState.m7.periods = []; chState.m7.gateFlash = 0;
      ch7UpdateUI();
    }
    function ch7UpdateUI() {
      const ps = chState.m7.periods;
      const setT = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
      setT('ch7-cnt', String(ps.length));
      if (ps.length) {
        const last = ps[ps.length - 1];
        const avg = ps.reduce((a, b) => a + b, 0) / ps.length;
        setT('ch7-t-last', last.toFixed(3) + ' s');
        setT('ch7-t-avg', avg.toFixed(3) + ' s');
      } else { setT('ch7-t-last', '-- s'); setT('ch7-t-avg', '-- s'); }
    }
    function ch7Submit() {
      const guess = parseFloat(document.getElementById('ch7-guess').value);
      if (!guess || guess <= 0) { showToast('Hãy nhập giá trị gia tốc g (m/s²) bạn tính được!', 'error'); return; }
      const gTrue = chState.m7.secretG, errPct = Math.abs(guess - gTrue) / gTrue * 100;
      const st = errPct < 3.0 ? 3 : errPct < 7.0 ? 2 : errPct < 14.0 ? 1 : 0;
      const pName = CH_PLANETS[chState.m7.planetIdx]?.name || 'Hành tinh bí mật';
      const tTheo = 2 * Math.PI * Math.sqrt(chState.m7.l / gTrue);
      chAward(7, st, `Hành tinh thật: <strong>${pName} (g = ${gTrue.toFixed(2)} m/s²)</strong> • T<sub>chuẩn</sub>(l=${chState.m7.l.toFixed(1)}m) = ${tTheo.toFixed(3)} s, sai số ${errPct.toFixed(1)}% → <strong>${st} ★</strong>`);
    }

    // --- NHIỆM VỤ 8: GIẢI MÃ KHÍ LÍ TƯỞNG (pV = nRT) ---
    function ch8InitParticles() {
      const cnt = Math.max(18, Math.min(54, Math.round(chState.m8.secretN * 140)));
      chState.m8.particles = [];
      for (let i = 0; i < cnt; i++) {
        const ang = Math.random() * Math.PI * 2;
        chState.m8.particles.push({ u: 0.08 + Math.random() * 0.84, v: 0.08 + Math.random() * 0.84, du: Math.cos(ang), dv: Math.sin(ang), r: 3 + Math.random() * 1.6 });
      }
    }
    function ch8NewGas() {
      const sp = [{ name: 'khí N₂', M: 28 }, { name: 'khí He', M: 4 }, { name: 'khí O₂', M: 32 }, { name: 'khí Ar', M: 40 }];
      const chosen = sp[Math.floor(Math.random() * sp.length)];
      chState.m8.species = chosen.name; chState.m8.M = chosen.M;
      chState.m8.secretN = Number((0.08 + Math.floor(Math.random() * 29) * 0.01).toFixed(2));
      chState.m8.V = 3.0; chState.m8.T = 300; chState.m8.logs = [];
      const gn = document.getElementById('ch8-gas-name'); if (gn) gn.textContent = chosen.name;
      const sv = document.getElementById('ch8-V'); if (sv) sv.value = '3.0';
      const st = document.getElementById('ch8-T'); if (st) st.value = '300';
      const inp = document.getElementById('ch8-guess'); if (inp) inp.value = '';
      ch8InitParticles(); ch8UpdateUI();
    }
    function ch8SetV(val, syncSlider = false) {
      chState.m8.V = parseFloat(val);
      if (syncSlider) { const sv = document.getElementById('ch8-V'); if (sv) sv.value = String(chState.m8.V); }
      ch8UpdateUI();
    }
    function ch8SetT(val) { chState.m8.T = parseFloat(val); ch8UpdateUI(); }
    function ch8CalcP() { return (chState.m8.secretN * CH_R_GAS * chState.m8.T) / chState.m8.V; }
    function ch8LogPoint() {
      chState.m8.logs.push({ V: chState.m8.V, T: chState.m8.T, p: ch8CalcP() });
      if (chState.m8.logs.length > 5) chState.m8.logs.shift();
      ch8UpdateUI(); chPlaySfx('drop');
    }
    function ch8ClearLogs() { chState.m8.logs = []; ch8UpdateUI(); }
    function ch8UpdateUI() {
      const p = ch8CalcP();
      const setT = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
      setT('ch8-V-val', chState.m8.V.toFixed(2));
      setT('ch8-T-val', String(Math.round(chState.m8.T)));
      setT('ch8-p-atm', p.toFixed(2) + ' atm');
      setT('ch8-p-kpa', (p * 101.325).toFixed(1) + ' kPa');
      setT('ch8-pv', (p * chState.m8.V).toFixed(2));
      setT('ch8-log-cnt', String(chState.m8.logs.length));
      chDraw();
    }
    function ch8Submit() {
      const guess = parseFloat(document.getElementById('ch8-guess').value);
      if (!guess || guess <= 0) { showToast('Hãy nhập số mol n (mol) bạn tính được!', 'error'); return; }
      const nTrue = chState.m8.secretN, errPct = Math.abs(guess - nTrue) / nTrue * 100;
      const st = errPct < 3.0 ? 3 : errPct < 7.0 ? 2 : errPct < 14.0 ? 1 : 0;
      chAward(8, st, `Số mol khí thật: <strong>n = ${nTrue.toFixed(2)} mol</strong> (${chState.m8.species}, sai số ${errPct.toFixed(1)}%) → <strong>${st} ★</strong>`);
    }

    // --- NHIỆM VỤ 9: ĐỊNH TUỔI CỔ VẬT CARBON-14 ---
    function ch9NewArtifact() {
      chState.m9.artifactIdx = Math.floor(Math.random() * CH_ARTIFACTS.length);
      chState.m9.secretAge = 1600 + Math.floor(Math.random() * 41) * 500;
      chState.m9.scanned = false; chState.m9.scanning = false; chState.m9.scanProg = 0;
      chState.m9.probeX = 0.52; chState.m9.estAge = 5730; chState.m9.tickTimer = 0;
      const art = CH_ARTIFACTS[chState.m9.artifactIdx];
      const an = document.getElementById('ch9-artifact-name'); if (an) an.textContent = art.name;
      const btn = document.getElementById('ch9-btn-scan');
      if (btn) btn.textContent = '📡 Đưa đầu dò Geiger quét mẫu cổ vật';
      const inp = document.getElementById('ch9-guess'); if (inp) inp.value = '';
      ch9UpdateUI(); ch9UpdateEstUI(); chDraw();
    }
    function ch9StartScan() {
      if (chState.m9.scanned) { showToast('Mẫu này đã được quét xong! Đọc H và N/N₀ để tính tuổi nhé.', 'info'); return; }
      chState.m9.scanning = true; chState.m9.scanProg = 0; chState.m9.probeX = 0.25;
      const btn = document.getElementById('ch9-btn-scan');
      if (btn) btn.textContent = '⏳ Đang đếm xung phóng xạ...';
      chDraw();
    }
    function ch9UpdateUI() {
      const f = Math.pow(2, -chState.m9.secretAge / CH_C14_HALF), H = CH_C14_H0 * f;
      const setT = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
      if (chState.m9.scanned) { setT('ch9-H-val', H.toFixed(2) + ' cpm/g'); setT('ch9-pct-val', (f * 100).toFixed(1) + ' %'); }
      else if (chState.m9.scanning) { setT('ch9-H-val', Math.round(chState.m9.scanProg * 100) + '%...'); setT('ch9-pct-val', '...'); }
      else { setT('ch9-H-val', 'Chưa quét'); setT('ch9-pct-val', '-- %'); }
    }
    function ch9UpdateEstUI() {
      const fEst = Math.pow(2, -chState.m9.estAge / CH_C14_HALF);
      const el = document.getElementById('ch9-est-lbl');
      if (el) el.textContent = `t ≈ ${chState.m9.estAge.toLocaleString('vi-VN')} năm (${(fEst * 100).toFixed(1)}%)`;
    }
    function ch9Submit() {
      if (!chState.m9.scanned) { showToast('Hãy quét mẫu cổ vật bằng đầu dò Geiger trước khi nộp đáp án!', 'error'); return; }
      const guess = parseFloat(document.getElementById('ch9-guess').value);
      if (!guess || guess <= 0) { showToast('Hãy nhập tuổi cổ vật t (năm) bạn tính được!', 'error'); return; }
      const tTrue = chState.m9.secretAge, errPct = Math.abs(guess - tTrue) / tTrue * 100;
      const st = errPct < 3.0 ? 3 : errPct < 7.0 ? 2 : errPct < 14.0 ? 1 : 0;
      const art = CH_ARTIFACTS[chState.m9.artifactIdx];
      chAward(9, st, `Niên đại thật của <strong>${art.name}</strong>: <strong>${tTrue.toLocaleString('vi-VN')} năm</strong> (sai số ${errPct.toFixed(1)}%) → <strong>${st} ★</strong>`);
    }

    // --- NHIỆM VỤ 10: HIỆU ỨNG QUANG ĐIỆN (ĐO CÔNG THOÁT A & U_h) ---
    function ch10InitParticles() {
      chState.m10.particles = []; chState.m10.photons = [];
      for (let i = 0; i < 6; i++) chState.m10.photons.push({ f: i / 6 });
    }
    function ch10NewMetal() {
      const idx = Math.floor(Math.random() * CH_PE_METALS.length);
      chState.m10.metalIdx = idx; chState.m10.secretA = CH_PE_METALS[idx].A;
      chState.m10.lam = 254; chState.m10.uAK = 1.20; chState.m10.logs = [];
      const slL = document.getElementById('ch10-lam'); if (slL) slL.value = '254';
      const slU = document.getElementById('ch10-u'); if (slU) slU.value = '1.20';
      const inp = document.getElementById('ch10-guess'); if (inp) inp.value = '';
      ch10InitParticles(); ch10UpdateUI(); chDraw();
    }
    function ch10SetLam(val) {
      chState.m10.lam = Math.max(180, Math.min(650, Math.round(parseFloat(val))));
      const sl = document.getElementById('ch10-lam'); if (sl) sl.value = String(chState.m10.lam);
      ch10UpdateUI(); chDraw();
    }
    function ch10SetU(val) {
      chState.m10.uAK = Math.max(-5.0, Math.min(3.0, Number(parseFloat(val).toFixed(2))));
      const sl = document.getElementById('ch10-u'); if (sl) sl.value = String(chState.m10.uAK);
      ch10UpdateUI(); chDraw();
    }
    function ch10Calc() {
      const eps = CH_HC_EV_NM / chState.m10.lam;
      const kMax = eps - chState.m10.secretA, hasPE = kMax > 0.005, Uh = hasPE ? kMax : 0;
      let I = 0;
      if (hasPE && chState.m10.uAK > -Uh) {
        I = 6.40 * Math.min(1, Math.pow((chState.m10.uAK + Uh) / (Uh + 1.45), 0.78));
      }
      return { eps, kMax, hasPE, Uh, I };
    }
    function ch10LogPoint() {
      const d = ch10Calc();
      if (!d.hasPE) { showToast('Bước sóng này chưa gây quang điện — hãy giảm λ (về phía UV)!', 'info'); return; }
      const f14 = (3e8 / (chState.m10.lam * 1e-9)) / 1e14;
      chState.m10.logs.push({ f14, UhAbs: Math.abs(chState.m10.uAK), lam: chState.m10.lam });
      if (chState.m10.logs.length > 6) chState.m10.logs.shift();
      ch10UpdateUI(); chDraw(); chPlaySfx('drop');
    }
    function ch10ClearLogs() { chState.m10.logs = []; ch10UpdateUI(); chDraw(); }
    function ch10UpdateUI() {
      const d = ch10Calc();
      const setT = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
      setT('ch10-lam-val', String(chState.m10.lam));
      setT('ch10-e-val', d.eps.toFixed(2));
      setT('ch10-u-val', (chState.m10.uAK >= 0 ? '+' : '') + chState.m10.uAK.toFixed(2));
      setT('ch10-I-val', d.I.toFixed(2) + ' mA');
      setT('ch10-log-cnt', String(chState.m10.logs.length));
      const stEl = document.getElementById('ch10-state-val');
      if (stEl) {
        if (!d.hasPE) { stEl.textContent = 'Không phát e⁻ (λ > λ₀)'; stEl.className = 'text-[11px] font-bold text-rose-400'; }
        else if (d.I <= 0.01) { stEl.textContent = 'Bị hãm (I = 0)!'; stEl.className = 'text-[11px] font-bold text-cyan-400'; }
        else { stEl.textContent = 'Đang phát e⁻'; stEl.className = 'text-[11px] font-bold text-emerald-400'; }
      }
    }
    function ch10Submit() {
      const guess = parseFloat(document.getElementById('ch10-guess').value);
      if (!guess || guess <= 0) { showToast('Hãy nhập công thoát A (eV) bạn tính được!', 'error'); return; }
      const Atrue = chState.m10.secretA, err = Math.abs(guess - Atrue);
      const st = err <= 0.08 ? 3 : err <= 0.22 ? 2 : err <= 0.45 ? 1 : 0;
      const mt = CH_PE_METALS[chState.m10.metalIdx];
      chAward(10, st, `Kim loại Catốt K: <strong>${mt.sym} – ${mt.name} (A = ${Atrue.toFixed(2)} eV)</strong> • Giới hạn λ₀ = ${Math.round(CH_HC_EV_NM / Atrue)} nm (lệch ${err.toFixed(2)} eV) → <strong>${st} ★</strong>`);
    }

    // --- BỘ VẼ CHUNG CHO TOÀN BỘ 10 SÂN KHẤU NHIỆM VỤ + CONFETTI ---
    function chDraw() {
      const c = setupCanvas('cv-ch');
      if (!c) return;
      const { ctx, w, h } = c;
      const m = chState.mission;

      if (m === 1) {
        const gm = ch1GetGeom(w, h);
        const { gY, sx, bx, by, rad, hx, hy } = gm;

        const sky = ctx.createLinearGradient(0, 0, 0, h);
        sky.addColorStop(0, '#BFE4FA'); sky.addColorStop(0.72, '#EAF6FE'); sky.addColorStop(1, '#F6FBE9');
        ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h);

        const drawCloud = (cx, cy, s) => {
          ctx.fillStyle = 'rgba(255,255,255,0.78)';
          ctx.beginPath(); ctx.arc(cx, cy, 16 * s, 0, Math.PI * 2);
          ctx.arc(cx + 16 * s, cy - 5 * s, 19 * s, 0, Math.PI * 2);
          ctx.arc(cx + 32 * s, cy + 2 * s, 14 * s, 0, Math.PI * 2); ctx.fill();
        };
        drawCloud(w * 0.28, h * 0.19, 1.0); drawCloud(w * 0.72, h * 0.16, 0.9); drawCloud(w * 0.54, h * 0.30, 0.65);
        if (chState.m1.wind !== 0) {
          const wv = chState.m1.wind;
          const wLbl = `💨 Gió ${wv > 0 ? '→ +' : '← '}${wv.toFixed(1)} m/s²`;
          ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
          const ww = ctx.measureText(wLbl).width + 18;
          ctx.fillStyle = 'rgba(255,241,242,0.94)'; ctx.strokeStyle = '#E11D48'; ctx.lineWidth = 1.5;
          ctx.beginPath(); ctx.roundRect(w - ww - 14, 14, ww, 24, 8); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#BE123C'; ctx.textAlign = 'center';
          ctx.fillText(wLbl, w - ww / 2 - 14, 30);
        }

        ctx.fillStyle = 'rgba(134,209,158,0.28)';
        ctx.beginPath(); ctx.moveTo(0, gY);
        ctx.quadraticCurveTo(w * 0.28, gY - 56, w * 0.58, gY);
        ctx.quadraticCurveTo(w * 0.84, gY - 40, w, gY); ctx.closePath(); ctx.fill();

        const grass = ctx.createLinearGradient(0, gY, 0, h);
        grass.addColorStop(0, '#72C656'); grass.addColorStop(1, '#4A963C');
        ctx.fillStyle = grass; ctx.fillRect(0, gY, w, h - gY);

        ctx.font = 'bold 9px "JetBrains Mono", monospace'; ctx.fillStyle = '#FFFFFF'; ctx.textAlign = 'center';
        for (let d = 0; d <= 120; d += 20) {
          const px = sx(d); ctx.fillRect(px, gY, 1.5, 6); ctx.fillText(`${d}m`, px, gY + 19);
        }

        if (chState.m1.h0 > 0) {
          const pGrad = ctx.createLinearGradient(bx - 18, by, bx + 18, by);
          pGrad.addColorStop(0, '#334155'); pGrad.addColorStop(1, '#64748B');
          ctx.fillStyle = pGrad; ctx.fillRect(bx - 18, by + 6, 36, gY - by - 6);
          ctx.fillStyle = '#FFFFFF'; ctx.font = 'bold 9px "JetBrains Mono", monospace';
          ctx.fillText(`h₀=${chState.m1.h0}m`, bx, Math.min(gY - 8, by + 24));
        }

        if (!chState.m1.flying) {
          const pR = 46;
          ctx.save(); ctx.strokeStyle = 'rgba(37, 99, 235, 0.25)'; ctx.lineWidth = 1.2;
          ctx.beginPath(); ctx.arc(bx, by, pR, -78 * Math.PI / 180, -10 * Math.PI / 180); ctx.stroke();
          ctx.fillStyle = 'rgba(37, 99, 235, 0.14)'; ctx.beginPath(); ctx.moveTo(bx, by); ctx.arc(bx, by, pR, -rad, 0); ctx.closePath(); ctx.fill();
          ctx.strokeStyle = 'rgba(37, 99, 235, 0.5)'; ctx.lineWidth = 1.5;
          ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx + pR + 6, by); ctx.stroke(); ctx.restore();
        }

        chState.m1.oldTrails.forEach(tr => {
          ctx.strokeStyle = 'rgba(100,116,139,0.34)'; ctx.lineWidth = 1.6; ctx.setLineDash([4, 4]); ctx.beginPath();
          tr.forEach((p, i) => i ? ctx.lineTo(sx(p.x), gm.sy(p.y)) : ctx.moveTo(sx(p.x), gm.sy(p.y)));
          ctx.stroke(); ctx.setLineDash([]);
        });

        if (!chState.m1.flying) {
          const isAct = chState.drag.active && chState.drag.kind === 'm1-aim', isHov = chState.drag.hover === 'm1-aim';
          ctx.save(); ctx.strokeStyle = isAct ? '#EA580C' : '#2563EB'; ctx.lineWidth = isAct ? 3 : 2.3; ctx.setLineDash([6, 4]);
          ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(hx, hy); ctx.stroke(); ctx.setLineDash([]);
          const ah = 9;
          ctx.fillStyle = isAct ? '#EA580C' : '#2563EB';
          ctx.beginPath(); ctx.moveTo(hx, hy);
          ctx.lineTo(hx - Math.cos(rad - 0.42) * ah, hy + Math.sin(rad - 0.42) * ah);
          ctx.lineTo(hx - Math.cos(rad + 0.42) * ah, hy + Math.sin(rad + 0.42) * ah); ctx.closePath(); ctx.fill();
          ctx.beginPath(); ctx.arc(hx, hy, isAct ? 17 : isHov ? 15 : 13, 0, Math.PI * 2);
          ctx.fillStyle = isAct ? 'rgba(234,88,12,0.22)' : 'rgba(37,99,235,0.16)'; ctx.fill();
          ctx.strokeStyle = isAct ? '#EA580C' : '#2563EB'; ctx.lineWidth = 2; ctx.stroke();
          ctx.beginPath(); ctx.arc(hx, hy, 4, 0, Math.PI * 2); ctx.fillStyle = isAct ? '#EA580C' : '#2563EB'; ctx.fill();

          const lbl = `α=${chState.m1.ang}° • v₀=${chState.m1.v0.toFixed(1)} m/s`;
          ctx.font = 'bold 10px "JetBrains Mono", monospace';
          const tw = ctx.measureText(lbl).width + 14;
          const lx = Math.max(8, Math.min(w - tw - 8, hx + 16)), ly = Math.max(10, Math.min(gY - 34, hy - 22));
          ctx.fillStyle = 'rgba(255,255,255,0.95)'; ctx.strokeStyle = isAct ? '#EA580C' : '#93C5FD'; ctx.lineWidth = 1.4;
          ctx.beginPath(); ctx.roundRect(lx, ly, tw, 20, 6); ctx.fill(); ctx.stroke();
          ctx.fillStyle = isAct ? '#C2410C' : '#1D4ED8'; ctx.textAlign = 'left'; ctx.fillText(lbl, lx + 7, ly + 13.5);
          ctx.restore();
        }

        ctx.save(); ctx.translate(bx, by); ctx.rotate(-rad);
        const brlGrad = ctx.createLinearGradient(0, -8, 0, 8);
        brlGrad.addColorStop(0, '#475569'); brlGrad.addColorStop(0.5, '#1E293B'); brlGrad.addColorStop(1, '#0F172A');
        ctx.fillStyle = brlGrad; ctx.beginPath(); ctx.roundRect(-6, -7, 38, 14, 4); ctx.fill();
        ctx.fillStyle = '#0F172A'; ctx.fillRect(30, -8.5, 4, 17); ctx.restore();

        ctx.fillStyle = '#2563EB'; ctx.beginPath(); ctx.arc(bx, by, 10, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = '#1E293B'; ctx.beginPath(); ctx.arc(bx - 5, by + 7, 4.5, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(bx + 5, by + 7, 4.5, 0, Math.PI * 2); ctx.fill();

        const tx = sx(chState.m1.target);
        ctx.fillStyle = '#DC2626'; ctx.fillRect(tx - 17, gY - 9, 34, 9);
        ctx.fillStyle = '#FFFFFF'; ctx.fillRect(tx - 10, gY - 9, 20, 9);
        ctx.fillStyle = '#DC2626'; ctx.fillRect(tx - 4, gY - 9, 8, 9);
        ctx.strokeStyle = '#991B1B'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(tx, gY - 9); ctx.lineTo(tx, gY - 36); ctx.stroke();
        ctx.fillStyle = '#DC2626'; ctx.beginPath(); ctx.moveTo(tx, gY - 36); ctx.lineTo(tx + 18, gY - 30); ctx.lineTo(tx, gY - 24); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#991B1B'; ctx.font = 'bold 10px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText(`🎯 ${chState.m1.target}m`, tx, gY - 42);

        if (chState.m1.trail.length > 1) {
          ctx.strokeStyle = '#EA580C'; ctx.lineWidth = 2.6; ctx.beginPath();
          chState.m1.trail.forEach((p, i) => i ? ctx.lineTo(sx(p.x), gm.sy(p.y)) : ctx.moveTo(sx(p.x), gm.sy(p.y)));
          ctx.stroke();
          const last = chState.m1.trail[chState.m1.trail.length - 1];
          ctx.fillStyle = '#DC2626'; ctx.beginPath(); ctx.arc(sx(last.x), gm.sy(last.y), 5.5, 0, Math.PI * 2); ctx.fill();
        }
        if (chState.m1.boom > 0.05) {
          const lx = sx(chState.m1.curX);
          ctx.strokeStyle = `rgba(245, 158, 11, ${chState.m1.boom})`; ctx.lineWidth = 3.2;
          ctx.beginPath(); ctx.arc(lx, gY - 4, (1 - chState.m1.boom) * 36 + 6, 0, Math.PI * 2); ctx.stroke();
        }
      } else if (m === 2) {
        ctx.fillStyle = '#F6FAFF'; ctx.fillRect(0, 0, w, h);
        const cx = w * 0.42, ph = ch2CalcPH();
        const bTop = 18, bH = 142, bLeft = cx - 10, bW = 20, standX = cx - 56;
        ctx.fillStyle = '#64748B'; ctx.fillRect(standX - 18, h - 22, 138, 10);
        ctx.fillStyle = '#475569'; ctx.fillRect(standX, 14, 7, h - 36);
        ctx.fillStyle = '#334155'; ctx.fillRect(standX + 4, bTop + 44, bLeft - standX - 4, 8);
        ctx.fillRect(standX + 4, bTop + 104, bLeft - standX - 4, 8);

        ctx.fillStyle = 'rgba(14,165,233,0.30)';
        const liqY = bTop + 8 + (chState.m2.Vb / 50) * (bH - 16);
        ctx.fillRect(bLeft + 2, liqY, bW - 4, bTop + bH - liqY);
        ctx.strokeStyle = '#0284C7'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(bLeft + 2, liqY); ctx.quadraticCurveTo(cx, liqY + 3.5, bLeft + bW - 2, liqY); ctx.stroke();

        ctx.strokeStyle = '#334155'; ctx.lineWidth = 2; ctx.strokeRect(bLeft, bTop, bW, bH);
        ctx.font = '8px "JetBrains Mono", monospace'; ctx.fillStyle = '#475569'; ctx.textAlign = 'left';
        for (let ml = 0; ml <= 50; ml += 10) {
          const ty = bTop + 8 + (ml / 50) * (bH - 16);
          ctx.beginPath(); ctx.moveTo(bLeft, ty); ctx.lineTo(bLeft + 6, ty); ctx.stroke();
          ctx.fillText(String(ml), bLeft + bW + 4, ty + 3);
        }
        ctx.font = 'bold 9px "JetBrains Mono", monospace'; ctx.fillStyle = '#0369A1';
        ctx.fillText('NaOH 0.10M', bLeft + bW + 22, bTop + 16);

        const valveY = bTop + bH + 14, tipBotY = valveY + 26;
        ctx.strokeStyle = '#334155'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(cx - 5, bTop + bH); ctx.lineTo(cx - 4, valveY);
        ctx.moveTo(cx + 5, bTop + bH); ctx.lineTo(cx + 4, valveY);
        ctx.moveTo(cx - 3.5, valveY + 6); ctx.lineTo(cx, tipBotY); ctx.lineTo(cx + 3.5, valveY + 6); ctx.stroke();

        const tapOpen = chState.m2.tapOpen, hovTap = chState.drag.hover === 'm2-tap', hovTip = chState.drag.hover === 'm2-tip';
        const tapLbl = tapOpen ? '🔓 Khóa: MỞ' : '🔒 Khóa: ĐÓNG';
        ctx.font = 'bold 9.5px "JetBrains Mono", monospace';
        const ttw = ctx.measureText(tapLbl).width + 12, tlx = cx + 26, tly = valveY - 10;
        chState.m2.tapBox = { x: cx - 22, y: valveY - 12, w: (tlx + ttw) - (cx - 22), h: 24 };
        chState.m2.tipBox = { x: cx - 10, y: valveY + 18, w: 20, h: 22 };

        if (tapOpen || hovTap) {
          ctx.save(); ctx.beginPath(); ctx.arc(cx, valveY, hovTap ? 21 : 18, 0, Math.PI * 2);
          ctx.fillStyle = tapOpen ? 'rgba(16,185,129,0.20)' : 'rgba(37,99,235,0.14)'; ctx.fill();
          ctx.strokeStyle = tapOpen ? '#059669' : '#2563EB'; ctx.lineWidth = 1.6; ctx.stroke(); ctx.restore();
        }
        ctx.fillStyle = '#E2E8F0'; ctx.strokeStyle = '#334155'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.roundRect(cx - 9, valveY - 6, 18, 12, 3); ctx.fill(); ctx.stroke();
        ctx.save(); ctx.translate(cx, valveY); if (tapOpen) ctx.rotate(Math.PI / 2);
        ctx.fillStyle = tapOpen ? '#059669' : '#E11D48'; ctx.beginPath(); ctx.roundRect(-18, -3.5, 36, 7, 3.5); ctx.fill(); ctx.restore();

        ctx.fillStyle = tapOpen ? '#D1FAE5' : '#FFE4E6'; ctx.strokeStyle = tapOpen ? '#059669' : '#E11D48'; ctx.lineWidth = hovTap ? 2 : 1.3;
        ctx.beginPath(); ctx.roundRect(tlx, tly, ttw, 20, 6); ctx.fill(); ctx.stroke();
        ctx.fillStyle = tapOpen ? '#047857' : '#BE123C'; ctx.textAlign = 'left'; ctx.fillText(tapLbl, tlx + 6, tly + 13.5);

        if (hovTip) {
          ctx.fillStyle = '#E0F2FE'; ctx.strokeStyle = '#0284C7'; ctx.lineWidth = 1.2;
          ctx.beginPath(); ctx.roundRect(cx + 12, tipBotY - 14, 54, 17, 5); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#0369A1'; ctx.font = 'bold 9px "JetBrains Mono", monospace'; ctx.fillText('+1 giọt', cx + 18, tipBotY - 2.5);
        }

        chState.m2.drops.forEach(d => {
          const dy = tipBotY + 2 + d.y * 102;
          ctx.fillStyle = '#0284C7'; ctx.beginPath(); ctx.arc(cx, dy, 3.4, 0, Math.PI * 2); ctx.fill();
        });

        const fTop = 216, fBot = h - 42;
        ctx.fillStyle = '#CBD5E1'; ctx.strokeStyle = '#64748B'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.roundRect(cx - 72, fBot, 144, 16, 4); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#10B981'; ctx.beginPath(); ctx.arc(cx - 56, fBot + 8, 3, 0, Math.PI * 2); ctx.fill();

        const fPath = () => {
          ctx.beginPath(); ctx.moveTo(cx - 20, fTop); ctx.lineTo(cx - 20, fTop + 30);
          ctx.lineTo(cx - 66, fBot - 8); ctx.quadraticCurveTo(cx - 70, fBot, cx - 56, fBot);
          ctx.lineTo(cx + 56, fBot); ctx.quadraticCurveTo(cx + 70, fBot, cx + 66, fBot - 8);
          ctx.lineTo(cx + 20, fTop + 30); ctx.lineTo(cx + 20, fTop);
        };
        ctx.save(); fPath(); ctx.closePath(); ctx.clip();
        const fillY = fBot - (fBot - fTop - 38) * Math.min(0.82, 0.36 + (chState.m2.Vb / 50) * 0.42);
        const col = ph < 8.0 ? 'rgba(219, 234, 254, 0.60)' : ph < 8.55 ? 'rgba(249, 168, 212, 0.56)' : ph < 9.3 ? 'rgba(244, 114, 182, 0.68)' : 'rgba(219, 39, 119, 0.88)';
        ctx.fillStyle = col; ctx.fillRect(cx - 80, fillY, 160, fBot - fillY + 10);
        if (chState.m2.flash > 0.05 && ph < 8.5) {
          ctx.fillStyle = `rgba(236,72,153,${chState.m2.flash * 0.55})`;
          ctx.beginPath(); ctx.arc(cx, fillY + 12, 20, 0, Math.PI * 2); ctx.fill();
        }
        const bw = 12 + Math.abs(Math.cos(chState.m2.stir)) * 14;
        ctx.fillStyle = '#FFFFFF'; ctx.fillRect(cx - bw / 2, fBot - 9, bw, 5);
        ctx.restore();
        fPath(); ctx.strokeStyle = '#334155'; ctx.lineWidth = 2.4; ctx.stroke();

        const mx = Math.min(w - 108, cx + 96);
        ctx.strokeStyle = '#475569'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(cx + 12, fTop + 4); ctx.lineTo(cx + 26, fBot - 44); ctx.stroke();
        ctx.strokeStyle = '#334155'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(cx + 12, fTop + 4); ctx.bezierCurveTo(cx + 20, fTop - 22, mx + 20, 195, mx + 36, 224); ctx.stroke();

        ctx.fillStyle = '#1E293B'; ctx.beginPath(); ctx.roundRect(mx, 224, 96, 86, 8); ctx.fill();
        ctx.fillStyle = '#0F172A'; ctx.beginPath(); ctx.roundRect(mx + 8, 246, 80, 40, 5); ctx.fill();
        ctx.fillStyle = '#94A3B8'; ctx.font = 'bold 9px monospace'; ctx.textAlign = 'center'; ctx.fillText('MÁY ĐO pH', mx + 48, 238);
        ctx.fillStyle = ph < 6.8 ? '#FB7185' : ph < 8.3 ? '#34D399' : '#F472B6';
        ctx.font = 'bold 19px "JetBrains Mono", monospace'; ctx.fillText(ph.toFixed(2), mx + 48, 273);
        ctx.fillStyle = '#CBD5E1'; ctx.font = 'bold 9px monospace'; ctx.fillText(`V = ${chState.m2.Vb.toFixed(2)} mL`, mx + 48, 300);
      } else if (m === 3) {
        ctx.fillStyle = '#F7FBFF'; ctx.fillRect(0, 0, w, h);
        const sx = w * 0.23, eqY = h * 0.50;
        const yOff = Math.sin(chState.m3.t * chState.m3.w) * Math.min(h * 0.28, chState.m3.amp * 42);
        const by = eqY + yOff;

        ctx.fillStyle = '#334155'; ctx.fillRect(sx - 44, 24, 88, 12);
        ctx.strokeStyle = '#64748B'; ctx.lineWidth = 1.4;
        for (let ix = sx - 38; ix <= sx + 38; ix += 10) {
          ctx.beginPath(); ctx.moveTo(ix, 24); ctx.lineTo(ix + 6, 15); ctx.stroke();
        }
        ctx.save(); ctx.strokeStyle = '#CBD5E1'; ctx.setLineDash([4, 4]); ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(sx - 48, eqY); ctx.lineTo(sx + 48, eqY); ctx.stroke(); ctx.restore();

        const sTop = 36, sBot = by - 22;
        ctx.strokeStyle = '#1D4ED8'; ctx.lineWidth = 2.6; ctx.lineJoin = 'round';
        ctx.beginPath(); ctx.moveTo(sx, sTop);
        const coils = 9, segs = 90;
        for (let i = 0; i <= segs; i++) {
          const u = i / segs;
          ctx.lineTo(sx + Math.sin(u * Math.PI * 2 * coils) * 14, sTop + 10 + u * Math.max(24, sBot - sTop - 20));
        }
        ctx.lineTo(sx, sBot); ctx.stroke();

        const hot = chState.m3.amp > 1.35;
        if (hot) { ctx.fillStyle = 'rgba(225,29,72,0.16)'; ctx.beginPath(); ctx.arc(sx, by, 30, 0, Math.PI * 2); ctx.fill(); }
        const mGrad = ctx.createLinearGradient(sx - 22, by - 22, sx + 22, by + 22);
        mGrad.addColorStop(0, hot ? '#FB7185' : '#3B82F6'); mGrad.addColorStop(1, hot ? '#BE123C' : '#1D4ED8');
        ctx.fillStyle = mGrad; ctx.strokeStyle = '#0F172A'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.roundRect(sx - 22, by - 22, 44, 44, 10); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#FFFFFF'; ctx.font = 'bold 12px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText('m', sx, by + 4);

        const gx = w * 0.43, gw = w * 0.52, wTop = 32, wH = 152, wMid = wTop + wH / 2;
        ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 1.3;
        ctx.beginPath(); ctx.roundRect(gx, wTop, gw, wH, 8); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = '#E2E8F0'; ctx.beginPath(); ctx.moveTo(gx, wMid); ctx.lineTo(gx + gw, wMid); ctx.stroke();
        ctx.fillStyle = '#475569'; ctx.font = 'bold 9.5px "JetBrains Mono", monospace'; ctx.textAlign = 'left';
        ctx.fillText('Dao động x(t)', gx + 8, wTop + 14);
        if (chState.m3.hist.length > 1) {
          ctx.strokeStyle = hot ? '#E11D48' : '#2563EB'; ctx.lineWidth = 2.1; ctx.beginPath();
          chState.m3.hist.forEach((yVal, i) => {
            const px = gx + 6 + (i / Math.max(1, chState.m3.hist.length - 1)) * (gw - 12);
            i ? ctx.lineTo(px, wMid + yVal * 0.55) : ctx.moveTo(px, wMid + yVal * 0.55);
          });
          ctx.stroke();
        }

        const bTop = 212, bH = 150;
        chState.m3.curveBox = { x: gx, y: bTop, w: gw, h: bH };
        ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 1.3;
        ctx.beginPath(); ctx.roundRect(gx, bTop, gw, bH, 8); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#475569'; ctx.font = 'bold 9.5px "JetBrains Mono", monospace'; ctx.textAlign = 'left';
        ctx.fillText('Kéo trên vùng này để quét ω (1.2 → 6.0)', gx + 8, bTop + 15);

        const wToPx = wv => gx + 10 + ((wv - 1.2) / 4.8) * (gw - 20);
        const curX = wToPx(chState.m3.w), pkX = wToPx(chState.m3.peakW);
        const maxBarH = bH - 52, ampScale = maxBarH / 2.2;
        const pkBarH = Math.min(maxBarH, chState.m3.peakAmp * ampScale);
        ctx.save(); ctx.strokeStyle = '#059669'; ctx.setLineDash([4, 3]); ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(pkX, bTop + bH - 22 - pkBarH); ctx.lineTo(pkX, bTop + bH - 22); ctx.stroke(); ctx.restore();
        ctx.strokeStyle = '#94A3B8'; ctx.beginPath(); ctx.moveTo(gx + 10, bTop + bH - 22); ctx.lineTo(gx + gw - 10, bTop + bH - 22); ctx.stroke();
        const curBarH = Math.min(maxBarH, chState.m3.amp * ampScale);
        ctx.fillStyle = hot ? '#E11D48' : '#2563EB';
        ctx.beginPath(); ctx.roundRect(curX - 6, bTop + bH - 22 - curBarH, 12, curBarH, 4); ctx.fill();
        ctx.fillStyle = '#0F172A'; ctx.font = 'bold 9px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText(`Đỉnh đã dò: ${chState.m3.peakAmp.toFixed(2)}m`, gx + gw / 2, bTop + bH - 7);
        for (let wTick = 2; wTick <= 6; wTick++) { ctx.fillStyle = '#64748B'; ctx.fillText(String(wTick), wToPx(wTick), bTop + bH - 26); }

        ctx.fillStyle = '#0F172A'; ctx.font = 'bold 11px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText(`ω = ${chState.m3.w.toFixed(2)} rad/s • Biên độ A = ${chState.m3.amp.toFixed(2)} m`, w / 2, h - 14);
      } else if (m === 4) {
        ctx.fillStyle = '#F7FBFF'; ctx.fillRect(0, 0, w, h);
        const R = chState.m4.R, E = chState.m4.E, r = chState.m4.secretR;
        const I = E / (R + r), U = I * R, P = I * U, Pmax = (E * E) / (4 * r);
        const xL = Math.max(54, w * 0.13), xR = w - xL, yT = 72, yB = h - 108, midX = w / 2;

        ctx.strokeStyle = '#334155'; ctx.lineWidth = 3; ctx.lineJoin = 'round';
        ctx.strokeRect(xL, yT, xR - xL, yB - yT);

        const step = 34, speed = (chState.m4.phase * Math.max(0.5, I) * 0.9) % step;
        ctx.fillStyle = '#EA580C';
        for (let px = xL + speed; px < xR - 8; px += step) {
          if (Math.abs(px - midX) < 58) continue;
          ctx.beginPath(); ctx.arc(px, yT, 3.8, 0, Math.PI * 2); ctx.fill();
        }
        for (let py = yT + speed; py < yB - 8; py += step) { ctx.beginPath(); ctx.arc(xR, py, 3.8, 0, Math.PI * 2); ctx.fill(); }

        ctx.fillStyle = '#EFF6FF'; ctx.strokeStyle = '#2563EB'; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.roundRect(midX - 58, yT - 18, 116, 36, 6); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#1D4ED8'; ctx.font = 'bold 12px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText(`R = ${R.toFixed(1)} Ω`, midX, yT + 4);
        ctx.strokeStyle = '#2563EB'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(midX - 28, yT - 30); ctx.lineTo(midX + 28, yT - 30); ctx.moveTo(midX, yT - 30); ctx.lineTo(midX, yT - 18); ctx.stroke();

        const drawMeter = (cx, cy, label, val, col) => {
          ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = col; ctx.lineWidth = 2.6;
          ctx.beginPath(); ctx.arc(cx, cy, 26, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = col; ctx.font = 'bold 11px monospace'; ctx.textAlign = 'center'; ctx.fillText(label, cx, cy - 6);
          ctx.fillStyle = '#0F172A'; ctx.font = 'bold 10.5px "JetBrains Mono", monospace'; ctx.fillText(val, cx, cy + 10);
        };
        drawMeter(xL, (yT + yB) / 2, 'A', `${I.toFixed(2)}A`, '#059669');

        ctx.fillStyle = '#FEF2F2'; ctx.strokeStyle = '#E11D48'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(midX - 78, yB - 22, 156, 44, 8); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = '#DC2626'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(midX - 58, yB - 13); ctx.lineTo(midX - 58, yB + 13); ctx.stroke();
        ctx.strokeStyle = '#1E293B'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(midX - 48, yB - 8); ctx.lineTo(midX - 48, yB + 8); ctx.stroke();
        ctx.fillStyle = '#BE123C'; ctx.font = 'bold 11px "JetBrains Mono", monospace'; ctx.textAlign = 'left';
        ctx.fillText(`E = ${E.toFixed(1)} V`, midX - 36, yB - 2);
        ctx.fillStyle = '#991B1B'; ctx.fillText('r = ??? Ω', midX - 36, yB + 13);

        ctx.strokeStyle = '#D97706'; ctx.lineWidth = 2; ctx.setLineDash([4, 3]);
        ctx.beginPath(); ctx.moveTo(midX - 78, yB); ctx.lineTo(midX - 78, yB - 66); ctx.lineTo(midX - 26, yB - 66);
        ctx.moveTo(midX + 78, yB); ctx.lineTo(midX + 78, yB - 66); ctx.lineTo(midX + 26, yB - 66); ctx.stroke(); ctx.setLineDash([]);
        drawMeter(midX, yB - 66, 'V', `${U.toFixed(2)}V`, '#D97706');

        const barW = w - 96, barY = h - 42, pPct = Math.min(1, P / Math.max(10, Pmax)), isPeak = pPct >= 0.96;
        ctx.fillStyle = '#E2E8F0'; ctx.beginPath(); ctx.roundRect(48, barY, barW, 16, 8); ctx.fill();
        const pGrad = ctx.createLinearGradient(48, barY, 48 + barW * pPct, barY);
        pGrad.addColorStop(0, '#7C3AED'); pGrad.addColorStop(1, isPeak ? '#059669' : '#2563EB');
        ctx.fillStyle = pGrad; ctx.beginPath(); ctx.roundRect(48, barY, Math.max(12, barW * pPct), 16, 8); ctx.fill();
        ctx.fillStyle = '#0F172A'; ctx.font = 'bold 11px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText(`Công suất trên R: P = U·I = ${P.toFixed(2)} W${isPeak ? '  ★ GẦN ĐỈNH P_max!' : ''}`, midX, barY - 10);
      } else if (m === 5) {
        ctx.fillStyle = '#0F172A'; ctx.fillRect(0, 0, w, h);
        const s = chState.m5, gm = ch5GetGeom(w, h);
        const { pad, spanW, scrTop, scrH, baseY, amp, toPx } = gm;
        const iMm = (s.secretLam * 1e-3 * s.D) / s.a, cObj = ygWavelengthRGBObj(s.secretLam);

        for (let px = pad; px <= w - pad; px++) {
          const xm = ((px - pad) / spanW - 0.5) * 12.0;
          const I = Math.pow(Math.cos(Math.PI * xm / iMm), 2);
          ctx.fillStyle = `rgba(${cObj.r},${cObj.g},${cObj.b},${I})`; ctx.fillRect(px, scrTop, 1.5, scrH);
        }
        ctx.strokeStyle = '#475569'; ctx.lineWidth = 1.5; ctx.strokeRect(pad, scrTop, spanW, scrH);

        ctx.save(); ctx.strokeStyle = 'rgba(148,163,184,0.18)'; ctx.setLineDash([3, 3]); ctx.lineWidth = 1;
        [0.5, 1.0].forEach(lvl => { const gy = baseY - lvl * amp; ctx.beginPath(); ctx.moveTo(pad, gy); ctx.lineTo(w - pad, gy); ctx.stroke(); });
        const zeroPx = toPx(0); ctx.beginPath(); ctx.moveTo(zeroPx, scrTop); ctx.lineTo(zeroPx, baseY); ctx.stroke();
        ctx.setLineDash([]); ctx.restore();

        ctx.strokeStyle = `rgb(${cObj.r},${cObj.g},${cObj.b})`; ctx.lineWidth = 2.2; ctx.beginPath();
        for (let px = pad; px <= w - pad; px += 2) {
          const xm = ((px - pad) / spanW - 0.5) * 12.0;
          const py = baseY - Math.pow(Math.cos(Math.PI * xm / iMm), 2) * amp;
          px === pad ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
        }
        ctx.stroke();

        ctx.strokeStyle = '#64748B'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(pad, baseY); ctx.lineTo(w - pad, baseY); ctx.stroke();
        ctx.fillStyle = '#CBD5E1'; ctx.font = '9px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        for (let xm = -6; xm <= 6; xm += 0.5) {
          const px = toPx(xm), isInt = Math.abs(xm - Math.round(xm)) < 0.01, isMaj = isInt && Math.round(xm) % 2 === 0;
          ctx.beginPath(); ctx.moveTo(px, baseY); ctx.lineTo(px, baseY + (isMaj ? 8 : isInt ? 5 : 3)); ctx.stroke();
          if (isMaj) ctx.fillText(`${xm > 0 ? '+' : ''}${xm}mm`, px, baseY + 21);
        }

        const pPx = toPx(s.probeX), curI = Math.pow(Math.cos(Math.PI * s.probeX / iMm), 2), curIY = baseY - curI * amp;
        const isDrag = chState.drag.active && chState.drag.kind === 'm5-probe', isHov = chState.drag.hover === 'm5-probe';
        ctx.strokeStyle = isDrag ? '#FDE047' : '#FB7185'; ctx.lineWidth = isDrag ? 2.4 : 2; ctx.setLineDash([4, 3]);
        ctx.beginPath(); ctx.moveTo(pPx, scrTop - 10); ctx.lineTo(pPx, baseY); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = isDrag ? '#FDE047' : '#FB7185'; ctx.beginPath(); ctx.arc(pPx, curIY, isDrag ? 6.5 : 5, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 1.6; ctx.stroke();

        const lensY = scrTop + scrH / 2;
        ctx.save(); ctx.beginPath(); ctx.arc(pPx, lensY, isDrag ? 20 : isHov ? 18 : 15, 0, Math.PI * 2);
        ctx.fillStyle = isDrag ? 'rgba(253,224,71,0.22)' : 'rgba(251,113,133,0.20)'; ctx.fill();
        ctx.strokeStyle = isDrag ? '#FDE047' : '#FB7185'; ctx.lineWidth = 2.2; ctx.stroke();
        ctx.beginPath(); ctx.arc(pPx, lensY, 3, 0, Math.PI * 2); ctx.fillStyle = '#FFFFFF'; ctx.fill();
        ctx.fillStyle = '#FFFFFF'; ctx.font = 'bold 10px monospace'; ctx.textAlign = 'center';
        ctx.fillText('‹', pPx - 9, lensY + 3.5); ctx.fillText('›', pPx + 9, lensY + 3.5); ctx.restore();

        const pLbl = `x = ${s.probeX >= 0 ? '+' : ''}${s.probeX.toFixed(2)} mm • I = ${Math.round(curI * 100)}%`;
        ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
        const lw = ctx.measureText(pLbl).width + 16, bxPos = Math.max(8, Math.min(w - lw - 8, pPx - lw / 2));
        ctx.fillStyle = 'rgba(15,23,42,0.92)'; ctx.strokeStyle = isDrag ? '#FDE047' : '#FB7185'; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.roundRect(bxPos, 14, lw, 22, 6); ctx.fill(); ctx.stroke();
        ctx.fillStyle = isDrag ? '#FEF08A' : '#FECDD3'; ctx.textAlign = 'center'; ctx.fillText(pLbl, bxPos + lw / 2, 28.5);
      } else if (m === 6) {
        ctx.fillStyle = '#F6FAFF'; ctx.fillRect(0, 0, w, h);
        const mL = CE_METALS[chState.m6.left], mR = CE_METALS[chState.m6.right];
        const emf = Math.abs(mR.E0 - mL.E0), leftIsAn = mL.E0 <= mR.E0;
        const bW = Math.min(154, w * 0.31), bH = 160, bY = h - 196;
        const bLX = w * 0.25 - bW / 2, bRX = w * 0.75 - bW / 2;

        [[bLX, mL, leftIsAn], [bRX, mR, !leftIsAn]].forEach(([bx, mt, isAn]) => {
          ctx.fillStyle = `rgba(${mt.solRGB[0]},${mt.solRGB[1]},${mt.solRGB[2]},${Math.max(0.35, mt.solAlpha)})`;
          ctx.beginPath(); ctx.roundRect(bx + 3, bY + 26, bW - 6, bH - 28, [0, 0, 8, 8]); ctx.fill();
          ctx.fillStyle = 'rgba(255,255,255,0.45)'; ctx.fillRect(bx + 6, bY + 26, bW - 12, 4);
          ctx.strokeStyle = '#475569'; ctx.lineWidth = 2.4;
          ctx.beginPath(); ctx.moveTo(bx, bY); ctx.lineTo(bx, bY + bH - 8);
          ctx.quadraticCurveTo(bx, bY + bH, bx + 8, bY + bH); ctx.lineTo(bx + bW - 8, bY + bH);
          ctx.quadraticCurveTo(bx + bW, bY + bH, bx + bW, bY + bH - 8); ctx.lineTo(bx + bW, bY); ctx.stroke();
          const rx = bx + bW / 2;
          ctx.fillStyle = mt.rodCol; ctx.strokeStyle = mt.rodStroke; ctx.lineWidth = 1.6;
          ctx.beginPath(); ctx.roundRect(rx - 15, bY - 46, 30, bH + 22, 4); ctx.fill(); ctx.stroke();
          ctx.fillStyle = 'rgba(255,255,255,0.28)'; ctx.fillRect(rx - 11, bY - 44, 5, bH + 18);
          ctx.fillStyle = '#0F172A'; ctx.font = 'bold 12px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
          ctx.fillText(mt.sym, rx, bY - 22);
          ctx.fillStyle = '#334155'; ctx.font = 'bold 9.5px "JetBrains Mono", monospace';
          ctx.fillText(`${mt.salt} (${mt.E0 > 0 ? '+' : ''}${mt.E0.toFixed(2)}V)`, rx, bY + bH + 18);
          if (emf > 0.01) {
            ctx.fillStyle = isAn ? '#1D4ED8' : '#DC2626';
            ctx.fillText(isAn ? 'ANODE (−)' : 'CATHODE (+)', rx, bY + bH + 33);
          }
        });

        ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 20; ctx.lineJoin = 'round';
        ctx.beginPath(); ctx.moveTo(bLX + bW - 22, bY + 58); ctx.lineTo(bLX + bW - 22, bY - 22); ctx.lineTo(bRX + 22, bY - 22); ctx.lineTo(bRX + 22, bY + 58); ctx.stroke();
        ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 14;
        ctx.beginPath(); ctx.moveTo(bLX + bW - 22, bY + 58); ctx.lineTo(bLX + bW - 22, bY - 22); ctx.lineTo(bRX + 22, bY - 22); ctx.lineTo(bRX + 22, bY + 58); ctx.stroke();
        ctx.fillStyle = '#475569'; ctx.font = 'bold 9px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText('Cầu muối KNO₃', w / 2, bY - 19);

        const wY = 74;
        ctx.strokeStyle = '#0F766E'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(bLX + bW / 2, bY - 46); ctx.lineTo(bLX + bW / 2, wY); ctx.lineTo(bRX + bW / 2, wY); ctx.lineTo(bRX + bW / 2, bY - 46); ctx.stroke();
        if (emf > 0.01) {
          const dir = leftIsAn ? 1 : -1;
          for (let i = 0; i < 6; i++) {
            let f = ((i / 6) + dir * chState.m6.phase * 0.008) % 1; if (f < 0) f += 1;
            const ex = (bLX + bW / 2) + f * (bRX - bLX);
            if (Math.abs(ex - w / 2) < 42) continue;
            ctx.fillStyle = '#F59E0B'; ctx.beginPath(); ctx.arc(ex, wY, 4.5, 0, Math.PI * 2); ctx.fill();
          }
        }
        const matched = Math.abs(emf - chState.m6.targetE) <= 0.02;
        if (matched) { ctx.fillStyle = 'rgba(16,185,129,0.20)'; ctx.beginPath(); ctx.arc(w / 2, wY, 46, 0, Math.PI * 2); ctx.fill(); }
        ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = matched ? '#059669' : '#2563EB'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(w / 2, wY, 37, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = matched ? '#059669' : '#1D4ED8'; ctx.font = 'bold 14px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText(emf.toFixed(2) + 'V', w / 2, wY + 5);
        ctx.fillStyle = matched ? '#047857' : '#B45309'; ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
        ctx.fillText(matched ? `✅ ĐẠT MỤC TIÊU ${chState.m6.targetE.toFixed(2)} V!` : `Mục tiêu: ${chState.m6.targetE.toFixed(2)} V`, w / 2, 22);
      } else if (m === 7) {
        ctx.fillStyle = '#F7FBFF'; ctx.fillRect(0, 0, w, h);
        const gm = ch7GetGeom(w, h), { isWide, px, py, Lpx, bx, by } = gm;

        ctx.fillStyle = '#475569'; ctx.fillRect(px - 76, py - 14, 152, 14);
        ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 1.5;
        for (let ix = px - 68; ix <= px + 68; ix += 14) { ctx.beginPath(); ctx.moveTo(ix, py - 14); ctx.lineTo(ix + 7, py - 24); ctx.stroke(); }
        const arcR = Math.min(72, Lpx * 0.55);
        ctx.save(); ctx.strokeStyle = 'rgba(16,185,129,0.45)'; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.arc(px, py, arcR, Math.PI / 2 - 15 * Math.PI / 180, Math.PI / 2 + 15 * Math.PI / 180); ctx.stroke();
        ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 1.4; ctx.setLineDash([4, 4]);
        ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px, py + Lpx + 28); ctx.stroke(); ctx.setLineDash([]); ctx.restore();

        const gateY = py + Lpx, flash = chState.m7.gateFlash;
        ctx.strokeStyle = flash > 0.1 ? '#10B981' : '#EF4444'; ctx.lineWidth = flash > 0.1 ? 3.5 : 2; ctx.setLineDash([4, 3]);
        ctx.beginPath(); ctx.moveTo(px - 34, gateY); ctx.lineTo(px + 34, gateY); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = '#1E293B';
        ctx.beginPath(); ctx.roundRect(px - 42, gateY - 12, 12, 24, 3); ctx.fill();
        ctx.beginPath(); ctx.roundRect(px + 30, gateY - 12, 12, 24, 3); ctx.fill();
        ctx.fillStyle = flash > 0.1 ? '#34D399' : '#FB7185'; ctx.beginPath(); ctx.arc(px + 36, gateY - 6, 2.5, 0, Math.PI * 2); ctx.fill();

        chState.m7.trail.forEach((pt, idx) => {
          ctx.fillStyle = `rgba(37,99,235,${((idx + 1) / chState.m7.trail.length) * 0.25})`;
          ctx.beginPath(); ctx.arc(pt.x, pt.y, 10, 0, Math.PI * 2); ctx.fill();
        });

        ctx.strokeStyle = '#334155'; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(bx, by); ctx.stroke();
        ctx.fillStyle = '#0F172A'; ctx.beginPath(); ctx.arc(px, py, 5, 0, Math.PI * 2); ctx.fill();

        const bGrad = ctx.createRadialGradient(bx - 5, by - 5, 2, bx, by, 18);
        bGrad.addColorStop(0, '#93C5FD'); bGrad.addColorStop(0.6, '#2563EB'); bGrad.addColorStop(1, '#1E3A8A');
        ctx.fillStyle = bGrad; ctx.strokeStyle = '#0F172A'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.arc(bx, by, 17, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

        const degCur = Math.abs(chState.m7.theta * 180 / Math.PI);
        ctx.fillStyle = degCur > 18 ? '#BE123C' : '#047857'; ctx.font = 'bold 10px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText(`α = ${(chState.m7.theta * 180 / Math.PI).toFixed(1)}°${degCur > 18 ? ' (Hơi lớn!)' : ''}`, px, py + arcR + 18);
        ctx.fillStyle = '#475569'; ctx.fillText(`l = ${chState.m7.l.toFixed(1)} m`, px, gateY + 34);

        const ps = chState.m7.periods, tAvg = ps.length ? (ps.reduce((a, b) => a + b, 0) / ps.length).toFixed(3) + ' s' : '-- s';
        const tx = isWide ? w - 172 : 16, ty = isWide ? 52 : h - 78, tw = isWide ? 156 : w - 32, th = isWide ? 156 : 64;
        ctx.fillStyle = '#0F172A'; ctx.strokeStyle = '#334155'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(tx, ty, tw, th, 12); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#94A3B8'; ctx.font = 'bold 9.5px "JetBrains Mono", monospace'; ctx.textAlign = isWide ? 'center' : 'left';
        if (isWide) {
          ctx.fillText('⏱ CỔNG QUANG SỐ', tx + tw / 2, ty + 22);
          ctx.fillStyle = '#34D399'; ctx.font = 'bold 20px "JetBrains Mono", monospace'; ctx.fillText(tAvg, tx + tw / 2, ty + 58);
          ctx.fillStyle = '#CBD5E1'; ctx.font = '9.5px "JetBrains Mono", monospace'; ctx.fillText(`T trung bình (${ps.length} chu kì)`, tx + tw / 2, ty + 78);
          ctx.fillStyle = '#1E293B'; ctx.fillRect(tx + 12, ty + 94, tw - 24, 1);
          ctx.fillStyle = '#FCD34D'; ctx.font = 'bold 11px "JetBrains Mono", monospace'; ctx.fillText('g = 4π²·l / T²', tx + tw / 2, ty + 118);
          ctx.fillStyle = '#93C5FD'; ctx.font = '9px "JetBrains Mono", monospace'; ctx.fillText('Hành tinh: ???', tx + tw / 2, ty + 138);
        } else {
          ctx.fillText('⏱ CỔNG QUANG • T_tb', tx + 14, ty + 24);
          ctx.fillStyle = '#34D399'; ctx.font = 'bold 18px "JetBrains Mono", monospace'; ctx.fillText(tAvg, tx + 14, ty + 48);
          ctx.textAlign = 'right'; ctx.fillStyle = '#FCD34D'; ctx.font = 'bold 11px "JetBrains Mono", monospace';
          ctx.fillText(`${ps.length} chu kì • l=${chState.m7.l.toFixed(1)}m`, tx + tw - 14, ty + 38);
        }
      } else if (m === 8) {
        ctx.fillStyle = '#F7FBFF'; ctx.fillRect(0, 0, w, h);
        const gm = ch8GetGeom(w, h), { isWide, cx, cw, left, right, yTop, yBot, chH, pistY } = gm;
        const p = ch8CalcP(), T = chState.m8.T, tFrac = Math.max(0, Math.min(1, (T - 200) / 400));

        const thX = Math.max(16, left - 26), thBot = yBot - 10, thTop = yTop + 18;
        ctx.fillStyle = '#E2E8F0'; ctx.strokeStyle = '#475569'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.roundRect(thX - 5, thTop, 10, thBot - thTop, 5); ctx.fill(); ctx.stroke();
        const mercH = 14 + tFrac * (thBot - thTop - 20), tCol = tFrac < 0.35 ? '#0284C7' : tFrac < 0.7 ? '#D97706' : '#DC2626';
        ctx.fillStyle = tCol; ctx.fillRect(thX - 3, thBot - mercH, 6, mercH);
        ctx.beginPath(); ctx.arc(thX, thBot + 6, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = tCol; ctx.font = 'bold 9.5px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText(`${Math.round(T)}K`, thX, thTop - 8);

        ctx.fillStyle = `rgba(${Math.round(56 + tFrac * 185)},${Math.round(189 - tFrac * 95)},${Math.round(248 - tFrac * 180)},0.14)`;
        ctx.fillRect(left + 2, pistY, cw - 4, yBot - pistY);
        chState.m8.particles.forEach(pt => {
          ctx.fillStyle = tCol; ctx.beginPath();
          ctx.arc(left + 8 + pt.u * (cw - 16), pistY + 8 + pt.v * Math.max(12, yBot - pistY - 16), pt.r, 0, Math.PI * 2); ctx.fill();
        });

        ctx.strokeStyle = '#334155'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(left, yTop); ctx.lineTo(left, yBot); ctx.lineTo(right, yBot); ctx.lineTo(right, yTop); ctx.stroke();
        ctx.font = '9px "JetBrains Mono", monospace'; ctx.fillStyle = '#475569'; ctx.textAlign = 'right';
        for (let lv = 1; lv <= 5; lv++) {
          const ly = yBot - (0.20 + ((lv - 1.0) / 4.0) * 0.72) * chH;
          ctx.beginPath(); ctx.moveTo(left, ly); ctx.lineTo(left + 7, ly); ctx.stroke();
          ctx.fillText(`${lv}L`, left - 3, ly + 3);
        }

        const pGrad = ctx.createLinearGradient(left, pistY - 14, right, pistY);
        pGrad.addColorStop(0, '#64748B'); pGrad.addColorStop(0.5, '#CBD5E1'); pGrad.addColorStop(1, '#475569');
        ctx.fillStyle = pGrad; ctx.strokeStyle = '#1E293B'; ctx.lineWidth = 2;
        ctx.fillRect(left + 2, pistY - 12, cw - 4, 14); ctx.strokeRect(left + 2, pistY - 12, cw - 4, 14);
        ctx.fillStyle = '#475569'; ctx.fillRect(cx - 5, yTop - 16, 10, Math.max(10, pistY - 12 - (yTop - 16)));
        ctx.fillStyle = '#2563EB'; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.roundRect(cx - 32, yTop - 34, 64, 20, 8); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#FFFFFF'; ctx.font = 'bold 9.5px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText(`↕ ${chState.m8.V.toFixed(2)}L`, cx, yTop - 21);

        ctx.fillStyle = '#0F172A'; ctx.font = 'bold 10px "JetBrains Mono", monospace';
        ctx.fillText(`${chState.m8.species} • n = ??? mol`, cx, yBot + 20);

        const rx = right + (isWide ? 24 : 12), rw = w - rx - 14;
        const gCx = rx + rw / 2, gCy = isWide ? 104 : 112, gR = Math.min(54, rw * 0.44);
        ctx.strokeStyle = '#64748B'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(right, yBot - 22); ctx.lineTo(rx + 6, yBot - 22); ctx.lineTo(rx + 6, gCy + gR); ctx.stroke();

        ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#334155'; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.arc(gCx, gCy, gR, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        const maxP = 12, pAng = (Math.min(maxP, p) / maxP) * Math.PI * 1.4 - Math.PI * 1.2;
        ctx.strokeStyle = '#DC2626'; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.moveTo(gCx, gCy); ctx.lineTo(gCx + Math.cos(pAng) * (gR - 10), gCy + Math.sin(pAng) * (gR - 10)); ctx.stroke();
        ctx.fillStyle = '#1E293B'; ctx.beginPath(); ctx.arc(gCx, gCy, 4, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#B45309'; ctx.font = 'bold 10.5px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText(`${p.toFixed(2)} atm`, gCx, gCy + gR - 12);
        ctx.fillStyle = '#475569'; ctx.font = 'bold 9px monospace'; ctx.fillText('ÁP KẾ', gCx, gCy - gR * 0.36);

        if (rw >= 115) {
          const grTop = gCy + gR + 28, grH = yBot - grTop;
          if (grH >= 90) {
            ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 1.4;
            ctx.beginPath(); ctx.roundRect(rx, grTop, rw, grH, 8); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#334155'; ctx.font = 'bold 9.5px "JetBrains Mono", monospace'; ctx.textAlign = 'left';
            ctx.fillText('Đồ thị p–V (T hiện tại)', rx + 8, grTop + 14);
            const pX = V => rx + 18 + ((V - 1.0) / 4.0) * (rw - 28);
            const pY = pv => grTop + grH - 18 - Math.min(1, pv / maxP) * (grH - 42);
            ctx.strokeStyle = '#2563EB'; ctx.lineWidth = 1.8; ctx.beginPath();
            for (let V = 1.0; V <= 5.0; V += 0.1) {
              const py = pY((chState.m8.secretN * CH_R_GAS * T) / V);
              V === 1.0 ? ctx.moveTo(pX(V), py) : ctx.lineTo(pX(V), py);
            }
            ctx.stroke();
            chState.m8.logs.forEach(lg => { ctx.fillStyle = '#059669'; ctx.beginPath(); ctx.arc(pX(lg.V), pY(lg.p), 4, 0, Math.PI * 2); ctx.fill(); });
            ctx.fillStyle = '#E11D48'; ctx.beginPath(); ctx.arc(pX(chState.m8.V), pY(p), 5, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#64748B'; ctx.font = '8.5px monospace'; ctx.textAlign = 'center';
            ctx.fillText('1L', pX(1), grTop + grH - 5); ctx.fillText('5L', pX(5), grTop + grH - 5);
          }
        }
      } else if (m === 9) {
        ctx.fillStyle = '#F7FBFF'; ctx.fillRect(0, 0, w, h);
        const gm = ch9GetGeom(w, h), { isWide, ax, ay, gPad, gTop, gBot, gW, gH, ageToX, fracToY } = gm;
        const art = CH_ARTIFACTS[chState.m9.artifactIdx];
        const fTrue = Math.pow(2, -chState.m9.secretAge / CH_C14_HALF), hTrue = CH_C14_H0 * fTrue;

        ctx.fillStyle = '#FEF3C7'; ctx.fillRect(0, 0, w, 206);
        ctx.fillStyle = '#D97706'; ctx.fillRect(0, 198, w, 8);
        ctx.fillStyle = '#78350F'; ctx.beginPath(); ctx.roundRect(ax - 58, 162, 116, 36, [6, 6, 0, 0]); ctx.fill();
        ctx.fillStyle = '#FDE68A'; ctx.font = 'bold 9.5px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText(art.name, ax, 184);

        ctx.save(); ctx.translate(ax, ay + 12);
        ctx.fillStyle = art.col; ctx.strokeStyle = '#451A03'; ctx.lineWidth = 2;
        if (art.kind === 'drum') {
          ctx.beginPath(); ctx.roundRect(-36, -24, 72, 54, 10); ctx.fill(); ctx.stroke();
          ctx.fillStyle = art.acc; ctx.beginPath(); ctx.ellipse(0, -14, 34, 10, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        } else if (art.kind === 'vase') {
          ctx.beginPath(); ctx.moveTo(-14, -30); ctx.lineTo(14, -30); ctx.lineTo(12, -14);
          ctx.quadraticCurveTo(36, 4, 22, 32); ctx.lineTo(-22, 32); ctx.quadraticCurveTo(-36, 4, -12, -14); ctx.closePath(); ctx.fill(); ctx.stroke();
        } else if (art.kind === 'scroll') {
          ctx.beginPath(); ctx.roundRect(-34, -22, 68, 46, 6); ctx.fill(); ctx.stroke();
          ctx.fillStyle = art.acc; ctx.fillRect(-38, -26, 76, 9); ctx.fillRect(-38, 21, 76, 9);
        } else {
          ctx.beginPath(); ctx.roundRect(-28, -28, 56, 58, 12); ctx.fill(); ctx.stroke();
          ctx.fillStyle = art.acc; ctx.beginPath(); ctx.arc(0, -6, 12, 0, Math.PI * 2); ctx.fill();
        }
        const c14Count = Math.max(2, Math.round(fTrue * 16));
        for (let i = 0; i < 16; i++) {
          const ang = (i / 16) * Math.PI * 2 + chState.m9.scanProg * 4, rr = 14 + (i % 3) * 8;
          ctx.fillStyle = i < c14Count ? '#F59E0B' : 'rgba(51,65,85,0.45)';
          ctx.beginPath(); ctx.arc(Math.cos(ang) * rr, Math.sin(ang) * rr * 0.65, 3, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();

        const prX = chState.m9.probeX * w;
        ctx.strokeStyle = '#334155'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(prX, 58); ctx.bezierCurveTo(prX + 32, 34, w - 120, 26, w - 95, 58); ctx.stroke();
        ctx.fillStyle = chState.m9.scanning ? '#059669' : '#2563EB'; ctx.strokeStyle = '#0F172A'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(prX - 16, 42, 32, 38, 8); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#FFFFFF'; ctx.font = 'bold 8.5px monospace'; ctx.textAlign = 'center'; ctx.fillText('GM', prX, 64);
        if (chState.m9.scanning) {
          ctx.strokeStyle = 'rgba(16,185,129,0.55)'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(prX, 92, 12 + (chState.m9.scanProg * 36) % 24, 0, Math.PI * 2); ctx.stroke();
        }

        const bx = isWide ? w - 178 : w * 0.56, bw = isWide ? 160 : w * 0.41;
        ctx.fillStyle = '#0F172A'; ctx.strokeStyle = '#334155'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(bx, 34, bw, 138, 12); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#94A3B8'; ctx.font = 'bold 9.5px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText('MÁY ĐẾM ¹⁴C', bx + bw / 2, 54);
        ctx.fillStyle = chState.m9.scanned ? '#34D399' : '#FCD34D'; ctx.font = 'bold 17px "JetBrains Mono", monospace';
        ctx.fillText(chState.m9.scanned ? `${hTrue.toFixed(2)}` : chState.m9.scanning ? `${Math.round(chState.m9.scanProg * 100)}%` : 'READY', bx + bw / 2, 86);
        ctx.fillStyle = '#CBD5E1'; ctx.font = '9px "JetBrains Mono", monospace'; ctx.fillText('cpm/g (H₀ = 15.30)', bx + bw / 2, 104);
        ctx.fillStyle = chState.m9.scanned ? '#38BDF8' : '#64748B'; ctx.font = 'bold 12px "JetBrains Mono", monospace';
        ctx.fillText(chState.m9.scanned ? `N/N₀ = ${(fTrue * 100).toFixed(1)}%` : 'Kéo GM vào mẫu', bx + bw / 2, 134);
        if (chState.m9.scanning) {
          ctx.fillStyle = '#1E293B'; ctx.fillRect(bx + 14, 148, bw - 28, 7);
          ctx.fillStyle = '#10B981'; ctx.fillRect(bx + 14, 148, (bw - 28) * chState.m9.scanProg, 7);
        }

        ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.roundRect(gPad - 32, gTop - 20, gW + 46, gH + 48, 10); ctx.fill(); ctx.stroke();

        ctx.strokeStyle = '#E2E8F0'; ctx.lineWidth = 1;
        [0.25, 0.5, 0.75, 1.0].forEach(lv => {
          const ly = fracToY(lv); ctx.beginPath(); ctx.moveTo(gPad, ly); ctx.lineTo(gPad + gW, ly); ctx.stroke();
          ctx.fillStyle = '#64748B'; ctx.font = '8.5px monospace'; ctx.textAlign = 'right'; ctx.fillText(`${Math.round(lv * 100)}%`, gPad - 4, ly + 3);
        });
        [0, 5730, 11460, 17190, 22920].forEach((yr, idx) => {
          const lx = ageToX(yr); ctx.strokeStyle = '#E2E8F0'; ctx.beginPath(); ctx.moveTo(lx, gTop); ctx.lineTo(lx, gBot); ctx.stroke();
          ctx.fillStyle = '#64748B'; ctx.textAlign = 'center'; ctx.fillText(idx === 0 ? '0' : `${idx}T`, lx, gBot + 14);
        });

        ctx.strokeStyle = '#0D9488'; ctx.lineWidth = 2.6; ctx.beginPath();
        for (let yr = 0; yr <= 25000; yr += 400) {
          const px = ageToX(yr), py = fracToY(Math.pow(2, -yr / CH_C14_HALF));
          yr === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
        }
        ctx.stroke();

        if (chState.m9.scanned) {
          const myY = fracToY(fTrue);
          ctx.save(); ctx.strokeStyle = '#E11D48'; ctx.lineWidth = 2; ctx.setLineDash([5, 4]);
          ctx.beginPath(); ctx.moveTo(gPad, myY); ctx.lineTo(gPad + gW, myY); ctx.stroke(); ctx.restore();
          ctx.fillStyle = '#BE123C'; ctx.font = 'bold 9px monospace'; ctx.textAlign = 'right';
          ctx.fillText(`Đo được ${(fTrue * 100).toFixed(1)}%`, gPad + gW - 4, myY - 5);
        }

        const estX = ageToX(chState.m9.estAge), estY = fracToY(Math.pow(2, -chState.m9.estAge / CH_C14_HALF));
        ctx.save(); ctx.strokeStyle = '#7C3AED'; ctx.lineWidth = 2; ctx.setLineDash([4, 3]);
        ctx.beginPath(); ctx.moveTo(estX, gTop); ctx.lineTo(estX, gBot); ctx.stroke(); ctx.restore();
        ctx.fillStyle = '#7C3AED'; ctx.beginPath(); ctx.arc(estX, estY, 6, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 1.6; ctx.stroke();
        ctx.fillStyle = '#6D28D9'; ctx.font = 'bold 9.5px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText(`t ≈ ${chState.m9.estAge.toLocaleString('vi-VN')} năm`, Math.max(gPad + 48, Math.min(gPad + gW - 50, estX)), gTop - 5);
      } else if (m === 10) {
        ctx.fillStyle = '#0D1528'; ctx.fillRect(0, 0, w, h);
        const gm = ch10GetGeom(w, h), d = ch10Calc(), { pad, sTop, sH, sW, lamToX } = gm;

        const spGrad = ctx.createLinearGradient(pad, 0, pad + sW, 0);
        spGrad.addColorStop(0.00, '#581C87'); spGrad.addColorStop(0.38, '#7C3AED'); spGrad.addColorStop(0.46, '#3B82F6');
        spGrad.addColorStop(0.60, '#10B981'); spGrad.addColorStop(0.75, '#EAB308'); spGrad.addColorStop(1.00, '#EF4444');
        ctx.fillStyle = spGrad; ctx.beginPath(); ctx.roundRect(pad, sTop, sW, sH, 8); ctx.fill();
        ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 1.4; ctx.stroke();
        ctx.fillStyle = '#FFFFFF'; ctx.font = 'bold 9px "JetBrains Mono", monospace'; ctx.textAlign = 'left';
        ctx.fillText('180nm (UV)', pad + 6, sTop + 16);
        ctx.textAlign = 'center'; ctx.fillText('380nm', lamToX(380), sTop + 16);
        ctx.textAlign = 'right'; ctx.fillText('650nm (Đỏ)', pad + sW - 6, sTop + 16);

        const lx = lamToX(chState.m10.lam);
        ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#0F172A'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(lx - 5, sTop - 4, 10, sH + 8, 4); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#E0E7FF'; ctx.font = 'bold 10.5px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText(`λ = ${chState.m10.lam} nm • ε = ${d.eps.toFixed(2)} eV`, Math.max(88, Math.min(w - 88, lx)), sTop + sH + 17);

        const tLeft = pad + 26, tRight = w >= 510 ? w * 0.62 : w - pad - 24;
        const tTop = 86, tH = 148, tBot = tTop + tH, tMid = tTop + tH / 2, kX = tLeft + 34, aX = tRight - 32;
        ctx.fillStyle = 'rgba(30,41,59,0.58)'; ctx.strokeStyle = '#64748B'; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.roundRect(tLeft, tTop, tRight - tLeft, tH, 68); ctx.fill(); ctx.stroke();

        const colObj = chState.m10.lam < 390 ? { r: 167, g: 139, b: 250 } : ygWavelengthRGBObj(chState.m10.lam);
        ctx.save(); ctx.strokeStyle = `rgba(${colObj.r},${colObj.g},${colObj.b},0.65)`; ctx.lineWidth = 22;
        ctx.beginPath(); ctx.moveTo(kX + 76, tTop - 16); ctx.lineTo(kX + 4, tMid); ctx.stroke(); ctx.restore();
        chState.m10.photons.forEach(ph => {
          ctx.fillStyle = `rgb(${colObj.r},${colObj.g},${colObj.b})`; ctx.beginPath();
          ctx.arc((kX + 76) * (1 - ph.f) + (kX + 4) * ph.f, (tTop - 16) * (1 - ph.f) + tMid * ph.f, 3.8, 0, Math.PI * 2); ctx.fill();
        });

        ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 7; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.arc(kX + 18, tMid, 36, Math.PI * 0.68, Math.PI * 1.32); ctx.stroke();
        ctx.fillStyle = '#FCD34D'; ctx.font = 'bold 11px monospace'; ctx.textAlign = 'center'; ctx.fillText('K (?)', kX - 2, tBot - 16);
        ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(aX, tTop + 34); ctx.lineTo(aX, tBot - 34); ctx.stroke();
        ctx.fillStyle = '#93C5FD'; ctx.fillText('A', aX, tBot - 16);

        if (d.hasPE) {
          chState.m10.particles.forEach(pt => {
            const ex = kX + 6 + pt.x * (aX - kX - 10), ey = tMid + pt.yOff;
            ctx.fillStyle = '#38BDF8'; ctx.beginPath(); ctx.arc(ex, ey, 3.6, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = 'rgba(56,189,248,0.28)'; ctx.beginPath(); ctx.arc(ex, ey, 7, 0, Math.PI * 2); ctx.fill();
          });
        } else {
          ctx.fillStyle = '#FDA4AF'; ctx.font = 'bold 11px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
          ctx.fillText('ε < A • Chưa bứt được e⁻!', (kX + aX) / 2, tMid + 4);
        }

        const bTop = 262, bH = h - bTop - 16, mW = w >= 510 ? (w * 0.62 - pad) : w - pad * 2;
        ctx.fillStyle = '#1E293B'; ctx.strokeStyle = '#475569'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.roundRect(pad, bTop, mW, bH, 12); ctx.fill(); ctx.stroke();
        ctx.textAlign = 'center'; ctx.fillStyle = '#94A3B8'; ctx.font = 'bold 9.5px monospace';
        ctx.fillText('AMPE KẾ (I)', pad + mW * 0.27, bTop + 26);
        ctx.fillText('ĐIỆN ÁP U_AK', pad + mW * 0.73, bTop + 26);
        ctx.fillStyle = d.I > 0.01 ? '#FBBF24' : '#38BDF8'; ctx.font = 'bold 21px "JetBrains Mono", monospace';
        ctx.fillText(`${d.I.toFixed(2)} mA`, pad + mW * 0.27, bTop + 62);
        ctx.fillStyle = chState.m10.uAK < 0 ? '#FB7185' : '#34D399';
        ctx.fillText(`${chState.m10.uAK >= 0 ? '+' : ''}${chState.m10.uAK.toFixed(2)} V`, pad + mW * 0.73, bTop + 62);
        ctx.fillStyle = '#CBD5E1'; ctx.font = '9.5px "JetBrains Mono", monospace';
        ctx.fillText(d.hasPE && d.I <= 0.01 ? '★ Vừa triệt tiêu dòng ⇒ Uₕ ≈ |U_AK|' : 'Hạ U_AK âm đến khi I = 0.00 mA', pad + mW / 2, bTop + bH - 18);

        if (w >= 510) {
          const gX = w * 0.65, gY = 86, gW = w - gX - 18, gH = h - gY - 16;
          ctx.fillStyle = '#0B1220'; ctx.strokeStyle = '#475569'; ctx.lineWidth = 1.6;
          ctx.beginPath(); ctx.roundRect(gX, gY, gW, gH, 12); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#E2E8F0'; ctx.font = 'bold 10px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
          ctx.fillText('Đồ thị Uₕ(f) đã ghi', gX + gW / 2, gY + 20);
          const ox = gX + 30, oy = gY + gH - 30, pw = gW - 44, ph = gH - 64;
          ctx.strokeStyle = '#64748B'; ctx.lineWidth = 1.4;
          ctx.beginPath(); ctx.moveTo(ox, oy - ph); ctx.lineTo(ox, oy); ctx.lineTo(ox + pw, oy); ctx.stroke();
          chState.m10.logs.forEach(lg => {
            ctx.fillStyle = '#34D399'; ctx.beginPath();
            ctx.arc(ox + ((lg.f14 - 4) / 14) * pw, oy - Math.max(0, Math.min(1, lg.UhAbs / 5.5)) * ph, 4.5, 0, Math.PI * 2); ctx.fill();
          });
          ctx.fillStyle = '#94A3B8'; ctx.font = '8.5px monospace';
          ctx.fillText('f (×10¹⁴Hz)', ox + pw / 2, oy + 18);
          ctx.fillText(`(${chState.m10.logs.length} điểm)`, gX + gW / 2, gY + 36);
        }
      }

      if (chState.confetti.length) {
        chState.confetti.forEach(p => {
          ctx.save(); ctx.translate(p.x * w, p.y * h); ctx.rotate(p.rot);
          ctx.fillStyle = p.col; ctx.globalAlpha = Math.max(0, p.life);
          ctx.fillRect(-4, -2.5, 8, 5); ctx.restore();
        });
      }
      ctx.restore();
    }

    function stepChallenges(dt) {
      let needDraw = false;

      if (chState.sprint.active) {
        chState.sprint.timeLeft -= dt;
        chSprintSyncUI();
        if (chState.sprint.timeLeft <= 0) {
          chState.sprint.timeLeft = 0;
          chSprintSyncUI();
          chFinishSprint(false);
        }
      }

      if (chState.confetti.length) {
        chState.confetti.forEach(p => { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 1.4 * dt; p.rot += dt * 6; p.life -= dt * 0.7; });
        chState.confetti = chState.confetti.filter(p => p.life > 0);
        needDraw = true;
      }

      if (chState.mission === 1) {
        const m = chState.m1;
        if (m.flying) {
          m.t += dt * 1.45;
          const rad = m.ang * Math.PI / 180, g = 9.81;
          const ax = m.wind || 0;
          if (m.t >= m.T) {
            m.t = m.T; m.flying = false; m.boom = 1.0;
            m.curX = Math.max(0, m.v0 * Math.cos(rad) * m.T + 0.5 * ax * m.T * m.T); m.curY = 0; m.trail.push({ x: m.curX, y: 0 });
            const err = Math.abs(m.curX - m.target);
            const st = err < (chState.hardMode ? 1.8 : 1.5) ? 3 : err < 4.5 ? 2 : err < 8.5 ? 1 : 0;
            chAward(1, st, `Tầm bắn thực tế: <strong>${m.curX.toFixed(1)} m</strong> (Mục tiêu: ${m.target} m, lệch ${err.toFixed(1)} m${ax ? `, gió ${ax > 0 ? '+' : ''}${ax} m/s²` : ''}) → <strong>${st} ★</strong>`);
          } else {
            m.curX = Math.max(0, m.v0 * Math.cos(rad) * m.t + 0.5 * ax * m.t * m.t);
            m.curY = Math.max(0, m.h0 + m.v0 * Math.sin(rad) * m.t - 0.5 * g * m.t * m.t);
            m.trail.push({ x: m.curX, y: m.curY });
          }
          needDraw = true;
        } else if (m.boom > 0) { m.boom = Math.max(0, m.boom - dt * 1.8); needDraw = true; }
      } else if (chState.mission === 2) {
        chState.m2.stir = (chState.m2.stir + dt * 9) % (Math.PI * 2);
        if (chState.m2.tapOpen) {
          chState.m2.tapTimer += dt;
          if (chState.m2.tapTimer >= 0.28) { chState.m2.tapTimer = 0; ch2Drop(0.20); }
        }
        if (chState.m2.flash > 0) chState.m2.flash = Math.max(0, chState.m2.flash - dt * 2.0);
        chState.m2.drops.forEach(d => { d.y += dt * 3.0; });
        chState.m2.drops = chState.m2.drops.filter(d => d.y <= 1.0);
        needDraw = true;
      } else if (chState.mission === 3) {
        chState.m3.t += dt;
        const yOff = Math.sin(chState.m3.t * chState.m3.w) * Math.min(115, chState.m3.amp * 46);
        chState.m3.hist.push(yOff); if (chState.m3.hist.length > 140) chState.m3.hist.shift();
        needDraw = true;
      } else if (chState.mission === 4) {
        chState.m4.phase = (chState.m4.phase + dt * 36) % 1000; needDraw = true;
      } else if (chState.mission === 6) {
        chState.m6.phase = (chState.m6.phase + dt * 36) % 1000; needDraw = true;
      } else if (chState.mission === 7) {
        const s = chState.m7;
        if (s.gateFlash > 0) s.gateFlash = Math.max(0, s.gateFlash - dt * 3.5);
        if (s.running && !(chState.drag.active && chState.drag.kind === 'm7-bob')) {
          const sub = 4, hdt = dt / sub, k = s.secretG / s.l;
          for (let i = 0; i < sub; i++) {
            const th = s.theta, om = s.omega;
            const k1t = om, k1o = -k * Math.sin(th);
            const k2t = om + 0.5 * hdt * k1o, k2o = -k * Math.sin(th + 0.5 * hdt * k1t);
            const k3t = om + 0.5 * hdt * k2o, k3o = -k * Math.sin(th + 0.5 * hdt * k2t);
            const k4t = om + hdt * k3o, k4o = -k * Math.sin(th + hdt * k3t);
            const nextTh = th + (hdt / 6) * (k1t + 2 * k2t + 2 * k3t + k4t);
            const nextOm = om + (hdt / 6) * (k1o + 2 * k2o + 2 * k3o + k4o);
            s.t += hdt;
            if (th < 0 && nextTh >= 0 && nextOm > 0) {
              s.gateFlash = 1.0;
              if (s.lastCross !== null) {
                const Tper = s.t - s.lastCross;
                if (Tper > 0.3 && Tper < 10) { s.periods.push(Tper); if (s.periods.length > 8) s.periods.shift(); ch7UpdateUI(); chPlaySfx('tick'); }
              }
              s.lastCross = s.t;
            }
            s.theta = nextTh; s.omega = nextOm;
          }
          const cv = document.getElementById('cv-ch');
          if (cv) {
            const r = cv.getBoundingClientRect(), gm = ch7GetGeom(r.width, r.height);
            s.trail.push({ x: gm.bx, y: gm.by }); if (s.trail.length > 10) s.trail.shift();
          }
        }
        needDraw = true;
      } else if (chState.mission === 8) {
        const s = chState.m8, spd = 0.24 * Math.sqrt(s.T / 300) * Math.sqrt(28 / s.M);
        s.particles.forEach(pt => {
          pt.u += pt.du * spd * dt; pt.v += pt.dv * spd * dt;
          if (pt.u < 0.04) { pt.u = 0.04; pt.du = Math.abs(pt.du); }
          if (pt.u > 0.96) { pt.u = 0.96; pt.du = -Math.abs(pt.du); }
          if (pt.v < 0.04) { pt.v = 0.04; pt.dv = Math.abs(pt.dv); }
          if (pt.v > 0.96) { pt.v = 0.96; pt.dv = -Math.abs(pt.dv); }
        });
        needDraw = true;
      } else if (chState.mission === 9) {
        const s = chState.m9;
        if (s.scanning) {
          s.scanProg += dt * 0.80; s.tickTimer += dt;
          if (s.tickTimer >= 0.14) { s.tickTimer = 0; chPlaySfx('tick'); }
          if (s.scanProg >= 1.0) {
            s.scanProg = 1.0; s.scanning = false; s.scanned = true;
            const btn = document.getElementById('ch9-btn-scan');
            if (btn) btn.textContent = '✅ Đã quét xong — Đọc H & N/N₀ để tính tuổi!';
            chPlaySfx('win');
          }
          ch9UpdateUI(); needDraw = true;
        }
      } else if (chState.mission === 10) {
        const s = chState.m10, d = ch10Calc();
        s.photons.forEach(ph => { ph.f = (ph.f + dt * 0.95) % 1; });
        if (d.hasPE) {
          s.phase += dt;
          if (s.phase >= 0.14 && s.particles.length < 18) {
            s.phase = 0;
            s.particles.push({ x: 0, vx: 0.35 + Math.sqrt(Math.max(0.05, d.kMax)) * 0.32, yOff: (Math.random() - 0.5) * 44 });
          }
          const acc = s.uAK * 0.45;
          s.particles.forEach(pt => { pt.vx += acc * dt; pt.x += pt.vx * dt; });
          if (s.uAK < -d.Uh) {
            const turnX = Math.max(0.14, Math.min(0.90, d.kMax / Math.abs(s.uAK)));
            s.particles.forEach(pt => { if (pt.x >= turnX && pt.vx > 0) pt.vx = -pt.vx * 0.85; });
          }
          s.particles = s.particles.filter(pt => pt.x >= -0.02 && pt.x <= 1.02);
        } else { s.particles = []; }
        needDraw = true;
      }

      if (needDraw) chDraw();
    }
