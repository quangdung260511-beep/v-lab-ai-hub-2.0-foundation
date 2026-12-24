    // =========================================================================
    // 4. CON LẮC ĐƠN & DAO ĐỘNG ĐIỀU HÒA (LỚP 11 – BẢN PRO)
    // =========================================================================
    const pd = {
      l: 1.5, m: 1.0, g: 9.81, envName: 'Trái Đất', a0: 25, damp: 0,
      ang: 25 * Math.PI / 180, w: 0, t: 0, playing: true,
      compare: false, l2: 1.5, a02: 60, ang2: 60 * Math.PI / 180, w2: 0,
      graphMode: 'angle', dragging: false, dragInited: false,
      hist: [], strobe: [], strobeAcc: 0,
      gateCrossings: [], gateFlash: 0, cycleCount: 0, measuredT: null,
      logs: []
    };

    function pdToggle() {
      pd.playing = !pd.playing;
      document.getElementById('pd-btn-play').textContent = pd.playing ? '⏸ Tạm dừng' : '▶ Tiếp tục';
    }

    function pdUpdateDamp() {
      pd.damp = parseFloat(document.getElementById('pd-damp')?.value || 0);
      document.getElementById('pd-damp-val').textContent = pd.damp.toFixed(3);
      updateAITutorContextUI();
    }

    function pdUpdateParams() {
      pd.m = parseFloat(document.getElementById('pd-m')?.value || 1.0);
      document.getElementById('pd-m-val').textContent = pd.m.toFixed(1);
      updateAITutorContextUI();
    }

    function pdSetG(val, label) {
      document.getElementById('pd-g').value = val;
      pd.envName = label || 'Tùy chỉnh';
      pdReset();
      showToast(`Đã chuyển môi trường: ${pd.envName} (g = ${val} m/s²)`, 'info');
    }

    function pdToggleCompare() {
      pd.compare = !!document.getElementById('pd-compare')?.checked;
      document.getElementById('pd-compare-box')?.classList.toggle('hidden', !pd.compare);
      pdReset();
    }

    function pdPreset(mode) {
      if (mode === 'shm') {
        document.getElementById('pd-l').value = 1.5;
        document.getElementById('pd-a0').value = 10;
        document.getElementById('pd-damp').value = 0;
        document.getElementById('pd-compare').checked = false;
        showToast('Chế độ DĐĐH góc nhỏ (10°): Đồ thị khớp gần như tuyệt đối với hàm cos!', 'success');
      } else if (mode === 'large') {
        document.getElementById('pd-l').value = 1.5;
        document.getElementById('pd-a0').value = 65;
        document.getElementById('pd-damp').value = 0;
        document.getElementById('pd-compare').checked = false;
        showToast('Góc lớn 65°: Quan sát chu kì thực trễ pha dần so với đường DĐĐH nét đứt!', 'info');
      } else if (mode === 'damped') {
        document.getElementById('pd-l').value = 1.4;
        document.getElementById('pd-a0').value = 45;
        document.getElementById('pd-damp').value = 0.04;
        document.getElementById('pd-compare').checked = false;
        pdSetGraphMode('phase');
        showToast('Dao động tắt dần: Chuyển sang Giản đồ Pha để xem đường xoắn ốc hội tụ!', 'info');
      } else if (mode === 'compare') {
        document.getElementById('pd-l').value = 1.5;
        document.getElementById('pd-a0').value = 12;
        document.getElementById('pd-l2').value = 1.5;
        document.getElementById('pd-a02').value = 65;
        document.getElementById('pd-damp').value = 0;
        document.getElementById('pd-compare').checked = true;
        pdSetGraphMode('angle');
        showToast('So sánh 2 con lắc cùng chiều dài l = 1.5 m: Góc nhỏ 12° vs Góc lớn 65°!', 'success');
      }
      pdToggleCompare();
    }

    function pdSetGraphMode(mode) {
      pd.graphMode = mode;
      ['angle', 'energy', 'phase'].forEach(m => {
        const b = document.getElementById('pd-gm-' + m);
        if (!b) return;
        b.className = m === mode
          ? 'pd-gm-btn px-2.5 py-1 rounded-lg bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 font-bold transition'
          : 'pd-gm-btn px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 border border-slate-700 font-medium transition';
      });
      const leg = document.getElementById('pd-graph-legend');
      if (leg) {
        if (mode === 'angle') {
          leg.innerHTML = `<span class="text-cyan-400">● Con lắc #1</span>${pd.compare ? '<span class="text-amber-400">● Con lắc #2</span>' : '<span>--- DĐĐH góc nhỏ</span>'}`;
        } else if (mode === 'energy') {
          leg.innerHTML = '<span class="text-cyan-400">● Thế năng W<sub>t</sub></span><span class="text-amber-400">● Động năng W<sub>đ</sub></span><span class="text-emerald-400">● Cơ năng W</span>';
        } else {
          leg.innerHTML = '<span class="text-violet-400">● Quỹ đạo pha (α theo ω)</span>';
        }
      }
    }

    function pdClearLog() {
      pd.logs = [];
      pd.cycleCount = 0;
      pd.measuredT = null;
      pdRenderLogs();
    }

    function pdRenderLogs() {
      const tb = document.getElementById('pd-log-body');
      const avgEl = document.getElementById('pd-g-avg');
      if (!tb) return;
      if (!pd.logs.length) {
        tb.innerHTML = '<tr><td colspan="6" class="py-3 text-slate-500 font-sans">Bật "Cổng quang" và để con lắc dao động qua vị trí cân bằng để tự động đo T &amp; g...</td></tr>';
        if (avgEl) avgEl.textContent = 'Chờ cổng quang ghi nhận chu kì...';
        return;
      }
      const gAvg = pd.logs.reduce((s, r) => s + r.gMeas, 0) / pd.logs.length;
      if (avgEl) avgEl.textContent = `ḡ đo được = ${gAvg.toFixed(2)} m/s² (${pd.logs.length} mẫu)`;
      tb.innerHTML = pd.logs.map((r, i) => `
        <tr>
          <td class="py-1 px-2 text-slate-400">#${pd.logs.length - i}</td>
          <td class="py-1 px-2 text-cyan-300">${r.l.toFixed(1)}</td>
          <td class="py-1 px-2 text-amber-300">${r.a0.toFixed(0)}°</td>
          <td class="py-1 px-2 text-emerald-300">${r.T.toFixed(3)}</td>
          <td class="py-1 px-2 text-violet-300 font-bold">${r.gMeas.toFixed(2)}</td>
          <td class="py-1 px-2 text-rose-300">${r.err.toFixed(1)}%</td>
        </tr>
      `).join('');
    }

    function pdExportCSV() {
      if (!pd.logs.length && !pd.hist.length) { showToast('Chưa có số liệu để xuất CSV!', 'info'); return; }
      let csv = '\uFEFF';
      if (pd.logs.length) {
        csv += 'Lan,Chieu dai l (m),Goc a0 (deg),Chu ki T do (s),Gia toc g do (m/s2),Sai lech (%)\n';
        pd.logs.slice().reverse().forEach((r, i) => {
          csv += `${i + 1},${r.l.toFixed(2)},${r.a0.toFixed(1)},${r.T.toFixed(4)},${r.gMeas.toFixed(3)},${r.err.toFixed(2)}\n`;
        });
      } else {
        csv += 't (s),alpha (deg),omega (rad/s),Wt (J),Wd (J),W (J)\n';
        pd.hist.forEach(p => {
          csv += `${p.t.toFixed(3)},${p.angDeg.toFixed(2)},${p.w.toFixed(3)},${p.pe.toFixed(4)},${p.ke.toFixed(4)},${(p.pe + p.ke).toFixed(4)}\n`;
        });
      }
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
      a.download = `VLab_ConLacDon_l${pd.l}m.csv`;
      a.click();
      showToast('Đã xuất bảng số liệu Con lắc đơn (.csv)!', 'success');
    }

    function pdInitDrag() {
      if (pd.dragInited) return;
      const cv = document.getElementById('cv-pd');
      if (!cv) return;
      pd.dragInited = true;

      const updateAngleFromPointer = (clientX, clientY) => {
        const rect = cv.getBoundingClientRect();
        const ox = rect.width / 2, oy = 38;
        const dx = (clientX - rect.left) - ox;
        const dy = Math.max(12, (clientY - rect.top) - oy);
        let rad = Math.atan2(dx, dy);
        const maxRad = 85 * Math.PI / 180;
        rad = Math.max(-maxRad, Math.min(maxRad, rad));
        pd.ang = rad;
        pd.w = 0;
        pd.t = 0;
        pd.a0 = Math.max(5, Math.round(Math.abs(rad * 180 / Math.PI)));
        const slA0 = document.getElementById('pd-a0');
        if (slA0) slA0.value = Math.min(80, pd.a0);
        document.getElementById('pd-a0-val').textContent = pd.a0;
        pd.strobe = [];
        pd.gateCrossings = [];
        const pe0 = pd.m * pd.g * pd.l * (1 - Math.cos(pd.ang));
        pd.hist = [{ t: 0, angDeg: rad * 180 / Math.PI, ang2Deg: pd.ang2 * 180 / Math.PI, w: 0, pe: pe0, ke: 0 }];
        pdUpdatePeriodDisplay();
      };

      cv.addEventListener('mousedown', e => {
        pd.dragging = true;
        updateAngleFromPointer(e.clientX, e.clientY);
      });
      window.addEventListener('mousemove', e => {
        if (pd.dragging) updateAngleFromPointer(e.clientX, e.clientY);
      });
      window.addEventListener('mouseup', () => {
        if (pd.dragging) {
          pd.dragging = false;
          if (!pd.playing) pdToggle();
        }
      });
      cv.addEventListener('touchstart', e => {
        if (e.touches[0]) {
          if (e.cancelable) e.preventDefault();
          pd.dragging = true;
          updateAngleFromPointer(e.touches[0].clientX, e.touches[0].clientY);
        }
      }, { passive: false });
      window.addEventListener('touchmove', e => {
        if (pd.dragging && e.touches[0]) {
          if (e.cancelable) e.preventDefault();
          updateAngleFromPointer(e.touches[0].clientX, e.touches[0].clientY);
        }
      }, { passive: false });
      const endPdTouch = () => {
        if (pd.dragging) { pd.dragging = false; if (!pd.playing) pdToggle(); }
      };
      window.addEventListener('touchend', endPdTouch);
      window.addEventListener('touchcancel', endPdTouch);
    }

    function pdUpdatePeriodDisplay() {
      const T0 = 2 * Math.PI * Math.sqrt(pd.l / pd.g);
      const aRad = pd.a0 * Math.PI / 180;
      const Treal = T0 * (1 + (aRad * aRad) / 16 + (11 * Math.pow(aRad, 4)) / 3072);
      const vmax = Math.sqrt(Math.max(0, 2 * pd.g * pd.l * (1 - Math.cos(aRad))));
      document.getElementById('pd-T').textContent = T0.toFixed(2) + ' s';
      const trEl = document.getElementById('pd-T-real');
      if (trEl) trEl.textContent = pd.measuredT ? `Đo: ${pd.measuredT.toFixed(2)} s` : `Thực: ${Treal.toFixed(2)} s`;
      const vmEl = document.getElementById('pd-vmax');
      if (vmEl) vmEl.textContent = `Max: ${vmax.toFixed(2)} m/s`;
      const envEl = document.getElementById('pd-env-lbl');
      if (envEl) {
        const gLabel = Math.abs(pd.g - 9.81) < 0.05 ? 'Trái Đất'
          : Math.abs(pd.g - 1.62) < 0.05 ? 'Mặt Trăng'
          : Math.abs(pd.g - 3.72) < 0.05 ? 'Sao Hỏa'
          : Math.abs(pd.g - 24.79) < 0.1 ? 'Sao Mộc' : 'Tùy chỉnh';
        envEl.textContent = `${gLabel} • ${pd.g.toFixed(2)} m/s²`;
      }
    }

    function pdReset() {
      pdInitDrag();
      pd.l = parseFloat(document.getElementById('pd-l')?.value || 1.5);
      pd.a0 = parseFloat(document.getElementById('pd-a0')?.value || 25);
      pd.m = parseFloat(document.getElementById('pd-m')?.value || 1.0);
      pd.g = parseFloat(document.getElementById('pd-g')?.value || 9.81);
      pd.compare = !!document.getElementById('pd-compare')?.checked;
      pd.l2 = parseFloat(document.getElementById('pd-l2')?.value || 1.5);
      pd.a02 = parseFloat(document.getElementById('pd-a02')?.value || 60);
      pdUpdateDamp();

      document.getElementById('pd-l-val').textContent = pd.l.toFixed(1);
      document.getElementById('pd-a0-val').textContent = pd.a0;
      document.getElementById('pd-m-val').textContent = pd.m.toFixed(1);
      document.getElementById('pd-g-val').textContent = pd.g.toFixed(2);
      const l2El = document.getElementById('pd-l2-val'); if (l2El) l2El.textContent = pd.l2.toFixed(1);
      const a02El = document.getElementById('pd-a02-val'); if (a02El) a02El.textContent = pd.a02;

      pd.ang = pd.a0 * Math.PI / 180; pd.w = 0;
      pd.ang2 = pd.a02 * Math.PI / 180; pd.w2 = 0;
      pd.t = 0; pd.strobe = []; pd.strobeAcc = 0;
      pd.gateCrossings = []; pd.gateFlash = 0; pd.cycleCount = 0; pd.measuredT = null;

      const pe0 = pd.m * pd.g * pd.l * (1 - Math.cos(pd.ang));
      pd.hist = [{ t: 0, angDeg: pd.a0, ang2Deg: pd.a02, w: 0, pe: pe0, ke: 0 }];
      document.getElementById('pd-gate-stat').textContent = 'Cổng quang: 0 chu kì';
      pdUpdatePeriodDisplay();
      pdSetGraphMode(pd.graphMode);
      updateAITutorContextUI();
    }

    function pdRK4Step(ang, w, l, g, damp, dt) {
      const f = (th, om) => -(g / l) * Math.sin(th) - damp * 3.5 * om;
      const k1a = w, k1w = f(ang, w);
      const k2a = w + 0.5 * dt * k1w, k2w = f(ang + 0.5 * dt * k1a, w + 0.5 * dt * k1w);
      const k3a = w + 0.5 * dt * k2w, k3w = f(ang + 0.5 * dt * k2a, w + 0.5 * dt * k2w);
      const k4a = w + dt * k3w, k4w = f(ang + dt * k3a, w + dt * k3w);
      return {
        ang: ang + (dt / 6) * (k1a + 2 * k2a + 2 * k3a + k4a),
        w: w + (dt / 6) * (k1w + 2 * k2w + 2 * k3w + k4w)
      };
    }

    function pdDrawArrow(ctx, x1, y1, x2, y2, color, label) {
      const dx = x2 - x1, dy = y2 - y1;
      if (Math.hypot(dx, dy) < 6) return;
      ctx.save();
      ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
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
        ctx.fillText(label, x2 + Math.cos(a) * 11, y2 + Math.sin(a) * 11 + 3);
      }
      ctx.restore();
    }

    function stepPendulum(dt) {
      if (pd.playing && !pd.dragging) {
        const scale = document.getElementById('pd-slow')?.checked ? 0.5 : 1.0;
        const effDt = dt * scale;
        const sub = 8, hdt = effDt / sub;
        const gateOn = !!document.getElementById('pd-gate')?.checked;

        for (let i = 0; i < sub; i++) {
          const prevAng = pd.ang;
          const nxt = pdRK4Step(pd.ang, pd.w, pd.l, pd.g, pd.damp, hdt);
          pd.ang = nxt.ang; pd.w = nxt.w;
          if (pd.compare) {
            const nxt2 = pdRK4Step(pd.ang2, pd.w2, pd.l2, pd.g, pd.damp, hdt);
            pd.ang2 = nxt2.ang; pd.w2 = nxt2.w;
          }
          pd.t += hdt;

          // Cổng quang điện phát hiện cắt qua VTCB (α = 0)
          if (gateOn && ((prevAng > 0 && pd.ang <= 0) || (prevAng < 0 && pd.ang >= 0))) {
            const frac = Math.abs(prevAng) / Math.max(1e-6, Math.abs(prevAng - pd.ang));
            const crossT = pd.t - hdt + frac * hdt;
            pd.gateFlash = 1.0;
            pd.gateCrossings.push(crossT);
            if (pd.gateCrossings.length >= 3) {
              const n = pd.gateCrossings.length;
              // 2 lần cắt cách nhau 1 lần là đúng 1 chu kì toàn phần T
              const Tmeas = pd.gateCrossings[n - 1] - pd.gateCrossings[n - 3];
              if (Tmeas > 0.25) {
                pd.measuredT = Tmeas;
                pd.cycleCount++;
                const gMeas = (4 * Math.PI * Math.PI * pd.l) / (Tmeas * Tmeas);
                const err = Math.abs((gMeas - pd.g) / pd.g) * 100;
                if (pd.cycleCount % 1 === 0 && pd.logs.length < 15) {
                  pd.logs.unshift({ l: pd.l, a0: pd.a0, T: Tmeas, gMeas, err });
                  pdRenderLogs();
                }
                document.getElementById('pd-gate-stat').textContent = `Cổng quang: ${pd.cycleCount} chu kì`;
                pdUpdatePeriodDisplay();
              }
            }
            if (pd.gateCrossings.length > 8) pd.gateCrossings.shift();
          }
        }

        if (pd.gateFlash > 0) pd.gateFlash = Math.max(0, pd.gateFlash - dt * 2.8);

        pd.strobeAcc += effDt;
        if (pd.strobeAcc >= 0.14) {
          pd.strobeAcc = 0;
          pd.strobe.push({ ang: pd.ang });
          if (pd.strobe.length > 18) pd.strobe.shift();
        }

        const peCur = pd.m * pd.g * pd.l * (1 - Math.cos(pd.ang));
        const keCur = 0.5 * pd.m * (pd.l * pd.w) * (pd.l * pd.w);
        pd.hist.push({ t: pd.t, angDeg: pd.ang * 180 / Math.PI, ang2Deg: pd.ang2 * 180 / Math.PI, w: pd.w, pe: peCur, ke: keCur });
        if (pd.hist.length > 260) pd.hist.shift();
      }

      // Cập nhật KPI & thanh năng lượng
      const vLin = pd.l * pd.w;
      const tension = pd.m * (pd.g * Math.cos(pd.ang) + pd.l * pd.w * pd.w);
      const maxE = Math.max(1e-4, pd.m * pd.g * pd.l * (1 - Math.cos(pd.a0 * Math.PI / 180)));
      const pe = pd.m * pd.g * pd.l * (1 - Math.cos(pd.ang));
      const ke = 0.5 * pd.m * vLin * vLin;
      const totE = pe + ke;

      document.getElementById('pd-ang').textContent = (pd.ang * 180 / Math.PI).toFixed(1) + '°';
      document.getElementById('pd-w').textContent = `ω = ${pd.w.toFixed(2)} rad/s`;
      document.getElementById('pd-v').textContent = Math.abs(vLin).toFixed(2) + ' m/s';
      document.getElementById('pd-tens').textContent = tension.toFixed(2) + ' N';

      document.getElementById('pd-bar-pe').style.width = Math.min(100, (pe / maxE) * 100) + '%';
      document.getElementById('pd-bar-ke').style.width = Math.min(100, (ke / maxE) * 100) + '%';
      document.getElementById('pd-bar-tot').style.width = Math.min(100, (totE / maxE) * 100) + '%';
      document.getElementById('pd-pe-txt').textContent = `${pe.toFixed(2)} J`;
      document.getElementById('pd-ke-txt').textContent = `${ke.toFixed(2)} J`;
      document.getElementById('pd-tot-txt').textContent = `${totE.toFixed(2)} J`;

      // Vẽ sân khấu Con lắc đơn sáng minh họa học đường
      const c = setupCanvas('cv-pd');
      if (c) {
        const { ctx, w, h } = c;
        // Nền phòng thí nghiệm sáng + ô ly mảnh
        const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
        bgGrad.addColorStop(0, '#F4F9FF');
        bgGrad.addColorStop(1, '#FCFDFE');
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = '#E6EFF9'; ctx.lineWidth = 1;
        ctx.beginPath();
        for (let gx = 24; gx < w; gx += 24) { ctx.moveTo(gx + 0.5, 0); ctx.lineTo(gx + 0.5, h); }
        for (let gy = 24; gy < h; gy += 24) { ctx.moveTo(0, gy + 0.5); ctx.lineTo(w, gy + 0.5); }
        ctx.stroke();

        const ox = w / 2, oy = 38;
        const maxDrawLen = Math.min(w * 0.44, h - oy - 62);
        const lenPx = (L) => Math.max(76, (L / 3.0) * maxDrawLen);
        const len1 = lenPx(pd.l);

        // Thanh giá treo phòng thí nghiệm
        const beamGrad = ctx.createLinearGradient(0, 14, 0, oy);
        beamGrad.addColorStop(0, '#475569'); beamGrad.addColorStop(1, '#1E293B');
        ctx.fillStyle = beamGrad;
        ctx.beginPath();
        ctx.roundRect ? ctx.roundRect(ox - 92, 16, 184, 14, 5) : ctx.rect(ox - 92, 16, 184, 14);
        ctx.fill();
        ctx.fillStyle = '#94A3B8';
        ctx.fillRect(ox - 10, 28, 20, 10);

        // Thước đo góc bán nguyệt (Protractor)
        const pRad = 66;
        ctx.save();
        ctx.beginPath();
        ctx.arc(ox, oy, pRad, 0.08 * Math.PI, 0.92 * Math.PI);
        ctx.fillStyle = 'rgba(224, 242, 254, 0.48)';
        ctx.fill();
        ctx.strokeStyle = '#93C5FD'; ctx.lineWidth = 1.5;
        ctx.stroke();

        // Tô cung góc lệch hiện tại α
        if (Math.abs(pd.ang) > 0.01) {
          ctx.beginPath();
          ctx.moveTo(ox, oy);
          const aStart = Math.PI / 2;
          const aEnd = Math.PI / 2 - pd.ang;
          ctx.arc(ox, oy, pRad - 4, Math.min(aStart, aEnd), Math.max(aStart, aEnd));
          ctx.closePath();
          ctx.fillStyle = 'rgba(37, 99, 235, 0.16)';
          ctx.fill();
        }

        // Vạch chia độ trên thước đo góc
        ctx.font = '9px "JetBrains Mono", monospace';
        ctx.fillStyle = '#64748B'; ctx.textAlign = 'center';
        for (let deg = -60; deg <= 60; deg += 15) {
          const r = (deg * Math.PI) / 180;
          const x1 = ox + Math.sin(r) * (pRad - 6), y1 = oy + Math.cos(r) * (pRad - 6);
          const x2 = ox + Math.sin(r) * pRad, y2 = oy + Math.cos(r) * pRad;
          ctx.strokeStyle = deg === 0 ? '#2563EB' : '#94A3B8';
          ctx.lineWidth = deg === 0 ? 1.8 : 1;
          ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
          if (deg % 30 === 0) {
            ctx.fillText(`${Math.abs(deg)}°`, ox + Math.sin(r) * (pRad + 12), oy + Math.cos(r) * (pRad + 11) + 3);
          }
        }
        ctx.restore();

        // Đường phương thẳng đứng VTCB
        ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 1.4; ctx.setLineDash([5, 5]);
        ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(ox, oy + len1 + 26); ctx.stroke();
        ctx.setLineDash([]);

        // Cung quỹ đạo nét mảnh
        const a0Rad = Math.min(82, pd.a0) * Math.PI / 180;
        ctx.strokeStyle = 'rgba(37, 99, 235, 0.22)'; ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(ox, oy, len1, Math.PI / 2 - a0Rad, Math.PI / 2 + a0Rad);
        ctx.stroke();

        // Cổng quang điện tại vị trí cân bằng
        if (document.getElementById('pd-gate')?.checked) {
          const gy = oy + len1;
          ctx.fillStyle = '#334155';
          ctx.fillRect(ox - 24, gy + 16, 48, 8);
          ctx.fillRect(ox - 24, gy - 8, 6, 26);
          ctx.fillRect(ox + 18, gy - 8, 6, 26);
          ctx.strokeStyle = pd.gateFlash > 0.1 ? `rgba(239,68,68,${0.4 + pd.gateFlash * 0.6})` : 'rgba(239,68,68,0.45)';
          ctx.lineWidth = pd.gateFlash > 0.1 ? 3 : 1.5;
          ctx.beginPath(); ctx.moveTo(ox - 18, gy); ctx.lineTo(ox + 18, gy); ctx.stroke();
          if (pd.gateFlash > 0.1) {
            ctx.fillStyle = `rgba(239,68,68,${pd.gateFlash * 0.28})`;
            ctx.beginPath(); ctx.arc(ox, gy, 18, 0, Math.PI * 2); ctx.fill();
          }
        }

        // Ảnh hoạt nghiệm mờ dần
        if (document.getElementById('pd-strobe')?.checked) {
          pd.strobe.forEach((pt, idx) => {
            const alpha = ((idx + 1) / pd.strobe.length) * 0.35;
            const sx = ox + Math.sin(pt.ang) * len1, sy = oy + Math.cos(pt.ang) * len1;
            ctx.beginPath(); ctx.arc(sx, sy, 5, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(37, 99, 235, ${alpha})`;
            ctx.fill();
          });
        }

        // Con lắc #2 (Chế độ so sánh 2 con lắc)
        if (pd.compare) {
          const len2 = lenPx(pd.l2);
          const bx2 = ox + Math.sin(pd.ang2) * len2, by2 = oy + Math.cos(pd.ang2) * len2;
          ctx.strokeStyle = 'rgba(234, 88, 12, 0.72)'; ctx.lineWidth = 2; ctx.setLineDash([4, 3]);
          ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(bx2, by2); ctx.stroke();
          ctx.setLineDash([]);
          const g2 = ctx.createRadialGradient(bx2 - 4, by2 - 4, 2, bx2, by2, 13);
          g2.addColorStop(0, '#FED7AA'); g2.addColorStop(0.55, '#F97316'); g2.addColorStop(1, '#C2410C');
          ctx.fillStyle = g2; ctx.globalAlpha = 0.85;
          ctx.beginPath(); ctx.arc(bx2, by2, 13, 0, Math.PI * 2); ctx.fill();
          ctx.globalAlpha = 1;
          ctx.fillStyle = '#FFFFFF'; ctx.font = 'bold 9px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
          ctx.fillText('#2', bx2, by2 + 3);
        }

        // Con lắc chính #1
        const bx = ox + Math.sin(pd.ang) * len1, by = oy + Math.cos(pd.ang) * len1;
        const bobR = 12 + Math.sqrt(pd.m) * 3.8;

        ctx.strokeStyle = '#334155'; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(bx, by); ctx.stroke();

        // Vectơ vật lý (v, P, Pt, T)
        if (document.getElementById('pd-vec')?.checked) {
          const pScale = 24;
          // Trọng lực P (thẳng đứng xuống)
          pdDrawArrow(ctx, bx, by, bx, by + pScale * 1.45, '#DC2626', 'P');
          // Lực căng dây T (hướng về điểm treo)
          const tRatio = Math.min(2.2, tension / Math.max(0.1, pd.m * pd.g));
          pdDrawArrow(ctx, bx, by, bx - Math.sin(pd.ang) * pScale * 1.35 * tRatio, by - Math.cos(pd.ang) * pScale * 1.35 * tRatio, '#059669', 'T');
          // Vận tốc tiếp tuyến v
          if (Math.abs(vLin) > 0.06) {
            const vLen = Math.max(-68, Math.min(68, vLin * 22));
            pdDrawArrow(ctx, bx, by, bx + Math.cos(pd.ang) * vLen, by - Math.sin(pd.ang) * vLen, '#2563EB', 'v');
          }
        }

        // Quả nặng đổ bóng 3D
        ctx.save();
        ctx.shadowColor = 'rgba(15, 23, 42, 0.24)'; ctx.shadowBlur = 10; ctx.shadowOffsetY = 4;
        const gBob = ctx.createRadialGradient(bx - bobR * 0.35, by - bobR * 0.35, 2, bx, by, bobR);
        gBob.addColorStop(0, '#BAE6FD'); gBob.addColorStop(0.45, '#2563EB'); gBob.addColorStop(1, '#1E3A8A');
        ctx.fillStyle = gBob;
        ctx.beginPath(); ctx.arc(bx, by, bobR, 0, Math.PI * 2); ctx.fill();
        ctx.restore();

        ctx.fillStyle = '#FFFFFF'; ctx.font = 'bold 9px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText(`${pd.m.toFixed(1)}kg`, bx, by + 3);

        // Chốt trục xoay
        ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#1E293B'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(ox, oy, 5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

        ctx.restore();
      }

      // Vẽ đồ thị 3 chế độ (α(t), Năng lượng, Giản đồ Pha)
      pdDrawGraph();
    }

    function pdDrawGraph() {
      const c = setupCanvas('cv-pd-graph');
      if (!c) return;
      const { ctx, w, h } = c;
      ctx.fillStyle = '#FAFDFE'; ctx.fillRect(0, 0, w, h);

      const padL = 38, padR = 14, padT = 14, padB = 24;
      const pw = Math.max(10, w - padL - padR), ph = Math.max(10, h - padT - padB);

      // Lưới nền dịu
      ctx.strokeStyle = '#E6EFF9'; ctx.lineWidth = 1;
      for (let i = 0; i <= 4; i++) {
        const gy = padT + (i / 4) * ph;
        ctx.beginPath(); ctx.moveTo(padL, gy); ctx.lineTo(padL + pw, gy); ctx.stroke();
      }
      ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(padL, padT); ctx.lineTo(padL, padT + ph); ctx.lineTo(padL + pw, padT + ph); ctx.stroke();

      ctx.font = '9px "JetBrains Mono", monospace';

      if (pd.graphMode === 'angle') {
        const t0 = pd.hist[0]?.t || 0;
        const maxT = Math.max(t0 + 6, pd.t);
        const maxY = Math.max(30, pd.a0 + 8, pd.compare ? pd.a02 + 8 : 0);
        const midY = padT + ph / 2;
        const toX = t => padL + ((t - t0) / Math.max(0.01, maxT - t0)) * pw;
        const toY = y => midY - (y / maxY) * (ph / 2);

        ctx.strokeStyle = '#CBD5E1'; ctx.beginPath(); ctx.moveTo(padL, midY); ctx.lineTo(padL + pw, midY); ctx.stroke();
        ctx.fillStyle = '#64748B'; ctx.textAlign = 'right';
        ctx.fillText(`+${maxY.toFixed(0)}°`, padL - 4, padT + 7);
        ctx.fillText('0°', padL - 4, midY + 3);
        ctx.fillText(`-${maxY.toFixed(0)}°`, padL - 4, padT + ph + 2);
        ctx.textAlign = 'center';
        ctx.fillText(t0.toFixed(1) + 's', padL, h - 6);
        ctx.fillText(maxT.toFixed(1) + 's', padL + pw - 8, h - 6);

        // Đường DĐĐH lý thuyết nét đứt (khi không bật so sánh 2 con lắc)
        if (!pd.compare && pd.hist.length > 1) {
          const w0 = Math.sqrt(pd.g / pd.l);
          ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 1.5; ctx.setLineDash([4, 4]); ctx.beginPath();
          pd.hist.forEach((p, i) => {
            const yTheo = pd.a0 * Math.cos(w0 * p.t);
            i ? ctx.lineTo(toX(p.t), toY(yTheo)) : ctx.moveTo(toX(p.t), toY(yTheo));
          });
          ctx.stroke(); ctx.setLineDash([]);
        }
        // Con lắc #2
        if (pd.compare && pd.hist.length > 1) {
          ctx.strokeStyle = '#F97316'; ctx.lineWidth = 2; ctx.beginPath();
          pd.hist.forEach((p, i) => i ? ctx.lineTo(toX(p.t), toY(p.ang2Deg)) : ctx.moveTo(toX(p.t), toY(p.ang2Deg)));
          ctx.stroke();
        }
        // Con lắc #1
        if (pd.hist.length > 1) {
          ctx.strokeStyle = '#2563EB'; ctx.lineWidth = 2.3; ctx.beginPath();
          pd.hist.forEach((p, i) => i ? ctx.lineTo(toX(p.t), toY(p.angDeg)) : ctx.moveTo(toX(p.t), toY(p.angDeg)));
          ctx.stroke();
          const last = pd.hist[pd.hist.length - 1];
          ctx.fillStyle = '#2563EB'; ctx.beginPath(); ctx.arc(toX(last.t), toY(last.angDeg), 3.5, 0, Math.PI * 2); ctx.fill();
        }
      } else if (pd.graphMode === 'energy') {
        const t0 = pd.hist[0]?.t || 0;
        const maxT = Math.max(t0 + 6, pd.t);
        const maxE = Math.max(0.1, pd.m * pd.g * pd.l * (1 - Math.cos(pd.a0 * Math.PI / 180)) * 1.15);
        const toX = t => padL + ((t - t0) / Math.max(0.01, maxT - t0)) * pw;
        const toY = e => padT + ph - Math.min(1, Math.max(0, e / maxE)) * ph;

        ctx.fillStyle = '#64748B'; ctx.textAlign = 'right';
        ctx.fillText(maxE.toFixed(1) + 'J', padL - 4, padT + 7);
        ctx.fillText((maxE / 2).toFixed(1) + 'J', padL - 4, padT + ph / 2 + 3);
        ctx.fillText('0J', padL - 4, padT + ph + 2);

        if (pd.hist.length > 1) {
          const plot = (fn, color, lw) => {
            ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.beginPath();
            pd.hist.forEach((p, i) => i ? ctx.lineTo(toX(p.t), toY(fn(p))) : ctx.moveTo(toX(p.t), toY(fn(p))));
            ctx.stroke();
          };
          plot(p => p.pe, '#2563EB', 2);
          plot(p => p.ke, '#F59E0B', 2);
          plot(p => p.pe + p.ke, '#059669', 2.2);
        }
      } else {
        // Giản đồ Pha (α theo ω)
        const cx = padL + pw / 2, cy = padT + ph / 2;
        const maxA = Math.max(30, pd.a0 + 10);
        const maxW = Math.max(1.5, Math.sqrt((2 * pd.g / pd.l) * (1 - Math.cos(pd.a0 * Math.PI / 180))) * 1.25);

        ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(padL, cy); ctx.lineTo(padL + pw, cy); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(cx, padT); ctx.lineTo(cx, padT + ph); ctx.stroke();

        ctx.fillStyle = '#64748B'; ctx.textAlign = 'center';
        ctx.fillText('α (°)', padL + pw - 14, cy - 5);
        ctx.textAlign = 'left';
        ctx.fillText('ω (rad/s)', cx + 5, padT + 8);

        if (pd.hist.length > 1) {
          ctx.strokeStyle = '#7C3AED'; ctx.lineWidth = 2.1; ctx.beginPath();
          pd.hist.forEach((p, i) => {
            const px = cx + (p.angDeg / maxA) * (pw * 0.45);
            const py = cy - (p.w / maxW) * (ph * 0.45);
            i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
          });
          ctx.stroke();
          const last = pd.hist[pd.hist.length - 1];
          const lx = cx + (last.angDeg / maxA) * (pw * 0.45);
          const ly = cy - (last.w / maxW) * (ph * 0.45);
          ctx.fillStyle = '#E11D48'; ctx.beginPath(); ctx.arc(lx, ly, 4, 0, Math.PI * 2); ctx.fill();
        }
      }
      ctx.restore();
    }


    // =========================================================================
    // 5. GIAO THOA KHE Y-ÂNG (LỚP 11 – BẢN PRO)
    // =========================================================================
    const yg = {
      mode: 'mono', lam: 550, lam2: 600, a: 1.0, D: 2.0, n: 1.0, envName: 'Không khí',
      probeX: 2.2, dragging: false, dragInited: false,
      wavePlaying: true, wavePhase: 0, logs: []
    };

    // (ygWavelengthRGBObj đã chuyển về js/core/app-core.js để dùng chung)

    function ygColorName(lam) {
      return lam < 435 ? 'Tím' : lam < 470 ? 'Chàm' : lam < 500 ? 'Lam' : lam < 565 ? 'Lục' : lam < 595 ? 'Vàng' : lam < 635 ? 'Cam' : 'Đỏ';
    }

    function ygGCD(a, b) {
      a = Math.abs(Math.round(a)); b = Math.abs(Math.round(b));
      while (b) { const t = b; b = a % b; a = t; }
      return a || 1;
    }

    function ygSetMode(m) {
      yg.mode = m;
      ['mono', 'dual', 'white'].forEach(k => {
        const b = document.getElementById('yg-m-' + k);
        if (!b) return;
        b.className = k === m
          ? 'yg-m-btn py-1.5 px-2 rounded-lg bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 font-bold transition'
          : 'yg-m-btn py-1.5 px-2 rounded-lg bg-slate-800 text-slate-300 border border-slate-700 font-semibold transition';
      });
      document.getElementById('yg-lam1-wrap')?.classList.toggle('hidden', m === 'white');
      document.getElementById('yg-lam2-wrap')?.classList.toggle('hidden', m !== 'dual');
      ygDraw();
      updateAITutorContextUI();
    }

    function ygPreset(key) {
      if (key === 'violet') {
        document.getElementById('yg-lam').value = 405; ygSetMode('mono');
        showToast('Laser Tím 405 nm: Khoảng vân hẹp nhất trong dải nhìn thấy!', 'info');
      } else if (key === 'green') {
        document.getElementById('yg-lam').value = 532; ygSetMode('mono');
        showToast('Laser Lục DPSS 532 nm: Độ tương phản mắt người nhạy nhất!', 'success');
      } else if (key === 'red') {
        document.getElementById('yg-lam').value = 633; ygSetMode('mono');
        showToast('Laser He-Ne Đỏ 633 nm: Khoảng vân rộng và sắc nét!', 'info');
      } else if (key === 'coincide') {
        document.getElementById('yg-lam').value = 450;
        document.getElementById('yg-lam2').value = 600;
        document.getElementById('yg-a').value = 1.0;
        document.getElementById('yg-D').value = 2.0;
        document.getElementById('yg-n').value = 1.00;
        ygSetMode('dual');
        showToast('Trùng vân λ₁=450nm & λ₂=600nm: Tỉ số 4:3 ⇒ Vân trùng cách nhau 3.60 mm!', 'success');
      }
    }

    function ygSetN(val, name) {
      document.getElementById('yg-n').value = val.toFixed(2);
      yg.envName = name || 'Tùy chỉnh';
      ygDraw();
      showToast(`Đã nhúng hệ khe Y-âng vào ${yg.envName} (n = ${val.toFixed(2)}): Khoảng vân giảm ${val.toFixed(2)} lần!`, 'info');
    }

    function ygToggleWave() {
      yg.wavePlaying = !yg.wavePlaying;
      const b = document.getElementById('yg-btn-wave');
      if (b) b.textContent = yg.wavePlaying ? '⏸ Sóng' : '▶ Sóng';
    }

    function ygInitProbeDrag() {
      if (yg.dragInited) return;
      const cv = document.getElementById('cv-yg');
      if (!cv) return;
      yg.dragInited = true;

      const setFromClientX = (clientX) => {
        const rect = cv.getBoundingClientRect();
        const pad = 24;
        const rel = (clientX - rect.left - pad) / Math.max(10, rect.width - pad * 2);
        yg.probeX = Math.max(-8.0, Math.min(8.0, (rel - 0.5) * 16.0));
        ygDraw();
      };

      cv.addEventListener('mousedown', e => { yg.dragging = true; setFromClientX(e.clientX); });
      window.addEventListener('mousemove', e => { if (yg.dragging) setFromClientX(e.clientX); });
      window.addEventListener('mouseup', () => { yg.dragging = false; });
      cv.addEventListener('touchstart', e => {
        if (e.touches[0]) { if (e.cancelable) e.preventDefault(); yg.dragging = true; setFromClientX(e.touches[0].clientX); }
      }, { passive: false });
      window.addEventListener('touchmove', e => {
        if (yg.dragging && e.touches[0]) { if (e.cancelable) e.preventDefault(); setFromClientX(e.touches[0].clientX); }
      }, { passive: false });
      window.addEventListener('touchend', () => { yg.dragging = false; });
      window.addEventListener('touchcancel', () => { yg.dragging = false; });
    }

    function ygMeasureLambda() {
      if (yg.mode === 'white') { showToast('Hãy chuyển sang chế độ Đơn sắc hoặc 2 Bức xạ để đo bước sóng λ₁!', 'info'); return; }
      const iTrue = (yg.lam * 1e-3 * yg.D) / (yg.a * yg.n);
      const jitter = (Math.random() - 0.5) * 0.04; // Sai số thước Panme ±0.02 mm
      const L5 = Math.max(0.05, 5 * iTrue + jitter);
      const iMeas = L5 / 5;
      const lamMeas = (yg.a * yg.n * iMeas / yg.D) * 1000;
      const err = Math.abs((lamMeas - yg.lam) / yg.lam) * 100;
      yg.logs.unshift({ a: yg.a, D: yg.D, n: yg.n, L5, iMeas, lamMeas, err });
      if (yg.logs.length > 12) yg.logs.pop();
      ygRenderLogs();
      showToast(`Đã ghi phép đo: L(5i) = ${L5.toFixed(2)} mm ⇒ λ đo = ${lamMeas.toFixed(1)} nm`, 'success');
    }

    function ygClearLogs() {
      yg.logs = [];
      ygRenderLogs();
    }

    function ygRenderLogs() {
      const tb = document.getElementById('yg-log-body');
      const avgEl = document.getElementById('yg-lam-avg');
      if (!tb) return;
      if (!yg.logs.length) {
        tb.innerHTML = '<tr><td colspan="6" class="py-3 text-slate-500 font-sans">Nhấn "📏 Ghi phép đo λ" để đo khoảng cách L giữa 5 khoảng vân liên tiếp...</td></tr>';
        if (avgEl) avgEl.textContent = 'Chưa có mẫu đo';
        return;
      }
      const avg = yg.logs.reduce((s, r) => s + r.lamMeas, 0) / yg.logs.length;
      if (avgEl) avgEl.textContent = `λ̄ = ${avg.toFixed(1)} nm (${yg.logs.length} lần)`;
      tb.innerHTML = yg.logs.map((r, i) => `
        <tr>
          <td class="py-1 px-1.5 text-slate-400">#${yg.logs.length - i}</td>
          <td class="py-1 px-1.5 text-cyan-300">${r.a.toFixed(1)}/${r.D.toFixed(1)}</td>
          <td class="py-1 px-1.5 text-amber-300">${r.L5.toFixed(2)}</td>
          <td class="py-1 px-1.5 text-emerald-300">${r.iMeas.toFixed(3)}</td>
          <td class="py-1 px-1.5 text-violet-300 font-bold">${r.lamMeas.toFixed(1)}</td>
          <td class="py-1 px-1.5 text-rose-300">${r.err.toFixed(2)}%</td>
        </tr>
      `).join('');
    }

    function ygExportCSV() {
      if (!yg.logs.length) {
        ygMeasureLambda();
      }
      let csv = '\uFEFFLan,a (mm),D (m),Chiet suat n,L 5 khoang van (mm),i do (mm),Buoc song do (nm),Sai lech (%)\n';
      yg.logs.slice().reverse().forEach((r, i) => {
        csv += `${i + 1},${r.a.toFixed(2)},${r.D.toFixed(2)},${r.n.toFixed(2)},${r.L5.toFixed(3)},${r.iMeas.toFixed(4)},${r.lamMeas.toFixed(2)},${r.err.toFixed(2)}\n`;
      });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
      a.download = `VLab_KheYang_${yg.lam}nm.csv`;
      a.click();
      showToast('Đã xuất bảng thực hành Giao thoa khe Y-âng (.csv)!', 'success');
    }

    function ygDrawBench() {
      const c = setupCanvas('cv-yg-bench');
      if (!c) return;
      const { ctx, w, h } = c;
      ctx.fillStyle = '#0b1220'; ctx.fillRect(0, 0, w, h);

      const cy = h / 2;
      const srcX = 34;
      const slitX = Math.max(105, w * 0.28);
      const scrX = w - 34;
      const slitGap = Math.max(14, Math.min(44, yg.a * 16));
      const s1y = cy - slitGap / 2, s2y = cy + slitGap / 2;
      const probeY = cy - (yg.probeX / 8.0) * (h * 0.42);
      const rgb1 = yg.mode === 'white' ? '#f8fafc' : wavelengthToRGB(yg.lam);

      // Môi trường chiết suất (khi n > 1 tô nền xanh nước nhẹ)
      if (yg.n > 1.02) {
        ctx.fillStyle = `rgba(56, 189, 248, ${Math.min(0.22, (yg.n - 1) * 0.35)})`;
        ctx.fillRect(slitX, 6, scrX - slitX, h - 12);
        ctx.fillStyle = '#7dd3fc'; ctx.font = '10px "JetBrains Mono", monospace'; ctx.textAlign = 'left';
        ctx.fillText(`Môi trường n = ${yg.n.toFixed(2)}`, slitX + 8, 18);
      }

      // Nguồn Laser & Chùm tới 2 khe
      ctx.fillStyle = '#334155'; ctx.fillRect(8, cy - 12, 26, 24);
      ctx.fillStyle = rgb1; ctx.fillRect(32, cy - 5, 5, 10);
      ctx.save();
      ctx.beginPath(); ctx.moveTo(srcX, cy); ctx.lineTo(slitX, s1y - 8); ctx.lineTo(slitX, s2y + 8); ctx.closePath();
      const beamGrad = ctx.createLinearGradient(srcX, cy, slitX, cy);
      beamGrad.addColorStop(0, yg.mode === 'white' ? 'rgba(248,250,252,0.45)' : 'rgba(56,189,248,0.28)');
      beamGrad.addColorStop(1, 'rgba(56,189,248,0.06)');
      ctx.fillStyle = beamGrad; ctx.fill();
      ctx.restore();

      // Sóng cầu Huygens phát ra từ S1 và S2 (clip trong vùng giữa khe và màn)
      ctx.save();
      ctx.beginPath(); ctx.rect(slitX, 4, scrX - slitX, h - 8); ctx.clip();
      const waveStep = Math.max(10, (yg.lam / (yg.n * 38)));
      const maxR = Math.hypot(scrX - slitX, h);
      const offset = (yg.wavePhase * 32) % waveStep;
      ctx.lineWidth = 1.25;
      for (let r = offset; r < maxR; r += waveStep) {
        const alpha = Math.max(0.05, 0.36 * (1 - r / maxR));
        ctx.strokeStyle = yg.mode === 'white' ? `rgba(226,232,240,${alpha})` : rgb1.replace('rgb', 'rgba').replace(')', `,${alpha})`);
        ctx.beginPath(); ctx.arc(slitX, s1y, r, -Math.PI / 2, Math.PI / 2); ctx.stroke();
        ctx.beginPath(); ctx.arc(slitX, s2y, r, -Math.PI / 2, Math.PI / 2); ctx.stroke();
      }
      ctx.restore();

      // Hai tia sáng hội tụ tới đầu dò M trên màn
      ctx.strokeStyle = rgb1; ctx.lineWidth = 1.6; ctx.setLineDash([4, 3]);
      ctx.beginPath(); ctx.moveTo(slitX, s1y); ctx.lineTo(scrX, probeY); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(slitX, s2y); ctx.lineTo(scrX, probeY); ctx.stroke();
      ctx.setLineDash([]);

      // Tấm chắn chứa 2 khe hẹp S1, S2
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(slitX - 3, 6, 6, s1y - 9);
      ctx.fillRect(slitX - 3, s1y + 3, 6, slitGap - 6);
      ctx.fillRect(slitX - 3, s2y + 3, 6, h - (s2y + 9));

      // Trục đối xứng trung tâm
      ctx.strokeStyle = 'rgba(148,163,184,0.35)'; ctx.lineWidth = 1; ctx.setLineDash([3, 4]);
      ctx.beginPath(); ctx.moveTo(slitX, cy); ctx.lineTo(scrX, cy); ctx.stroke(); ctx.setLineDash([]);

      // Màn quan sát E
      ctx.fillStyle = '#475569'; ctx.fillRect(scrX, 6, 5, h - 12);

      // Điểm đầu dò M trên màn
      ctx.fillStyle = '#fb7185';
      ctx.beginPath(); ctx.arc(scrX, probeY, 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fecdd3'; ctx.font = 'bold 10px "JetBrains Mono", monospace'; ctx.textAlign = 'right';
      ctx.fillText('M', scrX - 7, probeY + 3);

      // Chú thích S1, S2, a, D
      ctx.fillStyle = '#e2e8f0'; ctx.font = '10px "JetBrains Mono", monospace'; ctx.textAlign = 'right';
      ctx.fillText('S₁', slitX - 7, s1y + 3);
      ctx.fillText('S₂', slitX - 7, s2y + 3);
      ctx.textAlign = 'center'; ctx.fillStyle = '#94a3b8';
      ctx.fillText(`D = ${yg.D.toFixed(1)} m`, (slitX + scrX) / 2, h - 7);
      ctx.fillStyle = '#34d399';
      ctx.fillText(`a=${yg.a.toFixed(1)}mm`, slitX, h - 7);
      ctx.restore();
    }

    function ygDraw() {
      ygInitProbeDrag();
      yg.lam = parseFloat(document.getElementById('yg-lam')?.value || 550);
      yg.lam2 = parseFloat(document.getElementById('yg-lam2')?.value || 600);
      yg.a = parseFloat(document.getElementById('yg-a')?.value || 1.0);
      yg.D = parseFloat(document.getElementById('yg-D')?.value || 2.0);
      yg.n = parseFloat(document.getElementById('yg-n')?.value || 1.00);

      document.getElementById('yg-lam-val').textContent = yg.lam;
      const l2v = document.getElementById('yg-lam2-val'); if (l2v) l2v.textContent = yg.lam2;
      document.getElementById('yg-a-val').textContent = yg.a.toFixed(1);
      document.getElementById('yg-D-val').textContent = yg.D.toFixed(1);
      const nv = document.getElementById('yg-n-val'); if (nv) nv.textContent = yg.n.toFixed(2);

      const lamEnv = yg.lam / yg.n;
      const i1 = (lamEnv * 1e-3 * yg.D) / yg.a;
      const i2 = ((yg.lam2 / yg.n) * 1e-3 * yg.D) / yg.a;
      const fHz = (3e8 / (yg.lam * 1e-9)) / 1e14;
      const epsEv = 1240 / yg.lam;
      const rgb1 = wavelengthToRGB(yg.lam);
      const rgb2 = wavelengthToRGB(yg.lam2);

      const envName = Math.abs(yg.n - 1.0) < 0.01 ? 'Không khí'
        : Math.abs(yg.n - 1.33) < 0.02 ? 'Nước'
        : Math.abs(yg.n - 1.50) < 0.02 ? 'Thủy tinh' : 'Môi trường';

      // Cập nhật 4 ô KPI
      const iSubEl = document.getElementById('yg-i-sub');
      const colEl = document.getElementById('yg-color');
      const lamEnvEl = document.getElementById('yg-lam-env');

      if (yg.mode === 'white') {
        const iRed = (760 / yg.n) * 1e-3 * yg.D / yg.a;
        const iViolet = (380 / yg.n) * 1e-3 * yg.D / yg.a;
        const bw1 = iRed - iViolet;
        document.getElementById('yg-i').textContent = `Δx₁ = ${bw1.toFixed(2)} mm`;
        if (iSubEl) iSubEl.textContent = `Tím: ${iViolet.toFixed(2)} – Đỏ: ${iRed.toFixed(2)} mm`;
        document.getElementById('yg-f').textContent = '3.9 – 7.9×10¹⁴ Hz';
        document.getElementById('yg-e').textContent = '1.63 – 3.26 eV';
        colEl.textContent = 'Cầu vồng'; colEl.style.color = '#f59e0b';
        if (lamEnvEl) lamEnvEl.textContent = `380–760 nm (n=${yg.n.toFixed(2)})`;
      } else {
        document.getElementById('yg-i').textContent = i1.toFixed(2) + ' mm';
        document.getElementById('yg-f').textContent = fHz.toFixed(2) + '×10¹⁴ Hz';
        document.getElementById('yg-e').textContent = `ε = ${epsEv.toFixed(2)} eV`;
        colEl.textContent = yg.mode === 'dual' ? `${ygColorName(yg.lam)} + ${ygColorName(yg.lam2)}` : ygColorName(yg.lam);
        colEl.style.color = rgb1;
        if (lamEnvEl) lamEnvEl.textContent = `λ′ = ${lamEnv.toFixed(0)} nm`;

        if (yg.mode === 'dual') {
          const g = ygGCD(yg.lam, yg.lam2);
          const k1 = Math.round(yg.lam2 / g), k2 = Math.round(yg.lam / g);
          const iTr = k1 * i1;
          if (iSubEl) iSubEl.textContent = `i_trùng = ${iTr.toFixed(2)} mm`;
          const ci = document.getElementById('yg-coincide-info');
          if (ci) ci.textContent = `Vân trùng gần nhất: k₁ = ${k1}, k₂ = ${k2} (x_trùng = ±${iTr.toFixed(2)} mm)`;
        } else {
          if (iSubEl) iSubEl.textContent = `${envName} (n=${yg.n.toFixed(2)})`;
        }
      }

      // Thông tin đầu dò M tại yg.probeX
      const diffOn = !!document.getElementById('yg-diff')?.checked;
      const bSlit = 0.15; // Độ rộng khe đơn 0.15 mm
      const sincSq = (xm, lamNm) => {
        if (!diffOn) return 1;
        const beta = (Math.PI * bSlit * xm) / ((lamNm / yg.n) * 1e-3 * yg.D);
        return Math.abs(beta) < 1e-4 ? 1 : Math.pow(Math.sin(beta) / beta, 2);
      };

      const opdUm = (yg.a * Math.abs(yg.probeX)) / yg.D; // µm
      const kExact = yg.probeX / i1;
      const kRound = Math.round(kExact);
      const distBright = Math.abs(kExact - kRound);
      const distDark = Math.abs(Math.abs(kExact) - (Math.floor(Math.abs(kExact)) + 0.5));
      const Iprobe = Math.pow(Math.cos(Math.PI * yg.probeX / i1), 2) * sincSq(yg.probeX, yg.lam);

      document.getElementById('yg-probe-x').textContent = `x = ${yg.probeX >= 0 ? '+' : ''}${yg.probeX.toFixed(2)} mm`;
      document.getElementById('yg-opd-lbl').textContent = `Δd = ${opdUm.toFixed(2)} µm (${(opdUm / (lamEnv * 1e-3)).toFixed(2)}λ′)`;
      const ptEl = document.getElementById('yg-probe-type');
      if (ptEl) {
        if (yg.mode === 'white') {
          ptEl.textContent = Math.abs(yg.probeX) < 0.25 ? 'Vân trung tâm trắng' : `Quang phổ bậc ${Math.max(1, Math.round(Math.abs(yg.probeX) / ((550 / yg.n) * 1e-3 * yg.D / yg.a)))}`;
        } else if (distBright < 0.12) {
          ptEl.textContent = kRound === 0 ? 'Vân sáng trung tâm' : `Vân sáng bậc ${Math.abs(kRound)}`;
        } else if (distDark < 0.12) {
          ptEl.textContent = `Vân tối thứ ${Math.floor(Math.abs(kExact)) + 1}`;
        } else {
          ptEl.textContent = `Bậc k = ${kExact.toFixed(2)}`;
        }
      }
      const piEl = document.getElementById('yg-probe-intensity');
      if (piEl) piEl.textContent = yg.mode === 'white' ? `Tọa độ M: x = ${yg.probeX.toFixed(2)} mm` : `I(M) / I₀ = ${(Iprobe * 100).toFixed(0)}%`;

      // Vẽ màn quan sát cv-yg
      const c = setupCanvas('cv-yg');
      if (c) {
        const { ctx, w, h } = c;
        ctx.fillStyle = '#0b1220'; ctx.fillRect(0, 0, w, h);
        const pad = 24, spanW = w - pad * 2;
        const bandTop = 22, bandH = h * 0.44;
        const toPx = xm => pad + ((xm + 8.0) / 16.0) * spanW;

        if (yg.mode === 'mono') {
          const cObj = ygWavelengthRGBObj(yg.lam);
          for (let px = pad; px <= w - pad; px++) {
            const xm = ((px - pad) / spanW - 0.5) * 16.0;
            const I = Math.pow(Math.cos(Math.PI * xm / i1), 2) * sincSq(xm, yg.lam);
            ctx.fillStyle = `rgba(${cObj.r},${cObj.g},${cObj.b},${Math.min(1, I)})`;
            ctx.fillRect(px, bandTop, 1.5, bandH);
          }
        } else if (yg.mode === 'dual') {
          const c1 = ygWavelengthRGBObj(yg.lam), c2 = ygWavelengthRGBObj(yg.lam2);
          const subH = bandH / 3;
          for (let px = pad; px <= w - pad; px++) {
            const xm = ((px - pad) / spanW - 0.5) * 16.0;
            const I1 = Math.pow(Math.cos(Math.PI * xm / i1), 2) * sincSq(xm, yg.lam);
            const I2 = Math.pow(Math.cos(Math.PI * xm / i2), 2) * sincSq(xm, yg.lam2);
            ctx.fillStyle = `rgba(${c1.r},${c1.g},${c1.b},${I1})`;
            ctx.fillRect(px, bandTop, 1.5, subH - 1);
            ctx.fillStyle = `rgba(${c2.r},${c2.g},${c2.b},${I2})`;
            ctx.fillRect(px, bandTop + subH, 1.5, subH - 1);
            const mr = Math.min(255, Math.round(c1.r * I1 + c2.r * I2));
            const mg = Math.min(255, Math.round(c1.g * I1 + c2.g * I2));
            const mb = Math.min(255, Math.round(c1.b * I1 + c2.b * I2));
            ctx.fillStyle = `rgb(${mr},${mg},${mb})`;
            ctx.fillRect(px, bandTop + subH * 2, 1.5, subH);
          }
          // Đánh dấu các vị trí vân trùng màu trung tâm
          const g = ygGCD(yg.lam, yg.lam2);
          const iTr = Math.round(yg.lam2 / g) * i1;
          ctx.strokeStyle = '#facc15'; ctx.lineWidth = 1.5; ctx.setLineDash([3, 3]);
          for (let m = -4; m <= 4; m++) {
            const xtr = m * iTr;
            if (Math.abs(xtr) <= 7.8) {
              const px = toPx(xtr);
              ctx.beginPath(); ctx.moveTo(px, bandTop - 4); ctx.lineTo(px, bandTop + bandH + 4); ctx.stroke();
            }
          }
          ctx.setLineDash([]);
        } else {
          // Ánh sáng trắng: tổng hợp 25 bước sóng 380 -> 760 nm
          const samples = 25;
          const lams = Array.from({ length: samples }, (_, j) => 380 + (j / (samples - 1)) * 380);
          const cols = lams.map(l => ygWavelengthRGBObj(l));
          for (let px = pad; px <= w - pad; px += 1) {
            const xm = ((px - pad) / spanW - 0.5) * 16.0;
            let R = 0, G = 0, B = 0;
            for (let j = 0; j < samples; j++) {
              const ij = ((lams[j] / yg.n) * 1e-3 * yg.D) / yg.a;
              const I = Math.pow(Math.cos(Math.PI * xm / ij), 2) * sincSq(xm, lams[j]);
              R += cols[j].r * I; G += cols[j].g * I; B += cols[j].b * I;
            }
            const norm = 2.8 / samples;
            ctx.fillStyle = `rgb(${Math.min(255, Math.round(R * norm))},${Math.min(255, Math.round(G * norm))},${Math.min(255, Math.round(B * norm))})`;
            ctx.fillRect(px, bandTop, 1.5, bandH);
          }
        }

        // Khung viền dải vân
        ctx.strokeStyle = '#334155'; ctx.lineWidth = 1;
        ctx.strokeRect(pad, bandTop, spanW, bandH);

        // Nhãn bậc vân k
        if (document.getElementById('yg-labels')?.checked && yg.mode !== 'white') {
          ctx.font = '9px "JetBrains Mono", monospace'; ctx.textAlign = 'center'; ctx.fillStyle = '#cbd5e1';
          const maxK = Math.min(10, Math.floor(7.6 / Math.max(0.25, i1)));
          for (let k = -maxK; k <= maxK; k++) {
            const px = toPx(k * i1);
            ctx.fillText(k === 0 ? '0' : (k > 0 ? `+${k}` : `${k}`), px, bandTop - 6);
          }
        }

        // Đồ thị cường độ sáng I(x) phía dưới
        const baseY = h - 26, amp = h * 0.28;
        ctx.strokeStyle = '#475569'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(pad, baseY); ctx.lineTo(w - pad, baseY); ctx.stroke();

        // Thước mm dưới đồ thị
        ctx.fillStyle = '#94a3b8'; ctx.font = '9px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        for (let xm = -8; xm <= 8; xm += 2) {
          const px = toPx(xm);
          ctx.beginPath(); ctx.moveTo(px, baseY); ctx.lineTo(px, baseY + 4); ctx.stroke();
          ctx.fillText(`${xm > 0 ? '+' : ''}${xm}mm`, px, h - 8);
        }

        const plotCurve = (iVal, lamNm, color, lw) => {
          ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.beginPath();
          for (let px = pad; px <= w - pad; px += 1.5) {
            const xm = ((px - pad) / spanW - 0.5) * 16.0;
            const I = Math.pow(Math.cos(Math.PI * xm / iVal), 2) * sincSq(xm, lamNm);
            const py = baseY - I * amp;
            px === pad ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
          }
          ctx.stroke();
        };

        if (yg.mode === 'white') {
          plotCurve((400 / yg.n) * 1e-3 * yg.D / yg.a, 400, '#a78bfa', 1.4);
          plotCurve((550 / yg.n) * 1e-3 * yg.D / yg.a, 550, '#34d399', 1.6);
          plotCurve((700 / yg.n) * 1e-3 * yg.D / yg.a, 700, '#f87171', 1.4);
        } else {
          if (diffOn) {
            ctx.strokeStyle = 'rgba(248,250,252,0.45)'; ctx.lineWidth = 1.2; ctx.setLineDash([4, 4]); ctx.beginPath();
            for (let px = pad; px <= w - pad; px += 2) {
              const xm = ((px - pad) / spanW - 0.5) * 16.0;
              const py = baseY - sincSq(xm, yg.lam) * amp;
              px === pad ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
            }
            ctx.stroke(); ctx.setLineDash([]);
          }
          if (yg.mode === 'dual') plotCurve(i2, yg.lam2, rgb2, 1.8);
          plotCurve(i1, yg.lam, rgb1, 2.2);
        }

        // Con trỏ kính đo M kéo-thả
        const probePx = toPx(yg.probeX);
        ctx.strokeStyle = '#fb7185'; ctx.lineWidth = 1.8; ctx.setLineDash([4, 3]);
        ctx.beginPath(); ctx.moveTo(probePx, bandTop - 4); ctx.lineTo(probePx, baseY); ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = '#fb7185';
        ctx.beginPath();
        ctx.moveTo(probePx, bandTop + bandH + 2);
        ctx.lineTo(probePx - 5, bandTop + bandH + 10);
        ctx.lineTo(probePx + 5, bandTop + bandH + 10);
        ctx.closePath(); ctx.fill();

        ctx.restore();
      }

      ygDrawBench();
    }

    function stepYoung(dt) {
      if (yg.wavePlaying) {
        yg.wavePhase += dt * 1.4;
        ygDrawBench();
      }
    }


    // =========================================================================
    // 6. ĐỊNH LUẬT ÔM CHO TOÀN MẠCH (LỚP 11 – BẢN PRO)
    // =========================================================================
    const ohm = {
      mode: 'series', E: 12, r: 1, R1: 4, R2: 6, R3: 6,
      Rn: 10, I: 1.09, Un: 10.91, Ur: 1.09, P: 11.9, Psrc: 13.1, Pr: 1.19, H: 90.9,
      I1: 1.09, I2: 1.09, I3: 0, U1: 4.36, U2: 6.55, U3: 0,
      switchClosed: true, shortCircuit: false, graphMode: 'power',
      phase: 0, switchBox: { x: 0, y: 0, w: 0, h: 0 }, clickInited: false,
      logs: []
    };

    function ohmInitCanvasClick() {
      if (ohm.clickInited) return;
      const cv = document.getElementById('cv-ohm');
      if (!cv) return;
      ohm.clickInited = true;
      cv.addEventListener('click', e => {
        const rect = cv.getBoundingClientRect();
        const mx = e.clientX - rect.left, my = e.clientY - rect.top;
        const b = ohm.switchBox;
        if (mx >= b.x - 16 && mx <= b.x + b.w + 16 && my >= b.y - 16 && my <= b.y + b.h + 16) {
          ohmToggleSwitch();
        }
      });
    }

    function ohmToggleSwitch() {
      ohm.switchClosed = !ohm.switchClosed;
      const btn = document.getElementById('ohm-btn-k');
      if (btn) {
        btn.textContent = ohm.switchClosed ? '⚡ Khóa K: ĐÓNG' : '🔓 Khóa K: MỞ';
        btn.className = ohm.switchClosed
          ? 'px-3 py-1.5 rounded-lg bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-950 font-bold'
          : 'px-3 py-1.5 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/50 font-bold';
      }
      ohmCalc();
      showToast(ohm.switchClosed ? 'Đã đóng khóa K: Mạch kín, dòng điện chạy qua mạch!' : 'Đã mở khóa K: Mạch hở (I = 0), Vôn kế chỉ đúng suất điện động E!', 'info');
    }

    function ohmSetMode(m) {
      ohm.mode = m;
      const map = { series: 'ohm-btn-ser', parallel: 'ohm-btn-par', mixed: 'ohm-btn-mix' };
      Object.entries(map).forEach(([k, id]) => {
        const b = document.getElementById(id);
        if (!b) return;
        b.className = k === m
          ? 'py-1.5 px-2 rounded-lg bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 font-bold transition'
          : 'py-1.5 px-2 rounded-lg bg-slate-800 text-slate-400 border border-slate-700 font-semibold transition';
      });
      document.getElementById('ohm-R3-wrap')?.classList.toggle('hidden', m !== 'mixed');
      ohmCalc();
    }

    function ohmSetGraphMode(mode) {
      ohm.graphMode = mode;
      ['power', 'ui'].forEach(m => {
        const b = document.getElementById('ohm-gm-' + m);
        if (!b) return;
        b.className = m === mode
          ? 'ohm-gm-btn px-2.5 py-1 rounded-lg bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 font-bold transition'
          : 'ohm-gm-btn px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 border border-slate-700 font-medium transition';
      });
      const leg = document.getElementById('ohm-graph-legend');
      if (leg) {
        leg.innerHTML = mode === 'power'
          ? '<span class="text-cyan-400">● Công suất P(R<sub>N</sub>)</span><span class="text-emerald-400">--- Hiệu suất H</span>'
          : '<span class="text-cyan-400">● Đường U<sub>N</sub> = E − r·I</span><span class="text-emerald-400">◆ Điểm đo thực hành</span>';
      }
      ohmDrawGraph();
    }

    function ohmPreset(key) {
      const sh = document.getElementById('ohm-short');
      if (key === 'normal') {
        document.getElementById('ohm-E').value = 12;
        document.getElementById('ohm-r').value = 1.0;
        document.getElementById('ohm-R1').value = 4;
        document.getElementById('ohm-R2').value = 6;
        if (sh) sh.checked = false;
        if (!ohm.switchClosed) ohmToggleSwitch();
        ohmSetMode('series');
        showToast('Mạch chuẩn: E = 12 V, r = 1 Ω, R₁ = 4 Ω nối tiếp R₂ = 6 Ω.', 'info');
      } else if (key === 'pmax') {
        document.getElementById('ohm-E').value = 12;
        document.getElementById('ohm-r').value = 3.0;
        document.getElementById('ohm-R1').value = 1.5;
        document.getElementById('ohm-R2').value = 1.5;
        if (sh) sh.checked = false;
        if (!ohm.switchClosed) ohmToggleSwitch();
        ohmSetMode('series');
        ohmSetGraphMode('power');
        showToast('Điều kiện công suất cực đại: R_N = r = 3.0 Ω ⇒ P_max = E²/(4r) = 12 W và H = 50%!', 'success');
      } else if (key === 'short') {
        document.getElementById('ohm-E').value = 12;
        document.getElementById('ohm-r').value = 0.6;
        if (sh) sh.checked = true;
        if (!ohm.switchClosed) ohmToggleSwitch();
        ohmSetGraphMode('ui');
        ohmCalc();
        showToast('⚠ ĐOẢN MẠCH: R_N = 0 ⇒ Dòng I_đm = E/r tăng rất lớn, U_N = 0, nguồn nóng mạnh!', 'error');
      } else if (key === 'oldbat') {
        document.getElementById('ohm-E').value = 12;
        document.getElementById('ohm-r').value = 5.0;
        document.getElementById('ohm-R1').value = 4;
        document.getElementById('ohm-R2').value = 4;
        if (sh) sh.checked = false;
        if (!ohm.switchClosed) ohmToggleSwitch();
        ohmSetMode('parallel');
        ohmSetGraphMode('ui');
        showToast('Pin cũ (r = 5 Ω lớn): Mở khóa K vẫn đo đủ 12 V, nhưng đóng tải áp sụt xuống chỉ còn 3.4 V!', 'info');
      }
    }

    function ohmRecordPoint() {
      const jitterI = ohm.I > 0 ? (Math.random() - 0.5) * 0.02 : 0;
      const jitterU = (Math.random() - 0.5) * 0.04;
      const Imeas = Math.max(0, ohm.I + jitterI);
      const Umeas = Math.max(0, Math.min(ohm.E + 0.05, ohm.Un + jitterU));
      ohm.logs.unshift({
        Rn: ohm.shortCircuit ? 0 : (ohm.switchClosed ? ohm.Rn : Infinity),
        I: Imeas, Un: Umeas, P: Imeas * Umeas, H: ohm.H
      });
      if (ohm.logs.length > 14) ohm.logs.pop();
      ohmRenderLogs();
      ohmDrawGraph();
      showToast(`Đã ghi điểm đo: I = ${Imeas.toFixed(2)} A, U_N = ${Umeas.toFixed(2)} V`, 'success');
    }

    function ohmClearLogs() {
      ohm.logs = [];
      ohmRenderLogs();
      ohmDrawGraph();
    }

    function ohmLinearFit() {
      if (ohm.logs.length < 2) return null;
      const n = ohm.logs.length;
      const sx = ohm.logs.reduce((s, p) => s + p.I, 0);
      const sy = ohm.logs.reduce((s, p) => s + p.Un, 0);
      const sxx = ohm.logs.reduce((s, p) => s + p.I * p.I, 0);
      const sxy = ohm.logs.reduce((s, p) => s + p.I * p.Un, 0);
      const denom = n * sxx - sx * sx;
      if (Math.abs(denom) < 1e-6) return null;
      const slope = (n * sxy - sx * sy) / denom;
      const intercept = (sy - slope * sx) / n;
      return { Emeas: intercept, rMeas: -slope };
    }

    function ohmRenderLogs() {
      const tb = document.getElementById('ohm-log-body');
      const fitEl = document.getElementById('ohm-fit-res');
      if (!tb) return;
      if (!ohm.logs.length) {
        tb.innerHTML = '<tr><td colspan="6" class="py-3 text-slate-500 font-sans">Thay đổi R₁, R₂ rồi nhấn "📏 Ghi (I, U)" nhiều lần để xác định E và r bằng đồ thị U(I)...</td></tr>';
        if (fitEl) fitEl.textContent = 'Ghi ≥ 2 điểm để tính E, r';
        return;
      }
      const fit = ohmLinearFit();
      if (fitEl) {
        fitEl.textContent = fit
          ? `Hồi quy: E = ${fit.Emeas.toFixed(2)} V • r = ${Math.max(0, fit.rMeas).toFixed(2)} Ω`
          : 'Cần thêm điểm có I khác nhau để hồi quy';
      }
      tb.innerHTML = ohm.logs.map((r, i) => `
        <tr>
          <td class="py-1 px-1.5 text-slate-400">#${ohm.logs.length - i}</td>
          <td class="py-1 px-1.5 text-cyan-300">${Number.isFinite(r.Rn) ? r.Rn.toFixed(2) : '∞ (Mở)'}</td>
          <td class="py-1 px-1.5 text-emerald-300">${r.I.toFixed(2)}</td>
          <td class="py-1 px-1.5 text-amber-300">${r.Un.toFixed(2)}</td>
          <td class="py-1 px-1.5 text-violet-300">${r.P.toFixed(1)}</td>
          <td class="py-1 px-1.5 text-rose-300">${r.H.toFixed(1)}%</td>
        </tr>
      `).join('');
    }

    function ohmExportCSV() {
      if (!ohm.logs.length) ohmRecordPoint();
      let csv = '\uFEFFLan,R_N (Ohm),I (A),U_N (V),Cong suat P (W),Hieu suat H (%)\n';
      ohm.logs.slice().reverse().forEach((r, i) => {
        csv += `${i + 1},${Number.isFinite(r.Rn) ? r.Rn.toFixed(2) : 'Inf'},${r.I.toFixed(3)},${r.Un.toFixed(3)},${r.P.toFixed(2)},${r.H.toFixed(1)}\n`;
      });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
      a.download = `VLab_DinhLuatOm_E${ohm.E}V.csv`;
      a.click();
      showToast('Đã xuất bảng thực hành Định luật Ôm (.csv)!', 'success');
    }

    function ohmCalc() {
      ohmInitCanvasClick();
      ohm.E = parseFloat(document.getElementById('ohm-E')?.value || 12);
      ohm.r = parseFloat(document.getElementById('ohm-r')?.value || 1);
      ohm.R1 = parseFloat(document.getElementById('ohm-R1')?.value || 4);
      ohm.R2 = parseFloat(document.getElementById('ohm-R2')?.value || 6);
      ohm.R3 = parseFloat(document.getElementById('ohm-R3')?.value || 6);
      ohm.shortCircuit = !!document.getElementById('ohm-short')?.checked;

      document.getElementById('ohm-E-val').textContent = ohm.E.toFixed(1);
      document.getElementById('ohm-r-val').textContent = ohm.r.toFixed(1);
      document.getElementById('ohm-R1-val').textContent = ohm.R1.toFixed(1);
      document.getElementById('ohm-R2-val').textContent = ohm.R2.toFixed(1);
      const r3v = document.getElementById('ohm-R3-val'); if (r3v) r3v.textContent = ohm.R3.toFixed(1);

      const R23 = (ohm.R2 * ohm.R3) / (ohm.R2 + ohm.R3);
      if (ohm.mode === 'series') ohm.Rn = ohm.R1 + ohm.R2;
      else if (ohm.mode === 'parallel') ohm.Rn = (ohm.R1 * ohm.R2) / (ohm.R1 + ohm.R2);
      else ohm.Rn = ohm.R1 + R23;

      const effRn = ohm.shortCircuit ? 0 : ohm.Rn;
      const rSafe = Math.max(0.05, ohm.r);
      const Idm = ohm.r > 0 ? ohm.E / ohm.r : Infinity;
      const Pmax = ohm.r > 0 ? (ohm.E * ohm.E) / (4 * ohm.r) : Infinity;

      if (!ohm.switchClosed) {
        ohm.I = 0; ohm.Un = ohm.E; ohm.Ur = 0; ohm.P = 0; ohm.Psrc = 0; ohm.Pr = 0; ohm.H = 100;
        ohm.I1 = 0; ohm.I2 = 0; ohm.I3 = 0; ohm.U1 = 0; ohm.U2 = 0; ohm.U3 = 0;
      } else if (ohm.shortCircuit) {
        ohm.I = ohm.E / rSafe;
        ohm.Un = 0; ohm.Ur = ohm.E; ohm.P = 0; ohm.Psrc = ohm.E * ohm.I; ohm.Pr = ohm.Psrc; ohm.H = 0;
        ohm.I1 = 0; ohm.I2 = 0; ohm.I3 = 0; ohm.U1 = 0; ohm.U2 = 0; ohm.U3 = 0;
      } else {
        ohm.I = ohm.E / (effRn + ohm.r);
        ohm.Un = ohm.I * effRn;
        ohm.Ur = ohm.I * ohm.r;
        ohm.P = ohm.I * ohm.Un;
        ohm.Psrc = ohm.E * ohm.I;
        ohm.Pr = ohm.I * ohm.Ur;
        ohm.H = (effRn / (effRn + ohm.r)) * 100;

        if (ohm.mode === 'series') {
          ohm.I1 = ohm.I; ohm.I2 = ohm.I; ohm.I3 = 0;
          ohm.U1 = ohm.I1 * ohm.R1; ohm.U2 = ohm.I2 * ohm.R2; ohm.U3 = 0;
        } else if (ohm.mode === 'parallel') {
          ohm.U1 = ohm.Un; ohm.U2 = ohm.Un; ohm.U3 = 0;
          ohm.I1 = ohm.Un / ohm.R1; ohm.I2 = ohm.Un / ohm.R2; ohm.I3 = 0;
        } else {
          ohm.I1 = ohm.I; ohm.U1 = ohm.I1 * ohm.R1;
          const u23 = ohm.Un - ohm.U1;
          ohm.U2 = u23; ohm.U3 = u23;
          ohm.I2 = u23 / ohm.R2; ohm.I3 = u23 / ohm.R3;
        }
      }

      // Cập nhật 5 KPI
      document.getElementById('ohm-Rn').textContent = ohm.shortCircuit ? '0.00 Ω' : ohm.Rn.toFixed(2) + ' Ω';
      document.getElementById('ohm-I').textContent = ohm.I.toFixed(2) + ' A';
      document.getElementById('ohm-Un').textContent = ohm.Un.toFixed(2) + ' V';
      document.getElementById('ohm-P').textContent = ohm.P.toFixed(1) + ' W';
      document.getElementById('ohm-H').textContent = ohm.switchClosed ? ohm.H.toFixed(1) + ' %' : '--';

      const setT = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
      setT('ohm-mode-sub', ohm.shortCircuit ? 'Đang nối tắt!' : (ohm.mode === 'series' ? 'Nối tiếp' : ohm.mode === 'parallel' ? 'Song song' : 'Hỗn hợp'));
      setT('ohm-Idm', Number.isFinite(Idm) ? `I_đm = ${Idm.toFixed(1)} A` : 'Nguồn lí tưởng');
      setT('ohm-Ur', `Sụt áp r: ${ohm.Ur.toFixed(2)} V`);
      setT('ohm-Pmax', Number.isFinite(Pmax) ? `Max: ${Pmax.toFixed(1)} W` : 'P_max → ∞');
      setT('ohm-Psrc', `P_ng = ${ohm.Psrc.toFixed(1)} W`);

      // Thanh trạng thái
      const stEl = document.getElementById('ohm-status-badge');
      if (stEl) {
        if (!ohm.switchClosed) {
          stEl.textContent = 'Mạch hở (Khóa K mở) • U_V = E';
          stEl.className = 'font-mono text-[11px] px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/35';
        } else if (ohm.shortCircuit) {
          stEl.textContent = '⚠ CẢNH BÁO ĐOẢN MẠCH (I = E / r)';
          stEl.className = 'font-mono text-[11px] px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/45 font-bold';
        } else if (ohm.r > 0 && Math.abs(effRn - ohm.r) / ohm.r < 0.06) {
          stEl.textContent = '★ Đạt công suất cực đại (R_N ≈ r • H ≈ 50%)';
          stEl.className = 'font-mono text-[11px] px-2 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-500/35 font-bold';
        } else {
          stEl.textContent = 'Mạch kín • Hoạt động ổn định';
          stEl.className = 'font-mono text-[11px] px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/35';
        }
      }

      // Thanh phân bố điện áp & tỉ lệ P/Pmax
      const unPct = ohm.E > 0 ? Math.min(100, (ohm.Un / ohm.E) * 100) : 0;
      const urPct = Math.max(0, 100 - unPct);
      const bUn = document.getElementById('ohm-bar-un'), bUr = document.getElementById('ohm-bar-ur');
      if (bUn) bUn.style.width = unPct + '%';
      if (bUr) bUr.style.width = urPct + '%';
      setT('ohm-vsplit-txt', `${ohm.Un.toFixed(1)}V + ${ohm.Ur.toFixed(1)}V = ${ohm.E.toFixed(1)}V`);

      const pRatio = Number.isFinite(Pmax) && Pmax > 0 ? Math.min(100, (ohm.P / Pmax) * 100) : 0;
      const bPm = document.getElementById('ohm-bar-pmax');
      if (bPm) bPm.style.width = pRatio + '%';
      setT('ohm-pratio-txt', Number.isFinite(Pmax) ? `${pRatio.toFixed(0)}% công suất cực đại` : 'r = 0 (không giới hạn)');

      // Bảng phân tích nhánh
      const bt = document.getElementById('ohm-branch-body');
      if (bt) {
        const rows = [
          { name: 'Điện trở R₁', R: ohm.R1, I: ohm.I1, U: ohm.U1, P: ohm.I1 * ohm.U1, col: 'text-cyan-300' },
          { name: 'Điện trở R₂', R: ohm.R2, I: ohm.I2, U: ohm.U2, P: ohm.I2 * ohm.U2, col: 'text-amber-300' }
        ];
        if (ohm.mode === 'mixed') {
          rows.push({ name: 'Điện trở R₃', R: ohm.R3, I: ohm.I3, U: ohm.U3, P: ohm.I3 * ohm.U3, col: 'text-violet-300' });
        }
        rows.push({ name: 'Nội trở nguồn r', R: ohm.r, I: ohm.I, U: ohm.Ur, P: ohm.Pr, col: 'text-rose-300' });
        bt.innerHTML = rows.map(r => `
          <tr>
            <td class="py-1 px-2 text-left font-sans font-semibold ${r.col}">${r.name}</td>
            <td class="py-1 px-2">${r.R.toFixed(1)}</td>
            <td class="py-1 px-2 text-emerald-300">${r.I.toFixed(2)}</td>
            <td class="py-1 px-2 text-amber-300">${r.U.toFixed(2)}</td>
            <td class="py-1 px-2 text-violet-300">${r.P.toFixed(2)}</td>
          </tr>
        `).join('');
      }

      ohmDrawGraph();
      updateAITutorContextUI();
    }

    function ohmDrawResistor(ctx, cx, cy, label, Rval, Ival, Uval, Pval, color) {
      const rw = 64, rh = 24;
      const heatOn = !!document.getElementById('ohm-heat')?.checked;
      const heat = heatOn ? Math.min(1, Pval / 18) : 0;

      ctx.save();
      if (heat > 0.05) {
        ctx.shadowColor = `rgba(239, 68, 68, ${0.2 + heat * 0.55})`;
        ctx.shadowBlur = 8 + heat * 16;
      }
      ctx.fillStyle = heat > 0.05 ? `rgba(254, 226, 226, ${0.45 + heat * 0.55})` : '#FFFFFF';
      ctx.strokeStyle = heat > 0.45 ? '#DC2626' : color;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.roundRect ? ctx.roundRect(cx - rw / 2, cy - rh / 2, rw, rh, 6) : ctx.rect(cx - rw / 2, cy - rh / 2, rw, rh);
      ctx.fill(); ctx.stroke();
      ctx.restore();

      ctx.fillStyle = '#0F172A'; ctx.font = 'bold 10px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
      ctx.fillText(`${label}=${Rval.toFixed(1)}Ω`, cx, cy + 3.5);

      ctx.fillStyle = '#475569'; ctx.font = '9px "JetBrains Mono", monospace';
      ctx.fillText(`${Uval.toFixed(1)}V • ${Ival.toFixed(2)}A • ${Pval.toFixed(1)}W`, cx, cy - rh / 2 - 5);
    }

    function ohmDrawDotsAlong(ctx, x1, y1, x2, y2, Ival, elecMode) {
      if (Ival < 0.02) return;
      const dist = Math.hypot(x2 - x1, y2 - y1);
      if (dist < 16) return;
      const step = 28;
      const speedScale = Math.min(4.5, Math.max(0.25, Ival));
      const dir = elecMode ? -1 : 1;
      const offset = (((ohm.phase * speedScale * dir) % step) + step) % step;
      const ux = (x2 - x1) / dist, uy = (y2 - y1) / dist;

      for (let d = offset; d < dist; d += step) {
        const px = x1 + ux * d, py = y1 + uy * d;
        ctx.fillStyle = elecMode ? '#2563EB' : '#EA580C';
        ctx.beginPath(); ctx.arc(px, py, elecMode ? 4 : 3.5, 0, Math.PI * 2); ctx.fill();
        if (elecMode) {
          ctx.fillStyle = '#FFFFFF'; ctx.font = 'bold 8px sans-serif'; ctx.textAlign = 'center';
          ctx.fillText('−', px, py + 2.5);
        }
      }
    }

    function stepOhm(dt) {
      if (ohm.switchClosed) {
        ohm.phase = (ohm.phase + dt * 42) % 10000;
      }
      const c = setupCanvas('cv-ohm');
      if (!c) return;
      const { ctx, w, h } = c;

      // Nền sáng bảng mạch phòng thí nghiệm
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#F5FAFF'); bg.addColorStop(1, '#FFFFFF');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = '#E6EFF9'; ctx.lineWidth = 1;
      ctx.beginPath();
      for (let gx = 24; gx < w; gx += 24) { ctx.moveTo(gx + 0.5, 0); ctx.lineTo(gx + 0.5, h); }
      for (let gy = 24; gy < h; gy += 24) { ctx.moveTo(0, gy + 0.5); ctx.lineTo(w, gy + 0.5); }
      ctx.stroke();

      const xL = Math.max(58, w * 0.14), xR = Math.min(w - 58, w * 0.86);
      const yTop = 74, yBot = h - 66;
      const midX = (xL + xR) / 2;
      const elecMode = !!document.getElementById('ohm-electron')?.checked;
      const wireCol = (ohm.shortCircuit && ohm.switchClosed) ? '#DC2626' : '#334155';

      // Khung dây mạch chính (trái, phải, đáy)
      ctx.strokeStyle = wireCol; ctx.lineWidth = 2.6;
      ctx.beginPath();
      // Cạnh trái (chừa khe cho Khóa K ở giữa)
      const kY1 = (yTop + yBot) / 2 + 10, kY2 = kY1 + 28;
      ohm.switchBox = { x: xL - 14, y: kY1 - 4, w: 28, h: 36 };
      ctx.moveTo(xL, yTop); ctx.lineTo(xL, kY1);
      ctx.moveTo(xL, kY2); ctx.lineTo(xL, yBot);
      // Cạnh đáy (chừa nguồn ở giữa)
      ctx.moveTo(xL, yBot); ctx.lineTo(midX - 58, yBot);
      ctx.moveTo(midX + 58, yBot); ctx.lineTo(xR, yBot);
      // Cạnh phải
      ctx.moveTo(xR, yTop); ctx.lineTo(xR, yBot);
      ctx.stroke();

      // Vẽ Khóa K tương tác trên cạnh trái
      ctx.fillStyle = '#0F172A';
      ctx.beginPath(); ctx.arc(xL, kY1, 3.8, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(xL, kY2, 3.8, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = ohm.switchClosed ? '#059669' : '#D97706'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(xL, kY2);
      if (ohm.switchClosed) ctx.lineTo(xL, kY1);
      else ctx.lineTo(xL - 18, kY1 + 4);
      ctx.stroke();
      ctx.fillStyle = ohm.switchClosed ? '#047857' : '#B45309';
      ctx.font = 'bold 10px "JetBrains Mono", monospace'; ctx.textAlign = 'right';
      ctx.fillText(ohm.switchClosed ? 'K (Đóng)' : 'K (Mở)', xL - 12, kY1 + 18);

      // Ampe kế (A) trên cạnh trái phía trên khóa K
      const ampY = yTop + (kY1 - yTop) * 0.45;
      ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#059669'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(xL, ampY, 17, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#047857'; ctx.font = 'bold 11px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
      ctx.fillText('A', xL, ampY + 4);
      ctx.font = 'bold 9px "JetBrains Mono", monospace'; ctx.textAlign = 'left';
      ctx.fillText(`${ohm.I.toFixed(2)}A`, xL + 21, ampY + 3);

      // Mạch ngoài ở phía trên theo từng chế độ
      if (ohm.mode === 'series') {
        ctx.strokeStyle = wireCol; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.moveTo(xL, yTop); ctx.lineTo(xR, yTop); ctx.stroke();
        if (ohm.switchClosed && !ohm.shortCircuit) ohmDrawDotsAlong(ctx, xL, yTop, xR, yTop, ohm.I, elecMode);
        ohmDrawResistor(ctx, xL + (xR - xL) * 0.32, yTop, 'R₁', ohm.R1, ohm.I1, ohm.U1, ohm.I1 * ohm.U1, '#2563EB');
        ohmDrawResistor(ctx, xL + (xR - xL) * 0.68, yTop, 'R₂', ohm.R2, ohm.I2, ohm.U2, ohm.I2 * ohm.U2, '#D97706');
      } else if (ohm.mode === 'parallel') {
        const bx1 = xL + (xR - xL) * 0.22, bx2 = xL + (xR - xL) * 0.78;
        const py1 = yTop - 30, py2 = yTop + 34;
        ctx.strokeStyle = wireCol; ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(xL, yTop); ctx.lineTo(bx1, yTop);
        ctx.moveTo(bx2, yTop); ctx.lineTo(xR, yTop);
        ctx.rect(bx1, py1, bx2 - bx1, py2 - py1);
        ctx.stroke();
        if (ohm.switchClosed && !ohm.shortCircuit) {
          ohmDrawDotsAlong(ctx, xL, yTop, bx1, yTop, ohm.I, elecMode);
          ohmDrawDotsAlong(ctx, bx2, yTop, xR, yTop, ohm.I, elecMode);
          ohmDrawDotsAlong(ctx, bx1, py1, bx2, py1, ohm.I1, elecMode);
          ohmDrawDotsAlong(ctx, bx1, py2, bx2, py2, ohm.I2, elecMode);
        }
        ohmDrawResistor(ctx, midX, py1, 'R₁', ohm.R1, ohm.I1, ohm.U1, ohm.I1 * ohm.U1, '#2563EB');
        ohmDrawResistor(ctx, midX, py2, 'R₂', ohm.R2, ohm.I2, ohm.U2, ohm.I2 * ohm.U2, '#D97706');
      } else {
        // Hỗn hợp: R1 nt (R2 // R3)
        const bx1 = midX + 6, bx2 = xR - 22;
        const py1 = yTop - 30, py2 = yTop + 34;
        ctx.strokeStyle = wireCol; ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(xL, yTop); ctx.lineTo(bx1, yTop);
        ctx.moveTo(bx2, yTop); ctx.lineTo(xR, yTop);
        ctx.rect(bx1, py1, bx2 - bx1, py2 - py1);
        ctx.stroke();
        if (ohm.switchClosed && !ohm.shortCircuit) {
          ohmDrawDotsAlong(ctx, xL, yTop, bx1, yTop, ohm.I1, elecMode);
          ohmDrawDotsAlong(ctx, bx1, py1, bx2, py1, ohm.I2, elecMode);
          ohmDrawDotsAlong(ctx, bx1, py2, bx2, py2, ohm.I3, elecMode);
        }
        ohmDrawResistor(ctx, (xL + bx1) / 2, yTop, 'R₁', ohm.R1, ohm.I1, ohm.U1, ohm.I1 * ohm.U1, '#2563EB');
        ohmDrawResistor(ctx, (bx1 + bx2) / 2, py1, 'R₂', ohm.R2, ohm.I2, ohm.U2, ohm.I2 * ohm.U2, '#D97706');
        ohmDrawResistor(ctx, (bx1 + bx2) / 2, py2, 'R₃', ohm.R3, ohm.I3, ohm.U3, ohm.I3 * ohm.U3, '#7C3AED');
      }

      // Dây nối tắt khi Đoản mạch
      if (ohm.shortCircuit) {
        const sy = yTop + 62;
        ctx.strokeStyle = '#DC2626'; ctx.lineWidth = 3.2; ctx.setLineDash([6, 4]);
        ctx.beginPath(); ctx.moveTo(xL, sy); ctx.lineTo(xR, sy); ctx.stroke();
        ctx.setLineDash([]);
        if (ohm.switchClosed) {
          ohmDrawDotsAlong(ctx, xL, sy, xR, sy, Math.min(4.5, ohm.I), elecMode);
          const pulse = 0.5 + 0.5 * Math.sin(ohm.phase * 0.25);
          ctx.fillStyle = `rgba(220, 38, 38, ${0.14 + pulse * 0.16})`;
          ctx.fillRect(midX - 88, sy - 12, 176, 22);
          ctx.fillStyle = '#B91C1C'; ctx.font = 'bold 10px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
          ctx.fillText('⚠ DÂY NỐI TẮT (ĐOẢN MẠCH)', midX, sy + 3);
        }
      }

      // Dòng hạt chuyển động trên các cạnh mạch chính (Thuận chiều kim đồng hồ cho I, ngược cho e-)
      if (ohm.switchClosed) {
        const topStopY = ohm.shortCircuit ? yTop + 62 : yTop;
        ohmDrawDotsAlong(ctx, xL, yBot, xL, topStopY, ohm.I, elecMode);
        ohmDrawDotsAlong(ctx, xR, topStopY, xR, yBot, ohm.I, elecMode);
        ohmDrawDotsAlong(ctx, xR, yBot, midX + 58, yBot, ohm.I, elecMode);
        ohmDrawDotsAlong(ctx, midX - 58, yBot, xL, yBot, ohm.I, elecMode);
      }

      // Khung nguồn điện (E, r) ở đáy mạch (+ bên trái, - bên phải)
      const heatSrc = (document.getElementById('ohm-heat')?.checked && ohm.switchClosed) ? Math.min(1, ohm.Pr / 25) : 0;
      ctx.fillStyle = heatSrc > 0.2 ? `rgba(254, 226, 226, ${0.5 + heatSrc * 0.45})` : '#ECFDF5';
      ctx.strokeStyle = heatSrc > 0.45 ? '#DC2626' : '#059669';
      ctx.lineWidth = 1.6; ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.roundRect ? ctx.roundRect(midX - 58, yBot - 24, 116, 48, 8) : ctx.rect(midX - 58, yBot - 24, 116, 48);
      ctx.fill(); ctx.stroke(); ctx.setLineDash([]);

      // Ký hiệu Pin (+ dài đỏ bên trái, - ngắn xanh bên phải) + nội trở r
      ctx.strokeStyle = '#DC2626'; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.moveTo(midX - 34, yBot - 14); ctx.lineTo(midX - 34, yBot + 14); ctx.stroke();
      ctx.strokeStyle = '#2563EB'; ctx.lineWidth = 4.5;
      ctx.beginPath(); ctx.moveTo(midX - 22, yBot - 7); ctx.lineTo(midX - 22, yBot + 7); ctx.stroke();
      ctx.strokeStyle = '#334155'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(midX - 58, yBot); ctx.lineTo(midX - 34, yBot); ctx.moveTo(midX - 22, yBot); ctx.lineTo(midX - 4, yBot); ctx.moveTo(midX + 36, yBot); ctx.lineTo(midX + 58, yBot); ctx.stroke();
      ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#E11D48'; ctx.lineWidth = 1.8;
      ctx.fillRect(midX - 4, yBot - 8, 40, 16); ctx.strokeRect(midX - 4, yBot - 8, 40, 16);
      ctx.fillStyle = '#BE123C'; ctx.font = 'bold 9px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
      ctx.fillText(`r=${ohm.r.toFixed(1)}`, midX + 16, yBot + 3);
      ctx.fillStyle = '#DC2626'; ctx.font = 'bold 11px sans-serif'; ctx.fillText('+', midX - 44, yBot - 8);
      ctx.fillStyle = '#2563EB'; ctx.fillText('−', midX - 13, yBot - 8);
      ctx.fillStyle = '#047857'; ctx.font = 'bold 10px "JetBrains Mono", monospace';
      ctx.fillText(`E = ${ohm.E.toFixed(1)} V`, midX, yBot + 36);

      // Vôn kế (V) mắc song song 2 cực nguồn điện
      const vy = yBot - 52;
      ctx.strokeStyle = '#D97706'; ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(midX - 74, yBot); ctx.lineTo(midX - 74, vy); ctx.lineTo(midX - 18, vy);
      ctx.moveTo(midX + 18, vy); ctx.lineTo(midX + 74, vy); ctx.lineTo(midX + 74, yBot);
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#D97706'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(midX, vy, 16, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#B45309'; ctx.font = 'bold 11px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
      ctx.fillText('V', midX, vy + 4);
      ctx.font = 'bold 10px "JetBrains Mono", monospace';
      ctx.fillText(`U = ${ohm.Un.toFixed(2)} V`, midX, vy - 20);

      // Nhãn chú thích chiều dòng ở góc trên phải
      ctx.fillStyle = elecMode ? '#1D4ED8' : '#C2410C';
      ctx.font = 'bold 10px "JetBrains Mono", monospace'; ctx.textAlign = 'right';
      ctx.fillText(elecMode ? '● Chiều dịch chuyển electron e⁻ (− → +)' : '● Chiều dòng quy ước I (+ → −)', w - 12, 18);

      ctx.restore();
    }

    function ohmDrawGraph() {
      const c = setupCanvas('cv-ohm-graph');
      if (!c) return;
      const { ctx, w, h } = c;
      ctx.fillStyle = '#FAFDFE'; ctx.fillRect(0, 0, w, h);

      const padL = 42, padR = 34, padT = 14, padB = 24;
      const pw = Math.max(10, w - padL - padR), ph = Math.max(10, h - padT - padB);

      ctx.strokeStyle = '#E6EFF9'; ctx.lineWidth = 1;
      for (let i = 0; i <= 4; i++) {
        const gy = padT + (i / 4) * ph;
        ctx.beginPath(); ctx.moveTo(padL, gy); ctx.lineTo(padL + pw, gy); ctx.stroke();
      }
      ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(padL, padT); ctx.lineTo(padL, padT + ph); ctx.lineTo(padL + pw, padT + ph); ctx.stroke();
      ctx.font = '9px "JetBrains Mono", monospace';

      if (ohm.graphMode === 'power') {
        const rEff = Math.max(0.2, ohm.r);
        const maxR = Math.max(20, ohm.Rn * 1.25, rEff * 5);
        const Pmax = (ohm.E * ohm.E) / (4 * rEff);
        const maxP = Math.max(5, Pmax * 1.15);
        const toX = rv => padL + Math.min(1, Math.max(0, rv / maxR)) * pw;
        const toYp = pv => padT + ph - Math.min(1, Math.max(0, pv / maxP)) * ph;
        const toYh = hv => padT + ph - Math.min(1, Math.max(0, hv / 100)) * ph;

        ctx.fillStyle = '#2563EB'; ctx.textAlign = 'right';
        ctx.fillText(maxP.toFixed(0) + 'W', padL - 4, padT + 7);
        ctx.fillText((maxP / 2).toFixed(0) + 'W', padL - 4, padT + ph / 2 + 3);
        ctx.fillText('0W', padL - 4, padT + ph + 2);

        ctx.fillStyle = '#059669'; ctx.textAlign = 'left';
        ctx.fillText('100%', padL + pw + 4, padT + 7);
        ctx.fillText('50%', padL + pw + 4, padT + ph / 2 + 3);

        ctx.fillStyle = '#64748B'; ctx.textAlign = 'center';
        ctx.fillText('0 Ω', padL, h - 6);
        ctx.fillText(`R_N (${maxR.toFixed(0)} Ω)`, padL + pw - 22, h - 6);

        // Đường cong hiệu suất H(R_N) nét đứt
        ctx.strokeStyle = '#059669'; ctx.lineWidth = 1.6; ctx.setLineDash([4, 3]); ctx.beginPath();
        for (let i = 0; i <= 80; i++) {
          const rv = (i / 80) * maxR;
          const hv = (rv / (rv + rEff)) * 100;
          i ? ctx.lineTo(toX(rv), toYh(hv)) : ctx.moveTo(toX(rv), toYh(hv));
        }
        ctx.stroke(); ctx.setLineDash([]);

        // Đường cong công suất P(R_N)
        ctx.strokeStyle = '#2563EB'; ctx.lineWidth = 2.3; ctx.beginPath();
        for (let i = 0; i <= 80; i++) {
          const rv = (i / 80) * maxR;
          const pv = (ohm.E * ohm.E * rv) / Math.pow(rv + rEff, 2);
          i ? ctx.lineTo(toX(rv), toYp(pv)) : ctx.moveTo(toX(rv), toYp(pv));
        }
        ctx.stroke();

        // Đường gióng R_N = r (đỉnh P_max)
        if (ohm.r > 0) {
          const rx = toX(ohm.r);
          ctx.strokeStyle = '#F59E0B'; ctx.lineWidth = 1.3; ctx.setLineDash([3, 3]);
          ctx.beginPath(); ctx.moveTo(rx, toYp(Pmax)); ctx.lineTo(rx, padT + ph); ctx.stroke();
          ctx.setLineDash([]);
          ctx.fillStyle = '#B45309'; ctx.textAlign = 'left';
          ctx.fillText(`R_N=r (${Pmax.toFixed(1)}W)`, Math.min(padL + pw - 80, rx + 4), toYp(Pmax) - 3);
        }

        // Điểm hoạt động hiện tại
        if (ohm.switchClosed) {
          const curR = ohm.shortCircuit ? 0 : ohm.Rn;
          const cx = toX(curR), cy = toYp(ohm.P);
          ctx.fillStyle = '#E11D48'; ctx.beginPath(); ctx.arc(cx, cy, 4.5, 0, Math.PI * 2); ctx.fill();
        }
      } else {
        // Đặc tuyến Vôn – Ampe U_N(I) = E - r·I
        const maxI = Math.max(4, ohm.r > 0 ? (ohm.E / ohm.r) * 1.12 : ohm.I * 1.4, ...ohm.logs.map(p => p.I * 1.15));
        const maxU = Math.max(12, ohm.E * 1.12);
        const toX = iv => padL + Math.min(1, Math.max(0, iv / maxI)) * pw;
        const toY = uv => padT + ph - Math.min(1, Math.max(0, uv / maxU)) * ph;

        ctx.fillStyle = '#64748B'; ctx.textAlign = 'right';
        ctx.fillText(maxU.toFixed(0) + 'V', padL - 4, padT + 7);
        ctx.fillText((maxU / 2).toFixed(0) + 'V', padL - 4, padT + ph / 2 + 3);
        ctx.fillText('0V', padL - 4, padT + ph + 2);
        ctx.textAlign = 'center';
        ctx.fillText('0 A', padL, h - 6);
        ctx.fillText(`I (${maxI.toFixed(1)} A)`, padL + pw - 16, h - 6);

        // Đường thẳng lý thuyết U_N = E - r·I
        const iEnd = ohm.r > 0 ? ohm.E / ohm.r : maxI;
        ctx.strokeStyle = '#2563EB'; ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(toX(0), toY(ohm.E));
        ctx.lineTo(toX(Math.min(maxI, iEnd)), toY(Math.max(0, ohm.E - ohm.r * Math.min(maxI, iEnd))));
        ctx.stroke();

        ctx.fillStyle = '#1D4ED8'; ctx.textAlign = 'left';
        ctx.fillText(`E=${ohm.E.toFixed(1)}V`, padL + 4, toY(ohm.E) - 4);
        if (ohm.r > 0 && iEnd <= maxI) {
          ctx.fillStyle = '#BE123C'; ctx.textAlign = 'center';
          ctx.fillText(`I_đm=${iEnd.toFixed(1)}A`, toX(iEnd), padT + ph - 5);
        }

        // Các điểm đo thực hành
        ohm.logs.forEach(p => {
          const px = toX(p.I), py = toY(p.Un);
          ctx.fillStyle = '#059669';
          ctx.beginPath(); ctx.moveTo(px, py - 4); ctx.lineTo(px + 4, py); ctx.lineTo(px, py + 4); ctx.lineTo(px - 4, py); ctx.closePath(); ctx.fill();
        });

        // Điểm hoạt động hiện tại
        ctx.fillStyle = '#E11D48';
        ctx.beginPath(); ctx.arc(toX(ohm.I), toY(ohm.Un), 4.5, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

