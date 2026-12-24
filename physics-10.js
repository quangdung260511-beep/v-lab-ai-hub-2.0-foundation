    // =========================================================================
    // 1. RƠI TỰ DO & ỐNG NEWTON (LỚP 10 – PRO)
    // =========================================================================
    const ff = {
      h: 30, g: 9.81, drag: false, newton: false, t: 0, s: 0, v: 0, a: 9.81,
      fS: 0, fV: 0, fA: 9.81, running: false, finished: false,
      strobe: [], hist: [], rows: [], nextStrobeT: 0.25, strobeStep: 0.25
    };

    function ffUpdateParams() {
      ff.h = parseFloat(document.getElementById('ff-h')?.value || 30);
      ff.g = parseFloat(document.getElementById('ff-g')?.value || 9.81);
      ff.drag = !!document.getElementById('ff-drag')?.checked;
      ff.newton = !!document.getElementById('ff-newton')?.checked;
      document.getElementById('ff-h-val').textContent = ff.h;
      document.getElementById('ff-g-val').textContent = ff.g.toFixed(2);
      const theoT = Math.sqrt(2 * ff.h / ff.g);
      const theoEl = document.getElementById('ff-theo-t');
      if (theoEl) theoEl.innerHTML = `t<sub>lý thuyết</sub> = ${theoT.toFixed(2)} s`;
      if (!ff.running && ff.t === 0) {
        ff.a = ff.g; ff.fA = ff.g;
        ffUpdateHUD();
      }
      updateAITutorContextUI();
    }

    function ffSetG(val) {
      document.getElementById('ff-g').value = val;
      ffReset();
      showToast(`Đã chọn trọng trường g = ${val} m/s²`, 'info');
    }

    function ffPresetNewton(hasAir) {
      document.getElementById('ff-newton').checked = true;
      document.getElementById('ff-drag').checked = hasAir;
      ffReset();
      ffStart();
      showToast(hasAir ? 'Ống Newton (Có không khí): Lông vũ rơi chậm hơn bi sắt!' : 'Ống Newton (Chân không): Bi sắt & Lông vũ chạm đất cùng lúc!', 'success');
    }

    function ffStart() {
      if (ff.finished) ffReset();
      if (!ff.running) {
        ff.running = true;
        if (ff.t === 0) {
          const theoT = Math.sqrt(2 * ff.h / ff.g);
          ff.strobeStep = Math.max(0.15, Number((theoT / 8).toFixed(2)));
          ff.nextStrobeT = ff.strobeStep;
          ff.strobe = [{ t: 0, s: 0, fS: 0 }];
          ff.hist = [{ t: 0, s: 0, v: 0 }];
          ff.rows = [{ t: 0, s: 0, v: 0, a: ff.g }];
          ffRenderTable();
        }
        document.getElementById('ff-status').textContent = ff.newton ? 'Đang thả Bi & Lông vũ...' : 'Đang rơi tự do...';
      }
    }

    function ffPause() {
      ff.running = false;
      document.getElementById('ff-status').textContent = 'Tạm dừng';
    }

    function ffReset() {
      ff.running = false; ff.finished = false;
      ff.t = 0; ff.s = 0; ff.v = 0; ff.fS = 0; ff.fV = 0;
      ff.strobe = []; ff.hist = []; ff.rows = [];
      ffUpdateParams();
      ff.a = ff.g; ff.fA = ff.g;
      document.getElementById('ff-status').textContent = 'Sẵn sàng';
      ffUpdateHUD();
      ffRenderTable();
    }

    function ffUpdateHUD() {
      document.getElementById('ff-t').textContent = ff.t.toFixed(2) + ' s';
      document.getElementById('ff-s').textContent = ff.s.toFixed(2) + ' m';
      document.getElementById('ff-v').textContent = ff.v.toFixed(2) + ' m/s';
      document.getElementById('ff-a').textContent = ff.a.toFixed(2) + ' m/s²';
      const maxE = Math.max(0.01, ff.g * ff.h);
      const pe = Math.max(0, ff.g * (ff.h - ff.s));
      const ke = 0.5 * ff.v * ff.v;
      const pePct = Math.round(Math.min(100, (pe / maxE) * 100));
      const kePct = Math.round(Math.min(100, (ke / maxE) * 100));
      const totPct = Math.round(Math.min(100, ((pe + ke) / maxE) * 100));
      const setBar = (id, pct) => {
        const b = document.getElementById('ff-bar-' + id), t = document.getElementById('ff-' + id + '-txt');
        if (b) b.style.width = pct + '%';
        if (t) t.textContent = pct + '%';
      };
      setBar('pe', pePct); setBar('ke', kePct); setBar('tot', totPct);
    }

    function ffRenderTable() {
      const tb = document.getElementById('ff-table-body'); if (!tb) return;
      if (!ff.rows.length) {
        tb.innerHTML = '<tr><td colspan="5" class="py-3 text-slate-500 font-sans">Nhấn "▶ Thả vật" để bắt đầu ghi nhận số liệu thực nghiệm...</td></tr>';
        return;
      }
      tb.innerHTML = ff.rows.map((r, i) => `
        <tr>
          <td class="py-1 px-2 text-slate-400">#${i + 1}</td>
          <td class="py-1 px-2 text-cyan-300">${r.t.toFixed(2)}</td>
          <td class="py-1 px-2 text-emerald-300">${r.s.toFixed(2)}</td>
          <td class="py-1 px-2 text-amber-300">${r.v.toFixed(2)}</td>
          <td class="py-1 px-2 text-violet-300">${r.a.toFixed(2)}</td>
        </tr>
      `).join('');
    }

    function ffExportCSV() {
      if (!ff.rows.length) { showToast('Hãy bấm Thả vật trước khi xuất CSV!', 'info'); return; }
      let csv = '\uFEFFMoc,t (s),s (m),v (m/s),a (m/s2)\n';
      ff.rows.forEach((r, i) => { csv += `${i + 1},${r.t.toFixed(3)},${r.s.toFixed(3)},${r.v.toFixed(3)},${r.a.toFixed(3)}\n`; });
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `VLab_RoiTuDo_${ff.h}m.csv`; a.click();
      showToast('Đã xuất bảng số liệu Rơi tự do (.csv)!', 'success');
    }

    function stepFreeFall(dt) {
      ff.newton = !!document.getElementById('ff-newton')?.checked;
      ff.drag = !!document.getElementById('ff-drag')?.checked;
      if (ff.running) {
        const scale = document.getElementById('ff-slow')?.checked ? 0.5 : 1.0;
        const sub = 6, hdt = (dt * scale) / sub;
        for (let i = 0; i < sub; i++) {
          ff.t += hdt;
          if (ff.s < ff.h) {
            ff.a = Math.max(0, ff.g - (ff.drag ? 0.012 * ff.v * ff.v : 0));
            ff.v += ff.a * hdt;
            ff.s = Math.min(ff.h, ff.s + ff.v * hdt);
          }
          if (ff.newton && ff.fS < ff.h) {
            ff.fA = Math.max(0, ff.g - (ff.drag ? 0.42 * ff.fV * ff.fV : 0));
            ff.fV += ff.fA * hdt;
            ff.fS = Math.min(ff.h, ff.fS + ff.fV * hdt);
          }
          const done = ff.s >= ff.h && (!ff.newton || ff.fS >= ff.h);
          if (done) {
            ff.running = false; ff.finished = true;
            ff.rows.push({ t: ff.t, s: ff.s, v: ff.v, a: ff.a });
            ffRenderTable();
            document.getElementById('ff-status').textContent = `Chạm đất (${ff.t.toFixed(2)} s)`;
            break;
          }
        }
        ff.hist.push({ t: ff.t, s: ff.s, v: ff.v });
        if (ff.t >= ff.nextStrobeT) {
          ff.strobe.push({ t: ff.t, s: ff.s, fS: ff.fS });
          ff.rows.push({ t: ff.t, s: ff.s, v: ff.v, a: ff.a });
          ff.nextStrobeT += ff.strobeStep;
          ffRenderTable();
        }
        ffUpdateHUD();
      }

      const c = setupCanvas('cv-ff');
      if (c) {
        const { ctx, w, h } = c;
        ctx.fillStyle = '#060a14'; ctx.fillRect(0, 0, w, h);
        const topY = 44, groundY = h - 30, dropH = groundY - topY;
        const rulerX = 52;
        ctx.strokeStyle = '#334155'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(rulerX, topY); ctx.lineTo(rulerX, groundY); ctx.stroke();
        ctx.fillStyle = '#94a3b8'; ctx.font = '10px "Roboto Mono", monospace'; ctx.textAlign = 'right';
        for (let i = 0; i <= 6; i++) {
          const y = topY + (i / 6) * dropH;
          ctx.beginPath(); ctx.moveTo(rulerX - 6, y); ctx.lineTo(rulerX, y); ctx.stroke();
          ctx.fillText(`${(ff.h * i / 6).toFixed(0)}m`, rulerX - 9, y + 3);
        }
        ctx.fillStyle = '#0f172a'; ctx.fillRect(0, groundY, w, h - groundY);
        ctx.strokeStyle = '#10b981'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(0, groundY); ctx.lineTo(w, groundY); ctx.stroke();

        const ballX = ff.newton ? w * 0.44 : w * 0.56;
        const feathX = w * 0.72;
        if (ff.newton) {
          ctx.strokeStyle = 'rgba(56,189,248,0.35)'; ctx.lineWidth = 2;
          ctx.strokeRect(ballX - 36, topY - 18, (feathX - ballX) + 72, dropH + 18);
          ctx.fillStyle = ff.drag ? '#fbbf24' : '#38bdf8'; ctx.textAlign = 'center';
          ctx.fillText(ff.drag ? 'ỐNG NEWTON: CÓ KHÔNG KHÍ' : 'ỐNG NEWTON: CHÂN KHÔNG', (ballX + feathX) / 2, topY - 24);
        }

        // Nam châm điện
        ctx.fillStyle = '#1e293b'; ctx.fillRect(ballX - 20, topY - 16, 40, 12);
        ctx.fillStyle = ff.t === 0 ? '#22d3ee' : '#475569'; ctx.fillRect(ballX - 12, topY - 5, 24, 3);

        if (document.getElementById('ff-strobe')?.checked) {
          ff.strobe.forEach((pt, idx) => {
            const py = topY + (pt.s / ff.h) * (dropH - 10);
            ctx.beginPath(); ctx.arc(ballX, py, 4, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(16,185,129,0.45)'; ctx.fill();
            if (idx > 0 && idx % 2 === 0) {
              ctx.fillStyle = '#64748b'; ctx.textAlign = 'left';
              ctx.fillText(`${pt.t.toFixed(2)}s`, ballX + 12, py + 3);
            }
          });
        }

        const by = topY + (ff.s / ff.h) * (dropH - 10);
        if (document.getElementById('ff-vec')?.checked && ff.v > 0.2) {
          const vl = Math.min(72, ff.v * 2.4);
          ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 2.2;
          ctx.beginPath(); ctx.moveTo(ballX, by + 10); ctx.lineTo(ballX, Math.min(groundY - 2, by + 10 + vl)); ctx.stroke();
          if (ff.drag) {
            const fc = Math.min(40, 0.012 * ff.v * ff.v * 5);
            ctx.strokeStyle = '#fb7185';
            ctx.beginPath(); ctx.moveTo(ballX, by - 10); ctx.lineTo(ballX, Math.max(topY, by - 10 - fc)); ctx.stroke();
          }
        }
        const gBall = ctx.createRadialGradient(ballX - 3, by - 3, 2, ballX, by, 10);
        gBall.addColorStop(0, '#e0f2fe'); gBall.addColorStop(0.5, '#06b6d4'); gBall.addColorStop(1, '#0e7490');
        ctx.beginPath(); ctx.arc(ballX, by, 10, 0, Math.PI * 2); ctx.fillStyle = gBall; ctx.fill();

        if (ff.newton) {
          const fy = topY + (ff.fS / ff.h) * (dropH - 10);
          const sway = ff.drag && ff.fS < ff.h ? Math.sin(ff.t * 4) * 10 : 0;
          ctx.save(); ctx.translate(feathX + sway, fy); ctx.rotate(ff.drag ? Math.sin(ff.t * 4) * 0.3 : 0);
          ctx.fillStyle = '#fde68a'; ctx.beginPath(); ctx.ellipse(0, 0, 14, 5, -0.3, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = '#b45309'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(-14, 4); ctx.lineTo(14, -4); ctx.stroke();
          ctx.restore();
        }
        ctx.restore();
      }

      const maxT = Math.max(1.5, Math.sqrt(2 * ff.h / ff.g) * 1.1);
      const theoV = Array.from({ length: 20 }, (_, i) => { const tt = maxT * i / 19; return { x: tt, y: ff.g * tt }; });
      const theoS = Array.from({ length: 20 }, (_, i) => { const tt = maxT * i / 19; return { x: tt, y: 0.5 * ff.g * tt * tt }; });
      drawMiniGraph('cv-ff-vt', ff.hist.map(p => ({ x: p.t, y: p.v })), { maxX: maxT, maxY: Math.sqrt(2 * ff.g * ff.h) * 1.15, color: '#f59e0b', unitX: 's', dashedPts: theoV });
      drawMiniGraph('cv-ff-st', ff.hist.map(p => ({ x: p.t, y: p.s })), { maxX: maxT, maxY: ff.h * 1.08, color: '#10b981', unitX: 's', dashedPts: theoS });
    }


    // =========================================================================
    // 2. CHUYỂN ĐỘNG NÉM XIÊN / NÉM NGANG (LỚP 10 – PRO)
    // =========================================================================
    const pj = {
      v0: 25, ang: 45, h0: 0, g: 9.81, drag: false,
      running: false, paused: false, t: 0, x: 0, y: 0, vx: 0, vy: 0,
      maxH: 0, curTrail: [], trails: [], histV: [], history: []
    };

    function pjUpdateUI() {
      pj.v0 = parseFloat(document.getElementById('pj-v0')?.value || 25);
      pj.ang = parseFloat(document.getElementById('pj-ang')?.value || 45);
      pj.h0 = parseFloat(document.getElementById('pj-h0')?.value || 0);
      pj.g = parseFloat(document.getElementById('pj-g')?.value || 9.81);
      pj.drag = !!document.getElementById('pj-drag')?.checked;
      document.getElementById('pj-v0-val').textContent = pj.v0;
      document.getElementById('pj-ang-val').textContent = pj.ang;
      document.getElementById('pj-h0-val').textContent = pj.h0;
      document.getElementById('pj-g-val').textContent = pj.g.toFixed(2);
      const rad = pj.ang * Math.PI / 180;
      const vx0 = pj.v0 * Math.cos(rad), vy0 = pj.v0 * Math.sin(rad);
      const T = (vy0 + Math.sqrt(vy0 * vy0 + 2 * pj.g * pj.h0)) / pj.g;
      const H = pj.h0 + (vy0 * vy0) / (2 * pj.g);
      const L = vx0 * T;
      if (!pj.running) {
        document.getElementById('pj-H').textContent = H.toFixed(1) + ' m';
        document.getElementById('pj-L').textContent = L.toFixed(1) + ' m';
        document.getElementById('pj-T').textContent = T.toFixed(2) + ' s';
        document.getElementById('pj-live-v').textContent = pj.v0.toFixed(1) + ' m/s';
      }
      updateAITutorContextUI();
    }

    function pjSetG(val) { document.getElementById('pj-g').value = val; pjUpdateUI(); }
    function pjPreset(mode) {
      if (mode === 'horizontal') { document.getElementById('pj-ang').value = 0; document.getElementById('pj-h0').value = 20; document.getElementById('pj-v0').value = 25; }
      else if (mode === 'maxrange') { document.getElementById('pj-ang').value = 45; document.getElementById('pj-h0').value = 0; document.getElementById('pj-v0').value = 28; }
      else if (mode === 'comp30') { document.getElementById('pj-ang').value = 30; document.getElementById('pj-h0').value = 0; document.getElementById('pj-v0').value = 28; }
      else if (mode === 'comp60') { document.getElementById('pj-ang').value = 60; document.getElementById('pj-h0').value = 0; document.getElementById('pj-v0').value = 28; }
      pjUpdateUI(); pjLaunch();
    }

    function pjLaunch() {
      pjUpdateUI();
      const rad = pj.ang * Math.PI / 180;
      pj.t = 0; pj.x = 0; pj.y = pj.h0;
      pj.vx = pj.v0 * Math.cos(rad); pj.vy = pj.v0 * Math.sin(rad);
      pj.maxH = pj.h0; pj.running = true; pj.paused = false;
      pj.curTrail = [{ x: 0, y: pj.h0 }];
      pj.histV = [{ t: 0, vx: pj.vx, vy: pj.vy }];
      document.getElementById('pj-btn-pause').textContent = 'Tạm dừng';
    }

    function pjTogglePause() {
      if (!pj.running) return;
      pj.paused = !pj.paused;
      document.getElementById('pj-btn-pause').textContent = pj.paused ? 'Tiếp tục' : 'Tạm dừng';
    }

    function pjReset() {
      pj.running = false; pj.paused = false; pj.curTrail = []; pj.trails = []; pj.histV = []; pj.history = [];
      pjRenderHistory(); pjUpdateUI();
    }

    function pjRenderHistory() {
      const tb = document.getElementById('pj-history-body'); if (!tb) return;
      if (!pj.history.length) {
        tb.innerHTML = '<tr><td colspan="5" class="py-4 text-slate-500 font-sans">Nhấn "Bắn vật" để ghi nhận quỹ đạo...</td></tr>';
        return;
      }
      tb.innerHTML = pj.history.map((r, i) => `
        <tr>
          <td class="py-1 px-1.5 text-slate-400">#${i + 1}</td>
          <td class="py-1 px-1.5">${r.ang}°/${r.v0}</td>
          <td class="py-1 px-1.5 text-cyan-300">${r.H.toFixed(1)}</td>
          <td class="py-1 px-1.5 text-emerald-300">${r.L.toFixed(1)}</td>
          <td class="py-1 px-1.5 text-amber-300">${r.T.toFixed(2)}</td>
        </tr>
      `).join('');
    }

    function stepProjectile(dt) {
      if (pj.running && !pj.paused) {
        const scale = document.getElementById('pj-slow')?.checked ? 0.5 : 1.0;
        const sub = 6, hdt = (dt * scale) / sub;
        for (let i = 0; i < sub; i++) {
          const speed = Math.hypot(pj.vx, pj.vy);
          const ax = pj.drag ? -0.012 * speed * pj.vx : 0;
          const ay = -pj.g - (pj.drag ? 0.012 * speed * pj.vy : 0);
          pj.vx += ax * hdt; pj.vy += ay * hdt;
          pj.x += pj.vx * hdt; pj.y += pj.vy * hdt; pj.t += hdt;
          if (pj.y > pj.maxH) pj.maxH = pj.y;
          if (pj.y <= 0) {
            pj.y = 0; pj.running = false;
            pj.curTrail.push({ x: pj.x, y: 0 });
            const colors = ['#22d3ee', '#10b981', '#f59e0b', '#a78bfa', '#fb7185'];
            pj.trails.push({ pts: [...pj.curTrail], color: colors[pj.trails.length % colors.length] });
            if (pj.trails.length > 5) pj.trails.shift();
            pj.history.unshift({ ang: pj.ang, v0: pj.v0, H: pj.maxH, L: pj.x, T: pj.t });
            if (pj.history.length > 5) pj.history.pop();
            pjRenderHistory();
            document.getElementById('pj-H').textContent = pj.maxH.toFixed(1) + ' m';
            document.getElementById('pj-L').textContent = pj.x.toFixed(1) + ' m';
            document.getElementById('pj-T').textContent = pj.t.toFixed(2) + ' s';
            break;
          }
        }
        pj.curTrail.push({ x: pj.x, y: pj.y });
        pj.histV.push({ t: pj.t, vx: pj.vx, vy: pj.vy });
        document.getElementById('pj-live-v').textContent = Math.hypot(pj.vx, pj.vy).toFixed(1) + ' m/s';
      }

      const c = setupCanvas('cv-pj');
      if (c) {
        const { ctx, w, h } = c;
        ctx.fillStyle = '#060a14'; ctx.fillRect(0, 0, w, h);
        const maxX = Math.max(110, ...pj.trails.flatMap(tr => tr.pts.map(p => p.x)), pj.x) * 1.12;
        const maxY = Math.max(55, pj.h0 + 25, pj.maxH * 1.25);
        const padL = 38, padB = 28, pw = w - padL - 18, ph = h - padB - 18;
        const sx = x => padL + (x / maxX) * pw, sy = y => (h - padB) - (y / maxY) * ph;

        ctx.strokeStyle = 'rgba(51,65,85,0.35)'; ctx.lineWidth = 1;
        for (let i = 0; i <= 5; i++) {
          const gx = padL + (i / 5) * pw, gy = 18 + (i / 5) * ph;
          ctx.beginPath(); ctx.moveTo(gx, 18); ctx.lineTo(gx, h - padB); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(padL, gy); ctx.lineTo(w - 18, gy); ctx.stroke();
        }
        ctx.strokeStyle = '#10b981'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(padL, h - padB); ctx.lineTo(w - 14, h - padB); ctx.stroke();

        // Bệ phóng
        const bx = sx(0), by = sy(pj.h0);
        if (pj.h0 > 0) { ctx.fillStyle = '#334155'; ctx.fillRect(bx - 10, by, 20, (h - padB) - by); }
        const rad = pj.ang * Math.PI / 180;
        ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 6; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx + Math.cos(rad) * 24, by - Math.sin(rad) * 24); ctx.stroke();

        // Đường ngắm parabol lý thuyết
        if (document.getElementById('pj-preview')?.checked) {
          const vx0 = pj.v0 * Math.cos(rad), vy0 = pj.v0 * Math.sin(rad);
          const T = (vy0 + Math.sqrt(vy0 * vy0 + 2 * pj.g * pj.h0)) / pj.g;
          ctx.strokeStyle = 'rgba(148,163,184,0.45)'; ctx.lineWidth = 1.5; ctx.setLineDash([4, 4]); ctx.beginPath();
          for (let i = 0; i <= 36; i++) {
            const tt = T * i / 36, px = sx(vx0 * tt), py = sy(Math.max(0, pj.h0 + vy0 * tt - 0.5 * pj.g * tt * tt));
            i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
          }
          ctx.stroke(); ctx.setLineDash([]);
        }

        // Các vết đã bắn
        pj.trails.forEach(tr => {
          ctx.strokeStyle = tr.color; ctx.lineWidth = 2; ctx.globalAlpha = 0.65; ctx.beginPath();
          tr.pts.forEach((p, i) => i ? ctx.lineTo(sx(p.x), sy(p.y)) : ctx.moveTo(sx(p.x), sy(p.y)));
          ctx.stroke();
        });
        ctx.globalAlpha = 1;

        if (pj.curTrail.length > 1) {
          ctx.strokeStyle = '#facc15'; ctx.lineWidth = 2.4; ctx.beginPath();
          pj.curTrail.forEach((p, i) => i ? ctx.lineTo(sx(p.x), sy(p.y)) : ctx.moveTo(sx(p.x), sy(p.y)));
          ctx.stroke();
        }

        const cx = sx(pj.x), cy = sy(pj.y);
        if (pj.running && document.getElementById('pj-vec')?.checked) {
          ctx.lineWidth = 2;
          ctx.strokeStyle = '#22d3ee'; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + pj.vx * 1.4, cy); ctx.stroke();
          ctx.strokeStyle = '#fb7185'; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx, cy - pj.vy * 1.4); ctx.stroke();
          ctx.strokeStyle = '#facc15'; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + pj.vx * 1.4, cy - pj.vy * 1.4); ctx.stroke();
        }
        ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(cx, cy, 6, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }

      const cg = setupCanvas('cv-pj-graph');
      if (cg) {
        const { ctx, w, h } = cg;
        ctx.fillStyle = '#060a14'; ctx.fillRect(0, 0, w, h);
        const padL = 32, padB = 18, pw = w - padL - 10, ph = h - padB - 12, midY = 12 + ph / 2;
        ctx.strokeStyle = '#334155'; ctx.beginPath(); ctx.moveTo(padL, midY); ctx.lineTo(w - 10, midY); ctx.stroke();
        const maxT = Math.max(3, pj.t), maxV = Math.max(25, pj.v0 * 1.1);
        const tx = t => padL + (t / maxT) * pw, ty = v => midY - (v / maxV) * (ph / 2);
        if (pj.histV.length > 1) {
          ctx.strokeStyle = '#22d3ee'; ctx.lineWidth = 2; ctx.beginPath();
          pj.histV.forEach((p, i) => i ? ctx.lineTo(tx(p.t), ty(p.vx)) : ctx.moveTo(tx(p.t), ty(p.vx))); ctx.stroke();
          ctx.strokeStyle = '#fb7185'; ctx.lineWidth = 2; ctx.beginPath();
          pj.histV.forEach((p, i) => i ? ctx.lineTo(tx(p.t), ty(p.vy)) : ctx.moveTo(tx(p.t), ty(p.vy))); ctx.stroke();
        }
        ctx.restore();
      }
    }


    // =========================================================================
    // 3. VA CHẠM 1D & BẢO TOÀN ĐỘNG LƯỢNG (LỚP 10 – PRO)
    // =========================================================================
    const col = { m1: 3, m2: 3, v1: 6, v2: -2, e: 1, x1: 0.25, x2: 0.75, running: false, collided: false, initKE: 60, t: 0, shock: 0, hist: [] };

    function colPreset(mode) {
      if (mode === 'elastic' || mode === 1) { document.getElementById('col-e').value = 1; document.getElementById('col-m1').value = 3; document.getElementById('col-m2').value = 3; document.getElementById('col-v1').value = 6; document.getElementById('col-v2').value = -2; }
      else if (mode === 'inelastic' || mode === 0) { document.getElementById('col-e').value = 0; document.getElementById('col-m1').value = 4; document.getElementById('col-m2').value = 4; document.getElementById('col-v1').value = 6; document.getElementById('col-v2').value = -2; }
      else if (mode === 'newton') { document.getElementById('col-e').value = 1; document.getElementById('col-m1').value = 4; document.getElementById('col-m2').value = 4; document.getElementById('col-v1').value = 8; document.getElementById('col-v2').value = 0; }
      else if (mode === 'heavy') { document.getElementById('col-e').value = 1; document.getElementById('col-m1').value = 1; document.getElementById('col-m2').value = 9; document.getElementById('col-v1').value = 10; document.getElementById('col-v2').value = 0; }
      colReset();
    }

    function colToggle() {
      col.running = !col.running;
      document.getElementById('col-btn-play').textContent = col.running ? 'Tạm dừng' : 'Chạy';
    }

    function colReset() {
      col.m1 = parseFloat(document.getElementById('col-m1')?.value || 3);
      col.v1 = parseFloat(document.getElementById('col-v1')?.value || 6);
      col.m2 = parseFloat(document.getElementById('col-m2')?.value || 3);
      col.v2 = parseFloat(document.getElementById('col-v2')?.value || -2);
      col.e = parseFloat(document.getElementById('col-e')?.value || 1);
      document.getElementById('col-m1-val').textContent = col.m1;
      document.getElementById('col-v1-val').textContent = col.v1;
      document.getElementById('col-m2-val').textContent = col.m2;
      document.getElementById('col-v2-val').textContent = col.v2;
      document.getElementById('col-e-val').textContent = col.e.toFixed(2);

      col.x1 = 0.24; col.x2 = 0.74; col.running = false; col.collided = false; col.t = 0; col.shock = 0;
      col.initKE = 0.5 * col.m1 * col.v1 * col.v1 + 0.5 * col.m2 * col.v2 * col.v2;
      col.hist = [{ t: 0, v1: col.v1, v2: col.v2 }];
      document.getElementById('col-btn-play').textContent = 'Chạy';
      document.getElementById('col-state').textContent = 'Trước va chạm';
      const P0 = col.m1 * col.v1 + col.m2 * col.v2;
      document.getElementById('col-b-v1').textContent = col.v1.toFixed(2);
      document.getElementById('col-b-v2').textContent = col.v2.toFixed(2);
      document.getElementById('col-b-P').textContent = P0.toFixed(1);
      document.getElementById('col-b-KE').textContent = col.initKE.toFixed(1);
      ['col-a-v1', 'col-a-v2', 'col-a-P', 'col-a-KE'].forEach(id => { const el = document.getElementById(id); if (el) el.textContent = '--'; });
      colUpdateHUD();
      updateAITutorContextUI();
    }

    function colUpdateHUD() {
      const P = col.m1 * col.v1 + col.m2 * col.v2;
      const KE = 0.5 * col.m1 * col.v1 * col.v1 + 0.5 * col.m2 * col.v2 * col.v2;
      const loss = Math.max(0, col.initKE - KE);
      const pct = col.initKE > 0.01 ? (loss / col.initKE) * 100 : 0;
      document.getElementById('col-ptot').textContent = P.toFixed(1) + ' kg·m/s';
      document.getElementById('col-ke').textContent = KE.toFixed(1) + ' J';
      document.getElementById('col-loss').textContent = `${loss.toFixed(1)} J (${pct.toFixed(0)}%)`;
    }

    function stepCollision(dt) {
      const r1 = 0.038 + col.m1 * 0.004, r2 = 0.038 + col.m2 * 0.004;
      if (col.running) {
        const scale = document.getElementById('col-slow')?.checked ? 0.4 : 1.0;
        const sdt = dt * scale;
        col.t += sdt;
        col.x1 += col.v1 * sdt * 0.045;
        col.x2 += col.v2 * sdt * 0.045;
        if (col.shock > 0) col.shock = Math.max(0, col.shock - dt * 2.5);

        if (col.x1 + r1 >= col.x2 - r2 && col.v1 > col.v2) {
          const u1 = col.v1, u2 = col.v2;
          col.v1 = (col.m1 * u1 + col.m2 * u2 + col.m2 * col.e * (u2 - u1)) / (col.m1 + col.m2);
          col.v2 = (col.m1 * u1 + col.m2 * u2 + col.m1 * col.e * (u1 - u2)) / (col.m1 + col.m2);
          const mid = (col.x1 + r1 + col.x2 - r2) / 2;
          col.x1 = mid - r1; col.x2 = mid + r2;
          col.shock = 1;
          if (!col.collided) {
            col.collided = true;
            const P = col.m1 * col.v1 + col.m2 * col.v2;
            const KE = 0.5 * col.m1 * col.v1 * col.v1 + 0.5 * col.m2 * col.v2 * col.v2;
            document.getElementById('col-state').textContent = col.e === 0 ? 'Đã dính vào nhau!' : 'Sau va chạm';
            document.getElementById('col-a-v1').textContent = col.v1.toFixed(2);
            document.getElementById('col-a-v2').textContent = col.v2.toFixed(2);
            document.getElementById('col-a-P').textContent = P.toFixed(1);
            document.getElementById('col-a-KE').textContent = KE.toFixed(1);
          }
        }
        if (document.getElementById('col-walls')?.checked) {
          if (col.x1 - r1 < 0.03) { col.x1 = 0.03 + r1; col.v1 = Math.abs(col.v1); }
          if (col.x2 + r2 > 0.97) { col.x2 = 0.97 - r2; col.v2 = -Math.abs(col.v2); }
        }
        col.hist.push({ t: col.t, v1: col.v1, v2: col.v2 });
        if (col.hist.length > 180) col.hist.shift();
        colUpdateHUD();
      }

      const c = setupCanvas('cv-col');
      if (c) {
        const { ctx, w, h } = c;
        ctx.fillStyle = '#060a14'; ctx.fillRect(0, 0, w, h);
        const ty = h * 0.65;
        ctx.strokeStyle = '#334155'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(16, ty); ctx.lineTo(w - 16, ty); ctx.stroke();

        const px1 = col.x1 * w, px2 = col.x2 * w, w1 = r1 * w * 2, w2 = r2 * w * 2;
        if (document.getElementById('col-show-com')?.checked) {
          const comX = ((col.m1 * col.x1 + col.m2 * col.x2) / (col.m1 + col.m2)) * w;
          ctx.strokeStyle = 'rgba(245,158,11,0.5)'; ctx.setLineDash([4, 4]);
          ctx.beginPath(); ctx.moveTo(comX, 24); ctx.lineTo(comX, ty + 18); ctx.stroke(); ctx.setLineDash([]);
          ctx.fillStyle = '#f59e0b'; ctx.font = 'bold 10px "Roboto Mono", monospace'; ctx.textAlign = 'center';
          ctx.fillText('COM', comX, 18);
        }
        if (col.shock > 0) {
          const sx = (px1 + px2) / 2;
          ctx.strokeStyle = `rgba(250,204,21,${col.shock})`; ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.arc(sx, ty - 24, (1 - col.shock) * 42 + 8, 0, Math.PI * 2); ctx.stroke();
        }
        ctx.fillStyle = '#06b6d4'; ctx.fillRect(px1 - w1 / 2, ty - 48, w1, 48);
        ctx.fillStyle = '#fb7185'; ctx.fillRect(px2 - w2 / 2, ty - 48, w2, 48);
        ctx.fillStyle = '#060a14'; ctx.font = 'bold 11px "Roboto Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText(`${col.m1}kg`, px1, ty - 20); ctx.fillText(`${col.m2}kg`, px2, ty - 20);

        if (document.getElementById('col-show-vec')?.checked) {
          const drawV = (x, v, color) => {
            if (Math.abs(v) < 0.05) return;
            ctx.strokeStyle = color; ctx.lineWidth = 2.4;
            ctx.beginPath(); ctx.moveTo(x, ty - 62); ctx.lineTo(x + v * 7, ty - 62); ctx.stroke();
            ctx.fillStyle = color; ctx.font = '10px "Roboto Mono", monospace'; ctx.fillText(`${v.toFixed(1)} m/s`, x, ty - 70);
          };
          drawV(px1, col.v1, '#22d3ee'); drawV(px2, col.v2, '#fb7185');
        }
        ctx.restore();
      }

      const cg = setupCanvas('cv-col-graph');
      if (cg) {
        const { ctx, w, h } = cg;
        ctx.fillStyle = '#060a14'; ctx.fillRect(0, 0, w, h);
        const padL = 26, pw = w - padL - 10, midY = h / 2, maxV = 12;
        ctx.strokeStyle = '#334155'; ctx.beginPath(); ctx.moveTo(padL, midY); ctx.lineTo(w - 10, midY); ctx.stroke();
        const vg = (col.m1 * col.v1 + col.m2 * col.v2) / (col.m1 + col.m2);
        ctx.strokeStyle = 'rgba(245,158,11,0.5)'; ctx.setLineDash([4, 4]);
        const vgy = midY - (vg / maxV) * (h * 0.42);
        ctx.beginPath(); ctx.moveTo(padL, vgy); ctx.lineTo(w - 10, vgy); ctx.stroke(); ctx.setLineDash([]);
        if (col.hist.length > 1) {
          const t0 = col.hist[0].t, tSpan = Math.max(2, col.hist[col.hist.length - 1].t - t0);
          const tx = t => padL + ((t - t0) / tSpan) * pw, ty = v => midY - (v / maxV) * (h * 0.42);
          ctx.strokeStyle = '#22d3ee'; ctx.lineWidth = 2; ctx.beginPath();
          col.hist.forEach((p, i) => i ? ctx.lineTo(tx(p.t), ty(p.v1)) : ctx.moveTo(tx(p.t), ty(p.v1))); ctx.stroke();
          ctx.strokeStyle = '#fb7185'; ctx.lineWidth = 2; ctx.beginPath();
          col.hist.forEach((p, i) => i ? ctx.lineTo(tx(p.t), ty(p.v2)) : ctx.moveTo(tx(p.t), ty(p.v2))); ctx.stroke();
        }
        ctx.restore();
      }
    }

