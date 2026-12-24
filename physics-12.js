    // =========================================================================
    // 7. KHÍ LÍ TƯỞNG (LỚP 12 – BẢN PRO)
    // =========================================================================
    const GAS_SPECIES = {
      He:  { name: 'Heli (He)',    M: 0.004, color: '#0284C7', r: 3.2 },
      N2:  { name: 'Nitơ (N₂)',    M: 0.028, color: '#2563EB', r: 4.0 },
      O2:  { name: 'Oxi (O₂)',     M: 0.032, color: '#059669', r: 4.2 },
      CO2: { name: 'CO₂',          M: 0.044, color: '#7C3AED', r: 4.8 }
    };
    const GAS_R_ATM = 0.082057; // L·atm / (mol·K)
    const GAS_R_SI  = 8.3145;   // J / (mol·K)
    const GAS_KB    = 1.38065e-23;

    const gas = {
      V: 3.0, T: 300, mol: 0.15, n: 54, p: 1.23, pLock: 1.23,
      process: 'free', species: 'N2', graphMode: 'pv',
      playing: true, dragging: false, dragInited: false,
      pts: [], trace: [], trailStates: [], logs: [],
      hitsWindow: 0, hitsPerSec: 0, hitsTimer: 0, wallFlash: 0,
      cylGeom: { bot: 360, maxH: 260 }
    };

    function gasRandNorm() {
      let u = 0, v = 0;
      while (u === 0) u = Math.random();
      while (v === 0) v = Math.random();
      return Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
    }

    function gasTogglePlay() {
      gas.playing = !gas.playing;
      const b = document.getElementById('gas-btn-play');
      if (b) b.textContent = gas.playing ? '⏸ Tạm dừng' : '▶ Tiếp tục';
    }

    function gasSetSpecies(key) {
      if (!GAS_SPECIES[key]) return;
      gas.species = key;
      ['He', 'N2', 'O2', 'CO2'].forEach(k => {
        const b = document.getElementById('gas-sp-' + k);
        if (!b) return;
        b.className = k === key
          ? 'gas-sp-btn px-2.5 py-1 rounded-lg bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 font-bold'
          : 'gas-sp-btn px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-700 font-semibold';
      });
      gasUpdate();
      showToast(`Đã đổi sang ${GAS_SPECIES[key].name} (M = ${(GAS_SPECIES[key].M * 1000).toFixed(0)} g/mol): Quan sát tốc độ phân tử thay đổi nhưng áp suất p giữ nguyên!`, 'info');
    }

    function gasSetProcess(pr) {
      gas.process = pr;
      gas.pLock = gas.p;
      gas.trailStates = [{ V: gas.V, p: gas.p, T: gas.T }];
      ['free', 'isothermal', 'isochoric', 'isobaric'].forEach(k => {
        const b = document.getElementById('gas-pr-' + k);
        if (!b) return;
        b.className = k === pr
          ? 'gas-pr-btn py-1.5 px-2 rounded-lg bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 font-bold transition'
          : 'gas-pr-btn py-1.5 px-2 rounded-lg bg-slate-800 text-slate-300 border border-slate-700 font-semibold transition';
      });
      const vSl = document.getElementById('gas-V'), tSl = document.getElementById('gas-T');
      if (vSl) vSl.disabled = (pr === 'isochoric');
      if (tSl) tSl.disabled = (pr === 'isothermal');
      document.getElementById('gas-v-lock')?.classList.toggle('hidden', pr !== 'isochoric');
      document.getElementById('gas-t-lock')?.classList.toggle('hidden', pr !== 'isothermal');

      if (pr === 'isothermal') { gasSetGraphMode('pv'); showToast('Quá trình Đẳng nhiệt (Boyle): T cố định, kéo V để thấy p·V = const!', 'success'); }
      else if (pr === 'isochoric') { gasSetGraphMode('pt'); showToast('Quá trình Đẳng tích (Charles): Chốt khóa piston giữ V cố định, tăng T để thấy p/T = const!', 'info'); }
      else if (pr === 'isobaric') { gasSetGraphMode('pv'); showToast('Quá trình Đẳng áp (Gay-Lussac): Áp suất p = ' + gas.pLock.toFixed(2) + ' atm cố định, piston tự đẩy theo T!', 'success'); }
      gasUpdate();
    }

    function gasSetGraphMode(mode) {
      gas.graphMode = mode;
      ['pv', 'pt', 'maxwell'].forEach(m => {
        const b = document.getElementById('gas-gm-' + m);
        if (!b) return;
        b.className = m === mode
          ? 'gas-gm-btn px-2.5 py-1 rounded-lg bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 font-bold transition'
          : 'gas-gm-btn px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 border border-slate-700 font-medium transition';
      });
      const leg = document.getElementById('gas-graph-legend');
      if (leg) {
        if (mode === 'pv') leg.innerHTML = '<span class="text-cyan-400">● Đẳng nhiệt T</span><span>--- 300K / 500K</span>';
        else if (mode === 'pt') leg.innerHTML = '<span class="text-cyan-400">● Đường đẳng tích p(T)</span><span class="text-rose-400">● Trạng thái</span>';
        else leg.innerHTML = '<span class="text-cyan-400">▮ Tần suất hạt</span><span class="text-rose-400">● Lý thuyết Maxwell</span>';
      }
      gasDrawGraph();
    }

    function gasOnSlider(which) {
      const vSl = document.getElementById('gas-V');
      const tSl = document.getElementById('gas-T');
      if (gas.process === 'isobaric') {
        if (which === 'T') {
          const newT = parseFloat(tSl?.value || 300);
          let newV = (gas.mol * GAS_R_ATM * newT) / Math.max(0.1, gas.pLock);
          if (newV < 1.0) { newV = 1.0; gas.T = (gas.pLock * 1.0) / (gas.mol * GAS_R_ATM); if (tSl) tSl.value = Math.round(gas.T); }
          else if (newV > 5.0) { newV = 5.0; gas.T = (gas.pLock * 5.0) / (gas.mol * GAS_R_ATM); if (tSl) tSl.value = Math.round(gas.T); }
          else { gas.T = newT; }
          gas.V = newV;
          if (vSl) vSl.value = gas.V.toFixed(2);
        } else if (which === 'V') {
          const newV = parseFloat(vSl?.value || 3.0);
          let newT = (gas.pLock * newV) / (gas.mol * GAS_R_ATM);
          newT = Math.max(150, Math.min(700, newT));
          gas.T = newT;
          gas.V = (gas.mol * GAS_R_ATM * gas.T) / Math.max(0.1, gas.pLock);
          if (tSl) tSl.value = Math.round(gas.T);
          if (vSl) vSl.value = gas.V.toFixed(2);
        }
      }
      gasUpdate();
    }

    function gasInitDrag() {
      if (gas.dragInited) return;
      const cv = document.getElementById('cv-gas');
      if (!cv) return;
      gas.dragInited = true;

      const updateVFromY = (clientY) => {
        if (gas.process === 'isochoric') return;
        const rect = cv.getBoundingClientRect();
        const my = clientY - rect.top;
        const { bot, maxH } = gas.cylGeom;
        const newV = Math.max(1.0, Math.min(5.0, ((bot - my) / Math.max(60, maxH)) * 5.0));
        const vSl = document.getElementById('gas-V');
        if (vSl) vSl.value = newV.toFixed(2);
        gasOnSlider('V');
      };

      cv.addEventListener('mousedown', e => { gas.dragging = true; updateVFromY(e.clientY); });
      window.addEventListener('mousemove', e => { if (gas.dragging) updateVFromY(e.clientY); });
      window.addEventListener('mouseup', () => { gas.dragging = false; });
      cv.addEventListener('touchstart', e => {
        if (e.touches[0]) { if (e.cancelable) e.preventDefault(); gas.dragging = true; updateVFromY(e.touches[0].clientY); }
      }, { passive: false });
      window.addEventListener('touchmove', e => {
        if (gas.dragging && e.touches[0]) { if (e.cancelable) e.preventDefault(); updateVFromY(e.touches[0].clientY); }
      }, { passive: false });
      window.addEventListener('touchend', () => { gas.dragging = false; });
      window.addEventListener('touchcancel', () => { gas.dragging = false; });
    }

    function gasRecordState() {
      gas.logs.unshift({ p: gas.p, V: gas.V, T: gas.T, pV: gas.p * gas.V, pVT: (gas.p * gas.V) / gas.T });
      if (gas.logs.length > 14) gas.logs.pop();
      gasRenderLogs();
      gasDrawGraph();
      showToast(`Đã ghi trạng thái: p = ${gas.p.toFixed(2)} atm, V = ${gas.V.toFixed(2)} L, T = ${gas.T.toFixed(0)} K`, 'success');
    }

    function gasClearLogs() {
      gas.logs = [];
      gas.trailStates = [{ V: gas.V, p: gas.p, T: gas.T }];
      gasRenderLogs();
      gasDrawGraph();
    }

    function gasRenderLogs() {
      const tb = document.getElementById('gas-log-body');
      if (!tb) return;
      if (!gas.logs.length) {
        tb.innerHTML = '<tr><td colspan="6" class="py-3 text-slate-500 font-sans">Thay đổi V hoặc T rồi bấm "📏 Ghi (p,V,T)" để kiểm chứng pV/T không đổi...</td></tr>';
        return;
      }
      tb.innerHTML = gas.logs.map((r, i) => `
        <tr>
          <td class="py-1 px-1.5 text-slate-400">#${gas.logs.length - i}</td>
          <td class="py-1 px-1.5 text-cyan-300">${r.p.toFixed(2)}</td>
          <td class="py-1 px-1.5 text-emerald-300">${r.V.toFixed(2)}</td>
          <td class="py-1 px-1.5 text-amber-300">${r.T.toFixed(0)}</td>
          <td class="py-1 px-1.5 text-violet-300">${r.pV.toFixed(2)}</td>
          <td class="py-1 px-1.5 text-rose-300 font-bold">${r.pVT.toFixed(4)}</td>
        </tr>
      `).join('');
    }

    function gasExportCSV() {
      if (!gas.logs.length) gasRecordState();
      let csv = '\uFEFFTrang thai,p (atm),V (L),T (K),p*V (L.atm),pV/T (L.atm/K),n (mol),Loai khi\n';
      gas.logs.slice().reverse().forEach((r, i) => {
        csv += `${i + 1},${r.p.toFixed(3)},${r.V.toFixed(3)},${r.T.toFixed(1)},${r.pV.toFixed(3)},${r.pVT.toFixed(5)},${gas.mol.toFixed(2)},${gas.species}\n`;
      });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
      a.download = `VLab_KhiLiTuong_${gas.species}.csv`;
      a.click();
      showToast('Đã xuất bảng số liệu Khí lí tưởng (.csv)!', 'success');
    }

    function gasUpdate() {
      gasInitDrag();
      gas.V = parseFloat(document.getElementById('gas-V')?.value || 3.0);
      gas.T = parseFloat(document.getElementById('gas-T')?.value || 300);
      gas.p = (gas.mol * GAS_R_ATM * gas.T) / gas.V;
      if (gas.process === 'free') gas.pLock = gas.p;

      const sp = GAS_SPECIES[gas.species];
      const vrms = Math.sqrt((3 * GAS_R_SI * gas.T) / sp.M);
      const ek21 = (1.5 * GAS_KB * gas.T) * 1e21;
      const U = 1.5 * gas.mol * GAS_R_SI * gas.T;
      const pKpa = gas.p * 101.325;

      const setT = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
      setT('gas-V-val', gas.V.toFixed(2));
      setT('gas-T-val', Math.round(gas.T));
      setT('gas-p', gas.p.toFixed(2) + ' atm');
      setT('gas-pkpa', pKpa.toFixed(1) + ' kPa');
      setT('gas-V-hud', gas.V.toFixed(2) + ' L');
      setT('gas-pv-const', `pV = ${(gas.p * gas.V).toFixed(2)}`);
      setT('gas-T-hud', Math.round(gas.T) + ' K');
      setT('gas-Tc', `${Math.round(gas.T - 273.15)} °C`);
      setT('gas-vrms', Math.round(vrms) + ' m/s');
      setT('gas-ek', `Ē_đ = ${ek21.toFixed(2)}×10⁻²¹J`);
      setT('gas-U-txt', U >= 1000 ? `${(U / 1000).toFixed(2)} kJ` : `${U.toFixed(0)} J`);
      setT('gas-nr-lbl', `nR = ${(gas.mol * GAS_R_ATM).toFixed(4)} L·atm/K`);

      const barU = document.getElementById('gas-bar-U');
      if (barU) barU.style.width = Math.min(100, (U / 3000) * 100) + '%';

      const prLbl = { free: 'Tự do (pV = nRT)', isothermal: 'Đẳng nhiệt (Boyle)', isochoric: 'Đẳng tích (Charles)', isobaric: 'Đẳng áp (Gay-Lussac)' }[gas.process];
      setT('gas-status-badge', `Khí ${gas.species} • ${prLbl}`);

      const lastTr = gas.trailStates[gas.trailStates.length - 1];
      if (!lastTr || Math.hypot(lastTr.V - gas.V, lastTr.p - gas.p) > 0.06) {
        gas.trailStates.push({ V: gas.V, p: gas.p, T: gas.T });
        if (gas.trailStates.length > 60) gas.trailStates.shift();
      }

      gasDrawGraph();
      updateAITutorContextUI();
    }

    function gasInitParticles() {
      const val = parseFloat(document.getElementById('gas-n')?.value || 0.15);
      gas.mol = val;
      gas.n = Math.max(18, Math.min(140, Math.round(val * 360)));
      const molEl = document.getElementById('gas-mol-val'); if (molEl) molEl.textContent = gas.mol.toFixed(2);
      const nEl = document.getElementById('gas-n-val'); if (nEl) nEl.textContent = gas.n;

      // Khởi tạo phân bố tốc độ chuẩn Maxwell-Boltzmann 2D
      gas.pts = Array.from({ length: gas.n }, () => ({
        x: 0.05 + Math.random() * 0.9,
        y: 0.05 + Math.random() * 0.9,
        vx: gasRandNorm() * 0.65,
        vy: gasRandNorm() * 0.65
      }));
      gas.trace = [];
      gasUpdate();
    }

    function stepGas(dt) {
      const sp = GAS_SPECIES[gas.species];
      const massScale = Math.sqrt(0.028 / sp.M); // chuẩn hóa theo N2
      const tempScale = Math.sqrt(gas.T / 300);
      const spdFactor = tempScale * massScale * 0.52;

      if (gas.playing) {
        let stepHits = 0;
        const aspectY = 5.0 / Math.max(1.0, gas.V);
        gas.pts.forEach((p, idx) => {
          p.x += p.vx * dt * spdFactor;
          p.y += p.vy * dt * spdFactor * aspectY;
          if (p.x < 0.025) { p.x = 0.025; p.vx = Math.abs(p.vx); stepHits++; }
          else if (p.x > 0.975) { p.x = 0.975; p.vx = -Math.abs(p.vx); stepHits++; }
          if (p.y < 0.025) { p.y = 0.025; p.vy = Math.abs(p.vy); stepHits++; }
          else if (p.y > 0.975) { p.y = 0.975; p.vy = -Math.abs(p.vy); stepHits++; }
          if (idx === 0) {
            gas.trace.push({ x: p.x, y: p.y });
            if (gas.trace.length > 75) gas.trace.shift();
          }
        });
        gas.hitsWindow += stepHits;
        gas.hitsTimer += dt;
        if (stepHits > 0) gas.wallFlash = Math.min(1, gas.wallFlash + stepHits * 0.08);
        if (gas.wallFlash > 0) gas.wallFlash = Math.max(0, gas.wallFlash - dt * 3.5);
        if (gas.hitsTimer >= 0.45) {
          gas.hitsPerSec = Math.round(gas.hitsWindow / gas.hitsTimer);
          gas.hitsWindow = 0; gas.hitsTimer = 0;
          const hTxt = document.getElementById('gas-hits-txt');
          const hBar = document.getElementById('gas-bar-hits');
          if (hTxt) hTxt.textContent = `${gas.hitsPerSec} va chạm/s`;
          if (hBar) hBar.style.width = Math.min(100, (gas.hitsPerSec / 180) * 100) + '%';
        }
      }

      // Vẽ sân khấu Xi-lanh + Áp kế + Nhiệt kế sáng minh họa
      const c = setupCanvas('cv-gas');
      if (c) {
        const { ctx, w, h } = c;
        const bg = ctx.createLinearGradient(0, 0, 0, h);
        bg.addColorStop(0, '#F4F9FF'); bg.addColorStop(1, '#FFFFFF');
        ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = '#E6EFF9'; ctx.lineWidth = 1;
        ctx.beginPath();
        for (let gx = 24; gx < w; gx += 24) { ctx.moveTo(gx + 0.5, 0); ctx.lineTo(gx + 0.5, h); }
        for (let gy = 24; gy < h; gy += 24) { ctx.moveTo(0, gy + 0.5); ctx.lineTo(w, gy + 0.5); }
        ctx.stroke();

        const cx = Math.max(58, w * 0.17);
        const cw = Math.min(w * 0.52, w - 165);
        const bot = h - 42;
        const maxH = h - 102;
        const ch = (gas.V / 5.0) * maxH;
        const top = bot - ch;
        gas.cylGeom = { bot, maxH };

        // Nguồn nhiệt / Đá lạnh ở đáy xi-lanh
        if (gas.T > 325) {
          const fl = Math.min(1, (gas.T - 325) / 375);
          for (let k = 0; k < 5; k++) {
            const fx = cx + cw * (0.16 + k * 0.17);
            const fh = 10 + fl * 14 + Math.sin(performance.now() * 0.015 + k) * 3;
            ctx.fillStyle = `rgba(249, 115, 22, ${0.45 + fl * 0.5})`;
            ctx.beginPath();
            ctx.moveTo(fx - 7, bot + 22); ctx.quadraticCurveTo(fx, bot + 22 - fh * 1.4, fx + 7, bot + 22);
            ctx.fill();
            ctx.fillStyle = `rgba(250, 204, 21, ${0.55 + fl * 0.4})`;
            ctx.beginPath();
            ctx.moveTo(fx - 3.5, bot + 22); ctx.quadraticCurveTo(fx, bot + 22 - fh * 0.9, fx + 3.5, bot + 22);
            ctx.fill();
          }
        } else if (gas.T < 270) {
          const ic = Math.min(1, (270 - gas.T) / 120);
          ctx.fillStyle = `rgba(56, 189, 248, ${0.3 + ic * 0.55})`;
          for (let k = 0; k < 4; k++) {
            ctx.fillRect(cx + cw * (0.12 + k * 0.21), bot + 7, 22, 13);
            ctx.strokeStyle = '#0284C7'; ctx.lineWidth = 1;
            ctx.strokeRect(cx + cw * (0.12 + k * 0.21), bot + 7, 22, 13);
          }
        }
        // Bệ đỡ xi-lanh
        ctx.fillStyle = '#334155';
        ctx.fillRect(cx - 10, bot, cw + 20, 7);

        // Khoang chứa khí tô màu dịu theo nhiệt độ
        const chamberBg = gas.T > 460 ? 'rgba(254, 226, 226, 0.45)' : gas.T < 250 ? 'rgba(224, 242, 254, 0.65)' : 'rgba(241, 245, 249, 0.55)';
        ctx.fillStyle = chamberBg;
        ctx.fillRect(cx, top, cw, ch);

        // Vết chuyển động nhiệt của phân tử #0
        if (document.getElementById('gas-trace')?.checked && gas.trace.length > 1) {
          ctx.strokeStyle = 'rgba(234, 88, 12, 0.55)'; ctx.lineWidth = 1.4;
          ctx.beginPath();
          gas.trace.forEach((pt, i) => {
            const px = cx + 6 + pt.x * (cw - 12), py = top + 6 + pt.y * (ch - 12);
            i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
          });
          ctx.stroke();
        }

        // Vẽ các phân tử khí
        const colorBySpeed = !!document.getElementById('gas-heat-col')?.checked;
        const showVec = !!document.getElementById('gas-vec')?.checked;
        const showTrace = !!document.getElementById('gas-trace')?.checked;
        gas.pts.forEach((p, idx) => {
          const px = cx + 6 + p.x * (cw - 12);
          const py = top + 6 + p.y * (ch - 12);
          const vMag = Math.hypot(p.vx, p.vy) * tempScale * massScale;
          let pCol = sp.color;
          if (colorBySpeed) {
            pCol = vMag > 1.35 ? '#DC2626' : vMag > 0.85 ? '#EA580C' : vMag > 0.5 ? '#2563EB' : '#0284C7';
          }
          if (showTrace && idx === 0) pCol = '#D97706';

          if (showVec) {
            ctx.strokeStyle = 'rgba(100,116,139,0.55)'; ctx.lineWidth = 1.1;
            ctx.beginPath(); ctx.moveTo(px, py);
            ctx.lineTo(px + p.vx * tempScale * 12, py + p.vy * tempScale * 12);
            ctx.stroke();
          }
          ctx.fillStyle = pCol;
          ctx.beginPath(); ctx.arc(px, py, (showTrace && idx === 0) ? sp.r + 1.5 : sp.r, 0, Math.PI * 2); ctx.fill();
          if (showTrace && idx === 0) {
            ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 1.4; ctx.stroke();
          }
        });

        // Thành xi-lanh thủy tinh chịu lực + nhấp nháy nhẹ khi áp suất lớn
        ctx.strokeStyle = gas.p > 4.5 ? `rgba(220, 38, 38, ${0.7 + gas.wallFlash * 0.3})` : '#475569';
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.moveTo(cx, bot - maxH - 8); ctx.lineTo(cx, bot); ctx.lineTo(cx + cw, bot); ctx.lineTo(cx + cw, bot - maxH - 8);
        ctx.stroke();

        // Thước chia thể tích (L) bên trái xi-lanh
        ctx.fillStyle = '#64748B'; ctx.font = '9px "JetBrains Mono", monospace'; ctx.textAlign = 'right';
        ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 1.2;
        for (let lv = 1; lv <= 5; lv++) {
          const ly = bot - (lv / 5.0) * maxH;
          ctx.beginPath(); ctx.moveTo(cx - 7, ly); ctx.lineTo(cx, ly); ctx.stroke();
          ctx.fillText(`${lv}L`, cx - 10, ly + 3);
        }

        // Piston kim loại + tay cầm kéo-thả
        const pGrad = ctx.createLinearGradient(cx, top - 16, cx, top);
        pGrad.addColorStop(0, '#64748B'); pGrad.addColorStop(0.5, '#94A3B8'); pGrad.addColorStop(1, '#334155');
        ctx.fillStyle = pGrad;
        ctx.fillRect(cx + 2, top - 16, cw - 4, 16);
        ctx.fillStyle = '#1E293B';
        ctx.fillRect(cx + cw / 2 - 5, top - 42, 10, 26);
        ctx.fillStyle = '#2563EB';
        ctx.beginPath();
        ctx.roundRect ? ctx.roundRect(cx + cw / 2 - 22, top - 48, 44, 10, 4) : ctx.rect(cx + cw / 2 - 22, top - 48, 44, 10);
        ctx.fill();

        // Chốt khóa cơ khí khi ở chế độ Đẳng tích (V = const)
        if (gas.process === 'isochoric') {
          ctx.fillStyle = '#DC2626';
          ctx.fillRect(cx - 10, top - 12, 14, 7);
          ctx.fillRect(cx + cw - 4, top - 12, 14, 7);
        }

        // Quả cân nén trên piston ở chế độ Đẳng áp (p = const)
        if (gas.process === 'isobaric') {
          ctx.fillStyle = '#D97706';
          ctx.fillRect(cx + 14, top - 28, 22, 12);
          ctx.fillRect(cx + cw - 36, top - 28, 22, 12);
          ctx.fillStyle = '#FFFFFF'; ctx.font = 'bold 8px sans-serif'; ctx.textAlign = 'center';
          ctx.fillText('P', cx + 25, top - 19); ctx.fillText('P', cx + cw - 25, top - 19);
        }

        // === ÁP KẾ ĐỒNG HỒ KIM (bên phải phía trên) ===
        const gx = Math.min(w - 48, cx + cw + 52), gy = 86, gR = 34;
        ctx.strokeStyle = '#64748B'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(cx + cw, Math.max(top + 18, bot - 48)); ctx.lineTo(gx, Math.max(top + 18, bot - 48)); ctx.lineTo(gx, gy + gR); ctx.stroke();

        ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = gas.p > 4.5 ? '#DC2626' : '#334155'; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.arc(gx, gy, gR, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        // Vùng đỏ cảnh báo áp suất cao trên đồng hồ
        ctx.strokeStyle = '#EF4444'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(gx, gy, gR - 5, -0.35, 0.45); ctx.stroke();
        // Kim áp kế (thang 0 -> 8 atm)
        const pNorm = Math.min(1, gas.p / 8.0);
        const needleA = Math.PI * 0.78 + pNorm * Math.PI * 1.44;
        ctx.strokeStyle = '#DC2626'; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx + Math.cos(needleA) * (gR - 8), gy + Math.sin(needleA) * (gR - 8)); ctx.stroke();
        ctx.fillStyle = '#0F172A'; ctx.beginPath(); ctx.arc(gx, gy, 3.5, 0, Math.PI * 2); ctx.fill();
        ctx.font = 'bold 9px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText(`${gas.p.toFixed(2)}`, gx, gy + 18);
        ctx.fillStyle = '#64748B'; ctx.font = '8px "JetBrains Mono", monospace';
        ctx.fillText('ATM', gx, gy + 27);

        // === NHIỆT KẾ CỘT THỦY NGÂN (bên phải phía dưới) ===
        const tx = gx, tyTop = gy + gR + 30, tyBot = bot - 20, th = Math.max(70, tyBot - tyTop);
        ctx.fillStyle = '#E2E8F0'; ctx.strokeStyle = '#64748B'; ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.roundRect ? ctx.roundRect(tx - 6, tyTop, 12, th, 6) : ctx.rect(tx - 6, tyTop, 12, th);
        ctx.fill(); ctx.stroke();
        const tFrac = Math.min(1, Math.max(0.05, (gas.T - 100) / 650));
        const tCol = gas.T > 440 ? '#DC2626' : gas.T > 290 ? '#EA580C' : '#0284C7';
        ctx.fillStyle = tCol;
        ctx.fillRect(tx - 3.5, tyTop + th * (1 - tFrac), 7, th * tFrac);
        ctx.beginPath(); ctx.arc(tx, tyBot + 5, 9, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#0F172A'; ctx.font = 'bold 9px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText(`${Math.round(gas.T)}K`, tx, tyTop - 7);

        ctx.restore();
      }

      if (gas.graphMode === 'maxwell') gasDrawGraph();
    }

    function gasDrawGraph() {
      const c = setupCanvas('cv-gas-pv');
      if (!c) return;
      const { ctx, w, h } = c;
      ctx.fillStyle = '#FAFDFE'; ctx.fillRect(0, 0, w, h);

      const padL = 40, padR = 14, padT = 14, padB = 24;
      const pw = Math.max(10, w - padL - padR), ph = Math.max(10, h - padT - padB);

      ctx.strokeStyle = '#E6EFF9'; ctx.lineWidth = 1;
      for (let i = 0; i <= 4; i++) {
        const gy = padT + (i / 4) * ph;
        ctx.beginPath(); ctx.moveTo(padL, gy); ctx.lineTo(padL + pw, gy); ctx.stroke();
      }
      ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(padL, padT); ctx.lineTo(padL, padT + ph); ctx.lineTo(padL + pw, padT + ph); ctx.stroke();
      ctx.font = '9px "JetBrains Mono", monospace';

      if (gas.graphMode === 'pv') {
        const maxP = Math.max(6, gas.p * 1.25);
        const toX = v => padL + ((v - 0.8) / 4.4) * pw;
        const toY = p => padT + ph - Math.min(1, Math.max(0, p / maxP)) * ph;

        ctx.fillStyle = '#64748B'; ctx.textAlign = 'right';
        ctx.fillText(maxP.toFixed(1), padL - 4, padT + 7);
        ctx.fillText((maxP / 2).toFixed(1), padL - 4, padT + ph / 2 + 3);
        ctx.fillText('0', padL - 4, padT + ph + 2);
        ctx.textAlign = 'center';
        ctx.fillText('1L', toX(1), h - 6);
        ctx.fillText('3L', toX(3), h - 6);
        ctx.fillText('5L', toX(5), h - 6);

        // Đường đẳng nhiệt tham chiếu 300K & 500K nét đứt
        [300, 500].forEach(Tref => {
          ctx.strokeStyle = 'rgba(148,163,184,0.45)'; ctx.lineWidth = 1.2; ctx.setLineDash([4, 4]); ctx.beginPath();
          for (let i = 0; i <= 40; i++) {
            const v = 1.0 + (i / 40) * 4.0;
            const p = (gas.mol * GAS_R_ATM * Tref) / v;
            i ? ctx.lineTo(toX(v), toY(p)) : ctx.moveTo(toX(v), toY(p));
          }
          ctx.stroke(); ctx.setLineDash([]);
        });

        // Đường đẳng nhiệt hiện tại T
        ctx.strokeStyle = '#2563EB'; ctx.lineWidth = 2.2; ctx.beginPath();
        for (let i = 0; i <= 50; i++) {
          const v = 1.0 + (i / 50) * 4.0;
          const p = (gas.mol * GAS_R_ATM * gas.T) / v;
          i ? ctx.lineTo(toX(v), toY(p)) : ctx.moveTo(toX(v), toY(p));
        }
        ctx.stroke();

        // Quỹ đạo biến đổi trạng thái đã đi qua
        if (gas.trailStates.length > 1) {
          ctx.strokeStyle = '#F59E0B'; ctx.lineWidth = 2; ctx.beginPath();
          gas.trailStates.forEach((s, i) => i ? ctx.lineTo(toX(s.V), toY(s.p)) : ctx.moveTo(toX(s.V), toY(s.p)));
          ctx.stroke();
        }

        // Các điểm đã ghi trong bảng
        gas.logs.forEach(r => {
          ctx.fillStyle = '#059669';
          ctx.beginPath(); ctx.arc(toX(r.V), toY(r.p), 3.5, 0, Math.PI * 2); ctx.fill();
        });

        // Điểm trạng thái hiện tại
        ctx.fillStyle = '#E11D48';
        ctx.beginPath(); ctx.arc(toX(gas.V), toY(gas.p), 5, 0, Math.PI * 2); ctx.fill();
      } else if (gas.graphMode === 'pt') {
        const maxT = 750;
        const maxP = Math.max(6, (gas.mol * GAS_R_ATM * maxT) / gas.V * 1.1, gas.p * 1.2);
        const toX = t => padL + (t / maxT) * pw;
        const toY = p => padT + ph - Math.min(1, Math.max(0, p / maxP)) * ph;

        ctx.fillStyle = '#64748B'; ctx.textAlign = 'right';
        ctx.fillText(maxP.toFixed(1), padL - 4, padT + 7);
        ctx.fillText((maxP / 2).toFixed(1), padL - 4, padT + ph / 2 + 3);
        ctx.fillText('0', padL - 4, padT + ph + 2);
        ctx.textAlign = 'center';
        ctx.fillText('0K', toX(0), h - 6);
        ctx.fillText('300K', toX(300), h - 6);
        ctx.fillText('700K', toX(700), h - 6);

        // Đường đẳng tích đi qua gốc tọa độ (0 K)
        const pAt700 = (gas.mol * GAS_R_ATM * 700) / gas.V;
        ctx.strokeStyle = 'rgba(37,99,235,0.45)'; ctx.lineWidth = 1.5; ctx.setLineDash([4, 3]);
        ctx.beginPath(); ctx.moveTo(toX(0), toY(0)); ctx.lineTo(toX(150), toY((gas.mol * GAS_R_ATM * 150) / gas.V)); ctx.stroke();
        ctx.setLineDash([]);
        ctx.strokeStyle = '#2563EB'; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(toX(150), toY((gas.mol * GAS_R_ATM * 150) / gas.V)); ctx.lineTo(toX(700), toY(pAt700)); ctx.stroke();

        gas.logs.forEach(r => {
          ctx.fillStyle = '#059669';
          ctx.beginPath(); ctx.arc(toX(r.T), toY(r.p), 3.5, 0, Math.PI * 2); ctx.fill();
        });
        ctx.fillStyle = '#E11D48';
        ctx.beginPath(); ctx.arc(toX(gas.T), toY(gas.p), 5, 0, Math.PI * 2); ctx.fill();
      } else {
        // Phổ phân bố tốc độ Maxwell-Boltzmann 2D (so sánh hạt thực tế vs lý thuyết)
        const sp = GAS_SPECIES[gas.species];
        const vrms = Math.sqrt((3 * GAS_R_SI * gas.T) / sp.M);
        const maxV = 2600;
        const bins = 18;
        const counts = new Array(bins).fill(0);
        const scaleV = vrms / 0.92;
        gas.pts.forEach(p => {
          const v = Math.hypot(p.vx, p.vy) * scaleV;
          const bi = Math.min(bins - 1, Math.floor((v / maxV) * bins));
          counts[bi]++;
        });
        const maxC = Math.max(8, ...counts) * 1.15;
        const bw = pw / bins;
        counts.forEach((cnt, i) => {
          const bh = (cnt / maxC) * ph;
          ctx.fillStyle = 'rgba(37, 99, 235, 0.35)';
          ctx.fillRect(padL + i * bw + 1, padT + ph - bh, bw - 2, bh);
        });

        // Đường cong Maxwell lý thuyết 2D
        const sigma = vrms / Math.SQRT2;
        ctx.strokeStyle = '#E11D48'; ctx.lineWidth = 2.2; ctx.beginPath();
        let peakTheo = (sigma / (sigma * sigma)) * Math.exp(-0.5);
        for (let i = 0; i <= 60; i++) {
          const v = (i / 60) * maxV;
          const f = (v / (sigma * sigma)) * Math.exp(-(v * v) / (2 * sigma * sigma));
          const px = padL + (v / maxV) * pw;
          const py = padT + ph - Math.min(1, (f / Math.max(1e-6, peakTheo)) * 0.85) * ph;
          i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
        }
        ctx.stroke();

        // Vạch đánh dấu v_rms
        const rx = padL + Math.min(1, vrms / maxV) * pw;
        ctx.strokeStyle = '#D97706'; ctx.lineWidth = 1.4; ctx.setLineDash([3, 3]);
        ctx.beginPath(); ctx.moveTo(rx, padT + 10); ctx.lineTo(rx, padT + ph); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = '#B45309'; ctx.textAlign = 'center';
        ctx.fillText(`v_rms=${Math.round(vrms)}`, Math.min(padL + pw - 32, Math.max(padL + 32, rx)), padT + 8);
        ctx.fillStyle = '#64748B';
        ctx.fillText('0', padL, h - 6);
        ctx.fillText('1300 m/s', padL + pw / 2, h - 6);
        ctx.fillText('2600 m/s', padL + pw - 18, h - 6);
      }
      ctx.restore();
    }


    // =========================================================================
    // 8. CẢM ỨNG ĐIỆN TỪ FARADAY & ĐỊNH LUẬT LENZ (LỚP 12 – BẢN PRO)
    // =========================================================================
    const far = {
      mode: 'linear', x: 0.34, angle: 0, pole: 1, t: 0,
      N: 200, B0: 1.0, spd: 2.0, R: 5.0,
      phi: 0, dPhiDt: 0, emf: 0, I: 0, P: 0,
      peakEmf: 0, meterAngle: 0, chargePhase: 0,
      dragging: false, dragInited: false,
      hist: [], logs: []
    };

    function farFlip() {
      far.pole *= -1;
      showToast(`Đã đảo cực thanh nam châm: ${far.pole > 0 ? 'N bên phải → S bên trái' : 'S bên phải → N bên trái'}`, 'info');
    }

    function farUpdateParams() {
      far.N = parseFloat(document.getElementById('far-N')?.value || 200);
      far.B0 = parseFloat(document.getElementById('far-B')?.value || 1.0);
      far.spd = parseFloat(document.getElementById('far-spd')?.value || 2.0);
      far.R = parseFloat(document.getElementById('far-R')?.value || 5.0);
      document.getElementById('far-N-val').textContent = far.N + ' vòng';
      const bv = document.getElementById('far-B-val'); if (bv) bv.textContent = far.B0.toFixed(1);
      document.getElementById('far-spd-val').textContent = far.spd.toFixed(1) + ' rad/s';
      const rv = document.getElementById('far-R-val'); if (rv) rv.textContent = far.R.toFixed(1);
      far.peakEmf = 0;
      updateAITutorContextUI();
    }

    function farSetMode(m) {
      far.mode = m;
      far.peakEmf = 0;
      far.hist = [];
      ['linear', 'rotate'].forEach(k => {
        const b = document.getElementById('far-m-' + k);
        if (!b) return;
        b.className = k === m
          ? 'far-m-btn py-1.5 px-2 rounded-lg bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 font-bold transition'
          : 'far-m-btn py-1.5 px-2 rounded-lg bg-slate-800 text-slate-300 border border-slate-700 font-semibold transition';
      });
      const badge = document.getElementById('far-mode-badge');
      const hint = document.getElementById('far-drag-hint');
      if (badge) badge.textContent = m === 'rotate' ? 'Máy phát điện xoay chiều AC (Φ = Φ₀cosωt)' : 'Tịnh tiến xuyên ống dây (Faraday – Lenz)';
      if (hint) hint.textContent = m === 'rotate'
        ? '↻ Nam châm quay đều tạo từ thông biến thiên điều hòa và dòng xoay chiều hình sin'
        : '↔ Kéo trực tiếp thanh nam châm qua lại lòng ống dây để cảm nhận tốc độ biến thiên từ thông';
      if (m === 'rotate') document.getElementById('far-auto').checked = true;
      updateAITutorContextUI();
    }

    function farPreset(key) {
      if (key === 'fast') {
        farSetMode('linear');
        document.getElementById('far-N').value = 300;
        document.getElementById('far-B').value = 1.4;
        document.getElementById('far-spd').value = 4.5;
        document.getElementById('far-auto').checked = true;
        farUpdateParams();
        showToast('Đưa nam châm nhanh qua cuộn 300 vòng: Suất điện động e_c và độ sáng đèn tăng vọt!', 'success');
      } else if (key === 'still') {
        farSetMode('linear');
        document.getElementById('far-auto').checked = false;
        far.x = 0.62;
        far.peakEmf = 0;
        showToast('Nam châm đứng yên trong lòng ống dây: Từ thông Φ đạt cực đại nhưng ΔΦ/Δt = 0 ⇒ e_c = 0!', 'info');
      } else if (key === 'highN') {
        farSetMode('linear');
        document.getElementById('far-N').value = 500;
        document.getElementById('far-B').value = 1.2;
        document.getElementById('far-spd').value = 2.5;
        document.getElementById('far-auto').checked = true;
        farUpdateParams();
        showToast('Cuộn dây 500 vòng: e_c tăng tỉ lệ thuận với số vòng dây N!', 'success');
      } else if (key === 'ac') {
        document.getElementById('far-N').value = 300;
        document.getElementById('far-B').value = 1.2;
        document.getElementById('far-spd').value = 3.0;
        farSetMode('rotate');
        farUpdateParams();
        showToast('Chế độ Máy phát xoay chiều: Đồ thị e_c(t) trễ pha π/2 so với từ thông Φ(t)!', 'success');
      }
    }

    function farResetPeak() {
      far.peakEmf = 0;
      const pe = document.getElementById('far-emf-peak');
      if (pe) pe.textContent = '|e_c| max: 0.00 V';
    }

    function farRecordSample() {
      const ePeak = Math.max(far.peakEmf, Math.abs(far.emf));
      far.logs.unshift({
        mode: far.mode === 'rotate' ? 'AC' : 'TT',
        N: far.N, B0: far.B0, spd: far.spd, R: far.R,
        ePeak, iPeak: ePeak / Math.max(0.5, far.R)
      });
      if (far.logs.length > 14) far.logs.pop();
      farRenderLogs();
      showToast(`Đã ghi đỉnh suất điện động: |e_c|_max = ${ePeak.toFixed(2)} V (N=${far.N}, B₀=${far.B0}T)`, 'success');
    }

    function farClearLogs() {
      far.logs = [];
      farRenderLogs();
    }

    function farRenderLogs() {
      const tb = document.getElementById('far-log-body');
      if (!tb) return;
      if (!far.logs.length) {
        tb.innerHTML = '<tr><td colspan="6" class="py-3 text-slate-500 font-sans">Thay đổi N, B₀ hoặc ω rồi bấm "📏 Ghi đỉnh e_c" để so sánh suất điện động cực đại...</td></tr>';
        return;
      }
      tb.innerHTML = far.logs.map((r, i) => `
        <tr>
          <td class="py-1 px-1.5 text-slate-400">#${far.logs.length - i}</td>
          <td class="py-1 px-1.5 text-amber-300">${r.N}</td>
          <td class="py-1 px-1.5 text-rose-300">${r.B0.toFixed(1)}</td>
          <td class="py-1 px-1.5 text-cyan-300">${r.spd.toFixed(1)}</td>
          <td class="py-1 px-1.5 text-violet-300 font-bold">${r.ePeak.toFixed(2)} V</td>
          <td class="py-1 px-1.5 text-emerald-300">${r.iPeak.toFixed(2)}</td>
        </tr>
      `).join('');
    }

    function farExportCSV() {
      if (!far.logs.length) farRecordSample();
      let csv = '\uFEFFLan,Che do,So vong N,Tu truong B0 (T),Toc do omega (rad/s),R (Ohm),ec max (V),I max (A)\n';
      far.logs.slice().reverse().forEach((r, i) => {
        csv += `${i + 1},${r.mode},${r.N},${r.B0.toFixed(2)},${r.spd.toFixed(2)},${r.R.toFixed(1)},${r.ePeak.toFixed(3)},${r.iPeak.toFixed(3)}\n`;
      });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
      a.download = `VLab_Faraday_N${far.N}.csv`;
      a.click();
      showToast('Đã xuất bảng thực hành Cảm ứng Faraday (.csv)!', 'success');
    }

    function initFarDrag() {
      if (far.dragInited) return;
      const cv = document.getElementById('cv-far'); if (!cv) return;
      far.dragInited = true;
      const moveTo = clientX => {
        if (far.mode !== 'linear') return;
        const r = cv.getBoundingClientRect();
        far.x = Math.max(0.14, Math.min(0.84, (clientX - r.left) / r.width));
      };
      cv.addEventListener('mousedown', e => {
        if (far.mode !== 'linear') return;
        far.dragging = true;
        document.getElementById('far-auto').checked = false;
        moveTo(e.clientX);
      });
      window.addEventListener('mousemove', e => { if (far.dragging) moveTo(e.clientX); });
      window.addEventListener('mouseup', () => { far.dragging = false; });
      cv.addEventListener('touchstart', e => {
        if (far.mode === 'linear' && e.touches[0]) {
          if (e.cancelable) e.preventDefault();
          far.dragging = true;
          document.getElementById('far-auto').checked = false;
          moveTo(e.touches[0].clientX);
        }
      }, { passive: false });
      window.addEventListener('touchmove', e => {
        if (far.dragging && e.touches[0]) { if (e.cancelable) e.preventDefault(); moveTo(e.touches[0].clientX); }
      }, { passive: false });
      window.addEventListener('touchend', () => { far.dragging = false; });
      window.addEventListener('touchcancel', () => { far.dragging = false; });
    }

    function farDrawArrow(ctx, x1, y1, x2, y2, color, label) {
      const dx = x2 - x1, dy = y2 - y1;
      if (Math.hypot(dx, dy) < 8) return;
      ctx.save();
      ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      const a = Math.atan2(dy, dx);
      ctx.beginPath();
      ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - 8 * Math.cos(a - 0.42), y2 - 8 * Math.sin(a - 0.42));
      ctx.lineTo(x2 - 8 * Math.cos(a + 0.42), y2 - 8 * Math.sin(a + 0.42));
      ctx.closePath(); ctx.fill();
      if (label) {
        ctx.font = 'bold 10px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(label, (x1 + x2) / 2, y1 - 8);
      }
      ctx.restore();
    }

    function stepFaraday(dt) {
      far.N = parseFloat(document.getElementById('far-N')?.value || 200);
      far.B0 = parseFloat(document.getElementById('far-B')?.value || 1.0);
      far.spd = parseFloat(document.getElementById('far-spd')?.value || 2.0);
      far.R = parseFloat(document.getElementById('far-R')?.value || 5.0);

      const scale = document.getElementById('far-slow')?.checked ? 0.5 : 1.0;
      const effDt = Math.max(0.004, dt * scale);
      const autoOn = !!document.getElementById('far-auto')?.checked;
      const prevPhi = far.phi;
      let newPhi = 0;

      if (far.mode === 'linear') {
        if (autoOn && !far.dragging) {
          far.t += effDt * far.spd;
          far.x = 0.44 + Math.sin(far.t) * 0.25;
        } else {
          far.t += effDt;
        }
        const coilCenter = 0.62;
        const dist = far.x - coilCenter;
        // Từ thông qua 1 vòng (mWb): cực đại 12 * B0 mWb khi tâm nam châm trùng tâm ống dây
        newPhi = far.pole * 12.0 * far.B0 * Math.exp(-dist * dist * 20);
      } else {
        if (autoOn) {
          far.t += effDt;
          far.angle += effDt * far.spd;
        } else {
          far.t += effDt;
        }
        newPhi = far.pole * 12.0 * far.B0 * Math.cos(far.angle);
      }

      const rawDPhiDt = (newPhi - prevPhi) / effDt; // mWb/s
      far.dPhiDt = far.dPhiDt * 0.65 + rawDPhiDt * 0.35; // lọc mượt chống giật khi kéo chuột
      far.phi = newPhi;
      // e_c = -N * dPhi/dt (đổi mWb -> Wb nhân 1e-3, hệ số trực quan 1.0)
      far.emf = -(far.N * far.dPhiDt) * 1e-3;
      far.I = far.emf / Math.max(0.5, far.R);
      far.P = far.emf * far.I;
      if (Math.abs(far.emf) > far.peakEmf) far.peakEmf = Math.abs(far.emf);

      // Lò xo kim điện kế mượt
      const targetAngle = Math.max(-1.05, Math.min(1.05, far.emf / 12.0));
      far.meterAngle += (targetAngle - far.meterAngle) * Math.min(1, dt * 14);
      far.chargePhase = (far.chargePhase + effDt * far.I * 38) % 1000;

      far.hist.push({ t: far.t, phi: far.phi, emf: far.emf });
      if (far.hist.length > 220) far.hist.shift();

      // Cập nhật 4 KPI
      document.getElementById('far-phi').textContent = far.phi.toFixed(2) + ' mWb';
      document.getElementById('far-phi-max').textContent = `Đỉnh: ${(12.0 * far.B0).toFixed(1)} mWb`;
      document.getElementById('far-emf').textContent = (far.emf >= 0 ? '+' : '') + far.emf.toFixed(2) + ' V';
      document.getElementById('far-emf-peak').textContent = `|e_c| max: ${far.peakEmf.toFixed(2)} V`;
      document.getElementById('far-I').textContent = (far.I >= 0 ? '+' : '') + far.I.toFixed(2) + ' A';
      document.getElementById('far-P').textContent = `P = ${far.P.toFixed(2)} W`;

      const dirEl = document.getElementById('far-dir');
      const lenzSub = document.getElementById('far-lenz-sub');
      if (Math.abs(far.emf) < 0.08) {
        dirEl.textContent = 'Không có dòng';
        if (lenzSub) lenzSub.textContent = 'ΔΦ/Δt ≈ 0 (Ổn định)';
      } else {
        const inc = (far.phi * far.dPhiDt) > 0;
        dirEl.textContent = far.emf > 0 ? 'Chiều dương (+)' : 'Chiều âm (−)';
        if (lenzSub) lenzSub.textContent = inc ? '|Φ| tăng ⇒ B_c ngược B₀' : '|Φ| giảm ⇒ B_c cùng B₀';
      }

      // === VẼ SÂN KHẤU CẢM ỨNG ĐIỆN TỪ SÁNG MINH HỌA ===
      const c = setupCanvas('cv-far');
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

        const cy = h * 0.68;
        const coilX = w * 0.62;
        const turns = Math.max(4, Math.min(11, Math.round(far.N / 55) + 3));
        const coilW = Math.min(132, turns * 13);
        const coilH = 50;
        const coilLeft = coilX - coilW / 2, coilRight = coilX + coilW / 2;

        // Dây nối mạch kín từ ống dây lên Bóng đèn & Điện kế
        const meterX = w * 0.30, bulbX = coilX, topWireY = 74;
        ctx.strokeStyle = '#475569'; ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(coilLeft, cy - coilH); ctx.lineTo(coilLeft, topWireY); ctx.lineTo(bulbX - 24, topWireY);
        ctx.moveTo(bulbX + 24, topWireY); ctx.lineTo(coilRight + 16, topWireY); ctx.lineTo(coilRight + 16, cy - coilH); ctx.lineTo(coilRight, cy - coilH);
        // Nhánh sang Điện kế G bên trái
        ctx.moveTo(coilLeft, topWireY); ctx.lineTo(meterX + 34, topWireY);
        ctx.moveTo(meterX - 34, topWireY); ctx.lineTo(meterX - 48, topWireY); ctx.lineTo(meterX - 48, topWireY + 46); ctx.lineTo(coilLeft, topWireY + 46);
        ctx.stroke();

        // Hạt dòng điện cảm ứng chạy trên dây dẫn phía trên
        if (Math.abs(far.I) > 0.04) {
          const step = 22;
          const off = (((far.chargePhase * 1.4) % step) + step) % step;
          ctx.fillStyle = far.I > 0 ? '#EA580C' : '#2563EB';
          for (let px = meterX + 40 + off; px < coilRight + 14; px += step) {
            if (Math.abs(px - bulbX) > 26) {
              ctx.beginPath(); ctx.arc(px, topWireY, 3.2, 0, Math.PI * 2); ctx.fill();
            }
          }
        }

        // === ĐIỆN KẾ KIM GIỮA (GALVANOMETER G) ===
        const mR = 34;
        ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#334155'; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.arc(meterX, topWireY, mR, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        // Vạch chia (- / 0 / +)
        ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 1.2;
        for (let k = -4; k <= 4; k++) {
          const a = -Math.PI / 2 + k * 0.24;
          ctx.beginPath();
          ctx.moveTo(meterX + Math.cos(a) * (mR - 9), topWireY + Math.sin(a) * (mR - 9));
          ctx.lineTo(meterX + Math.cos(a) * (mR - 3), topWireY + Math.sin(a) * (mR - 3));
          ctx.stroke();
        }
        ctx.fillStyle = '#64748B'; ctx.font = 'bold 8px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText('0', meterX, topWireY - mR + 16);
        ctx.fillStyle = '#2563EB'; ctx.fillText('−', meterX - 18, topWireY - 6);
        ctx.fillStyle = '#DC2626'; ctx.fillText('+', meterX + 18, topWireY - 6);
        // Kim điện kế
        const na = -Math.PI / 2 + far.meterAngle;
        ctx.strokeStyle = '#DC2626'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(meterX, topWireY + 4);
        ctx.lineTo(meterX + Math.cos(na) * (mR - 7), topWireY + Math.sin(na) * (mR - 7));
        ctx.stroke();
        ctx.fillStyle = '#0F172A'; ctx.beginPath(); ctx.arc(meterX, topWireY + 4, 3.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#0F172A'; ctx.font = 'bold 10px "JetBrains Mono", monospace';
        ctx.fillText('G', meterX, topWireY + 21);

        // === BÓNG ĐÈN SỢI ĐỐT PHÁT SÁNG THEO CÔNG SUẤT ===
        const glow = Math.min(1, Math.abs(far.emf) / 6.5);
        if (glow > 0.06) {
          const halo = ctx.createRadialGradient(bulbX, topWireY, 6, bulbX, topWireY, 26 + glow * 34);
          halo.addColorStop(0, `rgba(250, 204, 21, ${0.45 + glow * 0.5})`);
          halo.addColorStop(0.55, `rgba(251, 191, 36, ${glow * 0.35})`);
          halo.addColorStop(1, 'rgba(251, 191, 36, 0)');
          ctx.fillStyle = halo;
          ctx.beginPath(); ctx.arc(bulbX, topWireY, 26 + glow * 34, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = glow > 0.05 ? `rgba(254, 240, 138, ${0.45 + glow * 0.55})` : '#F8FAFC';
        ctx.strokeStyle = glow > 0.2 ? '#D97706' : '#64748B'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(bulbX, topWireY, 21, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        // Dây tóc đèn
        ctx.strokeStyle = glow > 0.15 ? '#EA580C' : '#94A3B8'; ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(bulbX - 8, topWireY + 12); ctx.lineTo(bulbX - 4, topWireY - 2);
        ctx.lineTo(bulbX, topWireY + 4); ctx.lineTo(bulbX + 4, topWireY - 2); ctx.lineTo(bulbX + 8, topWireY + 12);
        ctx.stroke();

        // === NỬA SAU CỦA ỐNG DÂY ĐỒNG (TẠO HIỆU ỨNG 3D NAM CHÂM CHUI XUYÊN QUA) ===
        ctx.strokeStyle = '#B45309'; ctx.lineWidth = 3.2;
        for (let i = 0; i < turns; i++) {
          const x = coilLeft + (turns > 1 ? (i / (turns - 1)) * coilW : 0);
          ctx.beginPath(); ctx.ellipse(x, cy, 11, coilH, 0, Math.PI / 2, Math.PI * 1.5); ctx.stroke();
        }

        // === NAM CHÂM + ĐƯỜNG SỨC TỪ ===
        const mx = far.mode === 'rotate' ? w * 0.30 : far.x * w;
        const magRot = far.mode === 'rotate' ? far.angle : 0;
        const magHalfW = far.mode === 'rotate' ? 42 : 52;
        const magHalfH = 16;

        ctx.save();
        ctx.translate(mx, cy);
        ctx.rotate(magRot);

        // Đường sức từ uốn cong quanh nam châm (từ N sang S)
        if (document.getElementById('far-field')?.checked) {
          ctx.strokeStyle = 'rgba(37, 99, 235, 0.24)'; ctx.lineWidth = 1.3;
          [32, 54, 78].forEach(ry => {
            ctx.beginPath(); ctx.ellipse(0, 0, magHalfW + ry * 0.65, ry, 0, 0, Math.PI * 2); ctx.stroke();
          });
          ctx.beginPath(); ctx.moveTo(-magHalfW - 45, 0); ctx.lineTo(magHalfW + 45, 0); ctx.stroke();
        }

        // Thân thanh nam châm (pole > 0: N đỏ bên phải tiến vào ống dây, S xanh bên trái)
        ctx.shadowColor = 'rgba(15, 23, 42, 0.18)'; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3;
        ctx.fillStyle = far.pole > 0 ? '#2563EB' : '#DC2626';
        ctx.fillRect(-magHalfW, -magHalfH, magHalfW, magHalfH * 2);
        ctx.fillStyle = far.pole > 0 ? '#DC2626' : '#2563EB';
        ctx.fillRect(0, -magHalfH, magHalfW, magHalfH * 2);
        ctx.shadowBlur = 0;
        ctx.strokeStyle = '#1E293B'; ctx.lineWidth = 1.4;
        ctx.strokeRect(-magHalfW, -magHalfH, magHalfW * 2, magHalfH * 2);

        ctx.fillStyle = '#FFFFFF'; ctx.font = 'bold 13px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText(far.pole > 0 ? 'S' : 'N', -magHalfW / 2, 5);
        ctx.fillText(far.pole > 0 ? 'N' : 'S', magHalfW / 2, 5);
        if (far.mode === 'rotate') {
          ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(0, 0, 4.5, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();

        // === NỬA TRƯỚC CỦA ỐNG DÂY ĐỒNG (NẰM PHÍA TRƯỚC NAM CHÂM) ===
        ctx.strokeStyle = '#EA580C'; ctx.lineWidth = 3.6;
        for (let i = 0; i < turns; i++) {
          const x = coilLeft + (turns > 1 ? (i / (turns - 1)) * coilW : 0);
          ctx.beginPath(); ctx.ellipse(x, cy, 11, coilH, 0, -Math.PI / 2, Math.PI / 2); ctx.stroke();
        }

        // Nhãn số vòng dây
        ctx.fillStyle = '#475569'; ctx.font = 'bold 10px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText(`Ống dây N = ${far.N} vòng (R = ${far.R} Ω)`, coilX, cy + coilH + 18);

        // === VECTƠ ĐỊNH LUẬT LENZ (B₀ & B_c) ===
        if (document.getElementById('far-lenz')?.checked) {
          const vyB0 = cy - coilH - 22;
          if (Math.abs(far.phi) > 0.4) {
            const dirB0 = far.phi > 0 ? 1 : -1;
            farDrawArrow(ctx, coilX - dirB0 * 24, vyB0, coilX + dirB0 * 24, vyB0, '#2563EB', 'B₀');
          }
          if (Math.abs(far.emf) > 0.15) {
            const dirBc = far.emf > 0 ? 1 : -1;
            farDrawArrow(ctx, coilX - dirBc * 26, cy + coilH + 34, coilX + dirBc * 26, cy + coilH + 34, '#DC2626', 'B_c (Lenz)');
          }
        }

        ctx.restore();
      }

      farDrawGraph();
    }

    function farDrawGraph() {
      const c = setupCanvas('cv-far-graph');
      if (!c) return;
      const { ctx, w, h } = c;
      ctx.fillStyle = '#FAFDFE'; ctx.fillRect(0, 0, w, h);

      const padL = 38, padR = 38, padT = 14, padB = 22;
      const pw = Math.max(10, w - padL - padR), ph = Math.max(10, h - padT - padB);
      const midY = padT + ph / 2;

      ctx.strokeStyle = '#E6EFF9'; ctx.lineWidth = 1;
      for (let i = 0; i <= 4; i++) {
        const gy = padT + (i / 4) * ph;
        ctx.beginPath(); ctx.moveTo(padL, gy); ctx.lineTo(padL + pw, gy); ctx.stroke();
      }
      ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(padL, padT); ctx.lineTo(padL, padT + ph); ctx.lineTo(padL + pw, padT + ph); ctx.stroke();
      ctx.strokeStyle = '#CBD5E1';
      ctx.beginPath(); ctx.moveTo(padL, midY); ctx.lineTo(padL + pw, midY); ctx.stroke();

      const maxPhi = Math.max(12, 12.5 * far.B0 * 1.15);
      const maxEmf = Math.max(8, far.peakEmf * 1.15, (far.N * 12 * far.B0 * far.spd * 1e-3) * 1.1);

      ctx.font = '9px "JetBrains Mono", monospace';
      ctx.fillStyle = '#2563EB'; ctx.textAlign = 'right';
      ctx.fillText(`+${maxPhi.toFixed(0)}`, padL - 4, padT + 7);
      ctx.fillText('0', padL - 4, midY + 3);
      ctx.fillText(`-${maxPhi.toFixed(0)}`, padL - 4, padT + ph + 2);

      ctx.fillStyle = '#DC2626'; ctx.textAlign = 'left';
      ctx.fillText(`+${maxEmf.toFixed(1)}V`, padL + pw + 4, padT + 7);
      ctx.fillText('0V', padL + pw + 4, midY + 3);
      ctx.fillText(`-${maxEmf.toFixed(1)}V`, padL + pw + 4, padT + ph + 2);

      if (far.hist.length > 1) {
        const t0 = far.hist[0].t, tSpan = Math.max(4, far.hist[far.hist.length - 1].t - t0);
        const toX = t => padL + ((t - t0) / tSpan) * pw;
        const toYPhi = v => midY - Math.max(-1, Math.min(1, v / maxPhi)) * (ph / 2);
        const toYEmf = v => midY - Math.max(-1, Math.min(1, v / maxEmf)) * (ph / 2);

        ctx.strokeStyle = '#2563EB'; ctx.lineWidth = 2; ctx.beginPath();
        far.hist.forEach((p, i) => i ? ctx.lineTo(toX(p.t), toYPhi(p.phi)) : ctx.moveTo(toX(p.t), toYPhi(p.phi)));
        ctx.stroke();

        ctx.strokeStyle = '#E11D48'; ctx.lineWidth = 2.2; ctx.beginPath();
        far.hist.forEach((p, i) => i ? ctx.lineTo(toX(p.t), toYEmf(p.emf)) : ctx.moveTo(toX(p.t), toYEmf(p.emf)));
        ctx.stroke();

        const last = far.hist[far.hist.length - 1];
        ctx.fillStyle = '#2563EB'; ctx.beginPath(); ctx.arc(toX(last.t), toYPhi(last.phi), 3.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#E11D48'; ctx.beginPath(); ctx.arc(toX(last.t), toYEmf(last.emf), 3.5, 0, Math.PI * 2); ctx.fill();

        ctx.fillStyle = '#64748B'; ctx.textAlign = 'center';
        ctx.fillText(`${t0.toFixed(1)}s`, padL, h - 5);
        ctx.fillText(`${(t0 + tSpan).toFixed(1)}s`, padL + pw - 8, h - 5);
      }
      ctx.restore();
    }


    // =========================================================================
    // 9. PHÓNG XẠ & CHU KÌ BÁN RÃ (LỚP 12 – BẢN PRO)
    // =========================================================================
    const DEC_ISOTOPES = {
      'I-131':  { name: 'I-131',  ray: 'β⁻', rayType: 'beta',  realT: '8.02 ngày (Y học)', eq: '¹³¹₅₃I → ¹³¹₅₄Xe + ⁰₋₁e (β⁻) + ν̄',   rayCol: '#0284C7', childCol: '#10B981' },
      'Po-210': { name: 'Po-210', ray: 'α',  rayType: 'alpha', realT: '138 ngày (Nguồn α)', eq: '²¹⁰₈₄Po → ²⁰⁶₈₂Pb + ⁴₂He (α)',        rayCol: '#DC2626', childCol: '#F59E0B' },
      'C-14':   { name: 'C-14',   ray: 'β⁻', rayType: 'beta',  realT: '5730 năm (Cổ vật)',  eq: '¹⁴₆C → ¹⁴₇N + ⁰₋₁e (β⁻) + ν̄',         rayCol: '#0284C7', childCol: '#8B5CF6' },
      'Co-60':  { name: 'Co-60',  ray: 'γ',  rayType: 'gamma', realT: '5.27 năm (Xạ trị)',  eq: '⁶⁰₂₇Co → ⁶⁰₂₈Ni + ⁰₋₁e + γ (Năng lượng cao)', rayCol: '#9333EA', childCol: '#0D9488' }
    };

    const DEC_SHIELDS = {
      none:  { label: 'Không chắn',  col: 'transparent', pass: { alpha: 1.0, beta: 1.0, gamma: 1.0 } },
      paper: { label: 'Tờ giấy',     col: '#E2E8F0',     pass: { alpha: 0.0, beta: 0.92, gamma: 1.0 } },
      al:    { label: 'Tấm Nhôm Al', col: '#94A3B8',     pass: { alpha: 0.0, beta: 0.04, gamma: 0.88 } },
      lead:  { label: 'Tấm Chì Pb',  col: '#334155',     pass: { alpha: 0.0, beta: 0.0,  gamma: 0.22 } }
    };

    const dec = {
      iso: 'I-131', shield: 'none', graphMode: 'exp',
      T: 4, N0: 200, t: 0, running: false,
      atoms: [], rays: [], hist: [], logs: [], nextMilestone: 1,
      gmWindow: 0, gmRate: 0, gmTimer: 0, gmFlash: 0, audioCtx: null
    };

    function decPlayClick() {
      if (!document.getElementById('dec-sound')?.checked) return;
      try {
        if (!dec.audioCtx) dec.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        if (dec.audioCtx.state === 'suspended') dec.audioCtx.resume();
        const now = dec.audioCtx.currentTime;
        const osc = dec.audioCtx.createOscillator();
        const gain = dec.audioCtx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(1400 + Math.random() * 500, now);
        gain.gain.setValueAtTime(0.035, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.015);
        osc.connect(gain); gain.connect(dec.audioCtx.destination);
        osc.start(now); osc.stop(now + 0.016);
      } catch (e) {}
    }

    function decPreset(name, T) {
      dec.iso = DEC_ISOTOPES[name] ? name : 'I-131';
      document.getElementById('dec-T').value = T;
      Object.keys(DEC_ISOTOPES).forEach(k => {
        const b = document.getElementById('dec-iso-' + k);
        if (!b) return;
        b.className = k === dec.iso
          ? 'dec-iso-btn py-1.5 px-2 rounded-lg bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 font-bold transition'
          : 'dec-iso-btn py-1.5 px-2 rounded-lg bg-slate-800 text-slate-300 border border-slate-700 font-semibold transition';
      });
      decReset();
      const info = DEC_ISOTOPES[dec.iso];
      showToast(`Đã chọn ${info.name} (T thực: ${info.realT} • Tia ${info.ray})`, 'info');
    }

    function decSetShield(sh) {
      dec.shield = DEC_SHIELDS[sh] ? sh : 'none';
      Object.keys(DEC_SHIELDS).forEach(k => {
        const b = document.getElementById('dec-sh-' + k);
        if (!b) return;
        b.className = k === dec.shield
          ? 'dec-sh-btn px-2 py-1 rounded-lg bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 font-bold'
          : 'dec-sh-btn px-2 py-1 rounded-lg bg-slate-800 border border-slate-700 font-semibold';
      });
      const ray = DEC_ISOTOPES[dec.iso].ray;
      showToast(`Đặt ${DEC_SHIELDS[dec.shield].label} trước ống đếm Geiger (đang phát tia ${ray})`, 'info');
    }

    function decSetGraphMode(mode) {
      dec.graphMode = mode;
      ['exp', 'log'].forEach(m => {
        const b = document.getElementById('dec-gm-' + m);
        if (!b) return;
        b.className = m === mode
          ? 'dec-gm-btn px-2.5 py-1 rounded-lg bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 font-bold transition'
          : 'dec-gm-btn px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 border border-slate-700 font-medium transition';
      });
      const leg = document.getElementById('dec-graph-legend');
      if (leg) {
        leg.innerHTML = mode === 'exp'
          ? '<span class="text-cyan-400">● N(t)</span><span class="text-amber-400">● ΔN(t)</span><span>--- Lý thuyết</span>'
          : '<span class="text-cyan-400">● ln(N/N₀) thực tế</span><span>--- Đường −λ·t</span>';
      }
      decDrawGraph();
    }

    function decToggle() {
      dec.running = !dec.running;
      document.getElementById('dec-btn-play').textContent = dec.running ? '⏸ Tạm dừng' : '▶ Tiếp tục';
    }

    function decStepHalfLife() {
      const aliveBefore = dec.atoms.filter(a => a.alive).length;
      if (aliveBefore === 0) { showToast('Toàn bộ hạt nhân mẹ đã phân rã hết! Hãy bấm Đặt lại.', 'info'); return; }
      dec.t += dec.T;
      let decayedNow = 0;
      dec.atoms.forEach(a => {
        if (a.alive && Math.random() < 0.5) {
          a.alive = false; a.flash = 1.0; decayedNow++;
        }
      });
      const alive = dec.atoms.filter(a => a.alive).length;
      dec.hist.push({ t: dec.t, N: alive, dN: dec.N0 - alive });
      decCheckMilestones(alive);
      decUpdateHUD();
      decDrawGraph();
      showToast(`Sau +1 chu kì T (${(dec.t / dec.T).toFixed(1)}T): Còn ${alive}/${dec.N0} hạt nhân mẹ (${decayedNow} hạt vừa phân rã)`, 'success');
    }

    function decReset() {
      dec.T = parseFloat(document.getElementById('dec-T')?.value || 4);
      dec.N0 = parseInt(document.getElementById('dec-N0')?.value || 200);
      document.getElementById('dec-T-val').textContent = dec.T.toFixed(1);
      document.getElementById('dec-N0-val').textContent = dec.N0;
      dec.t = 0; dec.running = false;
      dec.rays = []; dec.gmWindow = 0; dec.gmRate = 0; dec.gmTimer = 0; dec.gmFlash = 0;
      dec.nextMilestone = 1;
      document.getElementById('dec-btn-play').textContent = '▶ Bắt đầu';

      // Sắp xếp lưới nhẹ có nhiễu tự nhiên trong vùng buồng mẫu (trái 6% -> 68%)
      const cols = Math.ceil(Math.sqrt(dec.N0 * 1.18));
      const rows = Math.ceil(dec.N0 / cols);
      dec.atoms = Array.from({ length: dec.N0 }, (_, idx) => {
        const c = idx % cols, r = Math.floor(idx / cols);
        const gx = 0.06 + ((c + 0.5 + (Math.random() - 0.5) * 0.45) / cols) * 0.62;
        const gy = 0.08 + ((r + 0.5 + (Math.random() - 0.5) * 0.45) / rows) * 0.84;
        return { x: Math.max(0.05, Math.min(0.68, gx)), y: Math.max(0.06, Math.min(0.94, gy)), alive: true, flash: 0 };
      });
      dec.hist = [{ t: 0, N: dec.N0, dN: 0 }];
      const lam = Math.LN2 / dec.T;
      dec.logs = [{ k: 0, t: 0, N: dec.N0, Ntheo: dec.N0, dN: 0, H: lam * dec.N0, err: 0 }];

      const info = DEC_ISOTOPES[dec.iso];
      const badge = document.getElementById('dec-iso-badge');
      const eqEl = document.getElementById('dec-eq-txt');
      if (badge) badge.textContent = `${info.name} • Tia ${info.ray} • ${info.realT}`;
      if (eqEl) eqEl.textContent = info.eq;

      decRenderLogs();
      decUpdateHUD();
      decDrawGraph();
      updateAITutorContextUI();
    }

    function decCheckMilestones(alive) {
      const lam = Math.LN2 / dec.T;
      while (dec.t >= dec.nextMilestone * dec.T - 0.01 && dec.nextMilestone <= 5) {
        const k = dec.nextMilestone;
        const Ntheo = dec.N0 * Math.pow(2, -k);
        const err = Ntheo > 0.5 ? (Math.abs(alive - Ntheo) / dec.N0) * 100 : 0;
        dec.logs.push({ k, t: k * dec.T, N: alive, Ntheo, dN: dec.N0 - alive, H: lam * alive, err });
        dec.nextMilestone++;
      }
      decRenderLogs();
    }

    function decFitHalfLife() {
      const pts = dec.hist.filter(p => p.N > 0 && p.t > 0.1);
      if (pts.length < 5) return null;
      let sxx = 0, sxy = 0;
      pts.forEach(p => {
        const y = Math.log(p.N / dec.N0);
        sxx += p.t * p.t;
        sxy += p.t * y;
      });
      if (sxx < 1e-4) return null;
      const lamFit = -sxy / sxx;
      if (lamFit <= 1e-4) return null;
      return Math.LN2 / lamFit;
    }

    function decRenderLogs() {
      const tb = document.getElementById('dec-log-body');
      const fitEl = document.getElementById('dec-T-fit');
      if (!tb) return;
      const tFit = decFitHalfLife();
      if (fitEl) {
        fitEl.textContent = tFit
          ? `Hồi quy: T_đo = ${tFit.toFixed(2)} s (Lý thuyết ${dec.T.toFixed(1)} s)`
          : 'Đang thu thập dữ liệu đo T...';
      }
      tb.innerHTML = dec.logs.map(r => `
        <tr>
          <td class="py-1 px-1.5 text-slate-400 font-bold">${r.k === 0 ? '0' : `${r.k}T`}</td>
          <td class="py-1 px-1.5 text-cyan-300 font-bold">${r.N}</td>
          <td class="py-1 px-1.5 text-slate-400">${r.Ntheo.toFixed(1)}</td>
          <td class="py-1 px-1.5 text-amber-300">${r.dN}</td>
          <td class="py-1 px-1.5 text-emerald-300">${r.H.toFixed(1)}</td>
          <td class="py-1 px-1.5 text-rose-300">${r.err.toFixed(1)}%</td>
        </tr>
      `).join('');
    }

    function decExportCSV() {
      let csv = '\uFEFFMoc chu ki (k),Thoi gian t (s),N thuc nghiem,N ly thuyet,Da phan ra dN,Do phong xa H (Bq),Dong vi\n';
      dec.logs.forEach(r => {
        csv += `${r.k}T,${r.t.toFixed(2)},${r.N},${r.Ntheo.toFixed(2)},${r.dN},${r.H.toFixed(2)},${dec.iso}\n`;
      });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
      a.download = `VLab_PhongXa_${dec.iso}_T${dec.T}s.csv`;
      a.click();
      showToast('Đã xuất bảng thực hành Phóng xạ (.csv)!', 'success');
    }

    function decUpdateHUD() {
      const alive = dec.atoms.filter(a => a.alive).length;
      const dN = dec.N0 - alive;
      const lam = Math.LN2 / dec.T;
      const H = lam * alive;
      const pct = (alive / Math.max(1, dec.N0)) * 100;

      const setT = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
      setT('dec-N', alive);
      setT('dec-N-pct', `${pct.toFixed(1)}% còn lại`);
      setT('dec-dN', dN);
      setT('dec-ratio', alive > 0 ? `ΔN / N = ${(dN / alive).toFixed(2)}` : 'ΔN / N → ∞');
      setT('dec-H', `${H.toFixed(1)} Bq`);
      setT('dec-lam', `λ = ${lam.toFixed(3)} s⁻¹`);
      setT('dec-tT', `${(dec.t / dec.T).toFixed(2)} T`);
      setT('dec-t-sec', `t = ${dec.t.toFixed(2)} s`);
      setT('dec-bar-txt', `${alive} Mẹ • ${dN} Con`);

      const bp = document.getElementById('dec-bar-parent');
      const bc = document.getElementById('dec-bar-child');
      if (bp) bp.style.width = pct + '%';
      if (bc) bc.style.width = (100 - pct) + '%';
    }

    function stepDecay(dt) {
      const info = DEC_ISOTOPES[dec.iso];
      const shield = DEC_SHIELDS[dec.shield];
      const passProb = shield.pass[info.rayType];
      const raysOn = !!document.getElementById('dec-rays')?.checked;

      if (dec.running) {
        const scale = document.getElementById('dec-slow')?.checked ? 0.5 : 1.0;
        const sdt = dt * scale;
        dec.t += sdt;
        const p = 1 - Math.exp(-(Math.LN2 / dec.T) * sdt);
        let decayedStep = 0;

        dec.atoms.forEach(a => {
          if (a.alive && Math.random() < p) {
            a.alive = false;
            a.flash = 1.0;
            decayedStep++;
            const hitsRight = Math.random() < 0.72; // hướng về cửa sổ ống đếm Geiger bên phải
            const passesShield = Math.random() < passProb;
            if (raysOn && dec.rays.length < 70) {
              const ang = hitsRight ? (Math.random() - 0.5) * 0.55 : Math.random() * Math.PI * 2;
              dec.rays.push({
                x: a.x, y: a.y,
                vx: Math.cos(ang) * (info.rayType === 'alpha' ? 0.45 : info.rayType === 'gamma' ? 1.15 : 0.85),
                vy: Math.sin(ang) * (info.rayType === 'alpha' ? 0.45 : info.rayType === 'gamma' ? 1.15 : 0.85),
                life: 1.0,
                blocked: dec.shield !== 'none' && !passesShield,
                type: info.rayType,
                col: info.rayCol
              });
            }
            if (hitsRight && passesShield) {
              dec.gmWindow++;
              dec.gmFlash = 1.0;
              if (decayedStep <= 2) decPlayClick();
            }
          }
        });

        const alive = dec.atoms.filter(a => a.alive).length;
        const lastH = dec.hist[dec.hist.length - 1];
        if (!lastH || dec.t - lastH.t >= 0.08 || alive === 0) {
          dec.hist.push({ t: dec.t, N: alive, dN: dec.N0 - alive });
          if (dec.hist.length > 260) dec.hist.shift();
        }
        decCheckMilestones(alive);
        if (alive === 0) {
          dec.running = false;
          document.getElementById('dec-btn-play').textContent = '▶ Bắt đầu';
          showToast('Toàn bộ hạt nhân mẹ trong mẫu đã phân rã hoàn toàn!', 'success');
        }
        decUpdateHUD();
      }

      // Cập nhật hạt tia & bộ đếm Geiger
      dec.atoms.forEach(a => { if (a.flash > 0) a.flash = Math.max(0, a.flash - dt * 2.4); });
      if (dec.gmFlash > 0) dec.gmFlash = Math.max(0, dec.gmFlash - dt * 4.5);
      dec.gmTimer += dt;
      if (dec.gmTimer >= 0.45) {
        dec.gmRate = Math.round(dec.gmWindow / dec.gmTimer);
        dec.gmWindow = 0; dec.gmTimer = 0;
        const gt = document.getElementById('dec-gm-txt');
        const gb = document.getElementById('dec-bar-gm');
        if (gt) gt.textContent = `${dec.gmRate} xung/s`;
        if (gb) gb.style.width = Math.min(100, (dec.gmRate / 45) * 100) + '%';
      }

      const shieldXNorm = 0.74;
      dec.rays.forEach(r => {
        r.x += r.vx * dt;
        r.y += r.vy * dt;
        r.life -= dt * 1.3;
        if (r.blocked && r.x >= shieldXNorm) {
          r.life = 0;
        }
        if (r.x >= 0.86) r.life = 0;
      });
      dec.rays = dec.rays.filter(r => r.life > 0 && r.x >= 0 && r.x <= 1 && r.y >= 0 && r.y <= 1);

      // === VẼ BUỒNG MẪU PHÓNG XẠ, TẤM CHẮN & ỐNG GEIGER ===
      const c = setupCanvas('cv-dec');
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

        // Khung buồng chứa mẫu đồng vị (bên trái)
        const boxX = 12, boxY = 14, boxW = w * 0.69 - 12, boxH = h - 28;
        ctx.fillStyle = 'rgba(241, 245, 249, 0.55)';
        ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.roundRect ? ctx.roundRect(boxX, boxY, boxW, boxH, 10) : ctx.rect(boxX, boxY, boxW, boxH);
        ctx.fill(); ctx.stroke();

        // Vẽ các hạt nhân Mẹ & Con
        const rAtom = dec.N0 > 300 ? 3.5 : dec.N0 > 180 ? 4.3 : 5.2;
        dec.atoms.forEach(a => {
          const px = a.x * w, py = a.y * h;
          if (a.flash > 0.05) {
            ctx.strokeStyle = `rgba(234, 88, 12, ${a.flash * 0.85})`;
            ctx.lineWidth = 1.8;
            ctx.beginPath(); ctx.arc(px, py, rAtom + (1 - a.flash) * 14, 0, Math.PI * 2); ctx.stroke();
          }
          ctx.fillStyle = a.alive ? '#2563EB' : info.childCol;
          ctx.beginPath(); ctx.arc(px, py, rAtom, 0, Math.PI * 2); ctx.fill();
        });

        // Vẽ các tia phóng xạ đang bay (α, β, γ)
        dec.rays.forEach(r => {
          const px = r.x * w, py = r.y * h;
          ctx.save();
          ctx.globalAlpha = Math.min(1, r.life * 1.4);
          if (r.type === 'gamma') {
            ctx.strokeStyle = r.col; ctx.lineWidth = 1.8;
            ctx.beginPath();
            for (let k = 0; k < 5; k++) {
              const bx = px - r.vx * k * 4.5, by = py - r.vy * k * 4.5 + Math.sin(k * 2.4) * 3;
              k === 0 ? ctx.moveTo(bx, by) : ctx.lineTo(bx, by);
            }
            ctx.stroke();
          } else {
            ctx.strokeStyle = r.col; ctx.lineWidth = r.type === 'alpha' ? 2.6 : 1.5;
            ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px - r.vx * 14, py - r.vy * 14); ctx.stroke();
            ctx.fillStyle = r.col;
            ctx.beginPath(); ctx.arc(px, py, r.type === 'alpha' ? 3.2 : 2.1, 0, Math.PI * 2); ctx.fill();
          }
          ctx.restore();
        });

        // Tấm chắn bức xạ ở x = 0.74 * w
        const shX = w * shieldXNorm;
        if (dec.shield !== 'none') {
          const shW = dec.shield === 'paper' ? 5 : dec.shield === 'al' ? 10 : 16;
          ctx.fillStyle = shield.col;
          ctx.strokeStyle = '#475569'; ctx.lineWidth = 1.4;
          ctx.fillRect(shX - shW / 2, 26, shW, h - 52);
          ctx.strokeRect(shX - shW / 2, 26, shW, h - 52);
          ctx.save();
          ctx.translate(shX, 18);
          ctx.fillStyle = '#334155'; ctx.font = 'bold 9px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
          ctx.fillText(dec.shield === 'paper' ? 'GIẤY' : dec.shield === 'al' ? 'NHÔM' : 'CHÌ', 0, 0);
          ctx.restore();
        }

        // Ống đếm Geiger–Müller bên phải (x = 0.84 * w)
        const gmX = w * 0.82, gmW = Math.max(46, w - gmX - 10), gmY = h * 0.24, gmH = h * 0.52;
        ctx.fillStyle = '#1E293B';
        ctx.strokeStyle = '#475569'; ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect ? ctx.roundRect(gmX, gmY, gmW, gmH, 8) : ctx.rect(gmX, gmY, gmW, gmH);
        ctx.fill(); ctx.stroke();

        // Cửa sổ mica thu tia ở mặt trái ống Geiger
        ctx.fillStyle = dec.gmFlash > 0.1 ? `rgba(16, 185, 129, ${0.4 + dec.gmFlash * 0.6})` : '#334155';
        ctx.fillRect(gmX - 3, gmY + 14, 5, gmH - 28);

        // Đèn LED nhấp nháy & màn hình đếm số trên thân máy Geiger
        ctx.fillStyle = dec.gmFlash > 0.1 ? '#EF4444' : '#475569';
        ctx.beginPath(); ctx.arc(gmX + gmW / 2, gmY + 20, 5.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#0F172A';
        ctx.fillRect(gmX + 6, gmY + 34, gmW - 12, 34);
        ctx.fillStyle = '#34D399'; ctx.font = 'bold 11px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText(`${dec.gmRate}`, gmX + gmW / 2, gmY + 50);
        ctx.fillStyle = '#94A3B8'; ctx.font = '8px "JetBrains Mono", monospace';
        ctx.fillText('cps', gmX + gmW / 2, gmY + 62);
        ctx.fillStyle = '#CBD5E1'; ctx.font = 'bold 8px sans-serif';
        ctx.fillText('GEIGER', gmX + gmW / 2, gmY + gmH - 12);

        // Chú thích màu sắc dưới đáy buồng mẫu
        ctx.fillStyle = '#2563EB'; ctx.beginPath(); ctx.arc(24, h - 7, 3.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#334155'; ctx.font = '9px "JetBrains Mono", monospace'; ctx.textAlign = 'left';
        ctx.fillText('Mẹ', 31, h - 4);
        ctx.fillStyle = info.childCol; ctx.beginPath(); ctx.arc(62, h - 7, 3.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#334155'; ctx.fillText('Con', 69, h - 4);
        ctx.fillStyle = info.rayCol; ctx.fillText(`● Tia ${info.ray}`, 104, h - 4);

        ctx.restore();
      }

      decDrawGraph();
    }

    function decDrawGraph() {
      const c = setupCanvas('cv-dec-graph');
      if (!c) return;
      const { ctx, w, h } = c;
      ctx.fillStyle = '#FAFDFE'; ctx.fillRect(0, 0, w, h);

      const padL = 38, padR = 14, padT = 14, padB = 22;
      const pw = Math.max(10, w - padL - padR), ph = Math.max(10, h - padT - padB);
      const maxT = Math.max(dec.T * 4, dec.t);

      ctx.strokeStyle = '#E6EFF9'; ctx.lineWidth = 1;
      for (let i = 0; i <= 4; i++) {
        const gy = padT + (i / 4) * ph;
        ctx.beginPath(); ctx.moveTo(padL, gy); ctx.lineTo(padL + pw, gy); ctx.stroke();
      }
      ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(padL, padT); ctx.lineTo(padL, padT + ph); ctx.lineTo(padL + pw, padT + ph); ctx.stroke();

      const toX = t => padL + Math.min(1, Math.max(0, t / maxT)) * pw;
      ctx.font = '9px "JetBrains Mono", monospace';

      // Vạch mốc chu kì 1T, 2T, 3T, 4T
      for (let k = 1; k <= 4; k++) {
        const tk = k * dec.T;
        if (tk <= maxT) {
          const xk = toX(tk);
          ctx.strokeStyle = 'rgba(148,163,184,0.35)'; ctx.setLineDash([3, 3]);
          ctx.beginPath(); ctx.moveTo(xk, padT); ctx.lineTo(xk, padT + ph); ctx.stroke();
          ctx.setLineDash([]);
          ctx.fillStyle = '#64748B'; ctx.textAlign = 'center';
          ctx.fillText(`${k}T`, xk, h - 5);
        }
      }
      ctx.fillStyle = '#64748B'; ctx.textAlign = 'center';
      ctx.fillText('0', padL, h - 5);

      if (dec.graphMode === 'exp') {
        const toY = n => padT + ph - Math.min(1, Math.max(0, n / dec.N0)) * ph;
        ctx.fillStyle = '#64748B'; ctx.textAlign = 'right';
        ctx.fillText(`${dec.N0}`, padL - 4, padT + 7);
        ctx.fillText(`${Math.round(dec.N0 / 2)}`, padL - 4, padT + ph / 2 + 3);
        ctx.fillText('0', padL - 4, padT + ph + 2);

        // Đường lý thuyết N0 * 2^(-t/T) nét đứt
        ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 1.5; ctx.setLineDash([4, 4]); ctx.beginPath();
        for (let i = 0; i <= 50; i++) {
          const tt = (i / 50) * maxT;
          const y = dec.N0 * Math.pow(2, -tt / dec.T);
          i ? ctx.lineTo(toX(tt), toY(y)) : ctx.moveTo(toX(tt), toY(y));
        }
        ctx.stroke(); ctx.setLineDash([]);

        if (dec.hist.length > 1) {
          // ΔN(t) hạt nhân con tăng dần
          ctx.strokeStyle = '#D97706'; ctx.lineWidth = 1.8; ctx.beginPath();
          dec.hist.forEach((p, i) => i ? ctx.lineTo(toX(p.t), toY(p.dN)) : ctx.moveTo(toX(p.t), toY(p.dN)));
          ctx.stroke();
          // N(t) hạt nhân mẹ giảm dần
          ctx.strokeStyle = '#2563EB'; ctx.lineWidth = 2.3; ctx.beginPath();
          dec.hist.forEach((p, i) => i ? ctx.lineTo(toX(p.t), toY(p.N)) : ctx.moveTo(toX(p.t), toY(p.N)));
          ctx.stroke();
          const last = dec.hist[dec.hist.length - 1];
          ctx.fillStyle = '#2563EB'; ctx.beginPath(); ctx.arc(toX(last.t), toY(last.N), 3.5, 0, Math.PI * 2); ctx.fill();
        }
      } else {
        // Đồ thị tuyến tính hóa ln(N/N0) = -λt
        const minLn = -3.2;
        const toY = v => padT + (Math.min(0, Math.max(minLn, v)) / minLn) * ph;
        ctx.fillStyle = '#64748B'; ctx.textAlign = 'right';
        ctx.fillText('0', padL - 4, padT + 7);
        ctx.fillText('-1.6', padL - 4, padT + ph / 2 + 3);
        ctx.fillText('-3.2', padL - 4, padT + ph + 2);

        // Đường thẳng lý thuyết -λt
        const lam = Math.LN2 / dec.T;
        ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 1.5; ctx.setLineDash([4, 4]);
        ctx.beginPath(); ctx.moveTo(toX(0), toY(0)); ctx.lineTo(toX(maxT), toY(-lam * maxT)); ctx.stroke();
        ctx.setLineDash([]);

        const valid = dec.hist.filter(p => p.N > 0);
        if (valid.length > 1) {
          ctx.strokeStyle = '#2563EB'; ctx.lineWidth = 2.2; ctx.beginPath();
          valid.forEach((p, i) => {
            const y = Math.log(p.N / dec.N0);
            i ? ctx.lineTo(toX(p.t), toY(y)) : ctx.moveTo(toX(p.t), toY(y));
          });
          ctx.stroke();
        }
      }
      ctx.restore();
    }

