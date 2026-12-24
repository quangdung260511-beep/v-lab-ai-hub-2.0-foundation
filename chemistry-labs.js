    // =========================================================================
    // 16. HÓA HỌC: CHUẨN ĐỘ ACID – BASE & pH (LỚP 11 – BẢN PRO)
    // =========================================================================
    const CT_ACIDS = {
      hcl:     { name: 'HCl',     label: 'HCl (Mạnh)',        strong: true,  nH: 1, pKa: null, eq: 'HCl + NaOH → NaCl + H<sub>2</sub>O' },
      ch3cooh: { name: 'CH₃COOH', label: 'CH₃COOH (Yếu)',     strong: false, nH: 1, pKa: 4.76, eq: 'CH<sub>3</sub>COOH + NaOH → CH<sub>3</sub>COONa + H<sub>2</sub>O' },
      hcooh:   { name: 'HCOOH',   label: 'HCOOH (Yếu)',       strong: false, nH: 1, pKa: 3.74, eq: 'HCOOH + NaOH → HCOONa + H<sub>2</sub>O' },
      h2so4:   { name: 'H₂SO₄',   label: 'H₂SO₄ (2 nấc H⁺)',  strong: true,  nH: 2, pKa: null, eq: 'H<sub>2</sub>SO<sub>4</sub> + 2NaOH → Na<sub>2</sub>SO<sub>4</sub> + 2H<sub>2</sub>O' }
    };

    const CT_INDS = {
      phen:   { name: 'Phenolphthalein', lo: 8.2, hi: 10.0, bandCol: 'rgba(236, 72, 153, 0.16)', c1: [226, 238, 248, 0.45], c2: [244, 114, 182, 0.65], c3: [219, 39, 119, 0.85], n1: 'Không màu', n2: 'Hồng nhạt', n3: 'Hồng đậm' },
      btb:    { name: 'Bromothymol Xanh', lo: 6.0, hi: 7.6,  bandCol: 'rgba(16, 185, 129, 0.16)', c1: [250, 204, 21, 0.72],  c2: [16, 185, 129, 0.72],  c3: [37, 99, 235, 0.78],  n1: 'Vàng',      n2: 'Xanh lục',  n3: 'Xanh lam' },
      mo:     { name: 'Methyl Da cam',   lo: 3.1, hi: 4.4,  bandCol: 'rgba(249, 115, 22, 0.16)', c1: [239, 68, 68, 0.78],   c2: [249, 115, 22, 0.76],  c3: [250, 204, 21, 0.75], n1: 'Đỏ cam',    n2: 'Da cam',    n3: 'Vàng' },
      litmus: { name: 'Quỳ tím',         lo: 5.0, hi: 8.0,  bandCol: 'rgba(139, 92, 246, 0.15)', c1: [239, 68, 68, 0.72],   c2: [147, 51, 234, 0.68],  c3: [37, 99, 235, 0.76],  n1: 'Đỏ',        n2: 'Tím',       n3: 'Xanh' }
    };

    const ct = {
      acid: 'hcl', ind: 'phen', graphMode: 'ph',
      Va: 25.0, Ca: 0.10, Cb: 0.10, Vb: 0,
      auto: false, mystery: false, secretCa: 0.115,
      hist: [], logs: [], drops: [], swirlFlash: 0, stirPhase: 0,
      tapBox: { x: 0, y: 0, w: 0, h: 0 }, clickInited: false
    };

    function ctVeq() {
      const a = CT_ACIDS[ct.acid] || CT_ACIDS.hcl;
      return (a.nH * ct.Ca * ct.Va) / Math.max(0.001, ct.Cb);
    }

    // Bộ giải cân bằng điện tích chính xác tuyệt đối cho cả Acid mạnh & Acid yếu
    function ctCalcPH(vb) {
      const a = CT_ACIDS[ct.acid] || CT_ACIDS.hcl;
      const Vt = ct.Va + Math.max(0, vb);
      const ca = (ct.Ca * ct.Va) / Vt;
      const cb = (ct.Cb * Math.max(0, vb)) / Vt;
      const Kw = 1e-14;

      if (a.strong) {
        const delta = a.nH * ca - cb;
        const h = 0.5 * (delta + Math.sqrt(delta * delta + 4 * Kw));
        return Math.max(0, Math.min(14, -Math.log10(Math.max(1e-15, h))));
      }
      // Acid yếu đơn chức: f(h) = h + cb - Kw/h - ca*Ka/(h + Ka) = 0 (đơn điệu tăng theo h => giảm theo pH)
      const Ka = Math.pow(10, -a.pKa);
      let lo = 0.0, hi = 14.0;
      for (let i = 0; i < 48; i++) {
        const mid = 0.5 * (lo + hi);
        const h = Math.pow(10, -mid);
        const f = h + cb - Kw / h - (ca * Ka) / (h + Ka);
        if (f > 0) lo = mid; else hi = mid;
      }
      return 0.5 * (lo + hi);
    }

    function ctIndicatorVisual(ph) {
      const ind = CT_INDS[ct.ind] || CT_INDS.phen;
      const lerp = (A, B, t) => [
        Math.round(A[0] + (B[0] - A[0]) * t),
        Math.round(A[1] + (B[1] - A[1]) * t),
        Math.round(A[2] + (B[2] - A[2]) * t),
        +(A[3] + (B[3] - A[3]) * t).toFixed(2)
      ];
      let rgba, name;
      if (ph <= ind.lo) { rgba = ind.c1; name = ind.n1; }
      else if (ph >= ind.hi) { rgba = ind.c3; name = ind.n3; }
      else {
        const t = (ph - ind.lo) / Math.max(0.01, ind.hi - ind.lo);
        rgba = t < 0.5 ? lerp(ind.c1, ind.c2, t * 2) : lerp(ind.c2, ind.c3, (t - 0.5) * 2);
        name = t < 0.28 ? ind.n1 : t > 0.78 ? ind.n3 : ind.n2;
      }
      return { fill: `rgba(${rgba[0]},${rgba[1]},${rgba[2]},${rgba[3]})`, name };
    }

    function ctFormatSci(val) {
      if (val <= 0) return '0';
      const exp = Math.floor(Math.log10(val));
      const mant = val / Math.pow(10, exp);
      return `${mant.toFixed(1)}×10^${exp}`;
    }

    function ctStageText(vb, ph) {
      const veq = ctVeq();
      const a = CT_ACIDS[ct.acid];
      if (vb < 0.02) return a.strong ? 'Acid mạnh' : 'Acid yếu';
      if (Math.abs(vb - veq) <= 0.15) return '★ Điểm tương đương';
      if (!a.strong && vb > veq * 0.25 && vb < veq * 0.78) return 'Vùng đệm (pH≈pKₐ)';
      if (vb < veq) return 'Trước tương đương';
      return 'Dư Base NaOH';
    }

    function ctInitCanvasClick() {
      if (ct.clickInited) return;
      const cv = document.getElementById('cv-ct');
      if (!cv) return;
      ct.clickInited = true;
      cv.addEventListener('click', e => {
        const rect = cv.getBoundingClientRect();
        const mx = e.clientX - rect.left, my = e.clientY - rect.top;
        const b = ct.tapBox;
        if (mx >= b.x - 16 && mx <= b.x + b.w + 16 && my >= b.y - 16 && my <= b.y + b.h + 16) {
          ctToggleAuto();
        }
      });
    }

    function ctSetAcid(a) {
      ct.acid = CT_ACIDS[a] ? a : 'hcl';
      Object.keys(CT_ACIDS).forEach(k => {
        const b = document.getElementById('ct-a-' + k);
        if (!b) return;
        b.className = k === ct.acid
          ? 'ct-a-btn py-1.5 px-2 rounded-lg bg-teal-500/20 text-teal-200 border border-teal-500/50 font-bold transition'
          : 'ct-a-btn py-1.5 px-2 rounded-lg bg-slate-800 text-slate-300 border border-slate-700 font-semibold transition';
      });
      document.getElementById('ct-eq-text').innerHTML = CT_ACIDS[ct.acid].eq;
      ctReset();
      showToast(`Đã chọn dung dịch chuẩn độ: ${CT_ACIDS[ct.acid].label}`, 'info');
    }

    function ctSetIndicator(ind) {
      ct.ind = CT_INDS[ind] ? ind : 'phen';
      Object.keys(CT_INDS).forEach(k => {
        const b = document.getElementById('ct-i-' + k);
        if (!b) return;
        b.className = k === ct.ind
          ? 'ct-i-btn py-1.5 px-2 rounded-lg bg-teal-500/20 text-teal-200 border border-teal-500/50 font-bold transition'
          : 'ct-i-btn py-1.5 px-2 rounded-lg bg-slate-800 text-slate-300 border border-slate-700 font-semibold transition';
      });
      ctUpdateHUD();
      ctDrawGraph();
    }

    function ctSetGraphMode(mode) {
      ct.graphMode = mode;
      ['ph', 'deriv'].forEach(m => {
        const b = document.getElementById('ct-gm-' + m);
        if (!b) return;
        b.className = m === mode
          ? 'ct-gm-btn px-2.5 py-1 rounded-lg bg-teal-500/20 text-teal-300 border border-teal-500/50 font-bold transition'
          : 'ct-gm-btn px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 border border-slate-700 font-medium transition';
      });
      ctDrawGraph();
    }

    function ctToggleMystery() {
      ct.mystery = !ct.mystery;
      const btn = document.getElementById('ct-btn-mystery');
      const box = document.getElementById('ct-mystery-box');
      const caWrap = document.getElementById('ct-ca-wrap');
      if (ct.mystery) {
        const a = CT_ACIDS[ct.acid];
        const maxCa = a.nH === 2 ? 0.085 : 0.16;
        ct.secretCa = Number((0.055 + Math.random() * (maxCa - 0.055)).toFixed(3));
        ct.Ca = ct.secretCa;
        if (btn) btn.textContent = '✕ Thoát Mẫu ẩn';
        box?.classList.remove('hidden');
        caWrap?.classList.add('opacity-40', 'pointer-events-none');
        showToast('🔍 Đã tạo bình Acid ẩn nồng độ C_a! Hãy tự chuẩn độ đến khi chỉ thị đổi màu để tìm C_a.', 'info');
      } else {
        if (btn) btn.textContent = '🔍 Thử thách Mẫu ẩn Cₐ';
        box?.classList.add('hidden');
        caWrap?.classList.remove('opacity-40', 'pointer-events-none');
      }
      ctReset();
    }

    function ctCheckMystery() {
      const inp = document.getElementById('ct-mystery-inp');
      const guess = parseFloat(inp?.value || '');
      if (isNaN(guess) || guess <= 0) { showToast('Hãy nhập giá trị nồng độ C_a (M) bạn tính được!', 'info'); return; }
      const errPct = Math.abs((guess - ct.secretCa) / ct.secretCa) * 100;
      if (errPct <= 5.0) {
        showToast(`🎉 CHÍNH XÁC! C_a thật = ${ct.secretCa.toFixed(3)} M (sai số chỉ ${errPct.toFixed(1)}%)!`, 'success');
      } else {
        showToast(`Chưa chính xác lắm (sai số ${errPct.toFixed(1)}%). Gợi ý: n_H⁺ = n_OH⁻ ⇒ C_a = C_b·V_tđ / (n_H·25).`, 'error');
      }
    }

    function ctToggleAuto() {
      ct.auto = !ct.auto;
      const b = document.getElementById('ct-btn-auto');
      if (b) b.textContent = ct.auto ? '⏸ Khóa Buret' : '▶ Mở khóa Buret';
    }

    function ctSpawnDrop() {
      if (ct.drops.length < 10) {
        ct.drops.push({ y: 0 });
      }
      ct.swirlFlash = 1.0;
    }

    function ctAddVolume(dv) {
      if (ct.Vb >= 50) return;
      const target = Math.min(50, ct.Vb + dv);
      const steps = dv > 0.3 ? Math.ceil(dv / 0.25) : 1;
      for (let i = 1; i <= steps; i++) {
        const vStep = ct.Vb + ((target - ct.Vb) * i) / steps;
        ct.hist.push({ v: vStep, ph: ctCalcPH(vStep) });
      }
      ct.Vb = target;
      if (ct.hist.length > 350) ct.hist = ct.hist.filter((_, idx) => idx % 2 === 0 || idx === ct.hist.length - 1);
      ctSpawnDrop();
      ctUpdateHUD();
      ctDrawGraph();
    }

    function ctJumpToEq() {
      if (ct.mystery) { showToast('Không thể dùng phím tắt khi đang bật Thử thách Mẫu ẩn!', 'error'); return; }
      const veq = Math.min(50, ctVeq());
      ct.Vb = 0;
      ct.hist = [];
      const steps = 60;
      for (let i = 0; i <= steps; i++) {
        const vv = (veq * i) / steps;
        ct.hist.push({ v: vv, ph: ctCalcPH(vv) });
      }
      ct.Vb = veq;
      ct.auto = false;
      document.getElementById('ct-btn-auto').textContent = '▶ Mở khóa Buret';
      ctSpawnDrop();
      ctUpdateHUD();
      ctDrawGraph();
      showToast(`Đã nhỏ đúng tới điểm tương đương V_tđ = ${veq.toFixed(2)} mL (pH = ${ctCalcPH(veq).toFixed(2)})!`, 'success');
    }

    function ctRecordPoint() {
      const ph = ctCalcPH(ct.Vb);
      const hConc = Math.pow(10, -ph);
      const vis = ctIndicatorVisual(ph);
      ct.logs.unshift({
        v: ct.Vb, ph, hStr: ctFormatSci(hConc), colName: vis.name, stage: ctStageText(ct.Vb, ph)
      });
      if (ct.logs.length > 16) ct.logs.pop();
      ctRenderLogs();
      showToast(`Đã ghi mốc chuẩn độ: V = ${ct.Vb.toFixed(2)} mL, pH = ${ph.toFixed(2)}`, 'success');
    }

    function ctClearLogs() {
      ct.logs = [];
      ctRenderLogs();
    }

    function ctRenderLogs() {
      const tb = document.getElementById('ct-log-body');
      if (!tb) return;
      if (!ct.logs.length) {
        tb.innerHTML = '<tr><td colspan="6" class="py-3 text-slate-500 font-sans">Nhỏ NaOH và nhấn "📏 Ghi" tại các mốc quan trọng (ban đầu, nửa tương đương, điểm tương đương, dư base)...</td></tr>';
        return;
      }
      tb.innerHTML = ct.logs.map((r, i) => `
        <tr>
          <td class="py-1 px-1.5 text-slate-400">#${ct.logs.length - i}</td>
          <td class="py-1 px-1.5 text-cyan-300 font-bold">${r.v.toFixed(2)}</td>
          <td class="py-1 px-1.5 text-rose-300 font-bold">${r.ph.toFixed(2)}</td>
          <td class="py-1 px-1.5 text-emerald-300">${r.hStr}</td>
          <td class="py-1 px-1.5 text-amber-300">${r.colName}</td>
          <td class="py-1 px-1.5 text-violet-300 font-sans">${r.stage}</td>
        </tr>
      `).join('');
    }

    function ctExportCSV() {
      if (!ct.logs.length) ctRecordPoint();
      let csv = '\uFEFFLan,Acid,V_NaOH (mL),pH,[H+] (M),Mau chi thi,Giai doan\n';
      ct.logs.slice().reverse().forEach((r, i) => {
        csv += `${i + 1},${CT_ACIDS[ct.acid].name},${r.v.toFixed(2)},${r.ph.toFixed(3)},${r.hStr},${r.colName},${r.stage}\n`;
      });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
      a.download = `VLab_ChuanDo_${ct.acid.toUpperCase()}.csv`;
      a.click();
      showToast('Đã xuất bảng thực hành Chuẩn độ Acid – Base (.csv)!', 'success');
    }

    function ctReset() {
      ctInitCanvasClick();
      if (!ct.mystery) {
        ct.Ca = parseFloat(document.getElementById('ct-ca')?.value || 0.10);
      }
      ct.Cb = parseFloat(document.getElementById('ct-cb')?.value || 0.10);
      document.getElementById('ct-ca-val').textContent = ct.mystery ? '???' : ct.Ca.toFixed(2);
      document.getElementById('ct-cb-val').textContent = ct.Cb.toFixed(2);

      const veq = ctVeq();
      const phEq = ctCalcPH(veq);
      document.getElementById('ct-veq').innerHTML = ct.mystery
        ? 'V<sub>tđ</sub> = <span class="text-violet-400">? mL (Tự tìm)</span>'
        : `V<sub>tđ</sub> = ${veq.toFixed(1)} mL (pH<sub>tđ</sub> = ${phEq.toFixed(2)})`;
      const vsub = document.getElementById('ct-veq-sub');
      if (vsub) vsub.textContent = ct.mystery ? 'V_tđ = ? mL' : `V_tđ = ${veq.toFixed(1)} mL`;

      ct.Vb = 0; ct.auto = false; ct.drops = []; ct.swirlFlash = 0;
      document.getElementById('ct-btn-auto').textContent = '▶ Mở khóa Buret';
      ct.hist = [{ v: 0, ph: ctCalcPH(0) }];
      ctUpdateHUD();
      ctDrawGraph();
    }

    function ctUpdateHUD() {
      const ph = ctCalcPH(ct.Vb);
      const poh = 14 - ph;
      const hConc = Math.pow(10, -ph), ohConc = Math.pow(10, -poh);
      const vis = ctIndicatorVisual(ph);
      const ind = CT_INDS[ct.ind];
      const veq = ctVeq();
      const phEq = ctCalcPH(veq);

      const setT = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
      setT('ct-ph', ph.toFixed(2));
      setT('ct-poh', `pOH = ${poh.toFixed(2)}`);
      setT('ct-v', ct.Vb.toFixed(2) + ' mL');
      setT('ct-hconc', ctFormatSci(hConc) + ' M');
      setT('ct-ohconc', `[OH⁻]=${ctFormatSci(ohConc)}`);
      setT('ct-env', ctStageText(ct.Vb, ph));
      setT('ct-col-txt', vis.name);
      setT('ct-ind-lbl', `${ind.name} (${ind.lo}–${ind.hi})`);

      // Cập nhật thang pH 0–14 & vùng đổi màu chỉ thị
      const pin = document.getElementById('ct-ph-pin');
      const band = document.getElementById('ct-ind-band');
      if (pin) pin.style.left = `calc(${Math.max(0, Math.min(100, (ph / 14) * 100))}% - 3px)`;
      if (band) {
        band.style.left = ((ind.lo / 14) * 100) + '%';
        band.style.width = (((ind.hi - ind.lo) / 14) * 100) + '%';
      }

      // Đánh giá độ phù hợp của chất chỉ thị so với pH điểm tương đương
      const adv = document.getElementById('ct-ind-advice');
      if (adv) {
        const a = CT_ACIDS[ct.acid];
        const good = a.strong ? (ind.lo >= 3.0 && ind.hi <= 10.5) : (ind.lo >= 6.5 && ind.hi <= 10.5);
        adv.textContent = good
          ? `✓ ${ind.name} phù hợp chuẩn độ ${a.name}`
          : `⚠ ${ind.name} đổi màu sớm (pH ${ind.lo}–${ind.hi}), gây sai số với ${a.name}!`;
        adv.className = good
          ? 'font-mono text-[10px] text-emerald-400 font-bold'
          : 'font-mono text-[10px] text-rose-400 font-bold';
      }

      // Thanh tỉ lệ Acid / Muối / Base dư
      const a = CT_ACIDS[ct.acid];
      const nH0 = a.nH * ct.Ca * ct.Va;
      const nOH = ct.Cb * ct.Vb;
      const nAcidRem = Math.max(0, nH0 - nOH);
      const nSalt = Math.min(nH0, nOH);
      const nBaseEx = Math.max(0, nOH - nH0);
      const nSum = Math.max(1e-6, nAcidRem + nSalt + nBaseEx);
      const pA = (nAcidRem / nSum) * 100, pS = (nSalt / nSum) * 100, pB = (nBaseEx / nSum) * 100;
      const setW = (id, p) => { const e = document.getElementById(id); if (e) e.style.width = p + '%'; };
      setW('ct-bar-acid', pA); setW('ct-bar-salt', pS); setW('ct-bar-base', pB);
      setT('ct-ion-txt', `${Math.round(pA)}% Acid • ${Math.round(pS)}% Muối • ${Math.round(pB)}% Base dư`);

      updateAITutorContextUI();
    }

    function stepChemTitration(dt) {
      ct.stirPhase = (ct.stirPhase + dt * 10) % (Math.PI * 2);
      if (ct.swirlFlash > 0) ct.swirlFlash = Math.max(0, ct.swirlFlash - dt * 1.8);

      if (ct.auto) {
        if (ct.Vb < 50) {
          const veq = ctVeq();
          // Tự động nhỏ chậm lại gần điểm tương đương để quan sát rõ bước nhảy pH!
          const nearEq = Math.abs(ct.Vb - veq) < 2.2;
          const rate = nearEq ? 0.9 : 3.2;
          ctAddVolume(dt * rate);
        } else {
          ct.auto = false;
          document.getElementById('ct-btn-auto').textContent = '▶ Mở khóa Buret';
        }
      }

      // Cập nhật giọt rơi từ đầu Buret xuống mặt thoáng bình tam giác
      ct.drops.forEach(d => { d.y += dt * 2.8; });
      ct.drops = ct.drops.filter(d => d.y <= 1.0);

      // === VẼ BỘ DỤNG CỤ CHUẨN ĐỘ SÁNG MINH HỌA HỌC ĐƯỜNG ===
      const c = setupCanvas('cv-ct');
      if (c) {
        const { ctx, w, h } = c;
        const bg = ctx.createLinearGradient(0, 0, 0, h);
        bg.addColorStop(0, '#F5FAFF'); bg.addColorStop(1, '#FFFFFF');
        ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = '#E6EFF9'; ctx.lineWidth = 1;
        ctx.beginPath();
        for (let gx = 24; gx < w; gx += 24) { ctx.moveTo(gx + 0.5, 0); ctx.lineTo(gx + 0.5, h); }
        for (let gy = 24; gy < h; gy += 24) { ctx.moveTo(0, gy + 0.5); ctx.lineTo(w, gy + 0.5); }
        ctx.stroke();

        const cx = w * 0.44;
        const ph = ctCalcPH(ct.Vb);
        const vis = ctIndicatorVisual(ph);

        // Giá đỡ thí nghiệm (trụ đứng bên trái + đế bàn)
        const standX = Math.max(24, cx - 102);
        ctx.fillStyle = '#475569';
        ctx.fillRect(standX, 16, 7, h - 38);
        ctx.fillRect(standX - 8, h - 26, w * 0.62, 10);
        // Kẹp Buret nối ngang
        ctx.fillStyle = '#64748B';
        ctx.fillRect(standX + 7, 78, cx - standX - 18, 6);

        // === BURET 50 mL ===
        const bTop = 18, bH = 140, bW = 18, bLeft = cx - bW / 2;
        const liqTop = bTop + 10 + (ct.Vb / 50) * (bH - 22);
        // Dung dịch NaOH trong Buret
        ctx.fillStyle = 'rgba(14, 165, 233, 0.28)';
        ctx.fillRect(bLeft + 2, liqTop, bW - 4, (bTop + bH) - liqTop);
        // Mặt khum lõm meniscus
        ctx.strokeStyle = '#0284C7'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.arc(cx, liqTop, bW / 2 - 2, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();

        // Thân ống thủy tinh Buret & vạch chia 0 → 50 mL
        ctx.strokeStyle = '#64748B'; ctx.lineWidth = 1.8;
        ctx.strokeRect(bLeft, bTop, bW, bH);
        ctx.font = '8px "JetBrains Mono", monospace'; ctx.fillStyle = '#64748B'; ctx.textAlign = 'right';
        for (let ml = 0; ml <= 50; ml += 10) {
          const gy = bTop + 10 + (ml / 50) * (bH - 22);
          ctx.beginPath(); ctx.moveTo(bLeft, gy); ctx.lineTo(bLeft + 6, gy); ctx.stroke();
          ctx.fillText(`${ml}`, bLeft - 4, gy + 3);
        }
        ctx.fillStyle = '#0369A1'; ctx.font = 'bold 9px "JetBrains Mono", monospace'; ctx.textAlign = 'left';
        ctx.fillText(`NaOH ${ct.Cb.toFixed(2)}M`, bLeft + bW + 7, bTop + 26);

        // Đuôi nhỏ giọt + Khóa Buret tương tác
        const tapY = bTop + bH + 14;
        ctx.strokeStyle = '#64748B'; ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(cx - 5, bTop + bH); ctx.lineTo(cx - 2.5, tapY + 26);
        ctx.moveTo(cx + 5, bTop + bH); ctx.lineTo(cx + 2.5, tapY + 26);
        ctx.stroke();

        // Nút vặn khóa Buret (nhấp chuột để mở/đóng)
        ct.tapBox = { x: cx - 18, y: tapY - 8, w: 36, h: 16 };
        ctx.fillStyle = ct.auto ? '#059669' : '#E11D48';
        ctx.beginPath();
        ctx.roundRect ? ctx.roundRect(cx - 14, tapY - 5, 28, 10, 4) : ctx.rect(cx - 14, tapY - 5, 28, 10);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF'; ctx.font = 'bold 7px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(ct.auto ? 'MỞ' : 'ĐÓNG', cx, tapY + 2.5);

        // Giọt NaOH đang rơi
        const flaskNeckY = tapY + 34;
        const flaskBotY = h - 46;
        const fillFrac = Math.min(0.76, 0.34 + (ct.Vb / 50) * 0.40);
        const surfY = flaskBotY - (flaskBotY - (flaskNeckY + 36)) * fillFrac;

        ct.drops.forEach(d => {
          const dy = tapY + 28 + d.y * (surfY - (tapY + 28));
          ctx.fillStyle = '#0284C7';
          ctx.beginPath(); ctx.arc(cx, dy, 3.2, 0, Math.PI * 2); ctx.fill();
        });

        // === BÌNH TAM GIÁC (ERLENMEYER FLASK) & MÁY KHUẤY TỪ ===
        // Đế máy khuấy từ
        ctx.fillStyle = '#CBD5E1'; ctx.strokeStyle = '#64748B'; ctx.lineWidth = 1.4;
        ctx.fillRect(cx - 66, flaskBotY + 2, 132, 16); ctx.strokeRect(cx - 66, flaskBotY + 2, 132, 16);
        ctx.fillStyle = '#10B981'; ctx.beginPath(); ctx.arc(cx - 50, flaskBotY + 10, 3, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#334155'; ctx.font = 'bold 8px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText('MÁY KHUẤY TỪ', cx + 4, flaskBotY + 13);

        // Vẽ hình bình tam giác & clip dung dịch bên trong
        const drawFlaskPath = () => {
          ctx.beginPath();
          ctx.moveTo(cx - 19, flaskNeckY);
          ctx.lineTo(cx - 19, flaskNeckY + 30);
          ctx.lineTo(cx - 62, flaskBotY - 8);
          ctx.quadraticCurveTo(cx - 66, flaskBotY, cx - 54, flaskBotY);
          ctx.lineTo(cx + 54, flaskBotY);
          ctx.quadraticCurveTo(cx + 66, flaskBotY, cx + 62, flaskBotY - 8);
          ctx.lineTo(cx + 19, flaskNeckY + 30);
          ctx.lineTo(cx + 19, flaskNeckY);
        };

        ctx.save();
        drawFlaskPath(); ctx.closePath(); ctx.clip();
        // Dung dịch bên trong bình với mặt thoáng gợn sóng nhẹ
        ctx.fillStyle = vis.fill;
        ctx.beginPath();
        ctx.moveTo(cx - 72, surfY);
        for (let sx = cx - 72; sx <= cx + 72; sx += 8) {
          ctx.lineTo(sx, surfY + Math.sin(sx * 0.08 + ct.stirPhase) * 1.8);
        }
        ctx.lineTo(cx + 72, flaskBotY + 6); ctx.lineTo(cx - 72, flaskBotY + 6); ctx.closePath();
        ctx.fill();

        // Vệt đổi màu cục bộ ngay nơi giọt NaOH rơi xuống (đặc trưng chuẩn độ thực tế)
        if (ct.swirlFlash > 0.05 && ct.ind === 'phen' && ph < 8.5) {
          const radSwirl = 10 + (1 - ct.swirlFlash) * 26;
          const swGrad = ctx.createRadialGradient(cx, surfY + 10, 2, cx, surfY + 10, radSwirl);
          swGrad.addColorStop(0, `rgba(236, 72, 153, ${ct.swirlFlash * 0.65})`);
          swGrad.addColorStop(1, 'rgba(236, 72, 153, 0)');
          ctx.fillStyle = swGrad;
          ctx.beginPath(); ctx.arc(cx, surfY + 10, radSwirl, 0, Math.PI * 2); ctx.fill();
        }

        // Con cá từ xoay ở đáy bình
        const barW = 14 + Math.abs(Math.cos(ct.stirPhase)) * 12;
        ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.roundRect ? ctx.roundRect(cx - barW / 2, flaskBotY - 10, barW, 6, 3) : ctx.rect(cx - barW / 2, flaskBotY - 10, barW, 6);
        ctx.fill(); ctx.stroke();
        ctx.restore();

        // Viền thủy tinh bình tam giác
        drawFlaskPath();
        ctx.strokeStyle = '#475569'; ctx.lineWidth = 2.2; ctx.stroke();

        // === MÁY ĐO pH KỸ THUẬT SỐ & ĐIỆN CỰC NHÚNG VÀO BÌNH ===
        const metX = Math.min(w - 94, cx + 76), metY = flaskNeckY + 18, metW = 84, metH = 74;
        // Dây cáp điện cực nối vào miệng bình
        ctx.strokeStyle = '#334155'; ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(metX + 14, metY);
        ctx.quadraticCurveTo(cx + 36, flaskNeckY - 18, cx + 10, flaskNeckY + 4);
        ctx.lineTo(cx + 16, flaskBotY - 18);
        ctx.stroke();

        // Thân máy đo pH
        ctx.fillStyle = '#1E293B'; ctx.strokeStyle = '#475569'; ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.roundRect ? ctx.roundRect(metX, metY, metW, metH, 8) : ctx.rect(metX, metY, metW, metH);
        ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#0F172A'; ctx.fillRect(metX + 7, metY + 18, metW - 14, 34);
        ctx.fillStyle = '#94A3B8'; ctx.font = 'bold 8px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('pH METER', metX + metW / 2, metY + 12);
        ctx.fillStyle = ph < 6.5 ? '#FB7185' : ph <= 7.5 ? '#34D399' : '#38BDF8';
        ctx.font = 'bold 16px "JetBrains Mono", monospace';
        ctx.fillText(ph.toFixed(2), metX + metW / 2, metY + 40);
        ctx.fillStyle = '#CBD5E1'; ctx.font = '8px "JetBrains Mono", monospace';
        ctx.fillText('25.0 °C', metX + metW / 2, metY + 65);

        ctx.restore();
      }
    }

    function ctDrawGraph() {
      const c = setupCanvas('cv-ct-graph');
      if (!c) return;
      const { ctx, w, h } = c;
      ctx.fillStyle = '#FAFDFE'; ctx.fillRect(0, 0, w, h);

      const padL = 36, padR = 14, padT = 14, padB = 22;
      const pw = Math.max(10, w - padL - padR), ph = Math.max(10, h - padT - padB);
      const maxV = 50;
      const toX = v => padL + Math.min(1, Math.max(0, v / maxV)) * pw;

      ctx.strokeStyle = '#E6EFF9'; ctx.lineWidth = 1;
      for (let i = 0; i <= 4; i++) {
        const gy = padT + (i / 4) * ph;
        ctx.beginPath(); ctx.moveTo(padL, gy); ctx.lineTo(padL + pw, gy); ctx.stroke();
      }
      ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(padL, padT); ctx.lineTo(padL, padT + ph); ctx.lineTo(padL + pw, padT + ph); ctx.stroke();

      ctx.font = '9px "JetBrains Mono", monospace'; ctx.fillStyle = '#64748B';
      ctx.textAlign = 'center';
      for (let v = 0; v <= 50; v += 10) {
        ctx.fillText(`${v}`, toX(v), h - 6);
      }

      const veq = ctVeq();
      const ind = CT_INDS[ct.ind];

      if (ct.graphMode === 'ph') {
        const toY = y => padT + ph - Math.min(1, Math.max(0, y / 14)) * ph;

        // Tô dải khoảng đổi màu của chất chỉ thị hiện tại
        const yHi = toY(ind.hi), yLo = toY(ind.lo);
        ctx.fillStyle = ind.bandCol;
        ctx.fillRect(padL, yHi, pw, yLo - yHi);
        ctx.fillStyle = '#64748B'; ctx.textAlign = 'right';
        ctx.fillText('14', padL - 4, padT + 7);
        ctx.fillText('7', padL - 4, toY(7) + 3);
        ctx.fillText('0', padL - 4, padT + ph + 2);

        // Đường trung tính pH = 7 nét đứt
        ctx.strokeStyle = 'rgba(148,163,184,0.45)'; ctx.setLineDash([3, 3]);
        ctx.beginPath(); ctx.moveTo(padL, toY(7)); ctx.lineTo(padL + pw, toY(7)); ctx.stroke();

        // Đường lý thuyết toàn phần + đánh dấu V_tđ & V_tđ/2 (ẩn khi đang bật Mẫu ẩn)
        if (!ct.mystery) {
          ctx.strokeStyle = 'rgba(148,163,184,0.55)'; ctx.lineWidth = 1.4;
          ctx.beginPath();
          for (let i = 0; i <= 150; i++) {
            const vv = (i / 150) * maxV;
            const py = toY(ctCalcPH(vv));
            i ? ctx.lineTo(toX(vv), py) : ctx.moveTo(toX(vv), py);
          }
          ctx.stroke();
          if (veq <= maxV) {
            const eqX = toX(veq), eqY = toY(ctCalcPH(veq));
            ctx.strokeStyle = 'rgba(5, 150, 105, 0.45)';
            ctx.beginPath(); ctx.moveTo(eqX, padT); ctx.lineTo(eqX, padT + ph); ctx.stroke();
            ctx.setLineDash([]);
            ctx.fillStyle = '#059669';
            ctx.beginPath(); ctx.arc(eqX, eqY, 3.8, 0, Math.PI * 2); ctx.fill();
            ctx.font = 'bold 9px "JetBrains Mono", monospace'; ctx.textAlign = 'left';
            ctx.fillText(`TĐ(${veq.toFixed(1)}mL)`, Math.min(padL + pw - 68, eqX + 5), Math.max(padT + 10, eqY - 4));

            // Đánh dấu điểm nửa tương đương pH = pKa với Acid yếu
            const a = CT_ACIDS[ct.acid];
            if (!a.strong && veq / 2 <= maxV) {
              const hx = toX(veq / 2), hy = toY(a.pKa);
              ctx.fillStyle = '#D97706';
              ctx.beginPath(); ctx.arc(hx, hy, 3.2, 0, Math.PI * 2); ctx.fill();
              ctx.fillText(`pKₐ=${a.pKa}`, hx + 4, hy + 11);
            }
          }
        }
        ctx.setLineDash([]);

        // Đường thực nghiệm đã nhỏ NaOH
        if (ct.hist.length > 1) {
          ctx.strokeStyle = '#0D9488'; ctx.lineWidth = 2.5; ctx.beginPath();
          ct.hist.forEach((p, i) => i ? ctx.lineTo(toX(p.v), toY(p.ph)) : ctx.moveTo(toX(p.v), toY(p.ph)));
          ctx.stroke();
        }
        const phCur = ctCalcPH(ct.Vb);
        ctx.fillStyle = '#E11D48';
        ctx.beginPath(); ctx.arc(toX(ct.Vb), toY(phCur), 4.5, 0, Math.PI * 2); ctx.fill();
      } else {
        // Đồ thị Đạo hàm bậc nhất dpH / dV (đỉnh nhọn xác định chính xác V_tđ)
        const maxD = 12;
        const toY = d => padT + ph - Math.min(1, Math.max(0, d / maxD)) * ph;
        ctx.fillStyle = '#64748B'; ctx.textAlign = 'right';
        ctx.fillText('12', padL - 4, padT + 7);
        ctx.fillText('6', padL - 4, padT + ph / 2 + 3);
        ctx.fillText('0', padL - 4, padT + ph + 2);

        if (!ct.mystery) {
          ctx.strokeStyle = 'rgba(148,163,184,0.45)'; ctx.lineWidth = 1.3; ctx.setLineDash([3, 3]);
          ctx.beginPath();
          for (let i = 1; i < 160; i++) {
            const v1 = ((i - 1) / 160) * maxV, v2 = ((i + 1) / 160) * maxV;
            const dp = Math.min(maxD, (ctCalcPH(v2) - ctCalcPH(v1)) / (v2 - v1));
            const px = toX((v1 + v2) / 2), py = toY(dp);
            i === 1 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
          }
          ctx.stroke(); ctx.setLineDash([]);
        }

        if (ct.hist.length > 2) {
          ctx.strokeStyle = '#7C3AED'; ctx.lineWidth = 2.2; ctx.beginPath();
          let started = false;
          for (let i = 1; i < ct.hist.length; i++) {
            const dv = ct.hist[i].v - ct.hist[i - 1].v;
            if (dv < 0.01) continue;
            const dp = Math.min(maxD, Math.max(0, (ct.hist[i].ph - ct.hist[i - 1].ph) / dv));
            const px = toX((ct.hist[i].v + ct.hist[i - 1].v) / 2), py = toY(dp);
            started ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
            started = true;
          }
          ctx.stroke();
        }
      }
      ctx.restore();
    }


    // =========================================================================
    // 17. HÓA HỌC: TỐC ĐỘ PHẢN ỨNG & THUYẾT VA CHẠM (LỚP 10 – BẢN PRO)
    // =========================================================================
    const CK_SURF_LABELS = { chunk: '1 khối lớn', granule: '4 viên nhỏ', powder: 'Bột mịn (S lớn)' };

    const ck = {
      mode: 'homo', surface: 'chunk', graphMode: 'conc',
      T: 300, C: 35, P: 1.0, cat: false,
      running: false, t: 0, prod: 0, totalColl: 0, effColl: 0,
      t50: null, instRate: 0, lastHistT: 0,
      pts: [], sparks: [], catSites: [],
      hist: [], savedRuns: [], logs: []
    };

    function ckEaKj() { return ck.cat ? 32 : 55; }

    // Hệ số Arrhenius chuẩn hóa sao cho ở 300K, không xúc tác = 1.0x
    function ckRelativeK() {
      const R = 8.314e-3; // kJ/(mol*K)
      const ea = ckEaKj();
      // Dùng hệ số suy giảm thực tế (scale kJ để minh họa rõ trong dải 250–600K)
      const kNow = Math.exp(-ea / (2.8 * R * ck.T));
      const kStd = Math.exp(-55 / (2.8 * R * 300));
      const pFac = ck.mode === 'homo' ? ck.P : (ck.surface === 'powder' ? 2.4 : ck.surface === 'granule' ? 1.55 : 0.75);
      return (kNow / kStd) * pFac;
    }

    function ckReactionProb() {
      const R = 8.314e-3;
      const ea = ckEaKj();
      // Xác suất vượt rào khi 2 hạt A, B va chạm trực tiếp
      const raw = Math.exp(-ea / (3.2 * R * ck.T));
      return Math.min(0.92, Math.max(0.04, raw * 3.8));
    }

    function ckSetMode(m) {
      ck.mode = m;
      ['homo', 'hetero'].forEach(k => {
        const b = document.getElementById('ck-m-' + k);
        if (!b) return;
        b.className = k === m
          ? 'ck-m-btn py-1.5 px-2 rounded-lg bg-teal-500/20 text-teal-200 border border-teal-500/50 font-bold transition'
          : 'ck-m-btn py-1.5 px-2 rounded-lg bg-slate-800 text-slate-300 border border-slate-700 font-semibold transition';
      });
      document.getElementById('ck-press-wrap')?.classList.toggle('hidden', m !== 'homo');
      document.getElementById('ck-surf-wrap')?.classList.toggle('hidden', m !== 'hetero');
      const lbl = document.getElementById('ck-stage-lbl');
      if (lbl) {
        lbl.innerHTML = m === 'homo'
          ? 'Bình phản ứng đồng thể: <span class="text-cyan-400">A</span> + <span class="text-amber-400">B</span> → <span class="text-emerald-400">C (A–B)</span>'
          : 'Phản ứng dị thể: <span class="text-cyan-400">Chất rắn A</span> + <span class="text-amber-400">Dung dịch B</span> → <span class="text-emerald-400">Sản phẩm C</span>';
      }
      ckReset();
      showToast(m === 'homo' ? 'Chế độ Đồng thể: Khảo sát Nhiệt độ, Nồng độ, Áp suất và Xúc tác.' : 'Chế độ Dị thể: Khảo sát ảnh hưởng của Diện tích bề mặt tiếp xúc!', 'info');
    }

    function ckSetSurface(s) {
      ck.surface = CK_SURF_LABELS[s] ? s : 'chunk';
      ['chunk', 'granule', 'powder'].forEach(k => {
        const b = document.getElementById('ck-sf-' + k);
        if (!b) return;
        b.className = k === ck.surface
          ? 'ck-sf-btn py-1.5 rounded-lg bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 font-bold'
          : 'ck-sf-btn py-1.5 rounded-lg bg-slate-800 border border-slate-700 font-semibold';
      });
      const sl = document.getElementById('ck-surf-lbl');
      if (sl) sl.textContent = CK_SURF_LABELS[ck.surface];
      ckReset();
    }

    function ckPreset(key) {
      if (key === 'std') {
        document.getElementById('ck-T').value = 300;
        document.getElementById('ck-C').value = 35;
        document.getElementById('ck-P').value = 1.0;
        document.getElementById('ck-cat').checked = false;
        ckSetMode('homo');
      } else if (key === 'hot') {
        document.getElementById('ck-T').value = 520;
        document.getElementById('ck-C').value = 35;
        document.getElementById('ck-P').value = 1.0;
        document.getElementById('ck-cat').checked = false;
        ckSetMode('homo');
        showToast('🔥 Nung nóng lên 520 K: Phân tử va chạm mạnh và nhanh hơn vượt rào E_a!', 'success');
      } else if (key === 'cat') {
        document.getElementById('ck-T').value = 300;
        document.getElementById('ck-C').value = 35;
        document.getElementById('ck-P').value = 1.0;
        document.getElementById('ck-cat').checked = true;
        ckSetMode('homo');
        showToast('⚡ Đã thêm Chất xúc tác: Hạ năng lượng hoạt hóa E_a từ 55 → 32 kJ/mol!', 'success');
      } else if (key === 'powder') {
        document.getElementById('ck-T').value = 300;
        document.getElementById('ck-C').value = 35;
        document.getElementById('ck-cat').checked = false;
        ck.mode = 'hetero';
        ckSetMode('hetero');
        ckSetSurface('powder');
        showToast('🧂 Bột mịn: Tổng diện tích tiếp xúc tăng gấp nhiều lần so với khối lớn!', 'success');
      }
      ckToggle(true);
    }

    function ckSetGraphMode(mode) {
      ck.graphMode = mode;
      ['conc', 'ea', 'mb'].forEach(m => {
        const b = document.getElementById('ck-gm-' + m);
        if (!b) return;
        b.className = m === mode
          ? 'ck-gm-btn px-2.5 py-1 rounded-lg bg-teal-500/20 text-teal-300 border border-teal-500/50 font-bold transition'
          : 'ck-gm-btn px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 border border-slate-700 font-medium transition';
      });
      const leg = document.getElementById('ck-graph-legend');
      if (leg) {
        if (mode === 'conc') leg.innerHTML = '<span class="text-emerald-400">● [C]</span><span class="text-cyan-400">● [A]</span><span>--- Lần chạy trước</span>';
        else if (mode === 'ea') leg.innerHTML = '<span class="text-slate-400">--- Không XT (55 kJ)</span><span class="text-violet-400">● Có XT (32 kJ)</span>';
        else leg.innerHTML = '<span class="text-cyan-400">● Phân bố tại T</span><span class="text-emerald-400">■ Hạt vượt Eₐ</span>';
      }
      ckDrawGraph();
    }

    function ckToggle(forceRun) {
      ck.running = typeof forceRun === 'boolean' ? forceRun : !ck.running;
      document.getElementById('ck-btn-play').textContent = ck.running ? '⏸ Tạm dừng' : '▶ Tiếp tục';
    }

    function ckUpdate() {
      ck.T = parseFloat(document.getElementById('ck-T')?.value || 300);
      ck.P = parseFloat(document.getElementById('ck-P')?.value || 1.0);
      ck.cat = !!document.getElementById('ck-cat')?.checked;
      document.getElementById('ck-T-val').textContent = ck.T;
      const tc = document.getElementById('ck-Tc-val'); if (tc) tc.textContent = Math.round(ck.T - 273);
      const pv = document.getElementById('ck-P-val'); if (pv) pv.textContent = ck.P.toFixed(1);
      document.getElementById('ck-cat-leg')?.classList.toggle('hidden', !ck.cat);

      // Giữ các hạt bên trong biên phải của piston khi tăng áp suất P
      if (ck.mode === 'homo') {
        const xMax = Math.max(0.45, Math.min(0.96, 0.96 / Math.pow(ck.P, 0.55)));
        ck.pts.forEach(p => { if (p.x > xMax - 0.02) p.x = xMax - 0.03; });
      }

      ckUpdateHUD();
      ckDrawGraph();
      updateAITutorContextUI();
    }

    function ckReset() {
      ck.C = parseInt(document.getElementById('ck-C')?.value || 35, 10);
      document.getElementById('ck-C-val').textContent = ck.C;
      ck.T = parseFloat(document.getElementById('ck-T')?.value || 300);
      ck.P = parseFloat(document.getElementById('ck-P')?.value || 1.0);
      ck.cat = !!document.getElementById('ck-cat')?.checked;

      ck.t = 0; ck.prod = 0; ck.totalColl = 0; ck.effColl = 0; ck.t50 = null;
      ck.instRate = 0; ck.lastHistT = 0; ck.running = false;
      ck.sparks = [];
      ck.hist = [{ t: 0, a: ck.C, c: 0 }];
      document.getElementById('ck-btn-play').textContent = '▶ Bắt đầu';

      ck.pts = [];
      ck.catSites = [
        { x: 0.25, y: 0.28 }, { x: 0.50, y: 0.50 }, { x: 0.72, y: 0.30 },
        { x: 0.32, y: 0.74 }, { x: 0.65, y: 0.72 }
      ];

      if (ck.mode === 'homo') {
        const xMax = Math.max(0.45, Math.min(0.95, 0.95 / Math.pow(ck.P, 0.55)));
        for (let i = 0; i < ck.C; i++) {
          const a1 = Math.random() * Math.PI * 2, s1 = 0.7 + Math.random() * 0.8;
          const a2 = Math.random() * Math.PI * 2, s2 = 0.7 + Math.random() * 0.8;
          ck.pts.push({ type: 'A', x: 0.05 + Math.random() * (xMax - 0.1), y: 0.06 + Math.random() * 0.88, vx: Math.cos(a1) * s1, vy: Math.sin(a1) * s1, fixed: false, cd: 0 });
          ck.pts.push({ type: 'B', x: 0.05 + Math.random() * (xMax - 0.1), y: 0.06 + Math.random() * 0.88, vx: Math.cos(a2) * s2, vy: Math.sin(a2) * s2, fixed: false, cd: 0 });
        }
      } else {
        // Chế độ dị thể: Xếp các hạt rắn A thành 1 khối lớn, 4 mảnh nhỏ, hoặc bột mịn rải đều
        if (ck.surface === 'chunk') {
          const cols = Math.ceil(Math.sqrt(ck.C)), rows = Math.ceil(ck.C / cols);
          const sp = 0.036;
          const ox = 0.50 - ((cols - 1) * sp) / 2, oy = 0.50 - ((rows - 1) * sp) / 2;
          for (let i = 0; i < ck.C; i++) {
            const cIdx = i % cols, rIdx = Math.floor(i / cols);
            ck.pts.push({ type: 'A', x: ox + cIdx * sp, y: oy + rIdx * sp, vx: 0, vy: 0, fixed: true, cd: 0 });
          }
        } else if (ck.surface === 'granule') {
          const centers = [{ x: 0.30, y: 0.32 }, { x: 0.70, y: 0.32 }, { x: 0.30, y: 0.68 }, { x: 0.70, y: 0.68 }];
          const sp = 0.036;
          for (let i = 0; i < ck.C; i++) {
            const g = centers[i % 4];
            const k = Math.floor(i / 4);
            const cIdx = k % 3, rIdx = Math.floor(k / 3);
            ck.pts.push({ type: 'A', x: g.x + (cIdx - 1) * sp, y: g.y + (rIdx - 1) * sp, vx: 0, vy: 0, fixed: true, cd: 0 });
          }
        } else {
          // Bột mịn: Rải rời rạc khắp bình (mọi hạt A đều tiếp xúc tối đa với B)
          for (let i = 0; i < ck.C; i++) {
            ck.pts.push({ type: 'A', x: 0.12 + Math.random() * 0.76, y: 0.12 + Math.random() * 0.76, vx: 0, vy: 0, fixed: true, cd: 0 });
          }
        }
        // Các hạt dung dịch B bay xung quanh
        for (let i = 0; i < ck.C; i++) {
          const ang = Math.random() * Math.PI * 2, spd = 0.75 + Math.random() * 0.75;
          let bx = 0.06 + Math.random() * 0.88, by = 0.06 + Math.random() * 0.88;
          if (ck.surface === 'chunk' && Math.hypot(bx - 0.5, by - 0.5) < 0.2) { bx = bx < 0.5 ? 0.12 : 0.88; }
          ck.pts.push({ type: 'B', x: bx, y: by, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd, fixed: false, cd: 0 });
        }
      }
      ckUpdate();
    }

    function ckRecordRun() {
      if (ck.t < 0.4) { showToast('Hãy chạy phản ứng vài giây trước khi lưu kết quả so sánh!', 'info'); return; }
      const condTxt = ck.mode === 'homo'
        ? `${ck.cat ? 'Xúc tác' : 'Không XT'} • ${ck.P.toFixed(1)}atm`
        : `${CK_SURF_LABELS[ck.surface]}${ck.cat ? '+XT' : ''}`;
      const colors = ['#7C3AED', '#EA580C', '#0284C7'];
      const col = colors[ck.savedRuns.length % colors.length];
      ck.savedRuns.push({ label: `${condTxt} (${ck.T}K)`, color: col, hist: ck.hist.map(p => ({ t: p.t, pct: (p.c / ck.C) * 100 })) });
      if (ck.savedRuns.length > 3) ck.savedRuns.shift();

      const effPct = ck.totalColl > 0 ? (ck.effColl / ck.totalColl) * 100 : 0;
      const yldPct = (ck.prod / ck.C) * 100;
      ck.logs.unshift({
        cond: condTxt, T: ck.T, t50: ck.t50, effPct, yldPct
      });
      if (ck.logs.length > 12) ck.logs.pop();
      ckRenderLogs();
      ckDrawGraph();
      showToast(`Đã lưu đường cong "${condTxt}" để so sánh trực tiếp trên đồ thị!`, 'success');
    }

    function ckClearLogs() {
      ck.logs = [];
      ck.savedRuns = [];
      ckRenderLogs();
      ckDrawGraph();
    }

    function ckRenderLogs() {
      const tb = document.getElementById('ck-log-body');
      if (!tb) return;
      if (!ck.logs.length) {
        tb.innerHTML = '<tr><td colspan="6" class="py-3 text-slate-500 font-sans">Chạy phản ứng rồi bấm "📏 Lưu so sánh" để chồng đồ thị [C](t) giữa các điều kiện T, Xúc tác, Bề mặt...</td></tr>';
        return;
      }
      tb.innerHTML = ck.logs.map((r, i) => `
        <tr>
          <td class="py-1 px-1.5 text-slate-400">#${ck.logs.length - i}</td>
          <td class="py-1 px-1.5 text-cyan-300 font-sans">${r.cond}</td>
          <td class="py-1 px-1.5 text-rose-300">${r.T}</td>
          <td class="py-1 px-1.5 text-amber-300 font-bold">${r.t50 ? r.t50.toFixed(1) + 's' : '--'}</td>
          <td class="py-1 px-1.5 text-violet-300">${r.effPct.toFixed(1)}%</td>
          <td class="py-1 px-1.5 text-emerald-300 font-bold">${r.yldPct.toFixed(0)}%</td>
        </tr>
      `).join('');
    }

    function ckExportCSV() {
      if (!ck.logs.length && ck.t > 0.4) ckRecordRun();
      if (!ck.logs.length) { showToast('Hãy chạy phản ứng trước khi xuất CSV!', 'info'); return; }
      let csv = '\uFEFFLan,Dieu kien,Nhiet do T (K),Thoi gian t50% (s),Ti le va cham hieu qua (%),Hieu suat (%)\n';
      ck.logs.slice().reverse().forEach((r, i) => {
        csv += `${i + 1},"${r.cond}",${r.T},${r.t50 ? r.t50.toFixed(2) : ''},${r.effPct.toFixed(2)},${r.yldPct.toFixed(1)}\n`;
      });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
      a.download = `VLab_TocDoPhanUng_${ck.mode}.csv`;
      a.click();
      showToast('Đã xuất bảng thí nghiệm Tốc độ phản ứng (.csv)!', 'success');
    }

    function ckUpdateHUD() {
      const rem = Math.max(0, ck.C - ck.prod);
      const yld = (ck.prod / Math.max(1, ck.C)) * 100;
      const effPct = ck.totalColl > 0 ? (ck.effColl / ck.totalColl) * 100 : 0;
      const kRel = ckRelativeK();

      const setT = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
      setT('ck-prod', `${ck.prod} / ${ck.C}`);
      setT('ck-react', `Còn: ${rem * 2} hạt A,B`);
      setT('ck-yield', yld.toFixed(1) + ' %');
      setT('ck-t50', ck.t50 ? `t₅₀% = ${ck.t50.toFixed(1)} s` : 't₅₀% = -- s');
      setT('ck-eff-rate', effPct.toFixed(1) + ' %');
      setT('ck-coll-cnt', `${ck.effColl} / ${ck.totalColl} va chạm`);
      setT('ck-ea', `${ckEaKj()} kJ/mol`);
      setT('ck-krel', `Tốc độ: ${kRel.toFixed(1)}× chuẩn`);
      setT('ck-status-badge', `t = ${ck.t.toFixed(1)} s • T = ${ck.T} K${ck.cat ? ' • Xúc tác' : ''}`);
      setT('ck-rate-txt', `v = ${ck.instRate.toFixed(2)} hạt/s`);

      const bp = document.getElementById('ck-bar-prod'), br = document.getElementById('ck-bar-react');
      if (bp) bp.style.width = yld + '%';
      if (br) br.style.width = (100 - yld) + '%';
    }

    function stepChemKinetics(dt) {
      const scale = document.getElementById('ck-slow')?.checked ? 0.5 : 1.0;
      const effDt = dt * scale;
      const xMax = ck.mode === 'homo' ? Math.max(0.45, Math.min(0.96, 0.96 / Math.pow(ck.P, 0.55))) : 0.96;

      if (ck.running) {
        ck.t += effDt;
        const speedMul = Math.sqrt(ck.T / 300) * 0.34;
        const probBase = ckReactionProb();

        // Di chuyển hạt & nảy tường
        ck.pts.forEach(p => {
          if (p.type === 'DONE') return;
          if (p.cd > 0) p.cd = Math.max(0, p.cd - effDt);
          if (p.fixed) return;
          p.x += p.vx * effDt * speedMul;
          p.y += p.vy * effDt * speedMul;
          if (p.x < 0.03) { p.x = 0.03; p.vx = Math.abs(p.vx); }
          if (p.x > xMax) { p.x = xMax; p.vx = -Math.abs(p.vx); }
          if (p.y < 0.04) { p.y = 0.04; p.vy = Math.abs(p.vy); }
          if (p.y > 0.96) { p.y = 0.96; p.vy = -Math.abs(p.vy); }
        });

        // Kiểm tra va chạm thực 2D giữa A và B
        const hitDist = 0.036;
        const n = ck.pts.length;
        for (let i = 0; i < n; i++) {
          const p1 = ck.pts[i];
          if (p1.type !== 'A' || p1.cd > 0) continue;
          for (let j = 0; j < n; j++) {
            const p2 = ck.pts[j];
            if (p2.type !== 'B' || p2.cd > 0) continue;
            const dx = p1.x - p2.x, dy = p1.y - p2.y;
            const d2 = dx * dx + dy * dy;
            if (d2 < hitDist * hitDist) {
              ck.totalColl++;
              // Năng lượng va chạm tương đối + có gần tâm xúc tác không
              let nearCat = false;
              if (ck.cat) {
                nearCat = ck.catSites.some(s => Math.hypot(p1.x - s.x * xMax, p1.y - s.y) < 0.14);
              }
              const relV = Math.hypot(p1.vx - p2.vx, p1.vy - p2.vy);
              const effProb = Math.min(0.96, probBase * (0.65 + relV * 0.35) * (nearCat ? 1.55 : 1.0));

              if (Math.random() < effProb) {
                // VA CHẠM HIỆU QUẢ -> TẠO SẢN PHẨM C
                p1.type = 'C';
                p1.fixed = false;
                p1.vx = (p1.vx + p2.vx) * 0.48;
                p1.vy = (p1.vy + p2.vy) * 0.48;
                p2.type = 'DONE';
                ck.prod++;
                ck.effColl++;
                if (ck.t50 === null && ck.prod >= ck.C * 0.5) ck.t50 = ck.t;
                ck.sparks.push({ x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2, life: 1.0, ok: true });
              } else {
                // Va chạm không hiệu quả -> Nảy đàn hồi
                p1.cd = 0.18; p2.cd = 0.18;
                if (!p1.fixed) {
                  const tx = p1.vx, ty = p1.vy;
                  p1.vx = p2.vx; p1.vy = p2.vy; p2.vx = tx; p2.vy = ty;
                } else {
                  p2.vx *= -1; p2.vy *= -1;
                  const dist = Math.max(0.001, Math.sqrt(d2));
                  p2.x = p1.x - (dx / dist) * (hitDist * 1.05);
                  p2.y = p1.y - (dy / dist) * (hitDist * 1.05);
                }
                ck.sparks.push({ x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2, life: 0.7, ok: false });
              }
              break;
            }
          }
        }

        // Cập nhật tia lóe va chạm
        ck.sparks.forEach(s => { s.life -= effDt * 2.6; });
        ck.sparks = ck.sparks.filter(s => s.life > 0);

        if (ck.t - ck.lastHistT >= 0.15) {
          const prev = ck.hist[ck.hist.length - 1];
          ck.instRate = prev ? Math.max(0, (ck.prod - prev.c) / Math.max(0.05, ck.t - prev.t)) : 0;
          ck.hist.push({ t: ck.t, a: ck.C - ck.prod, c: ck.prod });
          if (ck.hist.length > 260) ck.hist.shift();
          ck.lastHistT = ck.t;
        }

        if (ck.prod >= ck.C) {
          ck.running = false;
          document.getElementById('ck-btn-play').textContent = '✓ Hoàn thành';
          showToast(`Phản ứng hoàn tất sau ${ck.t.toFixed(1)} s (t₅₀% = ${ck.t50 ? ck.t50.toFixed(1) : '--'} s)!`, 'success');
        }
        ckUpdateHUD();
      }

      // === VẼ BÌNH PHẢN ỨNG 2D SÁNG MINH HỌA ===
      const c = setupCanvas('cv-ck');
      if (c) {
        const { ctx, w, h } = c;
        ctx.fillStyle = '#F8FBFF'; ctx.fillRect(0, 0, w, h);

        const padX = 16, padY = 16;
        const fullW = w - padX * 2, boxH = h - padY * 2;
        const activeW = fullW * ((xMax - 0.01) / 0.95);

        // Nền vùng phản ứng ánh hồng/xanh theo nhiệt độ T
        const hotFrac = Math.max(0, Math.min(1, (ck.T - 250) / 350));
        const chamberBg = ctx.createLinearGradient(padX, padY, padX, padY + boxH);
        chamberBg.addColorStop(0, `rgba(${Math.round(235 + hotFrac * 20)}, ${Math.round(246 - hotFrac * 24)}, ${Math.round(255 - hotFrac * 35)}, 0.85)`);
        chamberBg.addColorStop(1, '#FFFFFF');
        ctx.fillStyle = chamberBg;
        ctx.fillRect(padX, padY, activeW, boxH);

        // Vùng trống bên phải piston (khi nén áp suất P > 1)
        if (ck.mode === 'homo' && activeW < fullW - 4) {
          ctx.fillStyle = '#E2E8F0';
          ctx.fillRect(padX + activeW, padY, fullW - activeW, boxH);
          // Thanh piston nén
          const pX = padX + activeW;
          ctx.fillStyle = '#475569'; ctx.fillRect(pX - 5, padY, 10, boxH);
          ctx.fillStyle = '#64748B'; ctx.fillRect(pX + 5, padY + boxH / 2 - 8, fullW - activeW - 5, 16);
          ctx.fillStyle = '#0F172A'; ctx.font = 'bold 9px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
          ctx.fillText(`P=${ck.P.toFixed(1)}atm`, pX + (fullW - activeW) / 2, padY + boxH / 2 - 14);
        }

        // Viền bình thủy tinh
        ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 2;
        ctx.strokeRect(padX, padY, fullW, boxH);

        // Nếu bật Xúc tác -> Vẽ 5 tâm xúc tác dị thể/bề mặt trong bình
        if (ck.cat) {
          ck.catSites.forEach(s => {
            const sx = padX + s.x * activeW, sy = padY + s.y * boxH;
            ctx.fillStyle = 'rgba(124, 58, 237, 0.12)';
            ctx.beginPath(); ctx.arc(sx, sy, 22, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#7C3AED';
            ctx.fillRect(sx - 5, sy - 5, 10, 10);
            ctx.fillStyle = '#6D28D9'; ctx.font = 'bold 8px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
            ctx.fillText('XT', sx, sy - 9);
          });
        }

        const toPx = x => padX + (x / Math.max(0.1, xMax)) * (activeW - 12) + 6;
        const toPy = y => padY + y * (boxH - 12) + 6;

        // Vẽ các tia lóe va chạm (xanh lục = hiệu quả, xám = không hiệu quả)
        ck.sparks.forEach(s => {
          const sx = toPx(s.x), sy = toPy(s.y);
          ctx.strokeStyle = s.ok ? `rgba(5, 150, 105, ${s.life})` : `rgba(148, 163, 184, ${s.life * 0.7})`;
          ctx.lineWidth = s.ok ? 2.2 : 1.2;
          ctx.beginPath(); ctx.arc(sx, sy, (1 - s.life) * (s.ok ? 22 : 11) + 4, 0, Math.PI * 2); ctx.stroke();
        });

        // Vẽ các phân tử A, B và sản phẩm kép C (A-B)
        ck.pts.forEach(p => {
          if (p.type === 'DONE') return;
          const px = toPx(p.x), py = toPy(p.y);
          if (p.type === 'A') {
            ctx.fillStyle = p.fixed ? '#1D4ED8' : '#2563EB';
            ctx.beginPath(); ctx.arc(px, py, p.fixed ? 6.0 : 5.0, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 1; ctx.stroke();
          } else if (p.type === 'B') {
            ctx.fillStyle = '#F59E0B';
            ctx.beginPath(); ctx.arc(px, py, 4.8, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 1; ctx.stroke();
          } else if (p.type === 'C') {
            // Phân tử sản phẩm đôi A-B màu xanh lục
            ctx.fillStyle = '#059669';
            ctx.beginPath(); ctx.arc(px - 3, py, 4.6, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#10B981';
            ctx.beginPath(); ctx.arc(px + 3, py, 4.4, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 0.9;
            ctx.beginPath(); ctx.arc(px + 3, py, 4.4, 0, Math.PI * 2); ctx.stroke();
          }
        });

        ctx.restore();
      }

      ckDrawGraph();
    }

    function ckDrawGraph() {
      const c = setupCanvas('cv-ck-graph');
      if (!c) return;
      const { ctx, w, h } = c;
      ctx.fillStyle = '#FAFDFE'; ctx.fillRect(0, 0, w, h);

      const padL = 38, padR = 14, padT = 14, padB = 22;
      const pw = Math.max(10, w - padL - padR), ph = Math.max(10, h - padT - padB);

      ctx.strokeStyle = '#E6EFF9'; ctx.lineWidth = 1;
      for (let i = 0; i <= 4; i++) {
        const gy = padT + (i / 4) * ph;
        ctx.beginPath(); ctx.moveTo(padL, gy); ctx.lineTo(padL + pw, gy); ctx.stroke();
      }
      ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(padL, padT); ctx.lineTo(padL, padT + ph); ctx.lineTo(padL + pw, padT + ph); ctx.stroke();

      ctx.font = '9px "JetBrains Mono", monospace'; ctx.fillStyle = '#64748B';

      if (ck.graphMode === 'conc') {
        const maxT = Math.max(12, ck.t, ...ck.savedRuns.map(r => r.hist[r.hist.length - 1]?.t || 0));
        const toX = t => padL + Math.min(1, t / maxT) * pw;
        const toY = pct => padT + ph - (pct / 100) * ph;

        ctx.textAlign = 'right';
        ctx.fillText('100%', padL - 3, padT + 7);
        ctx.fillText('50%', padL - 3, padT + ph / 2 + 3);
        ctx.fillText('0%', padL - 3, padT + ph + 2);
        ctx.textAlign = 'center';
        ctx.fillText('0s', padL, h - 6);
        ctx.fillText(`${(maxT / 2).toFixed(0)}s`, padL + pw / 2, h - 6);
        ctx.fillText(`${maxT.toFixed(0)}s`, padL + pw - 8, h - 6);

        // Đường 50% (t_1/2)
        ctx.strokeStyle = 'rgba(148,163,184,0.45)'; ctx.setLineDash([3, 3]);
        ctx.beginPath(); ctx.moveTo(padL, toY(50)); ctx.lineTo(padL + pw, toY(50)); ctx.stroke();

        // Các đường chạy cũ đã lưu để so sánh
        ck.savedRuns.forEach(run => {
          if (run.hist.length < 2) return;
          ctx.strokeStyle = run.color; ctx.lineWidth = 1.6; ctx.setLineDash([4, 3]); ctx.beginPath();
          run.hist.forEach((p, i) => i ? ctx.lineTo(toX(p.t), toY(p.pct)) : ctx.moveTo(toX(p.t), toY(p.pct)));
          ctx.stroke();
        });
        ctx.setLineDash([]);

        // Đường [A] giảm và [C] tăng hiện tại
        if (ck.hist.length > 1) {
          ctx.strokeStyle = '#2563EB'; ctx.lineWidth = 1.8; ctx.beginPath();
          ck.hist.forEach((p, i) => {
            const pctA = (p.a / ck.C) * 100;
            i ? ctx.lineTo(toX(p.t), toY(pctA)) : ctx.moveTo(toX(p.t), toY(pctA));
          });
          ctx.stroke();

          ctx.strokeStyle = '#059669'; ctx.lineWidth = 2.4; ctx.beginPath();
          ck.hist.forEach((p, i) => {
            const pctC = (p.c / ck.C) * 100;
            i ? ctx.lineTo(toX(p.t), toY(pctC)) : ctx.moveTo(toX(p.t), toY(pctC));
          });
          ctx.stroke();
        }
      } else if (ck.graphMode === 'ea') {
        // Giản đồ năng lượng hoạt hóa Ea (Reaction Coordinate)
        const yReact = padT + ph * 0.56;
        const yProd  = padT + ph * 0.80;
        const yPeak0 = padT + ph * 0.12; // Ea = 55 kJ/mol
        const yPeakC = padT + ph * 0.34; // Ea' = 32 kJ/mol (có xúc tác)

        ctx.textAlign = 'right';
        ctx.fillText('E', padL - 5, padT + 8);
        ctx.textAlign = 'center';
        ctx.fillText('Tiến trình phản ứng →', padL + pw / 2, h - 6);

        const drawBarrier = (peakY, col, dash, lw) => {
          ctx.strokeStyle = col; ctx.lineWidth = lw;
          ctx.setLineDash(dash); ctx.beginPath();
          ctx.moveTo(padL + 8, yReact);
          ctx.lineTo(padL + pw * 0.24, yReact);
          ctx.bezierCurveTo(padL + pw * 0.38, yReact, padL + pw * 0.42, peakY, padL + pw * 0.50, peakY);
          ctx.bezierCurveTo(padL + pw * 0.58, peakY, padL + pw * 0.64, yProd, padL + pw * 0.78, yProd);
          ctx.lineTo(padL + pw - 8, yProd);
          ctx.stroke(); ctx.setLineDash([]);
        };

        // Không xúc tác (nét đứt nếu đang bật xúc tác, nét liền nếu tắt)
        drawBarrier(yPeak0, ck.cat ? '#94A3B8' : '#DC2626', ck.cat ? [4, 4] : [], ck.cat ? 1.6 : 2.5);
        if (ck.cat) {
          drawBarrier(yPeakC, '#7C3AED', [], 2.6);
        }

        // Nhãn Chất đầu, Sản phẩm, Ea, ΔH
        ctx.font = 'bold 9px "JetBrains Mono", monospace';
        ctx.fillStyle = '#1D4ED8'; ctx.textAlign = 'left'; ctx.fillText('A + B', padL + 10, yReact - 5);
        ctx.fillStyle = '#059669'; ctx.textAlign = 'right'; ctx.fillText('C (ΔH < 0)', padL + pw - 10, yProd - 5);

        const activePeak = ck.cat ? yPeakC : yPeak0;
        ctx.strokeStyle = ck.cat ? '#7C3AED' : '#DC2626'; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(padL + pw * 0.50, yReact); ctx.lineTo(padL + pw * 0.50, activePeak); ctx.stroke();
        ctx.fillStyle = ck.cat ? '#6D28D9' : '#DC2626'; ctx.textAlign = 'left';
        ctx.fillText(`Eₐ = ${ckEaKj()} kJ/mol`, padL + pw * 0.52, (yReact + activePeak) / 2);
      } else {
        // Phổ phân bố năng lượng Maxwell–Boltzmann tại nhiệt độ T & ngưỡng Ea
        const maxE = 110; // kJ/mol
        const ea = ckEaKj();
        const kT = (ck.T / 300) * 20; // năng lượng đặc trưng
        const toX = E => padL + (E / maxE) * pw;
        const mbVal = E => (E / (kT * kT)) * Math.exp(-E / kT);
        const peakVal = Math.max(1e-5, mbVal(kT));
        const toY = v => padT + ph - Math.min(1, v / (peakVal * 1.12)) * ph;

        ctx.textAlign = 'center';
        ctx.fillText('Năng lượng động học phân tử E (kJ/mol)', padL + pw / 2, h - 6);

        // Tô diện tích vùng phân tử có E >= Ea (va chạm hiệu quả)
        ctx.fillStyle = ck.cat ? 'rgba(124, 58, 237, 0.28)' : 'rgba(5, 150, 105, 0.28)';
        ctx.beginPath();
        ctx.moveTo(toX(ea), padT + ph);
        for (let E = ea; E <= maxE; E += 1) {
          ctx.lineTo(toX(E), toY(mbVal(E)));
        }
        ctx.lineTo(toX(maxE), padT + ph); ctx.closePath(); ctx.fill();

        // Đường cong phân bố Maxwell-Boltzmann
        ctx.strokeStyle = '#2563EB'; ctx.lineWidth = 2.2; ctx.beginPath();
        for (let E = 0; E <= maxE; E += 1) {
          const px = toX(E), py = toY(mbVal(E));
          E === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
        }
        ctx.stroke();

        // Vạch thẳng đứng ngưỡng năng lượng hoạt hóa Ea
        const eaX = toX(ea);
        ctx.strokeStyle = ck.cat ? '#7C3AED' : '#DC2626'; ctx.lineWidth = 2; ctx.setLineDash([4, 3]);
        ctx.beginPath(); ctx.moveTo(eaX, padT); ctx.lineTo(eaX, padT + ph); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = ck.cat ? '#6D28D9' : '#DC2626'; ctx.font = 'bold 9px "JetBrains Mono", monospace'; ctx.textAlign = 'left';
        ctx.fillText(`Eₐ=${ea}kJ`, eaX + 4, padT + 12);
        const fracAbove = (1 + ea / kT) * Math.exp(-ea / kT) * 100;
        ctx.fillStyle = '#047857';
        ctx.fillText(`Vượt rào: ${fracAbove.toFixed(1)}%`, eaX + 4, padT + 24);
      }
      ctx.restore();
    }


    // =========================================================================
    // 18. HÓA HỌC: PIN ĐIỆN HÓA GALVANI & PHƯƠNG TRÌNH NERNST (LỚP 12 – PRO)
    // =========================================================================
    // (CE_METALS đã chuyển về js/core/app-core.js để dùng chung)
    const CE_ORDER = ['Mg', 'Zn', 'Fe', 'Pb', 'Cu', 'Ag'];

    const ce = {
      left: 'Zn', right: 'Cu', pair: 'Zn-Cu',
      cL0: 1.00, cR0: 1.00, cL: 1.00, cR: 1.00, T: 298,
      closed: true, bridge: true, graphMode: 'scale',
      t: 0, phase: 0, qMolE: 0, // số mol e đã chuyển qua mạch (scale nhỏ để thấy mòn/bám điện cực)
      hist: [], logs: [], ionsAnim: [],
      bridgeBox: { x: 0, y: 0, w: 0, h: 0 }, clickInited: false
    };

    function ceHalfPotential(metalKey, conc) {
      const m = CE_METALS[metalKey] || CE_METALS.Zn;
      const R = 8.314, F = 96485;
      const cEff = Math.max(1e-4, conc);
      // Phương trình Nernst cho bán phản ứng M^n+ + ne -> M: E = E0 + (RT/nF)*ln([M^n+])
      return m.E0 + ((R * ce.T) / (m.n * F)) * Math.log(cEff);
    }

    function ceCellState() {
      const mL = CE_METALS[ce.left], mR = CE_METALS[ce.right];
      const EL = ceHalfPotential(ce.left, ce.cL);
      const ER = ceHalfPotential(ce.right, ce.cR);
      const leftIsAnode = EL <= ER;
      const anodeSide = leftIsAnode ? 'L' : 'R';
      const an = leftIsAnode ? mL : mR;
      const ca = leftIsAnode ? mR : mL;
      const cAn = leftIsAnode ? ce.cL : ce.cR;
      const cCa = leftIsAnode ? ce.cR : ce.cL;
      const Ean = leftIsAnode ? EL : ER;
      const Eca = leftIsAnode ? ER : EL;
      const Ecell = Math.max(0, Eca - Ean);
      const E0cell = ca.E0 - an.E0;
      const nLCM = (an.n === ca.n) ? an.n : (an.n * ca.n);
      const dGkj = -(nLCM * 96.485 * Ecell); // kJ/mol
      const active = ce.closed && ce.bridge && Ecell > 0.002;
      return { mL, mR, EL, ER, leftIsAnode, anodeSide, an, ca, cAn, cCa, Ean, Eca, Ecell, E0cell, nLCM, dGkj, active };
    }

    function ceInitClick() {
      if (ce.clickInited) return;
      const cv = document.getElementById('cv-ce');
      if (!cv) return;
      ce.clickInited = true;
      cv.addEventListener('click', e => {
        const rect = cv.getBoundingClientRect();
        const mx = e.clientX - rect.left, my = e.clientY - rect.top;
        const b = ce.bridgeBox;
        if (mx >= b.x - 10 && mx <= b.x + b.w + 10 && my >= b.y - 10 && my <= b.y + b.h + 10) {
          ceToggleBridge();
        }
      });
    }

    function ceToggle() {
      ce.closed = !ce.closed;
      document.getElementById('ce-btn-play').textContent = ce.closed ? '⚡ Ngắt mạch' : '▶ Đóng mạch';
      ceUpdateUI();
    }

    function ceToggleBridge() {
      ce.bridge = !ce.bridge;
      const b = document.getElementById('ce-btn-bridge');
      if (b) {
        b.textContent = ce.bridge ? '🌉 Cầu muối: LẮP' : '🚫 Cầu muối: THÁO';
        b.className = ce.bridge
          ? 'px-2.5 py-1.5 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-300 border border-cyan-500/40 font-bold'
          : 'px-2.5 py-1.5 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 text-rose-300 border border-rose-500/40 font-bold';
      }
      ceUpdateUI();
      showToast(ce.bridge ? 'Đã lắp Cầu muối KNO₃: Mạch ion khép kín, pin phát điện!' : '⚠ Đã tháo Cầu muối: Mạch ion bị hở, suất điện động tụt về 0 V!', ce.bridge ? 'success' : 'error');
    }

    function ceSetGraphMode(mode) {
      ce.graphMode = mode;
      ['scale', 'discharge'].forEach(m => {
        const b = document.getElementById('ce-gm-' + m);
        if (!b) return;
        b.className = m === mode
          ? 'ce-gm-btn px-2.5 py-1 rounded-lg bg-teal-500/20 text-teal-300 border border-teal-500/50 font-bold transition'
          : 'ce-gm-btn px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 border border-slate-700 font-medium transition';
      });
      const sub = document.getElementById('ce-graph-sub');
      if (sub) sub.textContent = mode === 'scale' ? 'E°_pin = E°_Cathode − E°_Anode' : 'Diễn biến E_pin(t) khi phóng điện';
      ceDrawGraph();
    }

    function ceSelectPair(p) {
      const parts = String(p || 'Zn-Cu').split('-');
      if (parts.length === 2 && CE_METALS[parts[0]] && CE_METALS[parts[1]]) {
        ce.left = parts[0]; ce.right = parts[1]; ce.pair = p;
      }
      document.getElementById('ce-cL').value = 1.00;
      document.getElementById('ce-cR').value = 1.00;
      document.getElementById('ce-T').value = 298;
      ceHighlightButtons();
      ceResetRun();
    }

    function ceSetHalf(side, key) {
      if (!CE_METALS[key]) return;
      if (side === 'L') ce.left = key; else ce.right = key;
      ce.pair = `${ce.left}-${ce.right}`;
      ceHighlightButtons();
      ceResetRun();
    }

    function ceHighlightButtons() {
      document.querySelectorAll('.ce-p-btn').forEach(b => {
        b.className = 'ce-p-btn py-1.5 px-1.5 rounded-lg bg-slate-800 text-slate-300 border border-slate-700 font-semibold transition';
      });
      const presetBtn = document.getElementById('ce-p-' + ce.pair);
      if (presetBtn) presetBtn.className = 'ce-p-btn py-1.5 px-1.5 rounded-lg bg-teal-500/20 text-teal-200 border border-teal-500/50 font-bold transition';

      CE_ORDER.forEach(k => {
        const bL = document.getElementById('ce-L-' + k);
        const bR = document.getElementById('ce-R-' + k);
        if (bL) bL.className = k === ce.left
          ? 'ce-L-btn py-1 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 font-bold'
          : 'ce-L-btn py-1 rounded bg-slate-800 border border-slate-700 font-semibold';
        if (bR) bR.className = k === ce.right
          ? 'ce-R-btn py-1 rounded bg-amber-500/20 text-amber-300 border border-amber-500/50 font-bold'
          : 'ce-R-btn py-1 rounded bg-slate-800 border border-slate-700 font-semibold';
      });
    }

    function ceUpdateParams() {
      ce.cL0 = parseFloat(document.getElementById('ce-cL')?.value || 1.00);
      ce.cR0 = parseFloat(document.getElementById('ce-cR')?.value || 1.00);
      ce.T   = parseFloat(document.getElementById('ce-T')?.value  || 298);
      ce.cL = ce.cL0; ce.cR = ce.cR0;
      ce.t = 0; ce.qMolE = 0;
      const st = ceCellState();
      ce.hist = [{ t: 0, E: st.Ecell }];
      ceUpdateUI();
    }

    function ceResetRun() {
      ceInitClick();
      ceUpdateParams();
      ce.ionsAnim = Array.from({ length: 12 }, (_, i) => ({ prog: i / 12, kind: i % 2 === 0 ? 'NO3' : 'K' }));
      ceUpdateUI();
    }

    function ceRecordSample() {
      const st = ceCellState();
      ce.logs.unshift({
        pin: `${st.an.sym}→${st.ca.sym}`,
        conc: `${st.cAn.toFixed(2)}/${st.cCa.toFixed(2)}`,
        E0: st.E0cell, E: st.Ecell, dG: st.dGkj
      });
      if (ce.logs.length > 14) ce.logs.pop();
      ceRenderLogs();
      showToast(`Đã ghi số liệu pin ${st.an.sym}–${st.ca.sym}: E = ${st.Ecell.toFixed(3)} V, ΔG = ${st.dGkj.toFixed(1)} kJ/mol`, 'success');
    }

    function ceClearLogs() {
      ce.logs = [];
      ceRenderLogs();
    }

    function ceRenderLogs() {
      const tb = document.getElementById('ce-log-body');
      if (!tb) return;
      if (!ce.logs.length) {
        tb.innerHTML = '<tr><td colspan="5" class="py-3 text-slate-500 font-sans">Thử ghép các cặp kim loại hoặc thay đổi nồng độ C_L, C_R rồi bấm "📏 Ghi" để so sánh...</td></tr>';
        return;
      }
      tb.innerHTML = ce.logs.map(r => `
        <tr>
          <td class="py-1 px-1.5 font-bold text-slate-200">${r.pin}</td>
          <td class="py-1 px-1.5 text-cyan-300">${r.conc}</td>
          <td class="py-1 px-1.5 text-slate-400">${r.E0.toFixed(2)}</td>
          <td class="py-1 px-1.5 text-emerald-300 font-bold">${r.E.toFixed(3)} V</td>
          <td class="py-1 px-1.5 text-rose-300">${r.dG.toFixed(1)}</td>
        </tr>
      `).join('');
    }

    function ceExportCSV() {
      if (!ce.logs.length) ceRecordSample();
      let csv = '\uFEFFPin (Anode->Cathode),Nong do C_A/C_C (M),E chuan (V),E Nernst (V),Delta G (kJ/mol)\n';
      ce.logs.slice().reverse().forEach(r => {
        csv += `${r.pin},${r.conc},${r.E0.toFixed(3)},${r.E.toFixed(4)},${r.dG.toFixed(2)}\n`;
      });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
      a.download = `VLab_PinGalvani_${ce.pair}.csv`;
      a.click();
      showToast('Đã xuất bảng thực hành Pin điện hóa Galvani (.csv)!', 'success');
    }

    function ceUpdateUI() {
      const st = ceCellState();
      const setT = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };

      setT('ce-cL-val', ce.cL.toFixed(2));
      setT('ce-cR-val', ce.cR.toFixed(2));
      setT('ce-T-val', `${ce.T} K (${Math.round(ce.T - 273)}°C)`);

      const shownV = (ce.closed && ce.bridge) ? st.Ecell : 0;
      setT('ce-emf', shownV.toFixed(2) + ' V');
      setT('ce-emf0', `E° = ${st.E0cell.toFixed(2)} V`);
      setT('ce-anode', `${st.an.sym} (${st.an.E0 >= 0 ? '+' : ''}${st.an.E0.toFixed(2)} V)`);
      setT('ce-cathode', `${st.ca.sym} (${st.ca.E0 >= 0 ? '+' : ''}${st.ca.E0.toFixed(2)} V)`);
      setT('ce-flow', st.Ecell < 0.002 ? 'Cân bằng (0 V)' : `${st.an.sym} → ${st.ca.sym}`);
      setT('ce-dg', `ΔG = ${st.dGkj.toFixed(1)} kJ/mol`);

      // Biến thiên khối lượng điện cực (mg) theo định luật Faraday: m = M * n_e / n
      const dmA_mg = (ce.qMolE / st.an.n) * st.an.M * 1000;
      const dmC_mg = (ce.qMolE / st.ca.n) * st.ca.M * 1000;
      setT('ce-dm-a', `−${dmA_mg.toFixed(1)} mg (mòn)`);
      setT('ce-dm-c', `+${dmC_mg.toFixed(1)} mg (bám)`);

      // Trạng thái mạch
      const sb = document.getElementById('ce-status-badge');
      if (sb) {
        if (!ce.bridge) {
          sb.textContent = '⚠ Mạch ion hở (Thiếu cầu muối)';
          sb.className = 'font-mono text-[11px] px-2 py-0.5 rounded-full bg-rose-500/15 text-rose-300 border border-rose-500/40 font-bold';
        } else if (!ce.closed) {
          sb.textContent = 'Mạch ngoài đang ngắt (Đo hở mạch)';
          sb.className = 'font-mono text-[11px] px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/40 font-bold';
        } else if (st.Ecell < 0.002) {
          sb.textContent = 'Pin đạt cân bằng (E = 0 V)';
          sb.className = 'font-mono text-[11px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 border border-slate-700 font-bold';
        } else {
          sb.textContent = ce.left === ce.right ? '★ Pin nồng độ đang hoạt động' : 'Mạch kín • Đang phát điện';
          sb.className = 'font-mono text-[11px] px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/35 font-bold';
        }
      }

      // Sơ đồ pin chuẩn IUPAC
      setT('ce-iupac', `(−) ${st.an.sym}(s) | ${st.an.ion}(${st.cAn.toFixed(2)} M) || ${st.ca.ion}(${st.cCa.toFixed(2)} M) | ${st.ca.sym}(s) (+)`);

      // Bán phản ứng oxi hóa / khử & phản ứng tổng cân bằng electron
      const rxEl = document.getElementById('ce-reactions');
      if (rxEl) {
        const cA = st.nLCM / st.an.n, cC = st.nLCM / st.ca.n;
        const kA = cA === 1 ? '' : String(cA), kC = cC === 1 ? '' : String(cC);
        rxEl.innerHTML = `
          <div class="text-cyan-400"><strong>Anode (−) [Oxi hóa]:</strong> ${kA}${st.an.sym}(s) → ${kA}${st.an.ion} + ${st.nLCM}e⁻</div>
          <div class="text-amber-400"><strong>Cathode (+) [Khử]:</strong> ${kC}${st.ca.ion} + ${st.nLCM}e⁻ → ${kC}${st.ca.sym}(s)</div>
          <div class="text-emerald-400 pt-1 border-t border-slate-800"><strong>Tổng:</strong> ${kA}${st.an.sym} + ${kC}${st.ca.ion} → ${kA}${st.an.ion} + ${kC}${st.ca.sym}</div>
        `;
      }

      ceDrawGraph();
      updateAITutorContextUI();
    }

    function stepChemElectrochem(dt) {
      const st = ceCellState();
      if (st.active) {
        const fastMul = document.getElementById('ce-fast')?.checked ? 3.2 : 1.0;
        const effDt = dt * fastMul;
        ce.t += effDt;
        ce.phase = (ce.phase + effDt * (28 + st.Ecell * 22)) % 1000;

        // Phóng điện dần làm tăng nhẹ nồng độ ion Anode và giảm dần nồng độ ion Cathode
        const dMolE = effDt * st.Ecell * 0.0018;
        ce.qMolE += dMolE;
        const dAn = dMolE / st.an.n, dCa = dMolE / st.ca.n;
        if (st.leftIsAnode) {
          ce.cL = Math.min(2.5, ce.cL + dAn * 6);
          ce.cR = Math.max(0.002, ce.cR - dCa * 6);
        } else {
          ce.cR = Math.min(2.5, ce.cR + dAn * 6);
          ce.cL = Math.max(0.002, ce.cL - dCa * 6);
        }

        // Di chuyển ion trong cầu muối
        ce.ionsAnim.forEach(io => {
          io.prog = (io.prog + effDt * 0.22) % 1;
        });

        const stNow = ceCellState();
        if (!ce.hist.length || ce.t - ce.hist[ce.hist.length - 1].t >= 0.25) {
          ce.hist.push({ t: ce.t, E: stNow.Ecell });
          if (ce.hist.length > 180) ce.hist.shift();
        }
        ceUpdateUI();
      }

      // === VẼ SƠ ĐỒ PIN GALVANI SÁNG MINH HỌA HỌC ĐƯỜNG ===
      const c = setupCanvas('cv-ce');
      if (!c) return;
      const { ctx, w, h } = c;

      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#F5FAFF'); bg.addColorStop(1, '#FFFFFF');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

      const bW = Math.min(165, w * 0.30), bH = h * 0.44;
      const bY = h * 0.48;
      const bLX = w * 0.24 - bW / 2;
      const bRX = w * 0.76 - bW / 2;
      const rodLX = bLX + bW * 0.35;
      const rodRX = bRX + bW * 0.65;
      const wireY = 50;

      // Vẽ 2 Cốc dung dịch (Trái & Phải) với màu dung dịch đậm nhạt theo nồng độ
      const drawBeaker = (bx, m, conc, isAnode) => {
        const alpha = Math.min(0.78, Math.max(0.12, m.solAlpha * (0.4 + conc * 0.65)));
        ctx.fillStyle = `rgba(${m.solRGB[0]},${m.solRGB[1]},${m.solRGB[2]},${alpha})`;
        ctx.fillRect(bx + 3, bY + 22, bW - 6, bH - 24);
        // Mặt thoáng dung dịch
        ctx.strokeStyle = `rgba(${m.solRGB[0]},${m.solRGB[1]},${m.solRGB[2]},0.9)`; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(bx + 3, bY + 22); ctx.lineTo(bx + bW - 3, bY + 22); ctx.stroke();

        // Thành cốc thủy tinh
        ctx.strokeStyle = '#64748B'; ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(bx, bY); ctx.lineTo(bx, bY + bH); ctx.lineTo(bx + bW, bY + bH); ctx.lineTo(bx + bW, bY);
        ctx.stroke();

        // Nhãn dung dịch dưới đáy cốc
        ctx.fillStyle = '#334155'; ctx.font = 'bold 10px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText(`${m.salt} (${conc.toFixed(2)}M)`, bx + bW / 2, bY + bH + 16);
        ctx.fillStyle = isAnode ? '#1D4ED8' : '#B45309';
        ctx.fillText(isAnode ? 'ANODE (−) • Oxi hóa' : 'CATHODE (+) • Khử', bx + bW / 2, bY + bH + 29);
      };
      drawBeaker(bLX, st.mL, ce.cL, st.leftIsAnode);
      drawBeaker(bRX, st.mR, ce.cR, !st.leftIsAnode);

      // Thanh điện cực Trái & Phải (có hiệu ứng mòn Anode & bám lớp dày Cathode)
      const wearPx = Math.min(8, ce.qMolE * 95);
      const drawRod = (rx, m, isAnode) => {
        const rodTop = bY - 46, rodBot = bY + bH - 18, baseW = 24;
        const subTop = bY + 22;
        // Phần trên mặt thoáng (giữ nguyên độ dày)
        ctx.fillStyle = m.rodCol; ctx.strokeStyle = m.rodStroke; ctx.lineWidth = 1.6;
        ctx.fillRect(rx - baseW / 2, rodTop, baseW, subTop - rodTop);
        ctx.strokeRect(rx - baseW / 2, rodTop, baseW, subTop - rodTop);

        // Phần ngập trong dung dịch (mòn dần ở Anode, dày thêm ở Cathode)
        const subW = isAnode ? Math.max(8, baseW - wearPx * 1.3) : (baseW + wearPx * 1.1);
        ctx.fillStyle = m.rodCol;
        ctx.fillRect(rx - subW / 2, subTop, subW, rodBot - subTop);
        ctx.strokeRect(rx - subW / 2, subTop, subW, rodBot - subTop);

        // Nhãn kim loại & dấu cực (− / +)
        ctx.fillStyle = '#0F172A'; ctx.font = 'bold 11px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText(m.sym, rx, rodTop + 20);
        ctx.fillStyle = isAnode ? '#1D4ED8' : '#DC2626';
        ctx.font = 'bold 13px "JetBrains Mono", monospace';
        ctx.fillText(isAnode ? '−' : '+', rx + (isAnode ? -20 : 20), rodTop + 10);
      };
      drawRod(rodLX, st.mL, st.leftIsAnode);
      drawRod(rodRX, st.mR, !st.leftIsAnode);

      // === CẦU MUỐI KNO₃ (ỐNG CHỮ U TƯƠNG TÁC NHẤP ĐỂ THÁO/LẮP) ===
      const brLX = bLX + bW * 0.78, brRX = bRX + bW * 0.22;
      const brTopY = bY - 30, brBotY = bY + 72;
      ce.bridgeBox = { x: brLX - 10, y: brTopY - 12, w: (brRX - brLX) + 20, h: (brBotY - brTopY) + 18 };

      if (ce.bridge) {
        ctx.save();
        ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 22; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(brLX, brBotY); ctx.lineTo(brLX, brTopY); ctx.lineTo(brRX, brTopY); ctx.lineTo(brRX, brBotY); ctx.stroke();
        ctx.strokeStyle = '#F8FAFC'; ctx.lineWidth = 17;
        ctx.beginPath(); ctx.moveTo(brLX, brBotY); ctx.lineTo(brLX, brTopY); ctx.lineTo(brRX, brTopY); ctx.lineTo(brRX, brBotY); ctx.stroke();
        ctx.restore();

        // Nút bông ở 2 đầu cầu muối
        ctx.fillStyle = '#E2E8F0';
        ctx.fillRect(brLX - 8, brBotY - 6, 16, 10);
        ctx.fillRect(brRX - 8, brBotY - 6, 16, 10);

        ctx.fillStyle = '#0F766E'; ctx.font = 'bold 9px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText('Cầu muối KNO₃', (brLX + brRX) / 2, brTopY - 15);

        // Chuyển động ion NO₃⁻ (về Anode) và K⁺ (về Cathode) trong cầu muối
        if (document.getElementById('ce-ions')?.checked && st.active) {
          const midX = (brLX + brRX) / 2;
          ce.ionsAnim.forEach(io => {
            const toLeft = (io.kind === 'NO3') ? st.leftIsAnode : !st.leftIsAnode;
            const ix = toLeft ? (midX - io.prog * (midX - brLX)) : (midX + io.prog * (brRX - midX));
            const iy = brTopY + (io.kind === 'NO3' ? -4 : 4);
            ctx.fillStyle = io.kind === 'NO3' ? '#2563EB' : '#D97706';
            ctx.beginPath(); ctx.arc(ix, iy, 3.2, 0, Math.PI * 2); ctx.fill();
          });
          ctx.font = 'bold 8px "JetBrains Mono", monospace';
          ctx.fillStyle = '#2563EB';
          ctx.fillText(st.leftIsAnode ? '← NO₃⁻' : 'NO₃⁻ →', midX, brTopY - 3);
          ctx.fillStyle = '#D97706';
          ctx.fillText(st.leftIsAnode ? 'K⁺ →' : '← K⁺', midX, brTopY + 12);
        }
      } else {
        // Viền nét đứt báo cầu muối đã bị tháo
        ctx.strokeStyle = 'rgba(225, 29, 72, 0.55)'; ctx.lineWidth = 2; ctx.setLineDash([5, 5]);
        ctx.strokeRect(brLX - 8, brTopY - 10, (brRX - brLX) + 16, 32);
        ctx.setLineDash([]);
        ctx.fillStyle = '#BE123C'; ctx.font = 'bold 9px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText('Cầu muối đã tháo (Click để lắp)', (brLX + brRX) / 2, brTopY + 8);
      }

      // === MẠCH NGOÀI: DÂY DẪN, VÔN KẾ KỸ THUẬT SỐ & BÓNG ĐÈN LED ===
      ctx.strokeStyle = '#0F766E'; ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(rodLX, bY - 46); ctx.lineTo(rodLX, wireY);
      if (ce.closed) {
        ctx.lineTo(rodRX, wireY);
      } else {
        ctx.lineTo(w * 0.34, wireY);
        ctx.moveTo(w * 0.42, wireY); ctx.lineTo(rodRX, wireY);
      }
      ctx.lineTo(rodRX, bY - 46);
      ctx.stroke();

      // Khóa K mở (nếu đang ngắt mạch)
      if (!ce.closed) {
        ctx.strokeStyle = '#DC2626'; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.moveTo(w * 0.34, wireY); ctx.lineTo(w * 0.41, wireY - 16); ctx.stroke();
      }

      // Hạt electron e⁻ chạy dọc dây dẫn từ Anode → Cathode
      if (st.active) {
        const dirSign = st.leftIsAnode ? 1 : -1;
        const xStart = rodLX, xEnd = rodRX, span = xEnd - xStart;
        const nDots = 9;
        for (let i = 0; i < nDots; i++) {
          let f = ((i / nDots) + (dirSign * ce.phase * 0.005)) % 1;
          if (f < 0) f += 1;
          const ex = xStart + f * span;
          if (Math.abs(ex - w / 2) < 42) continue;
          ctx.fillStyle = '#F59E0B';
          ctx.beginPath(); ctx.arc(ex, wireY, 4.2, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#0F172A'; ctx.font = 'bold 7px monospace'; ctx.textAlign = 'center';
          ctx.fillText('e', ex, wireY + 2.5);
        }
        ctx.fillStyle = '#D97706'; ctx.font = 'bold 9px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText(st.leftIsAnode ? 'Dòng e⁻ ────▶' : '◀──── Dòng e⁻', w * 0.30, wireY - 12);
      }

      // Vôn kế trung tâm
      const vmX = w / 2, vmY = wireY;
      ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = st.active ? '#059669' : '#94A3B8'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(vmX, vmY, 32, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#64748B'; ctx.font = 'bold 8px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('VÔN KẾ', vmX, vmY - 12);
      ctx.fillStyle = st.active ? '#059669' : '#64748B'; ctx.font = 'bold 13px "JetBrains Mono", monospace';
      ctx.fillText((st.active ? st.Ecell : 0).toFixed(2) + 'V', vmX, vmY + 6);

      // Bóng đèn LED sáng theo suất điện động E_pin
      if (document.getElementById('ce-led')?.checked) {
        const lx = w * 0.67, ly = wireY;
        const glow = st.active ? Math.min(1, st.Ecell / 1.8) : 0;
        if (glow > 0.05) {
          const lg = ctx.createRadialGradient(lx, ly, 2, lx, ly, 26);
          lg.addColorStop(0, `rgba(250, 204, 21, ${0.75 * glow})`);
          lg.addColorStop(1, 'rgba(250, 204, 21, 0)');
          ctx.fillStyle = lg; ctx.beginPath(); ctx.arc(lx, ly, 26, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = glow > 0.05 ? `rgba(253, 224, 71, ${0.45 + glow * 0.55})` : '#E2E8F0';
        ctx.strokeStyle = glow > 0.05 ? '#D97706' : '#64748B'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.arc(lx, ly, 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#475569'; ctx.font = 'bold 8px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('LED', lx, ly - 15);
      }

      ctx.restore();
    }

    function ceDrawGraph() {
      const c = setupCanvas('cv-ce-graph');
      if (!c) return;
      const { ctx, w, h } = c;
      ctx.fillStyle = '#FAFDFE'; ctx.fillRect(0, 0, w, h);

      const padL = 40, padR = 16, padT = 16, padB = 22;
      const pw = Math.max(10, w - padL - padR), ph = Math.max(10, h - padT - padB);
      const st = ceCellState();

      if (ce.graphMode === 'scale') {
        // Thang Thế điện cực chuẩn E° từ -2.5 V đến +1.0 V
        const minE = -2.6, maxE = 1.1;
        const toX = E => padL + ((E - minE) / (maxE - minE)) * pw;
        const axisY = padT + ph * 0.58;

        // Vạch trục số thế điện cực chuẩn
        ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(padL, axisY); ctx.lineTo(padL + pw, axisY); ctx.stroke();

        // Vạch mốc 0.00 V (H₂/2H⁺)
        const x0 = toX(0);
        ctx.strokeStyle = 'rgba(100,116,139,0.45)'; ctx.setLineDash([3, 3]);
        ctx.beginPath(); ctx.moveTo(x0, padT); ctx.lineTo(x0, axisY + 14); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = '#64748B'; ctx.font = '8px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText('0.00V (H⁺/H₂)', x0, axisY + 24);

        // Tô khoảng cách E°_pin giữa Anode và Cathode
        const xA = toX(st.an.E0), xC = toX(st.ca.E0);
        ctx.fillStyle = 'rgba(16, 185, 129, 0.16)';
        ctx.fillRect(Math.min(xA, xC), padT + 14, Math.abs(xC - xA), axisY - padT - 14);
        ctx.strokeStyle = '#059669'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(xA, padT + 22); ctx.lineTo(xC, padT + 22); ctx.stroke();
        ctx.fillStyle = '#047857'; ctx.font = 'bold 10px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText(`E°_pin = ${st.E0cell.toFixed(2)} V`, (xA + xC) / 2, padT + 12);

        // Vẽ 6 cặp oxi hóa - khử trên trục
        CE_ORDER.forEach((k, idx) => {
          const m = CE_METALS[k];
          const px = toX(m.E0);
          const isAn = k === st.an.sym, isCa = k === st.ca.sym;
          ctx.fillStyle = isAn ? '#2563EB' : isCa ? '#D97706' : '#94A3B8';
          ctx.beginPath(); ctx.arc(px, axisY, (isAn || isCa) ? 5.5 : 3.5, 0, Math.PI * 2); ctx.fill();

          ctx.font = (isAn || isCa) ? 'bold 9px "JetBrains Mono", monospace' : '8px "JetBrains Mono", monospace';
          ctx.textAlign = 'center';
          const yOff = idx % 2 === 0 ? -10 : 14;
          ctx.fillText(m.sym, px, axisY + yOff);
          ctx.fillStyle = '#64748B';
          ctx.fillText(`${m.E0 > 0 ? '+' : ''}${m.E0.toFixed(2)}`, px, axisY + (yOff < 0 ? -21 : 24));
        });
      } else {
        // Đường cong phóng điện E_pin(t) theo thời gian
        ctx.strokeStyle = '#E6EFF9'; ctx.lineWidth = 1;
        for (let i = 0; i <= 4; i++) {
          const gy = padT + (i / 4) * ph;
          ctx.beginPath(); ctx.moveTo(padL, gy); ctx.lineTo(padL + pw, gy); ctx.stroke();
        }
        ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(padL, padT); ctx.lineTo(padL, padT + ph); ctx.lineTo(padL + pw, padT + ph); ctx.stroke();

        const maxT = Math.max(15, ce.t);
        const maxE = Math.max(1.2, st.E0cell * 1.2, ...ce.hist.map(p => p.E));
        const toX = t => padL + Math.min(1, t / maxT) * pw;
        const toY = E => padT + ph - Math.min(1, Math.max(0, E / maxE)) * ph;

        ctx.font = '9px "JetBrains Mono", monospace'; ctx.fillStyle = '#64748B';
        ctx.textAlign = 'right';
        ctx.fillText(`${maxE.toFixed(1)}V`, padL - 4, padT + 7);
        ctx.fillText(`${(maxE / 2).toFixed(1)}V`, padL - 4, padT + ph / 2 + 3);
        ctx.fillText('0V', padL - 4, padT + ph + 2);
        ctx.textAlign = 'center';
        ctx.fillText('0s', padL, h - 6);
        ctx.fillText(`${maxT.toFixed(0)}s`, padL + pw - 8, h - 6);

        // Đường E° chuẩn nét đứt
        ctx.strokeStyle = 'rgba(148,163,184,0.5)'; ctx.setLineDash([4, 4]);
        ctx.beginPath(); ctx.moveTo(padL, toY(st.E0cell)); ctx.lineTo(padL + pw, toY(st.E0cell)); ctx.stroke(); ctx.setLineDash([]);

        if (ce.hist.length > 1) {
          ctx.strokeStyle = '#059669'; ctx.lineWidth = 2.4; ctx.beginPath();
          ce.hist.forEach((p, i) => i ? ctx.lineTo(toX(p.t), toY(p.E)) : ctx.moveTo(toX(p.t), toY(p.E)));
          ctx.stroke();
          const last = ce.hist[ce.hist.length - 1];
          ctx.fillStyle = '#2563EB';
          ctx.beginPath(); ctx.arc(toX(last.t), toY(last.E), 4, 0, Math.PI * 2); ctx.fill();
        }
      }
      ctx.restore();
    }

