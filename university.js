    // =========================================================================
    // 10. DAO ĐỘNG TẮT DẦN & CỘNG HƯỞNG CƯỠNG BỨC (ĐẠI HỌC – BẢN PRO)
    // =========================================================================
    const res = {
      mode: 'forced', leftGraph: 'xt', rightGraph: 'aw',
      w0: 3.0, w: 3.0, b: 0.40, F0: 3.0, m: 1.0,
      x: 0, v: 0, x0Free: 2.2, t: 0,
      playing: true, sweeping: false, dragging: false, dragInited: false,
      hist: [], logs: [], sweepAcc: 0,
      stageGeom: { eqY: 200, pxPerM: 42 }
    };

    function resSteadyAmp(w, w0, b, F0) {
      const denom = Math.sqrt(Math.pow(w0 * w0 - w * w, 2) + Math.pow(b * w, 2));
      return F0 / Math.max(1e-4, denom);
    }

    function resPhaseDeg(w, w0, b) {
      return (Math.atan2(b * w, w0 * w0 - w * w) * 180) / Math.PI;
    }

    function resToggle() {
      res.playing = !res.playing;
      document.getElementById('res-btn-play').textContent = res.playing ? '⏸ Tạm dừng' : '▶ Tiếp tục';
    }

    function resToggleSweep() {
      if (res.mode !== 'forced') resSetMode('forced');
      res.sweeping = !res.sweeping;
      const b = document.getElementById('res-btn-sweep');
      if (b) b.textContent = res.sweeping ? '⏹ Dừng quét' : '🔍 Quét ω';
      if (res.sweeping) {
        document.getElementById('res-w').value = 0.6;
        res.sweepAcc = 0;
        resUpdate();
        if (!res.playing) resToggle();
        showToast('Đang quét tự động tần số ngoại lực ω từ 0.6 → 7.0 rad/s qua đỉnh cộng hưởng!', 'info');
      }
    }

    function resSetMode(m) {
      res.mode = m;
      if (m === 'free') {
        res.sweeping = false;
        const sb = document.getElementById('res-btn-sweep'); if (sb) sb.textContent = '🔍 Quét ω';
      }
      ['forced', 'free'].forEach(k => {
        const b = document.getElementById('res-m-' + k);
        if (!b) return;
        b.className = k === m
          ? 'res-m-btn py-1.5 px-2 rounded-lg bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 font-bold transition'
          : 'res-m-btn py-1.5 px-2 rounded-lg bg-slate-800 text-slate-300 border border-slate-700 font-semibold transition';
      });
      const wEl = document.getElementById('res-w'), fEl = document.getElementById('res-f0');
      if (wEl) wEl.disabled = (m === 'free');
      if (fEl) fEl.disabled = (m === 'free');
      document.getElementById('res-w-wrap')?.classList.toggle('opacity-45', m === 'free');
      document.getElementById('res-f0-wrap')?.classList.toggle('opacity-45', m === 'free');
      resReset();
    }

    function resSetLeftGraph(mode) {
      res.leftGraph = mode;
      ['xt', 'phase'].forEach(m => {
        const b = document.getElementById('res-lg-' + m);
        if (!b) return;
        b.className = m === mode
          ? 'px-2 py-0.5 rounded-md bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 font-bold'
          : 'px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 border border-slate-700 font-medium';
      });
      resDrawLeftGraph();
    }

    function resSetRightGraph(mode) {
      res.rightGraph = mode;
      ['aw', 'phi'].forEach(m => {
        const b = document.getElementById('res-rg-' + m);
        if (!b) return;
        b.className = m === mode
          ? 'px-2 py-0.5 rounded-md bg-rose-500/20 text-rose-300 border border-rose-500/50 font-bold'
          : 'px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 border border-slate-700 font-medium';
      });
      resDrawRightGraph();
    }

    function resPreset(key) {
      if (key === 'sharp') {
        document.getElementById('res-w0').value = 3.2;
        document.getElementById('res-w').value = 3.2;
        document.getElementById('res-b').value = 0.25;
        document.getElementById('res-f0').value = 2.5;
        resSetMode('forced');
        showToast('Cộng hưởng sắc nét (Q = 12.8): Biên độ tăng vọt và dao động trễ pha đúng 90° so với ngoại lực!', 'success');
      } else if (key === 'beat') {
        document.getElementById('res-w0').value = 3.6;
        document.getElementById('res-w').value = 3.1;
        document.getElementById('res-b').value = 0.10;
        document.getElementById('res-f0').value = 3.0;
        resSetMode('forced');
        showToast('Hiện tượng Phách chuyển tiếp (ω ≈ ω₀, b rất nhỏ): Quan sát biên độ phồng–xẹp theo chu kì phách trên đồ thị x(t)!', 'info');
      } else if (key === 'critical') {
        document.getElementById('res-w0').value = 3.0;
        document.getElementById('res-b').value = 6.0;
        resSetMode('free');
        showToast('Tắt dần tới hạn (ζ = 1, b = 2mω₀ = 6.0): Vật hồi về VTCB nhanh nhất mà không dao động quá đà (giảm xóc ô tô)!', 'success');
      } else if (key === 'over') {
        document.getElementById('res-w0').value = 2.5;
        document.getElementById('res-b').value = 7.5;
        resSetMode('free');
        showToast('Tắt dần quá mức (ζ = 1.5 > 1): Lực cản dầu quá lớn khiến vật trôi chậm chạp về VTCB!', 'info');
      }
    }

    function resInitDrag() {
      if (res.dragInited) return;
      const cv = document.getElementById('cv-res');
      if (!cv) return;
      res.dragInited = true;

      const setXFromY = (clientY) => {
        const rect = cv.getBoundingClientRect();
        const my = clientY - rect.top;
        const { eqY, pxPerM } = res.stageGeom;
        res.x = Math.max(-3.0, Math.min(3.0, (my - eqY) / Math.max(20, pxPerM)));
        res.v = 0;
        res.x0Free = Math.abs(res.x) > 0.2 ? res.x : 2.0;
        if (res.mode === 'free') {
          res.t = 0;
          res.hist = [{ t: 0, x: res.x, v: 0, f: 0 }];
        }
      };

      cv.addEventListener('mousedown', e => { res.dragging = true; setXFromY(e.clientY); });
      window.addEventListener('mousemove', e => { if (res.dragging) setXFromY(e.clientY); });
      window.addEventListener('mouseup', () => {
        if (res.dragging) { res.dragging = false; if (!res.playing) resToggle(); }
      });
      cv.addEventListener('touchstart', e => {
        if (e.touches[0]) { if (e.cancelable) e.preventDefault(); res.dragging = true; setXFromY(e.touches[0].clientY); }
      }, { passive: false });
      window.addEventListener('touchmove', e => {
        if (res.dragging && e.touches[0]) { if (e.cancelable) e.preventDefault(); setXFromY(e.touches[0].clientY); }
      }, { passive: false });
      const endResTouch = () => {
        if (res.dragging) { res.dragging = false; if (!res.playing) resToggle(); }
      };
      window.addEventListener('touchend', endResTouch);
      window.addEventListener('touchcancel', endResTouch);
    }

    function resRecordPoint() {
      const A = resSteadyAmp(res.w, res.w0, res.b, res.F0);
      const phi = resPhaseDeg(res.w, res.w0, res.b);
      const Pavg = 0.5 * res.F0 * res.w * A * Math.sin(phi * Math.PI / 180);
      res.logs.unshift({ w: res.w, ratio: res.w / res.w0, A, phi, Pavg, b: res.b, w0: res.w0 });
      if (res.logs.length > 16) res.logs.pop();
      resRenderLogs();
      resDrawRightGraph();
      showToast(`Đã ghi điểm cộng hưởng: ω = ${res.w.toFixed(2)} rad/s ⇒ A = ${A.toFixed(2)} m, φ = ${phi.toFixed(1)}°`, 'success');
    }

    function resClearLogs() {
      res.logs = [];
      resRenderLogs();
      resDrawRightGraph();
    }

    function resRenderLogs() {
      const tb = document.getElementById('res-log-body');
      if (!tb) return;
      if (!res.logs.length) {
        tb.innerHTML = '<tr><td colspan="6" class="py-3 text-slate-500 font-sans">Thay đổi ω (hoặc bấm "🔍 Quét ω") rồi nhấn "📏 Ghi (ω, A)" để lập bảng thực hành cộng hưởng...</td></tr>';
        return;
      }
      tb.innerHTML = res.logs.map((r, i) => `
        <tr>
          <td class="py-1 px-1.5 text-slate-400">#${res.logs.length - i}</td>
          <td class="py-1 px-1.5 text-rose-300 font-bold">${r.w.toFixed(2)}</td>
          <td class="py-1 px-1.5 text-amber-300">${r.ratio.toFixed(2)}</td>
          <td class="py-1 px-1.5 text-cyan-300 font-bold">${r.A.toFixed(2)}</td>
          <td class="py-1 px-1.5 text-violet-300">${r.phi.toFixed(1)}°</td>
          <td class="py-1 px-1.5 text-emerald-300">${r.Pavg.toFixed(2)}</td>
        </tr>
      `).join('');
    }

    function resExportCSV() {
      if (!res.logs.length) resRecordPoint();
      let csv = '\uFEFFLan,omega (rad/s),omega0 (rad/s),Ti so w/w0,He so can b,Bien do A (m),Tre pha phi (deg),Cong suat trung binh P (W)\n';
      res.logs.slice().reverse().forEach((r, i) => {
        csv += `${i + 1},${r.w.toFixed(3)},${r.w0.toFixed(2)},${r.ratio.toFixed(3)},${r.b.toFixed(2)},${r.A.toFixed(4)},${r.phi.toFixed(2)},${r.Pavg.toFixed(3)}\n`;
      });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
      a.download = `VLab_CongHuong_w0_${res.w0}.csv`;
      a.click();
      showToast('Đã xuất bảng thực hành Cộng hưởng (.csv)!', 'success');
    }

    function resUpdate() {
      resInitDrag();
      res.w0 = parseFloat(document.getElementById('res-w0')?.value || 3.0);
      res.w = parseFloat(document.getElementById('res-w')?.value || 3.0);
      res.b = parseFloat(document.getElementById('res-b')?.value || 0.40);
      res.F0 = parseFloat(document.getElementById('res-f0')?.value || 3.0);

      const setT = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
      setT('res-w0-val', res.w0.toFixed(1));
      setT('res-w-val', res.w.toFixed(2));
      setT('res-b-val', res.b.toFixed(2));
      setT('res-f0-val', res.F0.toFixed(1));

      const gamma = res.b / (2 * res.m);
      const zeta = gamma / res.w0;
      const Q = res.w0 / Math.max(1e-4, 2 * gamma);
      const A = res.mode === 'forced' ? resSteadyAmp(res.w, res.w0, res.b, res.F0) : Math.abs(res.x0Free);
      const phi = resPhaseDeg(res.w, res.w0, res.b);
      const Pavg = res.mode === 'forced' ? 0.5 * res.F0 * res.w * A * Math.sin(phi * Math.PI / 180) : 0;
      const wrSq = res.w0 * res.w0 - 2 * gamma * gamma;
      const wr = wrSq > 0 ? Math.sqrt(wrSq) : 0;

      setT('res-A', res.mode === 'forced' ? A.toFixed(2) + ' m' : `x₀ = ${Math.abs(res.x0Free).toFixed(1)} m`);
      setT('res-Q', `Q = ${Q.toFixed(1)} • ζ = ${zeta.toFixed(2)}`);
      setT('res-ratio', res.mode === 'forced' ? (res.w / res.w0).toFixed(2) : `γ = ${gamma.toFixed(2)}`);
      setT('res-wr', res.mode === 'forced'
        ? (wr > 0 ? `ω_r = ${wr.toFixed(2)} rad/s` : 'Không có đỉnh (ζ≥0.71)')
        : (zeta < 1 ? `ω′ = ${Math.sqrt(Math.max(0, res.w0 * res.w0 - gamma * gamma)).toFixed(2)}` : 'Không dao động'));
      setT('res-phi', res.mode === 'forced' ? phi.toFixed(1) + '°' : (zeta < 0.98 ? 'Tắt chậm' : zeta <= 1.03 ? 'Tới hạn' : 'Quá cản'));
      setT('res-pow', res.mode === 'forced' ? `P̄ = ${Pavg.toFixed(2)} W` : `ζ = ${zeta.toFixed(2)}`);

      const badge = document.getElementById('res-regime-badge');
      if (badge) {
        if (res.mode === 'free') {
          if (zeta < 0.97) {
            badge.textContent = `Tắt dần chậm (ζ = ${zeta.toFixed(2)} < 1)`;
            badge.className = 'font-mono text-[11px] px-2 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-500/35';
          } else if (zeta <= 1.04) {
            badge.textContent = `★ Tắt dần Tới hạn (ζ ≈ 1.00)`;
            badge.className = 'font-mono text-[11px] px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/35 font-bold';
          } else {
            badge.textContent = `Tắt dần Quá cản (ζ = ${zeta.toFixed(2)} > 1)`;
            badge.className = 'font-mono text-[11px] px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/35';
          }
        } else {
          if (Math.abs(res.w - res.w0) / res.w0 < 0.06 && zeta < 0.7) {
            badge.textContent = `★ CỘNG HƯỞNG (ω ≈ ω₀ • φ ≈ ${phi.toFixed(0)}°)`;
            badge.className = 'font-mono text-[11px] px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/45 font-bold';
          } else if (res.w < res.w0) {
            badge.textContent = `Dưới cộng hưởng (ω < ω₀ • φ = ${phi.toFixed(0)}°)`;
            badge.className = 'font-mono text-[11px] px-2 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-500/35';
          } else {
            badge.textContent = `Trên cộng hưởng (ω > ω₀ • φ = ${phi.toFixed(0)}°)`;
            badge.className = 'font-mono text-[11px] px-2 py-0.5 rounded-full bg-violet-500/15 text-violet-300 border border-violet-500/35';
          }
        }
      }

      resDrawRightGraph();
      updateAITutorContextUI();
    }

    function resReset() {
      res.x = res.mode === 'free' ? 2.4 : 0;
      res.x0Free = 2.4;
      res.v = 0; res.t = 0;
      res.hist = [{ t: 0, x: res.x, v: 0, f: res.mode === 'forced' ? res.F0 : 0 }];
      resUpdate();
    }

    function resRK4Step(x, v, t, dt) {
      const Fdrive = (tt) => res.mode === 'forced' ? res.F0 * Math.cos(res.w * tt) : 0;
      const acc = (xx, vv, tt) => (Fdrive(tt) - res.b * vv - res.w0 * res.w0 * res.m * xx) / res.m;
      const k1x = v, k1v = acc(x, v, t);
      const k2x = v + 0.5 * dt * k1v, k2v = acc(x + 0.5 * dt * k1x, v + 0.5 * dt * k1v, t + 0.5 * dt);
      const k3x = v + 0.5 * dt * k2v, k3v = acc(x + 0.5 * dt * k2x, v + 0.5 * dt * k2v, t + 0.5 * dt);
      const k4x = v + dt * k3v, k4v = acc(x + dt * k3x, v + dt * k3v, t + dt);
      return {
        x: x + (dt / 6) * (k1x + 2 * k2x + 2 * k3x + k4x),
        v: v + (dt / 6) * (k1v + 2 * k2v + 2 * k3v + k4v)
      };
    }

    function resDrawArrow(ctx, x1, y1, x2, y2, color, label) {
      const dy = y2 - y1;
      if (Math.abs(dy) < 6) return;
      ctx.save();
      ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = 2.3; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      const s = dy > 0 ? 1 : -1;
      ctx.beginPath();
      ctx.moveTo(x2, y2); ctx.lineTo(x2 - 4.5, y2 - s * 7.5); ctx.lineTo(x2 + 4.5, y2 - s * 7.5);
      ctx.closePath(); ctx.fill();
      if (label) {
        ctx.font = 'bold 9px "JetBrains Mono", monospace';
        ctx.textAlign = 'left';
        ctx.fillText(label, x2 + 6, y2 + 3);
      }
      ctx.restore();
    }

    function stepResonance(dt) {
      const scale = document.getElementById('res-slow')?.checked ? 0.5 : 1.0;
      const effDt = dt * scale;

      if (res.sweeping && res.playing && res.mode === 'forced') {
        const wSl = document.getElementById('res-w');
        let nextW = res.w + dt * 0.42;
        if (nextW >= 7.0) {
          nextW = 7.0; res.sweeping = false;
          const sb = document.getElementById('res-btn-sweep'); if (sb) sb.textContent = '🔍 Quét ω';
          showToast('Đã quét xong toàn bộ dải tần số ω!', 'success');
        }
        if (wSl) wSl.value = nextW.toFixed(2);
        res.sweepAcc += dt;
        resUpdate();
        if (res.sweepAcc >= 0.75) {
          res.sweepAcc = 0;
          const A = resSteadyAmp(res.w, res.w0, res.b, res.F0);
          const phi = resPhaseDeg(res.w, res.w0, res.b);
          const Pavg = 0.5 * res.F0 * res.w * A * Math.sin(phi * Math.PI / 180);
          res.logs.unshift({ w: res.w, ratio: res.w / res.w0, A, phi, Pavg, b: res.b, w0: res.w0 });
          if (res.logs.length > 16) res.logs.pop();
          resRenderLogs();
        }
      }

      if (res.playing && !res.dragging) {
        const sub = 8, hdt = effDt / sub;
        for (let i = 0; i < sub; i++) {
          const nxt = resRK4Step(res.x, res.v, res.t, hdt);
          res.x = nxt.x; res.v = nxt.v; res.t += hdt;
        }
        const fNow = res.mode === 'forced' ? res.F0 * Math.cos(res.w * res.t) : 0;
        res.hist.push({ t: res.t, x: res.x, v: res.v, f: fNow });
        if (res.hist.length > 260) res.hist.shift();
      }

      // Cập nhật KPI live & thanh năng lượng
      const kSpring = res.m * res.w0 * res.w0;
      const pe = 0.5 * kSpring * res.x * res.x;
      const ke = 0.5 * res.m * res.v * res.v;
      const tot = pe + ke;
      const Aref = Math.max(1.2, res.mode === 'forced' ? resSteadyAmp(res.w, res.w0, res.b, res.F0) : Math.abs(res.x0Free));
      const maxE = Math.max(2, 0.5 * kSpring * Aref * Aref);

      document.getElementById('res-x').textContent = (res.x >= 0 ? '+' : '') + res.x.toFixed(2) + ' m';
      document.getElementById('res-v').textContent = `v = ${res.v.toFixed(2)} m/s`;
      document.getElementById('res-pe-txt').textContent = `${pe.toFixed(1)} J`;
      document.getElementById('res-ke-txt').textContent = `${ke.toFixed(1)} J`;
      document.getElementById('res-tot-txt').textContent = `${tot.toFixed(1)} J`;
      document.getElementById('res-bar-pe').style.width = Math.min(100, (pe / maxE) * 100) + '%';
      document.getElementById('res-bar-ke').style.width = Math.min(100, (ke / maxE) * 100) + '%';
      document.getElementById('res-bar-tot').style.width = Math.min(100, (tot / maxE) * 100) + '%';

      // === VẼ SÂN KHẤU LÒ XO – GIẢM CHẤN DẦU – ĐỘNG CƠ CƯỠNG BỨC ===
      const c = setupCanvas('cv-res');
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

        const cx = w * 0.52;
        const eqY = h * 0.58;
        const pxPerM = Math.min(34, (h * 0.34) / Math.max(2.6, Math.min(5.5, Aref)));
        res.stageGeom = { eqY, pxPerM };
        const clampedX = Math.max(-3.6, Math.min(3.6, res.x));
        const by = eqY + clampedX * pxPerM;

        // Thước chia li độ bên trái
        const rX = 40;
        ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(rX, eqY - 3 * pxPerM); ctx.lineTo(rX, eqY + 3 * pxPerM); ctx.stroke();
        ctx.font = '9px "JetBrains Mono", monospace'; ctx.fillStyle = '#64748B'; ctx.textAlign = 'right';
        for (let mVal = -3; mVal <= 3; mVal++) {
          const yy = eqY + mVal * pxPerM;
          if (yy > 45 && yy < h - 22) {
            ctx.beginPath(); ctx.moveTo(rX - 5, yy); ctx.lineTo(rX, yy); ctx.stroke();
            ctx.fillText(mVal === 0 ? '0' : `${mVal > 0 ? '+' : ''}${mVal}m`, rX - 7, yy + 3);
          }
        }
        // Đường cân bằng x = 0 & đường bao biên độ ±A_∞
        ctx.strokeStyle = 'rgba(100,116,139,0.4)'; ctx.lineWidth = 1.2; ctx.setLineDash([4, 4]);
        ctx.beginPath(); ctx.moveTo(rX, eqY); ctx.lineTo(w - 16, eqY); ctx.stroke();
        if (document.getElementById('res-env')?.checked && res.mode === 'forced') {
          const envA = Math.min(3.4, resSteadyAmp(res.w, res.w0, res.b, res.F0));
          ctx.strokeStyle = 'rgba(225, 29, 72, 0.35)';
          [eqY - envA * pxPerM, eqY + envA * pxPerM].forEach(ey => {
            if (ey > 50 && ey < h - 18) {
              ctx.beginPath(); ctx.moveTo(rX + 6, ey); ctx.lineTo(w - 18, ey); ctx.stroke();
            }
          });
        }
        ctx.setLineDash([]);

        // Giá đỡ cố định trên cùng + Động cơ tay quay cưỡng bức (khi ở chế độ Forced)
        const topAnchorY = 66;
        ctx.fillStyle = '#334155';
        ctx.fillRect(cx - 72, 16, 144, 12);

        let springTopY = 28;
        if (res.mode === 'forced') {
          const motX = cx - 26, motY = 46, motR = 16;
          const phase = res.w * res.t;
          const pinX = motX + Math.sin(phase) * (motR - 4);
          const pinY = motY + Math.cos(phase) * (motR - 4);
          springTopY = motY + Math.cos(phase) * 10 + 18;

          ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#E11D48'; ctx.lineWidth = 2.2;
          ctx.beginPath(); ctx.arc(motX, motY, motR, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.strokeStyle = '#BE123C'; ctx.lineWidth = 2.2;
          ctx.beginPath(); ctx.moveTo(motX, motY); ctx.lineTo(pinX, pinY); ctx.stroke();
          ctx.fillStyle = '#E11D48'; ctx.beginPath(); ctx.arc(pinX, pinY, 3.5, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#BE123C'; ctx.font = 'bold 9px "JetBrains Mono", monospace'; ctx.textAlign = 'right';
          ctx.fillText('F₀cosωt', motX - 21, motY + 3);
        }

        // Lò xo xoắn ốc bên trái (x = cx - 26)
        const sx = cx - 26, massTopY = by - 20;
        const coils = 11, sSpan = Math.max(24, massTopY - springTopY - 12);
        ctx.strokeStyle = '#2563EB'; ctx.lineWidth = 2.4; ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(sx, springTopY); ctx.lineTo(sx, springTopY + 6);
        for (let i = 0; i < coils; i++) {
          const y1 = springTopY + 6 + ((i + 0.25) / coils) * sSpan;
          const y2 = springTopY + 6 + ((i + 0.75) / coils) * sSpan;
          ctx.lineTo(sx - 12, y1); ctx.lineTo(sx + 12, y2);
        }
        ctx.lineTo(sx, massTopY);
        ctx.stroke();

        // Xi-lanh giảm chấn dầu (Dashpot) bên phải (x = cx + 28)
        const dx = cx + 28, cylTop = 44, cylH = Math.max(70, eqY - cylTop + 18);
        const oilAlpha = Math.min(0.62, 0.14 + (res.b / 8.0) * 0.5);
        ctx.fillStyle = `rgba(245, 158, 11, ${oilAlpha})`;
        ctx.fillRect(dx - 13, cylTop + 14, 26, cylH - 16);
        ctx.strokeStyle = '#64748B'; ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(dx, 28); ctx.lineTo(dx, cylTop);
        ctx.moveTo(dx - 14, cylTop + cylH); ctx.lineTo(dx - 14, cylTop); ctx.lineTo(dx + 14, cylTop); ctx.lineTo(dx + 14, cylTop + cylH);
        ctx.stroke();
        // Piston giảm chấn nối lên khối nặng
        const pistY = Math.max(cylTop + 18, Math.min(cylTop + cylH - 6, by - 48));
        ctx.strokeStyle = '#334155'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(dx, massTopY); ctx.lineTo(dx, pistY); ctx.stroke();
        ctx.fillStyle = '#475569'; ctx.fillRect(dx - 10, pistY - 4, 20, 7);
        ctx.fillStyle = '#B45309'; ctx.font = 'bold 9px "JetBrains Mono", monospace'; ctx.textAlign = 'left';
        ctx.fillText(`b=${res.b.toFixed(1)}`, dx + 18, cylTop + 26);

        // Khối vật nặng m = 1 kg đổ bóng
        ctx.save();
        ctx.shadowColor = 'rgba(15, 23, 42, 0.2)'; ctx.shadowBlur = 10; ctx.shadowOffsetY = 4;
        const mGrad = ctx.createLinearGradient(cx - 46, by - 20, cx + 46, by + 20);
        mGrad.addColorStop(0, '#FB7185'); mGrad.addColorStop(1, '#BE123C');
        ctx.fillStyle = mGrad;
        ctx.beginPath();
        ctx.roundRect ? ctx.roundRect(cx - 46, by - 20, 92, 40, 8) : ctx.rect(cx - 46, by - 20, 92, 40);
        ctx.fill();
        ctx.restore();
        ctx.fillStyle = '#FFFFFF'; ctx.font = 'bold 11px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText('m = 1.0 kg', cx, by + 4);

        // Vectơ lực tác dụng (F_đh, F_c, F_ng)
        if (document.getElementById('res-vec')?.checked) {
          const fSpring = -kSpring * res.x;
          const fDamp = -res.b * res.v;
          const fExt = res.mode === 'forced' ? res.F0 * Math.cos(res.w * res.t) : 0;
          const fScale = 3.2;
          resDrawArrow(ctx, cx - 26, by, cx - 26, by + Math.max(-64, Math.min(64, fSpring * fScale)), '#2563EB', 'F_đh');
          resDrawArrow(ctx, cx + 28, by, cx + 28, by + Math.max(-64, Math.min(64, fDamp * fScale)), '#D97706', 'F_c');
          if (res.mode === 'forced') {
            resDrawArrow(ctx, cx, by, cx, by + Math.max(-64, Math.min(64, fExt * fScale * 2)), '#059669', 'F_ng');
          }
        }

        ctx.restore();
      }

      resDrawLeftGraph();
      if (res.sweeping) resDrawRightGraph();
    }

    function resDrawLeftGraph() {
      const c = setupCanvas('cv-res-xt');
      if (!c) return;
      const { ctx, w, h } = c;
      ctx.fillStyle = '#FAFDFE'; ctx.fillRect(0, 0, w, h);

      const padL = 34, padR = 10, padT = 12, padB = 20;
      const pw = Math.max(10, w - padL - padR), ph = Math.max(10, h - padT - padB);
      const midY = padT + ph / 2;

      ctx.strokeStyle = '#E6EFF9'; ctx.lineWidth = 1;
      for (let i = 0; i <= 4; i++) {
        const gy = padT + (i / 4) * ph;
        ctx.beginPath(); ctx.moveTo(padL, gy); ctx.lineTo(padL + pw, gy); ctx.stroke();
      }
      ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(padL, padT); ctx.lineTo(padL, padT + ph); ctx.lineTo(padL + pw, padT + ph); ctx.stroke();
      ctx.font = '9px "JetBrains Mono", monospace';

      const maxX = Math.max(2.5, ...res.hist.map(p => Math.abs(p.x))) * 1.15;

      if (res.leftGraph === 'xt') {
        ctx.strokeStyle = '#CBD5E1';
        ctx.beginPath(); ctx.moveTo(padL, midY); ctx.lineTo(padL + pw, midY); ctx.stroke();
        ctx.fillStyle = '#64748B'; ctx.textAlign = 'right';
        ctx.fillText(`+${maxX.toFixed(1)}`, padL - 3, padT + 7);
        ctx.fillText('0', padL - 3, midY + 3);
        ctx.fillText(`-${maxX.toFixed(1)}`, padL - 3, padT + ph + 2);

        if (res.hist.length > 1) {
          const t0 = res.hist[0].t, tSpan = Math.max(8, res.t - t0);
          const toX = t => padL + ((t - t0) / tSpan) * pw;
          const toY = y => midY - Math.max(-1, Math.min(1, y / maxX)) * (ph / 2);

          // Đường ngoại lực F(t) chuẩn hóa (nét đứt xanh lá) hoặc đường bao e^(-γt) khi tắt dần tự do
          if (res.mode === 'forced') {
            ctx.strokeStyle = 'rgba(5, 150, 105, 0.55)'; ctx.lineWidth = 1.3; ctx.setLineDash([3, 3]); ctx.beginPath();
            res.hist.forEach((p, i) => {
              const fy = midY - (p.f / Math.max(1, res.F0)) * (ph * 0.34);
              i ? ctx.lineTo(toX(p.t), fy) : ctx.moveTo(toX(p.t), fy);
            });
            ctx.stroke(); ctx.setLineDash([]);
          } else if (document.getElementById('res-env')?.checked) {
            const gamma = res.b / (2 * res.m);
            ctx.strokeStyle = 'rgba(217, 119, 6, 0.5)'; ctx.lineWidth = 1.2; ctx.setLineDash([4, 3]);
            [1, -1].forEach(sgn => {
              ctx.beginPath();
              res.hist.forEach((p, i) => {
                const env = sgn * Math.abs(res.x0Free) * Math.exp(-gamma * p.t);
                i ? ctx.lineTo(toX(p.t), toY(env)) : ctx.moveTo(toX(p.t), toY(env));
              });
              ctx.stroke();
            });
            ctx.setLineDash([]);
          }

          ctx.strokeStyle = '#2563EB'; ctx.lineWidth = 2.1; ctx.beginPath();
          res.hist.forEach((p, i) => i ? ctx.lineTo(toX(p.t), toY(p.x)) : ctx.moveTo(toX(p.t), toY(p.x)));
          ctx.stroke();

          const last = res.hist[res.hist.length - 1];
          ctx.fillStyle = '#2563EB'; ctx.beginPath(); ctx.arc(toX(last.t), toY(last.x), 3.2, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#64748B'; ctx.textAlign = 'center';
          ctx.fillText(`${t0.toFixed(0)}s`, padL, h - 5);
          ctx.fillText(`${(t0 + tSpan).toFixed(1)}s`, padL + pw - 8, h - 5);
        }
      } else {
        // Giản đồ Pha (x theo v)
        const cx = padL + pw / 2;
        const maxV = Math.max(4, ...res.hist.map(p => Math.abs(p.v))) * 1.15;
        ctx.strokeStyle = '#CBD5E1';
        ctx.beginPath(); ctx.moveTo(padL, midY); ctx.lineTo(padL + pw, midY); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(cx, padT); ctx.lineTo(cx, padT + ph); ctx.stroke();
        ctx.fillStyle = '#64748B'; ctx.textAlign = 'center';
        ctx.fillText('x (m)', padL + pw - 14, midY - 4);
        ctx.textAlign = 'left'; ctx.fillText('v (m/s)', cx + 4, padT + 8);

        if (res.hist.length > 1) {
          ctx.strokeStyle = '#7C3AED'; ctx.lineWidth = 1.9; ctx.beginPath();
          res.hist.forEach((p, i) => {
            const px = cx + Math.max(-1, Math.min(1, p.x / maxX)) * (pw * 0.45);
            const py = midY - Math.max(-1, Math.min(1, p.v / maxV)) * (ph * 0.45);
            i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
          });
          ctx.stroke();
          const last = res.hist[res.hist.length - 1];
          const lx = cx + Math.max(-1, Math.min(1, last.x / maxX)) * (pw * 0.45);
          const ly = midY - Math.max(-1, Math.min(1, last.v / maxV)) * (ph * 0.45);
          ctx.fillStyle = '#E11D48'; ctx.beginPath(); ctx.arc(lx, ly, 3.8, 0, Math.PI * 2); ctx.fill();
        }
      }
      ctx.restore();
    }

    function resDrawRightGraph() {
      const c = setupCanvas('cv-res-aw');
      if (!c) return;
      const { ctx, w, h } = c;
      ctx.fillStyle = '#FAFDFE'; ctx.fillRect(0, 0, w, h);

      const padL = 34, padR = 10, padT = 12, padB = 20;
      const pw = Math.max(10, w - padL - padR), ph = Math.max(10, h - padT - padB);
      const minW = 0.5, maxW = 7.0;
      const toX = ww => padL + ((ww - minW) / (maxW - minW)) * pw;

      ctx.strokeStyle = '#E6EFF9'; ctx.lineWidth = 1;
      for (let i = 0; i <= 4; i++) {
        const gy = padT + (i / 4) * ph;
        ctx.beginPath(); ctx.moveTo(padL, gy); ctx.lineTo(padL + pw, gy); ctx.stroke();
      }
      ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(padL, padT); ctx.lineTo(padL, padT + ph); ctx.lineTo(padL + pw, padT + ph); ctx.stroke();

      // Vạch thẳng đứng đánh dấu tần số riêng ω₀
      const x0 = toX(res.w0);
      ctx.strokeStyle = 'rgba(37, 99, 235, 0.45)'; ctx.lineWidth = 1.2; ctx.setLineDash([3, 3]);
      ctx.beginPath(); ctx.moveTo(x0, padT); ctx.lineTo(x0, padT + ph); ctx.stroke();
      ctx.setLineDash([]);

      ctx.font = '9px "JetBrains Mono", monospace';
      ctx.fillStyle = '#64748B'; ctx.textAlign = 'center';
      ctx.fillText('0.5', padL, h - 5);
      ctx.fillStyle = '#2563EB'; ctx.fillText(`ω₀=${res.w0.toFixed(1)}`, x0, h - 5);
      ctx.fillStyle = '#64748B'; ctx.fillText('7.0', padL + pw - 6, h - 5);

      if (res.rightGraph === 'aw') {
        const peakCur = resSteadyAmp(res.w0, res.w0, res.b, res.F0);
        const maxA = Math.max(4, Math.min(12, peakCur * 1.25));
        const toY = a => padT + ph - Math.min(1, Math.max(0, a / maxA)) * ph;

        ctx.fillStyle = '#64748B'; ctx.textAlign = 'right';
        ctx.fillText(maxA.toFixed(1), padL - 3, padT + 7);
        ctx.fillText((maxA / 2).toFixed(1), padL - 3, padT + ph / 2 + 3);
        ctx.fillText('0', padL - 3, padT + ph + 2);

        // 2 đường tham chiếu b/2 và 2b (nét đứt mảnh)
        [res.b * 0.5, res.b * 2.0].forEach(bRef => {
          ctx.strokeStyle = 'rgba(148, 163, 184, 0.45)'; ctx.lineWidth = 1.2; ctx.setLineDash([3, 3]); ctx.beginPath();
          for (let i = 0; i <= 70; i++) {
            const ww = minW + (i / 70) * (maxW - minW);
            const a = resSteadyAmp(ww, res.w0, Math.max(0.08, bRef), res.F0);
            i ? ctx.lineTo(toX(ww), toY(a)) : ctx.moveTo(toX(ww), toY(a));
          }
          ctx.stroke(); ctx.setLineDash([]);
        });

        // Đường cong cộng hưởng hiện tại A(ω)
        ctx.strokeStyle = '#E11D48'; ctx.lineWidth = 2.3; ctx.beginPath();
        for (let i = 0; i <= 80; i++) {
          const ww = minW + (i / 80) * (maxW - minW);
          const a = resSteadyAmp(ww, res.w0, res.b, res.F0);
          i ? ctx.lineTo(toX(ww), toY(a)) : ctx.moveTo(toX(ww), toY(a));
        }
        ctx.stroke();

        // Các điểm đo thực hành đã ghi
        res.logs.forEach(r => {
          const px = toX(r.w), py = toY(r.A);
          ctx.fillStyle = '#059669';
          ctx.beginPath(); ctx.moveTo(px, py - 3.5); ctx.lineTo(px + 3.5, py); ctx.lineTo(px, py + 3.5); ctx.lineTo(px - 3.5, py); ctx.closePath(); ctx.fill();
        });

        // Điểm hoạt động hiện tại
        if (res.mode === 'forced') {
          const aNow = resSteadyAmp(res.w, res.w0, res.b, res.F0);
          ctx.fillStyle = '#2563EB'; ctx.beginPath(); ctx.arc(toX(res.w), toY(aNow), 4.5, 0, Math.PI * 2); ctx.fill();
        }
      } else {
        // Đường cong độ trễ pha φ(ω) từ 0° đến 180° (luôn qua 90° tại ω = ω₀)
        const toY = deg => padT + ph - (deg / 180) * ph;
        ctx.fillStyle = '#64748B'; ctx.textAlign = 'right';
        ctx.fillText('180°', padL - 3, padT + 7);
        ctx.fillText('90°', padL - 3, toY(90) + 3);
        ctx.fillText('0°', padL - 3, padT + ph + 2);

        ctx.strokeStyle = 'rgba(148,163,184,0.45)'; ctx.setLineDash([3, 3]);
        ctx.beginPath(); ctx.moveTo(padL, toY(90)); ctx.lineTo(padL + pw, toY(90)); ctx.stroke(); ctx.setLineDash([]);

        ctx.strokeStyle = '#7C3AED'; ctx.lineWidth = 2.2; ctx.beginPath();
        for (let i = 0; i <= 80; i++) {
          const ww = minW + (i / 80) * (maxW - minW);
          const deg = resPhaseDeg(ww, res.w0, res.b);
          i ? ctx.lineTo(toX(ww), toY(deg)) : ctx.moveTo(toX(ww), toY(deg));
        }
        ctx.stroke();

        if (res.mode === 'forced') {
          const degNow = resPhaseDeg(res.w, res.w0, res.b);
          ctx.fillStyle = '#E11D48'; ctx.beginPath(); ctx.arc(toX(res.w), toY(degNow), 4.5, 0, Math.PI * 2); ctx.fill();
        }
      }
      ctx.restore();
    }


    // =========================================================================
    // 11. HIỆU ỨNG QUANG ĐIỆN & HẰNG SỐ PLANCK (ĐẠI HỌC – BẢN PRO)
    // =========================================================================
    const PE_METALS = {
      Cs: { name: 'Xesi (Cs)',    A: 2.14, col: '#eab308' },
      Na: { name: 'Natri (Na)',   A: 2.28, col: '#cbd5e1' },
      Ca: { name: 'Canxi (Ca)',   A: 2.87, col: '#94a3b8' },
      Zn: { name: 'Kẽm (Zn)',     A: 4.30, col: '#64748b' },
      Cu: { name: 'Đồng (Cu)',    A: 4.70, col: '#d97706' }
    };
    const PE_HC_EV_NM = 1239.8419; // h*c trong eV·nm
    const PE_H_EV_S   = 4.135667e-15;
    const PE_H_J_S    = 6.62607e-34;

    const pe = {
      metal: 'Cs', A: 2.14, lam: 350, intensity: 70, U: 1.5,
      E: 3.54, K: 1.40, Uh: 1.40, I: 5.60, Isat: 5.60, f14: 8.57,
      playing: true, t: 0, particles: [], photons: [], logs: []
    };

    function peSpectrumName(lam) {
      if (lam < 280) return 'UV-C (Tử ngoại xa)';
      if (lam < 315) return 'UV-B (Tử ngoại trung)';
      if (lam < 380) return 'UV-A (Tử ngoại gần)';
      if (lam < 435) return 'Ánh sáng Tím';
      if (lam < 470) return 'Ánh sáng Chàm';
      if (lam < 500) return 'Ánh sáng Lam';
      if (lam < 565) return 'Ánh sáng Lục';
      if (lam < 595) return 'Ánh sáng Vàng';
      if (lam < 635) return 'Ánh sáng Cam';
      return 'Ánh sáng Đỏ';
    }

    function peCalcCurrent(u, K, intensity) {
      if (K <= 0 || u <= -K) return 0;
      const Isat = (intensity / 100) * 8.0; // mA
      const span = Math.max(0.6, K + 1.4);
      const ratio = Math.max(0, Math.min(1, (u + K) / span));
      // Đường cong mượt đặc trưng ống quang điện thực tế
      return Isat * Math.pow(ratio, 0.72);
    }

    function peToggle() {
      pe.playing = !pe.playing;
      document.getElementById('pe-btn-play').textContent = pe.playing ? '⏸ Tạm dừng' : '▶ Tiếp tục';
    }

    function peReset() {
      pe.particles = [];
      pe.photons = [];
      document.getElementById('pe-U').value = 1.5;
      peUpdate();
    }

    function peSetMetal(m, A) {
      pe.metal = m;
      pe.A = PE_METALS[m] ? PE_METALS[m].A : A;
      document.querySelectorAll('.pe-m-btn').forEach(b => {
        b.className = 'pe-m-btn py-1.5 px-1.5 rounded-lg bg-slate-800 text-slate-300 border border-slate-700 font-semibold transition';
      });
      const act = document.getElementById('pe-m-' + m);
      if (act) act.className = 'pe-m-btn py-1.5 px-1.5 rounded-lg bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 font-bold transition';
      pe.particles = [];
      peUpdate();
      const lam0 = Math.round(PE_HC_EV_NM / pe.A);
      showToast(`Catốt ${PE_METALS[m]?.name || m}: Công thoát A = ${pe.A.toFixed(2)} eV • Giới hạn quang điện λ₀ = ${lam0} nm`, 'info');
    }

    function pePresetHg(lam) {
      document.getElementById('pe-lam').value = lam;
      peUpdate();
      showToast(`Vạch phổ Đèn Thủy ngân Hg λ = ${lam} nm (f = ${(3e17 / lam / 1e14).toFixed(2)}×10¹⁴ Hz)`, 'info');
    }

    function peFindStopping() {
      if (pe.K <= 0) {
        showToast(`Chưa xảy ra quang điện (λ = ${pe.lam} nm > λ₀ = ${Math.round(PE_HC_EV_NM / pe.A)} nm). Hãy giảm bước sóng λ!`, 'error');
        return;
      }
      const targetU = Math.max(-6.0, -pe.Uh);
      document.getElementById('pe-U').value = targetU.toFixed(2);
      peUpdate();
      showToast(`Đã đưa U_AK về đúng điện áp hãm −U_h = ${targetU.toFixed(2)} V: Dòng quang điện I vừa triệt tiêu!`, 'success');
    }

    function peRecordPoint() {
      if (pe.K <= 0) {
        showToast('Chỉ ghi được điểm đo Millikan khi có xảy ra quang điện (K_max > 0)!', 'error');
        return;
      }
      const jitter = (Math.random() - 0.5) * 0.03; // sai số vôn kế ±0.015 V
      const UhMeas = Math.max(0.01, pe.Uh + jitter);
      pe.logs.unshift({
        metal: pe.metal, lam: pe.lam, f14: pe.f14, Uh: UhMeas, K: UhMeas
      });
      if (pe.logs.length > 14) pe.logs.pop();
      peRenderLogs();
      peDrawGraphs();
      showToast(`Đã ghi mẫu Millikan (${pe.metal}): λ = ${pe.lam} nm, U_h = ${UhMeas.toFixed(2)} V`, 'success');
    }

    function peClearLogs() {
      pe.logs = [];
      peRenderLogs();
      peDrawGraphs();
    }

    function peFitPlanck() {
      const sameMetal = pe.logs.filter(r => r.metal === pe.metal);
      if (sameMetal.length < 2) return null;
      const n = sameMetal.length;
      const sx = sameMetal.reduce((s, r) => s + r.f14, 0);
      const sy = sameMetal.reduce((s, r) => s + r.K, 0);
      const sxx = sameMetal.reduce((s, r) => s + r.f14 * r.f14, 0);
      const sxy = sameMetal.reduce((s, r) => s + r.f14 * r.K, 0);
      const denom = n * sxx - sx * sx;
      if (Math.abs(denom) < 1e-4) return null;
      // K(eV) = (h_eVs * 1e14) * f14 - A
      const slope = (n * sxy - sx * sy) / denom; // eV per 10^14 Hz
      const intercept = (sy - slope * sx) / n;
      const hEvS = slope * 1e-14;
      const hJS = hEvS * 1.6021766e-19;
      const err = Math.abs((hJS - PE_H_J_S) / PE_H_J_S) * 100;
      return { slope, intercept, hJS, Ameas: -intercept, err, count: n };
    }

    function peRenderLogs() {
      const tb = document.getElementById('pe-log-body');
      const fitEl = document.getElementById('pe-h-fit');
      if (!tb) return;
      if (!pe.logs.length) {
        tb.innerHTML = '<tr><td colspan="6" class="py-3 text-slate-500 font-sans">Chọn các vạch đèn Thủy ngân (546, 436, 365, 254 nm) rồi bấm "📏 Ghi (f, U_h)" để đo hằng số Planck h...</td></tr>';
        if (fitEl) fitEl.textContent = 'Ghi ≥ 2 bước sóng để tính h';
        return;
      }
      const fit = peFitPlanck();
      if (fitEl) {
        fitEl.textContent = fit
          ? `h_đo = ${(fit.hJS * 1e34).toFixed(3)}×10⁻³⁴ J·s (δ=${fit.err.toFixed(1)}%) • A=${fit.Ameas.toFixed(2)}eV`
          : `Cần ≥ 2 bước sóng khác nhau của ${pe.metal}`;
      }
      tb.innerHTML = pe.logs.map((r, i) => `
        <tr>
          <td class="py-1 px-1.5 text-slate-400">#${pe.logs.length - i}</td>
          <td class="py-1 px-1.5 text-cyan-300">${r.lam}</td>
          <td class="py-1 px-1.5 text-violet-300">${r.f14.toFixed(2)}</td>
          <td class="py-1 px-1.5 text-rose-300 font-bold">${r.Uh.toFixed(2)}</td>
          <td class="py-1 px-1.5 text-emerald-300">${r.K.toFixed(2)}</td>
          <td class="py-1 px-1.5 text-amber-300">${r.metal}</td>
        </tr>
      `).join('');
    }

    function peExportCSV() {
      if (!pe.logs.length && pe.K > 0) peRecordPoint();
      if (!pe.logs.length) { showToast('Chưa có điểm đo quang điện nào để xuất CSV!', 'info'); return; }
      let csv = '\uFEFFLan,Kim loai,Buoc song lambda (nm),Tan so f (10^14 Hz),Dien ap ham Uh (V),K_max (eV)\n';
      pe.logs.slice().reverse().forEach((r, i) => {
        csv += `${i + 1},${r.metal},${r.lam},${r.f14.toFixed(3)},${r.Uh.toFixed(3)},${r.K.toFixed(3)}\n`;
      });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
      a.download = `VLab_QuangDien_${pe.metal}.csv`;
      a.click();
      showToast('Đã xuất bảng thực hành Hiệu ứng Quang điện (.csv)!', 'success');
    }

    function peUpdate() {
      pe.lam = parseFloat(document.getElementById('pe-lam')?.value || 350);
      pe.intensity = parseFloat(document.getElementById('pe-int')?.value || 70);
      pe.U = parseFloat(document.getElementById('pe-U')?.value || 1.5);

      pe.E = PE_HC_EV_NM / pe.lam;
      pe.f14 = (3e17 / pe.lam) / 1e14; // đơn vị 10^14 Hz
      pe.K = Math.max(0, pe.E - pe.A);
      pe.Uh = pe.K;
      pe.Isat = pe.K > 0 ? (pe.intensity / 100) * 8.0 : 0;
      pe.I = peCalcCurrent(pe.U, pe.K, pe.intensity);
      const lam0 = PE_HC_EV_NM / pe.A;
      const vMaxKm = pe.K > 0 ? Math.sqrt((2 * pe.K * 1.60218e-19) / 9.10938e-31) / 1000 : 0;

      const setT = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
      setT('pe-lam-val', pe.lam);
      setT('pe-int-val', pe.intensity);
      setT('pe-U-val', (pe.U >= 0 ? '+' : '') + pe.U.toFixed(2));

      setT('pe-E', pe.E.toFixed(2) + ' eV');
      setT('pe-f-sub', `f = ${pe.f14.toFixed(2)}×10¹⁴ Hz`);
      setT('pe-K', pe.K.toFixed(2) + ' eV');
      setT('pe-vmax', `v₀_max = ${Math.round(vMaxKm)} km/s`);
      setT('pe-Uh', pe.Uh.toFixed(2) + ' V');
      setT('pe-lam0', `λ₀ = ${Math.round(lam0)} nm`);
      setT('pe-I', pe.I.toFixed(2) + ' mA');
      setT('pe-Isat', `I_bh = ${pe.Isat.toFixed(2)} mA`);
      setT('pe-spec-tag', `${peSpectrumName(pe.lam)} • λ = ${pe.lam} nm`);

      const stEl = document.getElementById('pe-status');
      if (stEl) {
        if (pe.K <= 0) {
          stEl.textContent = `Không xảy ra quang điện (λ > ${Math.round(lam0)} nm)`;
          stEl.className = 'font-mono text-[11px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700';
        } else if (pe.U <= -pe.Uh) {
          stEl.textContent = `Bị hãm hoàn toàn (U_AK ≤ −${pe.Uh.toFixed(2)} V)`;
          stEl.className = 'font-mono text-[11px] px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/45 font-bold';
        } else if (pe.I >= pe.Isat * 0.96) {
          stEl.textContent = `Đạt dòng bão hòa I_bh = ${pe.Isat.toFixed(2)} mA`;
          stEl.className = 'font-mono text-[11px] px-2 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-500/35 font-bold';
        } else {
          stEl.textContent = `Có quang electron (${pe.I.toFixed(2)} mA)`;
          stEl.className = 'font-mono text-[11px] px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/35 font-bold';
        }
      }

      // Thanh cân bằng năng lượng Einstein
      const barA = document.getElementById('pe-bar-A'), barK = document.getElementById('pe-bar-K');
      if (pe.K > 0) {
        const aPct = Math.min(100, (pe.A / pe.E) * 100);
        if (barA) barA.style.width = aPct + '%';
        if (barK) barK.style.width = (100 - aPct) + '%';
        setT('pe-ebal-txt', `${pe.E.toFixed(2)} eV = ${pe.A.toFixed(2)} eV (A) + ${pe.K.toFixed(2)} eV (K_max)`);
      } else {
        if (barA) barA.style.width = Math.min(100, (pe.E / pe.A) * 100) + '%';
        if (barK) barK.style.width = '0%';
        setT('pe-ebal-txt', `ε = ${pe.E.toFixed(2)} eV < A = ${pe.A.toFixed(2)} eV (Chưa đủ bứt electron)`);
      }

      peRenderLogs();
      peDrawGraphs();
      updateAITutorContextUI();
    }

    function stepPhotoelectric(dt) {
      const scale = document.getElementById('pe-slow')?.checked ? 0.5 : 1.0;
      const effDt = dt * scale;
      pe.t += effDt;

      // Tọa độ chuẩn hóa ống chân không: Catốt K tại x=0.19, Anốt A tại x=0.81 (khoảng cách d = 0.62)
      const xK = 0.19, xA = 0.81, dPlate = xA - xK;
      // Quy đổi động năng K (eV) sang vận tốc chuẩn hóa sao cho 1/2 v0^2 / a = dPlate khi U = -K
      // Chọn a = kAcc * U, và v0 = sqrt(2 * kAcc * dPlate * K_i)
      const kAcc = 0.36;

      if (pe.playing) {
        // Sinh gói sóng Photon chiếu từ đèn xuống Catốt K
        if (document.getElementById('pe-photons')?.checked && Math.random() < (pe.intensity / 100) * effDt * 14 && pe.photons.length < 28) {
          pe.photons.push({ u: 0, lane: (Math.random() - 0.5) * 0.22 });
        }
        pe.photons.forEach(ph => { ph.u += effDt * 1.45; });
        pe.photons = pe.photons.filter(ph => ph.u <= 1.0);

        // Sinh quang electron tại Catốt K với phân bố động năng ban đầu K_i ∈ [0.15*K, K]
        if (pe.K > 0 && Math.random() < (pe.intensity / 100) * effDt * 24 && pe.particles.length < 55) {
          // Ưu tiên có nhiều hạt gần K_max để quan sát rõ ngưỡng hãm
          const frac = Math.pow(Math.random(), 0.45);
          const Ki = Math.max(0.04, pe.K * frac);
          const v0 = Math.sqrt(2 * kAcc * dPlate * Ki);
          pe.particles.push({
            x: xK + 0.012,
            y: 0.23 + Math.random() * 0.44,
            vx: v0,
            vy: (Math.random() - 0.5) * 0.03,
            isFast: frac > 0.88
          });
        }

        const acc = kAcc * pe.U;
        pe.particles.forEach(p => {
          p.vx += acc * effDt;
          p.x += p.vx * effDt;
          p.y += p.vy * effDt;
        });
        pe.particles = pe.particles.filter(p => p.x >= xK + 0.005 && p.x <= xA - 0.005 && p.y >= 0.16 && p.y <= 0.74);
      }

      // === VẼ ỐNG QUANG ĐIỆN CHÂN KHÔNG PHÒNG TỐI ===
      const c = setupCanvas('cv-pe');
      if (c) {
        const { ctx, w, h } = c;
        ctx.fillStyle = '#0f172a'; ctx.fillRect(0, 0, w, h);

        const kx = w * xK, ax = w * xA;
        const tubeTop = h * 0.14, tubeBot = h * 0.74, tubeMidY = (tubeTop + tubeBot) / 2;
        const rgbBeam = wavelengthToRGB(pe.lam);

        // Vỏ ống thủy tinh chân không
        ctx.save();
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.38)'; ctx.lineWidth = 2.2;
        ctx.fillStyle = 'rgba(30, 41, 59, 0.42)';
        ctx.beginPath();
        ctx.roundRect ? ctx.roundRect(kx - 28, tubeTop, (ax - kx) + 56, tubeBot - tubeTop, 36) : ctx.rect(kx - 28, tubeTop, (ax - kx) + 56, tubeBot - tubeTop);
        ctx.fill(); ctx.stroke();
        ctx.restore();

        // Đường sức điện trường E giữa A và K
        if (document.getElementById('pe-efield')?.checked && Math.abs(pe.U) > 0.08) {
          const eAlpha = Math.min(0.45, 0.12 + Math.abs(pe.U) / 14);
          ctx.strokeStyle = pe.U > 0 ? `rgba(52, 211, 153, ${eAlpha})` : `rgba(251, 113, 133, ${eAlpha})`;
          ctx.fillStyle = ctx.strokeStyle;
          ctx.lineWidth = 1.2;
          const dirE = pe.U > 0 ? -1 : 1; // E hướng từ dương sang âm (U_AK > 0 => A dương => E hướng sang trái đẩy e- sang phải)
          for (let row = 0; row < 4; row++) {
            const ry = tubeTop + 34 + row * ((tubeBot - tubeTop - 68) / 3);
            ctx.beginPath(); ctx.moveTo(kx + 24, ry); ctx.lineTo(ax - 24, ry); ctx.stroke();
            const mx = (kx + ax) / 2;
            ctx.beginPath();
            ctx.moveTo(mx + dirE * 8, ry);
            ctx.lineTo(mx - dirE * 2, ry - 3.5);
            ctx.lineTo(mx - dirE * 2, ry + 3.5);
            ctx.closePath(); ctx.fill();
          }
          ctx.font = '9px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
          ctx.fillText(pe.U > 0 ? '← Điện trường tăng tốc e⁻' : '→ Điện trường hãm e⁻', (kx + ax) / 2, tubeTop + 16);
        }

        // Nguồn đèn chiếu sáng nghiêng từ trên giữa xuống Catốt K
        const lampX = w * 0.50, lampY = 14;
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(lampX - 10, lampY + 12);
        ctx.lineTo(lampX + 18, lampY + 12);
        ctx.lineTo(kx + 12, tubeBot - 22);
        ctx.lineTo(kx + 12, tubeTop + 26);
        ctx.closePath();
        const beamGrad = ctx.createLinearGradient(lampX, lampY, kx, tubeMidY);
        const beamAlpha = 0.08 + (pe.intensity / 100) * 0.24;
        beamGrad.addColorStop(0, rgbBeam.replace('rgb', 'rgba').replace(')', `,${beamAlpha})`));
        beamGrad.addColorStop(1, rgbBeam.replace('rgb', 'rgba').replace(')', `,${beamAlpha * 0.35})`));
        ctx.fillStyle = beamGrad; ctx.fill();
        ctx.restore();

        // Đèn chiếu
        ctx.fillStyle = '#334155'; ctx.fillRect(lampX - 18, 4, 36, 14);
        ctx.fillStyle = rgbBeam; ctx.fillRect(lampX - 12, 16, 24, 5);

        // Vẽ các gói sóng Photon bay dọc chùm sáng
        if (document.getElementById('pe-photons')?.checked) {
          const waveFreq = Math.max(0.4, (700 / pe.lam) * 0.65);
          pe.photons.forEach(ph => {
            const sx = lampX + ph.lane * w * 0.22, sy = lampY + 16;
            const ex = kx + 10, ey = tubeMidY + ph.lane * (tubeBot - tubeTop) * 1.1;
            const px = sx + (ex - sx) * ph.u, py = sy + (ey - sy) * ph.u;
            const ang = Math.atan2(ey - sy, ex - sx);
            ctx.save();
            ctx.translate(px, py); ctx.rotate(ang);
            ctx.strokeStyle = rgbBeam; ctx.lineWidth = 1.8;
            ctx.beginPath();
            for (let t = -12; t <= 12; t += 2) {
              const wy = Math.sin(t * waveFreq) * 3.5;
              t === -12 ? ctx.moveTo(t, wy) : ctx.lineTo(t, wy);
            }
            ctx.stroke();
            ctx.restore();
          });
        }

        // Bản Catốt K (trái) & Anốt A (phải)
        const mCol = PE_METALS[pe.metal]?.col || '#94a3b8';
        ctx.fillStyle = mCol;
        ctx.fillRect(kx - 4, tubeTop + 20, 12, tubeBot - tubeTop - 40);
        ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 1.2;
        ctx.strokeRect(kx - 4, tubeTop + 20, 12, tubeBot - tubeTop - 40);

        ctx.fillStyle = '#f59e0b';
        ctx.fillRect(ax - 8, tubeTop + 20, 12, tubeBot - tubeTop - 40);
        ctx.strokeStyle = '#fef3c7'; ctx.strokeRect(ax - 8, tubeTop + 20, 12, tubeBot - tubeTop - 40);

        ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 10px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText(`K (${pe.metal})`, kx + 2, tubeBot - 5);
        ctx.fillStyle = '#fde68a';
        ctx.fillText('A', ax - 2, tubeBot - 5);

        // Vẽ các quang electron đang bay
        pe.particles.forEach(p => {
          const px = p.x * w, py = p.y * h;
          ctx.fillStyle = p.isFast ? '#34d399' : '#38bdf8';
          ctx.beginPath(); ctx.arc(px, py, p.isFast ? 4.3 : 3.4, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#0f172a'; ctx.font = 'bold 7px sans-serif'; ctx.textAlign = 'center';
          ctx.fillText('−', px, py + 2.3);
        });

        // === MẠCH ĐIỆN BÊN DƯỚI: VÔN KẾ U_AK & AMPE KẾ I ===
        const circY = h - 30;
        ctx.strokeStyle = '#64748b'; ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(kx + 2, tubeBot - 20); ctx.lineTo(kx + 2, circY); ctx.lineTo(ax - 2, circY); ctx.lineTo(ax - 2, tubeBot - 20);
        ctx.stroke();

        // Hộp nguồn U_AK ở giữa đáy
        const midX = w / 2;
        ctx.fillStyle = '#1e293b'; ctx.strokeStyle = pe.U >= 0 ? '#34d399' : '#fb7185'; ctx.lineWidth = 1.8;
        ctx.fillRect(midX - 54, circY - 14, 108, 26); ctx.strokeRect(midX - 54, circY - 14, 108, 26);
        ctx.fillStyle = pe.U >= 0 ? '#6ee7b7' : '#fda4af'; ctx.font = 'bold 10px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText(`U_AK = ${pe.U >= 0 ? '+' : ''}${pe.U.toFixed(2)} V`, midX, circY + 3);

        // Ampe kế bên phải
        const ampX = ax - (ax - midX) * 0.48;
        ctx.fillStyle = '#0f172a'; ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.arc(ampX, circY, 15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#fde047'; ctx.font = 'bold 9px "JetBrains Mono", monospace';
        ctx.fillText(`${pe.I.toFixed(1)}`, ampX, circY + 3);

        ctx.restore();
      }
    }

    function peDrawGraphs() {
      // === 1. ĐỒ THỊ ĐẶC TUYẾN VÔN - AMPE I(U_AK) ===
      const c1 = setupCanvas('cv-pe-iu');
      if (c1) {
        const { ctx, w, h } = c1;
        ctx.fillStyle = '#FAFDFE'; ctx.fillRect(0, 0, w, h);
        const padL = 34, padR = 12, padT = 14, padB = 22;
        const pw = Math.max(10, w - padL - padR), ph = Math.max(10, h - padT - padB);
        const minU = -6, maxU = 6, maxI = 9.0;
        const toX = u => padL + ((u - minU) / (maxU - minU)) * pw;
        const toY = iv => padT + ph - Math.min(1, Math.max(0, iv / maxI)) * ph;

        ctx.strokeStyle = '#E6EFF9'; ctx.lineWidth = 1;
        for (let i = 0; i <= 4; i++) {
          const gy = padT + (i / 4) * ph;
          ctx.beginPath(); ctx.moveTo(padL, gy); ctx.lineTo(padL + pw, gy); ctx.stroke();
        }
        ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(padL, padT + ph); ctx.lineTo(padL + pw, padT + ph); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(toX(0), padT); ctx.lineTo(toX(0), padT + ph); ctx.stroke();

        ctx.font = '9px "JetBrains Mono", monospace'; ctx.fillStyle = '#64748B';
        ctx.textAlign = 'right';
        ctx.fillText('8mA', padL - 3, toY(8) + 3);
        ctx.fillText('4', padL - 3, toY(4) + 3);
        ctx.fillText('0', padL - 3, padT + ph + 2);
        ctx.textAlign = 'center';
        ctx.fillText('-6V', padL, h - 6);
        ctx.fillText('0', toX(0), h - 6);
        ctx.fillText('+6V', padL + pw - 6, h - 6);

        // Đường tham chiếu cường độ 50% và 100% nét đứt
        [50, 100].forEach(refInt => {
          ctx.strokeStyle = 'rgba(148, 163, 184, 0.45)'; ctx.lineWidth = 1.2; ctx.setLineDash([3, 3]); ctx.beginPath();
          for (let i = 0; i <= 70; i++) {
            const u = minU + (i / 70) * (maxU - minU);
            const iv = peCalcCurrent(u, pe.K, refInt);
            i ? ctx.lineTo(toX(u), toY(iv)) : ctx.moveTo(toX(u), toY(iv));
          }
          ctx.stroke(); ctx.setLineDash([]);
        });

        // Đường đặc tuyến hiện tại
        ctx.strokeStyle = '#D97706'; ctx.lineWidth = 2.3; ctx.beginPath();
        for (let i = 0; i <= 80; i++) {
          const u = minU + (i / 80) * (maxU - minU);
          const iv = peCalcCurrent(u, pe.K, pe.intensity);
          i ? ctx.lineTo(toX(u), toY(iv)) : ctx.moveTo(toX(u), toY(iv));
        }
        ctx.stroke();

        // Đánh dấu điện áp hãm -U_h
        if (pe.K > 0 && -pe.Uh >= minU) {
          const uhX = toX(-pe.Uh);
          ctx.fillStyle = '#DC2626';
          ctx.beginPath(); ctx.arc(uhX, toY(0), 3.5, 0, Math.PI * 2); ctx.fill();
          ctx.font = 'bold 9px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
          ctx.fillText(`-${pe.Uh.toFixed(1)}V`, Math.max(padL + 18, uhX), toY(0) - 7);
        }

        // Chấm xanh điểm làm việc (U_AK, I)
        ctx.fillStyle = '#2563EB';
        ctx.beginPath(); ctx.arc(toX(pe.U), toY(pe.I), 4.5, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }

      // === 2. ĐỒ THỊ EINSTEIN K_max(f) = h·f - A (ĐỘ DỐC = h) ===
      const c2 = setupCanvas('cv-pe-kf');
      if (c2) {
        const { ctx, w, h } = c2;
        ctx.fillStyle = '#FAFDFE'; ctx.fillRect(0, 0, w, h);
        const padL = 34, padR = 12, padT = 14, padB = 22;
        const pw = Math.max(10, w - padL - padR), ph = Math.max(10, h - padT - padB);
        const minF = 4, maxF = 19, maxK = 6.5; // f tính theo 10^14 Hz
        const toX = f => padL + Math.min(1, Math.max(0, (f - minF) / (maxF - minF))) * pw;
        const toY = k => padT + ph - Math.min(1, Math.max(0, k / maxK)) * ph;

        ctx.strokeStyle = '#E6EFF9'; ctx.lineWidth = 1;
        for (let i = 0; i <= 4; i++) {
          const gy = padT + (i / 4) * ph;
          ctx.beginPath(); ctx.moveTo(padL, gy); ctx.lineTo(padL + pw, gy); ctx.stroke();
        }
        ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(padL, padT); ctx.lineTo(padL, padT + ph); ctx.lineTo(padL + pw, padT + ph); ctx.stroke();

        ctx.font = '9px "JetBrains Mono", monospace'; ctx.fillStyle = '#64748B';
        ctx.textAlign = 'right';
        ctx.fillText('6eV', padL - 3, toY(6) + 3);
        ctx.fillText('3', padL - 3, toY(3) + 3);
        ctx.fillText('0', padL - 3, padT + ph + 2);
        ctx.textAlign = 'center';
        ctx.fillText('4', padL, h - 6);
        ctx.fillText('f (10¹⁴Hz)', padL + pw / 2, h - 6);
        ctx.fillText('19', padL + pw - 6, h - 6);

        // Đường lý thuyết K_max = h*f - A cho kim loại hiện tại
        const f0 = pe.A / (PE_H_EV_S * 1e14);
        const kAtMax = PE_H_EV_S * 1e14 * maxF - pe.A;
        if (f0 < maxF) {
          ctx.strokeStyle = '#059669'; ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(toX(Math.max(minF, f0)), toY(Math.max(0, PE_H_EV_S * 1e14 * Math.max(minF, f0) - pe.A)));
          ctx.lineTo(toX(maxF), toY(Math.min(maxK, kAtMax)));
          ctx.stroke();
          if (f0 >= minF) {
            ctx.fillStyle = '#047857'; ctx.font = 'bold 9px "JetBrains Mono", monospace';
            ctx.fillText(`f₀=${f0.toFixed(1)}`, toX(f0), toY(0) - 6);
          }
        }

        // Đường hồi quy thực nghiệm nếu đã ghi >= 2 điểm
        const fit = peFitPlanck();
        if (fit) {
          const fStart = Math.max(minF, -fit.intercept / Math.max(1e-4, fit.slope));
          ctx.strokeStyle = '#2563EB'; ctx.lineWidth = 1.6; ctx.setLineDash([4, 3]);
          ctx.beginPath();
          ctx.moveTo(toX(fStart), toY(Math.max(0, fit.slope * fStart + fit.intercept)));
          ctx.lineTo(toX(maxF), toY(Math.min(maxK, Math.max(0, fit.slope * maxF + fit.intercept))));
          ctx.stroke(); ctx.setLineDash([]);
        }

        // Các điểm đo Millikan đã ghi cho kim loại hiện tại
        pe.logs.filter(r => r.metal === pe.metal).forEach(r => {
          const px = toX(r.f14), py = toY(r.K);
          ctx.fillStyle = '#2563EB';
          ctx.beginPath(); ctx.moveTo(px, py - 4); ctx.lineTo(px + 4, py); ctx.lineTo(px, py + 4); ctx.lineTo(px - 4, py); ctx.closePath(); ctx.fill();
        });

        // Điểm trạng thái hiện tại (f, K_max)
        if (pe.f14 >= minF && pe.f14 <= maxF) {
          ctx.fillStyle = '#E11D48';
          ctx.beginPath(); ctx.arc(toX(pe.f14), toY(pe.K), 4.5, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      }
    }


    // =========================================================================
    // 12. GIAO THOA KẾ MICHELSON (ĐẠI HỌC – BẢN PRO)
    // =========================================================================
    const MC_GASES = {
      air: { name: 'Không khí', n0: 1.000293 },
      co2: { name: 'CO₂',       n0: 1.000450 },
      he:  { name: 'Heli',      n0: 1.000035 }
    };
    const MC_CELL_LEN_UM = 20000; // Chiều dài buồng khí L_c = 2.0 cm = 20000 µm

    const mc = {
      mode: 'mirror', gasKey: 'air',
      d: 0, P: 0, lam: 632.8,
      auto: false, dir: 1, wavePhase: 0,
      dragging: false, dragInited: false,
      mirrorGeom: { m2BaseX: 300, pxPerUm: 7.5 },
      logs: []
    };

    function mcCurrentOPD() {
      if (mc.mode === 'mirror') return 2 * mc.d;
      const n0 = MC_GASES[mc.gasKey]?.n0 || 1.000293;
      const dn = (n0 - 1) * mc.P;
      return 2 * dn * MC_CELL_LEN_UM; // µm
    }

    function mcCurrentIndex() {
      const n0 = MC_GASES[mc.gasKey]?.n0 || 1.000293;
      return 1 + (n0 - 1) * mc.P;
    }

    function mcToggle() {
      mc.auto = !mc.auto;
      document.getElementById('mc-btn-play').textContent = mc.auto ? '⏸ Dừng quét' : '▶ Quét tự động';
    }

    function mcReset() {
      mc.auto = false; mc.dir = 1;
      document.getElementById('mc-d').value = 0;
      const pEl = document.getElementById('mc-P'); if (pEl) pEl.value = 0;
      document.getElementById('mc-btn-play').textContent = '▶ Quét tự động';
      mcUpdate();
    }

    function mcSetMode(m) {
      mc.mode = m;
      ['mirror', 'gas'].forEach(k => {
        const b = document.getElementById('mc-m-' + k);
        if (!b) return;
        b.className = k === m
          ? 'mc-m-btn py-1.5 px-2 rounded-lg bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 font-bold transition'
          : 'mc-m-btn py-1.5 px-2 rounded-lg bg-slate-800 text-slate-300 border border-slate-700 font-semibold transition';
      });
      document.getElementById('mc-mirror-ctrl')?.classList.toggle('hidden', m !== 'mirror');
      document.getElementById('mc-gas-ctrl')?.classList.toggle('hidden', m !== 'gas');

      const setT = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
      setT('mc-mode-badge', m === 'mirror' ? 'Đo bước sóng λ' : `Buồng khí ${MC_GASES[mc.gasKey].name} (Đo n)`);
      setT('mc-dd-lbl', m === 'mirror' ? 'Dịch chuyển M₂ (Δd)' : 'Áp suất buồng khí P');
      setT('mc-graph-title', m === 'mirror'
        ? 'Tín hiệu Photodiode tại tâm màn: I(Δd) = I₀·cos²(2π·Δd / λ)'
        : 'Tín hiệu Photodiode tại tâm màn: I(P) = I₀·cos²(2π·(n−1)L_c / λ)');
      setT('mc-table-title', m === 'mirror'
        ? 'Thực hành đo bước sóng: λ = 2·Δd / ΔN'
        : 'Thực hành đo chiết suất khí: n = 1 + ΔN·λ / (2·L_c)');
      setT('mc-drag-hint', m === 'mirror'
        ? '↔ Kéo trực tiếp gương di động M₂ (bên phải) để quan sát vân giao thoa dịch chuyển'
        : '💡 Kéo thanh Áp suất P hoặc bấm Quét tự động để nạp khí vào buồng đặt trước gương M₂');
      mcUpdate();
      showToast(m === 'mirror' ? 'Chế độ Dịch chuyển gương M₂ đo bước sóng Laser λ.' : 'Chế độ Buồng khí (L = 2 cm): Bơm khí vào nhánh M₂ để đo chiết suất n!', 'info');
    }

    function mcSetGas(g) {
      mc.gasKey = MC_GASES[g] ? g : 'air';
      ['air', 'co2', 'he'].forEach(k => {
        const b = document.getElementById('mc-g-' + k);
        if (!b) return;
        b.className = k === mc.gasKey
          ? 'mc-g-btn px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 font-bold'
          : 'mc-g-btn px-2 py-0.5 rounded bg-slate-800 border border-slate-700 font-semibold';
      });
      if (mc.mode === 'gas') {
        const mb = document.getElementById('mc-mode-badge');
        if (mb) mb.textContent = `Buồng khí ${MC_GASES[mc.gasKey].name} (Đo n)`;
      }
      mcUpdate();
      showToast(`Đã nạp khí ${MC_GASES[mc.gasKey].name} (n₀ chuẩn = ${MC_GASES[mc.gasKey].n0.toFixed(6)})`, 'info');
    }

    function mcPresetLaser(lam, label) {
      document.getElementById('mc-lam').value = lam;
      mcUpdate();
      showToast(`Đã chọn nguồn Laser ${label} (λ = ${lam} nm • 1 vân = ${(lam / 2000).toFixed(4)} µm)`, 'info');
    }

    function mcNudge(delta) {
      if (mc.mode !== 'mirror') mcSetMode('mirror');
      const sl = document.getElementById('mc-d');
      const next = Math.max(0, Math.min(10, (parseFloat(sl.value) || 0) + delta));
      sl.value = next.toFixed(2);
      mcUpdate();
    }

    function mcStepHalfLambda() {
      if (mc.mode === 'mirror') {
        const halfLamUm = (mc.lam * 1e-3) / 2;
        const sl = document.getElementById('mc-d');
        const next = Math.min(10, (parseFloat(sl.value) || 0) + halfLamUm);
        sl.value = next.toFixed(3);
        mcUpdate();
        showToast(`Đã dịch gương +λ/2 = +${halfLamUm.toFixed(3)} µm ⇒ Hệ vân vừa dịch trọn 1 vân!`, 'success');
      } else {
        const n0 = MC_GASES[mc.gasKey].n0;
        const dP = (mc.lam * 1e-3) / Math.max(1e-6, 2 * (n0 - 1) * MC_CELL_LEN_UM);
        const sl = document.getElementById('mc-P');
        const next = Math.min(1.0, (parseFloat(sl.value) || 0) + dP);
        sl.value = next.toFixed(3);
        mcUpdate();
        showToast(`Đã tăng áp suất +${dP.toFixed(3)} atm ⇒ Hệ vân vừa dịch trọn 1 vân!`, 'success');
      }
    }

    function mcRecordSample() {
      const opd = mcCurrentOPD();
      const dN = opd / (mc.lam * 1e-3);
      if (dN < 0.8) {
        showToast('Hãy dịch gương M₂ (hoặc tăng áp suất P) để có ít nhất 1 vân dịch chuyển trước khi ghi đo!', 'info');
        return;
      }
      const jitter = (Math.random() - 0.5) * 0.08; // Sai số đếm mắt người ±0.04 vân
      const dNmeas = Math.max(0.5, dN + jitter);
      if (mc.mode === 'mirror') {
        const lamMeas = ((2 * mc.d) / dNmeas) * 1000; // nm
        const err = Math.abs((lamMeas - mc.lam) / mc.lam) * 100;
        mc.logs.unshift({
          mode: 'mirror', label: 'Đo λ', inputTxt: `${mc.d.toFixed(2)} µm`,
          dN: dNmeas, resultVal: lamMeas, resultTxt: `${lamMeas.toFixed(1)} nm`, err
        });
        showToast(`Ghi đo λ: Δd = ${mc.d.toFixed(2)} µm, ΔN = ${dNmeas.toFixed(2)} ⇒ λ_đo = ${lamMeas.toFixed(1)} nm`, 'success');
      } else {
        const dnMeas = (dNmeas * mc.lam * 1e-3) / (2 * MC_CELL_LEN_UM);
        const nMeas = 1 + dnMeas;
        const nTrue = mcCurrentIndex();
        const err = Math.abs((dnMeas - (nTrue - 1)) / Math.max(1e-7, nTrue - 1)) * 100;
        mc.logs.unshift({
          mode: 'gas', label: MC_GASES[mc.gasKey].name, inputTxt: `${mc.P.toFixed(2)} atm`,
          dN: dNmeas, resultVal: nMeas, resultTxt: nMeas.toFixed(6), err
        });
        showToast(`Ghi đo chiết suất: P = ${mc.P.toFixed(2)} atm, ΔN = ${dNmeas.toFixed(2)} ⇒ n_đo = ${nMeas.toFixed(6)}`, 'success');
      }
      if (mc.logs.length > 14) mc.logs.pop();
      mcRenderLogs();
    }

    function mcClearLogs() {
      mc.logs = [];
      mcRenderLogs();
    }

    function mcRenderLogs() {
      const tb = document.getElementById('mc-log-body');
      const avgEl = document.getElementById('mc-avg-res');
      if (!tb) return;
      if (!mc.logs.length) {
        tb.innerHTML = '<tr><td colspan="6" class="py-3 text-slate-500 font-sans">Dịch gương M₂ (hoặc bơm khí vào buồng) rồi bấm "📏 Ghi đo" để xác định λ hoặc chiết suất n...</td></tr>';
        if (avgEl) avgEl.textContent = 'Chưa có phép đo';
        return;
      }
      const sameMode = mc.logs.filter(r => r.mode === mc.mode);
      if (avgEl) {
        if (sameMode.length) {
          const avg = sameMode.reduce((s, r) => s + r.resultVal, 0) / sameMode.length;
          avgEl.textContent = mc.mode === 'mirror'
            ? `λ̄ = ${avg.toFixed(1)} nm (${sameMode.length} lần)`
            : `n̄ = ${avg.toFixed(6)} (${sameMode.length} lần)`;
        } else {
          avgEl.textContent = `${mc.logs.length} phép đo`;
        }
      }
      tb.innerHTML = mc.logs.map((r, i) => `
        <tr>
          <td class="py-1 px-1.5 text-slate-400">#${mc.logs.length - i}</td>
          <td class="py-1 px-1.5 text-cyan-300">${r.label}</td>
          <td class="py-1 px-1.5 text-amber-300">${r.inputTxt}</td>
          <td class="py-1 px-1.5 text-emerald-300">${r.dN.toFixed(2)}</td>
          <td class="py-1 px-1.5 text-violet-300 font-bold">${r.resultTxt}</td>
          <td class="py-1 px-1.5 text-rose-300">${r.err.toFixed(2)}%</td>
        </tr>
      `).join('');
    }

    function mcExportCSV() {
      if (!mc.logs.length) mcRecordSample();
      if (!mc.logs.length) return;
      let csv = '\uFEFFLan,Che do,Thong so (Delta d / P),So van Delta N,Ket qua do,Sai lech (%)\n';
      mc.logs.slice().reverse().forEach((r, i) => {
        csv += `${i + 1},${r.label},${r.inputTxt},${r.dN.toFixed(3)},${r.resultTxt},${r.err.toFixed(2)}\n`;
      });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
      a.download = `VLab_Michelson_${mc.mode}.csv`;
      a.click();
      showToast('Đã xuất bảng thực hành Giao thoa kế Michelson (.csv)!', 'success');
    }

    function mcInitDrag() {
      if (mc.dragInited) return;
      const cv = document.getElementById('cv-mc-opt');
      if (!cv) return;
      mc.dragInited = true;

      const updateFromClientX = (clientX) => {
        if (mc.mode !== 'mirror') return;
        const rect = cv.getBoundingClientRect();
        const mx = clientX - rect.left;
        const { m2BaseX, pxPerUm } = mc.mirrorGeom;
        const newD = Math.max(0, Math.min(10, (mx - m2BaseX) / Math.max(3, pxPerUm)));
        const sl = document.getElementById('mc-d');
        if (sl) sl.value = newD.toFixed(2);
        mcUpdate();
      };

      cv.addEventListener('mousedown', e => {
        if (mc.mode !== 'mirror') return;
        mc.dragging = true; mc.auto = false;
        document.getElementById('mc-btn-play').textContent = '▶ Quét tự động';
        updateFromClientX(e.clientX);
      });
      window.addEventListener('mousemove', e => { if (mc.dragging) updateFromClientX(e.clientX); });
      window.addEventListener('mouseup', () => { mc.dragging = false; });
      cv.addEventListener('touchstart', e => {
        if (mc.mode === 'mirror' && e.touches[0]) {
          if (e.cancelable) e.preventDefault();
          mc.dragging = true; mc.auto = false;
          document.getElementById('mc-btn-play').textContent = '▶ Quét tự động';
          updateFromClientX(e.touches[0].clientX);
        }
      }, { passive: false });
      window.addEventListener('touchmove', e => {
        if (mc.dragging && e.touches[0]) { if (e.cancelable) e.preventDefault(); updateFromClientX(e.touches[0].clientX); }
      }, { passive: false });
      window.addEventListener('touchend', () => { mc.dragging = false; });
      window.addEventListener('touchcancel', () => { mc.dragging = false; });
    }

    function mcDrawOptics() {
      const co = setupCanvas('cv-mc-opt');
      if (!co) return;
      const { ctx, w, h } = co;
      ctx.fillStyle = '#0b1220'; ctx.fillRect(0, 0, w, h);

      const rgb = wavelengthToRGB(mc.lam);
      const cx = w * 0.44, cy = h * 0.50;
      const srcX = 46;
      const m1Y = 34;
      const detY = h - 30;
      const m2BaseX = Math.min(w - 96, cx + Math.min(155, w * 0.30));
      const pxPerUm = Math.max(4.5, Math.min(7.2, (w - 40 - m2BaseX) / 10));
      mc.mirrorGeom = { m2BaseX, pxPerUm };
      const m2X = mc.mode === 'mirror' ? (m2BaseX + mc.d * pxPerUm) : (m2BaseX + 26);

      const opd = mcCurrentOPD();
      const dN = opd / (mc.lam * 1e-3);
      const I0 = Math.pow(Math.cos(Math.PI * dN), 2);
      const showWaves = !!document.getElementById('mc-waves')?.checked;
      const showComp = !!document.getElementById('mc-comp')?.checked;
      const isTilted = !!document.getElementById('mc-tilt')?.checked;

      // Vẽ chùm tia chính với hiệu ứng phát sáng Laser
      ctx.save();
      ctx.strokeStyle = rgb; ctx.lineWidth = 3;
      ctx.shadowColor = rgb; ctx.shadowBlur = 8;
      // Tia từ nguồn -> BS -> M2
      ctx.beginPath(); ctx.moveTo(srcX + 24, cy); ctx.lineTo(m2X, cy); ctx.stroke();
      // Tia từ BS -> M1 (trên) và BS -> Màn dò (dưới)
      ctx.beginPath(); ctx.moveTo(cx, m1Y + 8); ctx.lineTo(cx, cy); ctx.stroke();
      ctx.globalAlpha = 0.25 + 0.75 * I0;
      ctx.lineWidth = 2.5 + 2.2 * I0;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx, detY - 6); ctx.stroke();
      ctx.restore();

      // Vẽ các đỉnh sóng ánh sáng chuyển động dọc 2 nhánh giao thoa
      if (showWaves) {
        const wlPx = Math.max(14, (mc.lam / 632.8) * 20);
        const drawWaveSeg = (x1, y1, x2, y2, phaseShift, col, amp) => {
          const dist = Math.hypot(x2 - x1, y2 - y1);
          const ang = Math.atan2(y2 - y1, x2 - x1);
          ctx.save();
          ctx.translate(x1, y1); ctx.rotate(ang);
          ctx.strokeStyle = col; ctx.lineWidth = 1.3; ctx.globalAlpha = 0.75;
          ctx.beginPath();
          for (let s = 0; s <= dist; s += 2) {
            const wy = Math.sin((s / wlPx) * Math.PI * 2 - mc.wavePhase + phaseShift) * amp;
            s === 0 ? ctx.moveTo(s, wy) : ctx.lineTo(s, wy);
          }
          ctx.stroke(); ctx.restore();
        };
        drawWaveSeg(srcX + 24, cy, cx - 12, cy, 0, rgb, 4.5);
        drawWaveSeg(cx, cy - 12, cx, m1Y + 10, 0, '#93c5fd', 4.0);
        drawWaveSeg(cx + 12, cy, m2X - 4, cy, dN * Math.PI * 2, '#fde047', 4.0);
        // Sóng tổng hợp đi xuống màn dò D
        drawWaveSeg(cx, cy + 12, cx, detY - 8, 0, rgb, 1.5 + 5.5 * Math.sqrt(I0));
      }

      // Nguồn Laser bên trái
      ctx.fillStyle = '#334155'; ctx.strokeStyle = '#64748b'; ctx.lineWidth = 1.5;
      ctx.fillRect(10, cy - 16, srcX + 12, 32); ctx.strokeRect(10, cy - 16, srcX + 12, 32);
      ctx.fillStyle = rgb; ctx.fillRect(srcX + 20, cy - 5, 6, 10);
      ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 10px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
      ctx.fillText('LASER', 10 + (srcX + 12) / 2, cy + 3);

      // Gương bán mạ tách chùm BS (45°)
      ctx.save();
      ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(cx - 26, cy + 26); ctx.lineTo(cx + 26, cy - 26); ctx.stroke();
      ctx.strokeStyle = '#e0f2fe'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(cx - 25, cy + 25); ctx.lineTo(cx + 25, cy - 25); ctx.stroke();
      ctx.restore();
      ctx.fillStyle = '#7dd3fc'; ctx.font = 'bold 10px "JetBrains Mono", monospace'; ctx.textAlign = 'right';
      ctx.fillText('BS (45°)', cx - 22, cy - 16);

      // Bản bù quang trình C đặt song song BS ở nhánh 2
      if (showComp) {
        const cX = cx + 38;
        ctx.strokeStyle = 'rgba(16, 185, 129, 0.75)'; ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.moveTo(cX - 18, cy + 18); ctx.lineTo(cX + 18, cy - 18); ctx.stroke();
        ctx.fillStyle = '#6ee7b7'; ctx.font = '9px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText('Bản bù C', cX + 4, cy + 30);
      }

      // Buồng khí (hiện ở chế độ Đo chiết suất khí)
      if (mc.mode === 'gas') {
        const cellX = cx + 66, cellW = Math.max(48, m2X - cellX - 18);
        const alphaGas = 0.08 + mc.P * 0.42;
        ctx.fillStyle = `rgba(251, 191, 36, ${alphaGas})`;
        ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 1.6;
        ctx.fillRect(cellX, cy - 20, cellW, 40);
        ctx.strokeRect(cellX, cy - 20, cellW, 40);
        ctx.fillStyle = '#fde68a'; ctx.font = 'bold 9px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText(`Buồng khí (${mc.P.toFixed(2)} atm)`, cellX + cellW / 2, cy - 26);
      }

      // Gương cố định M1 (trên)
      ctx.fillStyle = '#cbd5e1'; ctx.fillRect(cx - 34, m1Y, 68, 8);
      ctx.fillStyle = '#38bdf8'; ctx.fillRect(cx - 34, m1Y + 7, 68, 2.5);
      ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 10px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
      ctx.fillText('Gương cố định M₁', cx, m1Y - 7);

      // Gương di động M2 (phải) + Thanh trượt Panme
      ctx.save();
      ctx.translate(m2X + 4, cy);
      if (isTilted) ctx.rotate(0.08);
      ctx.fillStyle = '#cbd5e1'; ctx.fillRect(-4, -34, 8, 68);
      ctx.fillStyle = '#f59e0b'; ctx.fillRect(-6, -34, 2.5, 68);
      ctx.restore();

      // Ray trượt Panme cho M2
      ctx.strokeStyle = '#475569'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(m2BaseX - 6, cy + 44); ctx.lineTo(w - 14, cy + 44); ctx.stroke();
      ctx.fillStyle = '#fbbf24'; ctx.fillRect(m2X - 2, cy + 34, 12, 14);
      ctx.fillStyle = '#fde68a'; ctx.font = 'bold 10px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
      ctx.fillText('M₂ (Di động)', Math.min(w - 42, m2X), cy - 42);
      if (mc.mode === 'mirror') {
        ctx.fillStyle = '#38bdf8'; ctx.font = '9px "JetBrains Mono", monospace';
        ctx.fillText(`Δd = ${mc.d.toFixed(2)} µm`, Math.min(w - 42, m2X), cy + 60);
      }

      // Màn thu / Cảm biến Photodiode D ở đáy
      ctx.fillStyle = '#1e293b'; ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.8;
      ctx.fillRect(cx - 44, detY - 6, 88, 18); ctx.strokeRect(cx - 44, detY - 6, 88, 18);
      ctx.fillStyle = rgb; ctx.globalAlpha = 0.25 + 0.75 * I0;
      ctx.beginPath(); ctx.arc(cx, detY + 3, 6, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 9px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
      ctx.fillText(`Màn & Photodiode (${Math.round(I0 * 100)}%)`, cx, detY + 24);

      ctx.restore();
    }

    function mcDrawFringes() {
      const cf = setupCanvas('cv-mc-fringe');
      if (!cf) return;
      const { ctx, w, h } = cf;
      ctx.fillStyle = '#05080f'; ctx.fillRect(0, 0, w, h);

      const cObj = ygWavelengthRGBObj(mc.lam);
      const opd = mcCurrentOPD();
      const dN = opd / (mc.lam * 1e-3);
      const phase = dN * Math.PI * 2;
      const isTilted = !!document.getElementById('mc-tilt')?.checked;

      const lbl = document.getElementById('mc-fringe-lbl');
      if (lbl) lbl.textContent = isTilted ? 'Màn quan sát vân thẳng song song (Fizeau)' : 'Màn quan sát vân đồng tâm (Haidinger)';

      if (!isTilted) {
        // Vân tròn đồng tâm Haidinger mượt theo từng bán kính
        const cx = w / 2, cy = h / 2;
        const maxR = Math.min(w, h) * 0.47;
        for (let r = maxR; r >= 1; r -= 1.4) {
          const rn = r / maxR;
          const I = Math.pow(Math.cos(rn * rn * 4.5 * Math.PI - phase / 2), 2);
          ctx.strokeStyle = `rgba(${cObj.r},${cObj.g},${cObj.b},${I})`;
          ctx.lineWidth = 2.0;
          ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
        }
        // Tâm vân
        const I0 = Math.pow(Math.cos(phase / 2), 2);
        ctx.fillStyle = `rgba(${cObj.r},${cObj.g},${cObj.b},${I0})`;
        ctx.beginPath(); ctx.arc(cx, cy, 4, 0, Math.PI * 2); ctx.fill();
      } else {
        // Vân thẳng song song (nghiêng nhẹ gương M2)
        const periodPx = Math.max(18, (mc.lam / 632.8) * 34);
        for (let px = 8; px < w - 8; px += 1.5) {
          const I = Math.pow(Math.cos(((px - w / 2) / periodPx) * Math.PI - phase / 2), 2);
          ctx.fillStyle = `rgba(${cObj.r},${cObj.g},${cObj.b},${I})`;
          ctx.fillRect(px, 8, 1.8, h - 16);
        }
      }

      // Khẩu độ tròn thị kính & chữ thập căn tâm Photodiode
      ctx.strokeStyle = 'rgba(226, 232, 240, 0.35)'; ctx.lineWidth = 1; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(w / 2, 8); ctx.lineTo(w / 2, h - 8); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(8, h / 2); ctx.lineTo(w - 8, h / 2); ctx.stroke();
      ctx.setLineDash([]);
      ctx.strokeStyle = 'rgba(251, 113, 133, 0.85)'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(w / 2, h / 2, 7, 0, Math.PI * 2); ctx.stroke();

      ctx.restore();
    }

    function mcDrawGraph() {
      const cg = setupCanvas('cv-mc-graph');
      if (!cg) return;
      const { ctx, w, h } = cg;
      ctx.fillStyle = '#FAFDFE'; ctx.fillRect(0, 0, w, h);

      const padL = 36, padR = 14, padT = 14, padB = 22;
      const pw = Math.max(10, w - padL - padR), ph = Math.max(10, h - padT - padB);

      ctx.strokeStyle = '#E6EFF9'; ctx.lineWidth = 1;
      for (let i = 0; i <= 4; i++) {
        const gy = padT + (i / 4) * ph;
        ctx.beginPath(); ctx.moveTo(padL, gy); ctx.lineTo(padL + pw, gy); ctx.stroke();
      }
      ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(padL, padT); ctx.lineTo(padL, padT + ph); ctx.lineTo(padL + pw, padT + ph); ctx.stroke();

      ctx.font = '9px "JetBrains Mono", monospace'; ctx.fillStyle = '#64748B';
      ctx.textAlign = 'right';
      ctx.fillText('100%', padL - 3, padT + 7);
      ctx.fillText('50%', padL - 3, padT + ph / 2 + 3);
      ctx.fillText('0%', padL - 3, padT + ph + 2);

      const lamUm = mc.lam * 1e-3;
      const rgb = wavelengthToRGB(mc.lam);

      if (mc.mode === 'mirror') {
        const winSpan = 2.4; // Cửa sổ quét 2.4 µm xung quanh mc.d
        const dMin = Math.max(0, mc.d - winSpan * 0.6);
        const dMax = dMin + winSpan;
        const toX = d => padL + ((d - dMin) / winSpan) * pw;
        const toY = I => padT + ph - I * ph;

        ctx.textAlign = 'center';
        ctx.fillText(`${dMin.toFixed(1)}µm`, padL + 8, h - 6);
        ctx.fillText(`Δd = ${mc.d.toFixed(2)}µm`, padL + pw / 2, h - 6);
        ctx.fillText(`${dMax.toFixed(1)}µm`, padL + pw - 10, h - 6);

        ctx.strokeStyle = rgb; ctx.lineWidth = 2.2; ctx.beginPath();
        for (let i = 0; i <= 140; i++) {
          const dd = dMin + (i / 140) * winSpan;
          const I = Math.pow(Math.cos(Math.PI * (2 * dd) / lamUm), 2);
          i ? ctx.lineTo(toX(dd), toY(I)) : ctx.moveTo(toX(dd), toY(I));
        }
        ctx.stroke();

        const Icur = Math.pow(Math.cos(Math.PI * (2 * mc.d) / lamUm), 2);
        ctx.fillStyle = '#2563EB';
        ctx.beginPath(); ctx.arc(toX(mc.d), toY(Icur), 4.5, 0, Math.PI * 2); ctx.fill();
      } else {
        const n0 = MC_GASES[mc.gasKey].n0;
        const toX = p => padL + p * pw;
        const toY = I => padT + ph - I * ph;
        ctx.textAlign = 'center';
        ctx.fillText('0 atm', padL + 8, h - 6);
        ctx.fillText('0.5 atm', padL + pw / 2, h - 6);
        ctx.fillText('1.0 atm', padL + pw - 12, h - 6);

        ctx.strokeStyle = rgb; ctx.lineWidth = 2.1; ctx.beginPath();
        for (let i = 0; i <= 180; i++) {
          const p = i / 180;
          const opd = 2 * (n0 - 1) * p * MC_CELL_LEN_UM;
          const I = Math.pow(Math.cos(Math.PI * opd / lamUm), 2);
          i ? ctx.lineTo(toX(p), toY(I)) : ctx.moveTo(toX(p), toY(I));
        }
        ctx.stroke();

        const opdCur = 2 * (n0 - 1) * mc.P * MC_CELL_LEN_UM;
        const Icur = Math.pow(Math.cos(Math.PI * opdCur / lamUm), 2);
        ctx.fillStyle = '#2563EB';
        ctx.beginPath(); ctx.arc(toX(mc.P), toY(Icur), 4.5, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    function mcUpdate() {
      mcInitDrag();
      mc.d = parseFloat(document.getElementById('mc-d')?.value || 0);
      mc.P = parseFloat(document.getElementById('mc-P')?.value || 0);
      mc.lam = parseFloat(document.getElementById('mc-lam')?.value || 632.8);

      const opd = mcCurrentOPD();
      const dN = opd / (mc.lam * 1e-3);
      const I0 = Math.pow(Math.cos(Math.PI * dN), 2);
      const nCur = mcCurrentIndex();

      const setT = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
      setT('mc-d-val', mc.d.toFixed(2));
      setT('mc-P-val', mc.P.toFixed(2));
      setT('mc-n-val', nCur.toFixed(6));
      setT('mc-lam-val', mc.lam.toFixed(1));

      if (mc.mode === 'mirror') {
        setT('mc-dd', mc.d.toFixed(2) + ' µm');
        setT('mc-dd-sub', `${(mc.d / (mc.lam * 1e-3)).toFixed(2)} λ`);
      } else {
        setT('mc-dd', mc.P.toFixed(2) + ' atm');
        setT('mc-dd-sub', `n = ${nCur.toFixed(5)}`);
      }
      setT('mc-opd', opd.toFixed(2) + ' µm');
      setT('mc-phase', `Δφ = ${(dN * 2).toFixed(2)}π rad`);
      setT('mc-dN', dN.toFixed(2) + ' vân');
      setT('mc-dN-int', `Đếm nguyên: ${Math.floor(dN + 0.5)} vân`);
      setT('mc-I0', Math.round(I0 * 100) + '%');
      setT('mc-I0-state', I0 > 0.85 ? 'Cực đại sáng' : I0 < 0.15 ? 'Cực tiểu tối' : 'Trung gian');

      mcDrawOptics();
      mcDrawFringes();
      mcDrawGraph();
      updateAITutorContextUI();
    }

    function stepMichelson(dt) {
      const scale = document.getElementById('mc-slow')?.checked ? 0.5 : 1.0;
      const effDt = dt * scale;
      if (document.getElementById('mc-waves')?.checked) {
        mc.wavePhase = (mc.wavePhase + effDt * 8.0) % (Math.PI * 200);
        mcDrawOptics();
      }
      if (mc.auto) {
        if (mc.mode === 'mirror') {
          mc.d += effDt * 0.42 * mc.dir;
          if (mc.d >= 10) { mc.d = 10; mc.dir = -1; }
          if (mc.d <= 0) { mc.d = 0; mc.dir = 1; }
          document.getElementById('mc-d').value = mc.d.toFixed(2);
        } else {
          mc.P += effDt * 0.12 * mc.dir;
          if (mc.P >= 1.0) { mc.P = 1.0; mc.dir = -1; }
          if (mc.P <= 0) { mc.P = 0; mc.dir = 1; }
          document.getElementById('mc-P').value = mc.P.toFixed(2);
        }
        mcUpdate();
      }
    }


    // =========================================================================
    // 13. KHỐI PHỔ KẾ & LỰC LORENTZ (ĐẠI HỌC – BẢN PRO)
    // =========================================================================
    const LOR_AMU = 1.660539e-27;
    const LOR_E   = 1.6021766e-19;
    const LOR_P = {
      e:    { m: 9.1094e-31,     q: -LOR_E,      mU: 0.00055, qE: -1, lbl: 'e⁻',    name: 'Electron', col: '#0284C7' },
      p:    { m: 1.00728*LOR_AMU, q:  LOR_E,     mU: 1.007,   qE:  1, lbl: 'p⁺',    name: 'Proton',   col: '#059669' },
      d:    { m: 2.01355*LOR_AMU, q:  LOR_E,     mU: 2.014,   qE:  1, lbl: 'd⁺',    name: 'Deuteron', col: '#0D9488' },
      a:    { m: 4.00151*LOR_AMU, q:  2*LOR_E,   mU: 4.002,   qE:  2, lbl: 'α',     name: 'Hạt α',    col: '#D97706' },
      c12:  { m: 12.0000*LOR_AMU, q:  LOR_E,     mU: 12.000,  qE:  1, lbl: '¹²C⁺',  name: 'Cacbon-12',col: '#7C3AED' },
      c14:  { m: 14.0032*LOR_AMU, q:  LOR_E,     mU: 14.003,  qE:  1, lbl: '¹⁴C⁺',  name: 'Cacbon-14',col: '#E11D48' },
      u235: { m: 235.044*LOR_AMU, q:  LOR_E,     mU: 235.04,  qE:  1, lbl: '²³⁵U⁺', name: 'Urani-235',col: '#2563EB' },
      u238: { m: 238.051*LOR_AMU, q:  LOR_E,     mU: 238.05,  qE:  1, lbl: '²³⁸U⁺', name: 'Urani-238',col: '#DC2626' }
    };

    const LOR_MIXTURES = {
      carbon:  { label: 'Carbon (¹²C⁺ + ¹⁴C⁺)', keys: ['c12', 'c14'], defU: 4.0, defB: 0.40 },
      light:   { label: 'Nhẹ (p⁺ + d⁺ + α)',    keys: ['p', 'd', 'a'], defU: 2.0, defB: 0.20 },
      uranium: { label: 'Urani (²³⁵U⁺ + ²³⁸U⁺)', keys: ['u235', 'u238'], defU: 6.0, defB: 0.80 },
      opp:     { label: 'Trái dấu (e⁻ + p⁺)',   keys: ['e', 'p'], defU: 2.0, defB: 0.20 }
    };

    const lor = {
      mode: 'single', mixKey: 'carbon', graphMode: 'spec',
      key: 'p', U: 2.0, B: 0.20, bDir: 1, // +1 = ⊗ (vào trong), -1 = ⊙ (ra ngoài)
      running: false, beams: [], impacts: [], logs: [], R: 0.032
    };

    function lorCalcPhysics(pKey, Ukv, Bt) {
      const p = LOR_P[pKey] || LOR_P.p;
      const v = Math.sqrt((2 * Math.abs(p.q) * Ukv * 1000) / p.m);
      const R = (p.m * v) / (Math.abs(p.q) * Bt); // m
      const T = (2 * Math.PI * p.m) / (Math.abs(p.q) * Bt); // s
      const Fl = Math.abs(p.q) * v * Bt; // N
      // Quy tắc bàn tay trái/phải: hạt bay sang phải (+x), B hướng vào trong (+z, bDir=+1)
      // v x B = (+x) x (+z) = -y (lên trên màn hình Canvas vì y hướng xuống) -> q > 0 lệch lên (-1), q < 0 lệch xuống (+1)
      const deflSign = (p.q > 0 ? -1 : 1) * lor.bDir;
      return { p, v, R, D: 2 * R, T, fc: 1 / T, Fl, deflSign };
    }

    function lorActiveKeys() {
      return lor.mode === 'single' ? [lor.key] : (LOR_MIXTURES[lor.mixKey]?.keys || ['c12', 'c14']);
    }

    function lorSetMode(m) {
      lor.mode = m;
      ['single', 'beam'].forEach(k => {
        const b = document.getElementById('lor-m-' + k);
        if (!b) return;
        b.className = k === m
          ? 'lor-m-btn py-1.5 px-2 rounded-lg bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 font-bold transition'
          : 'lor-m-btn py-1.5 px-2 rounded-lg bg-slate-800 text-slate-300 border border-slate-700 font-semibold transition';
      });
      document.getElementById('lor-single-panel')?.classList.toggle('hidden', m !== 'single');
      document.getElementById('lor-beam-panel')?.classList.toggle('hidden', m !== 'beam');
      if (m === 'beam') {
        lorSetMixture(lor.mixKey);
      } else {
        lorUpdate();
        lorToggle();
      }
    }

    function lorSetMixture(mk) {
      lor.mixKey = LOR_MIXTURES[mk] ? mk : 'carbon';
      Object.keys(LOR_MIXTURES).forEach(k => {
        const b = document.getElementById('lor-mix-' + k);
        if (!b) return;
        b.className = k === lor.mixKey
          ? 'lor-mix-btn py-1.5 px-2 rounded-lg bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 font-bold'
          : 'lor-mix-btn py-1.5 px-2 rounded-lg bg-slate-800 border border-slate-700 font-semibold';
      });
      const mix = LOR_MIXTURES[lor.mixKey];
      document.getElementById('lor-U').value = mix.defU;
      document.getElementById('lor-B').value = mix.defB;
      lor.impacts = [];
      lorUpdate();
      lorToggle();
      showToast(`Đang tách chùm đồng vị: ${mix.label}`, 'info');
    }

    function lorSetParticle(k) {
      lor.key = LOR_P[k] ? k : 'p';
      document.querySelectorAll('.lor-p-btn').forEach(b => {
        b.className = 'lor-p-btn py-1.5 rounded-lg bg-slate-800 border border-slate-700 font-semibold';
      });
      const act = document.getElementById('lor-p-' + lor.key);
      if (act) act.className = 'lor-p-btn py-1.5 rounded-lg bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 font-bold';
      lorUpdate();
      lorToggle();
    }

    function lorFlipB() {
      lor.bDir *= -1;
      lorUpdate();
      lorToggle();
      showToast(lor.bDir > 0 ? 'Đã đảo từ trường B: ⊗ Hướng vào trong mặt phẳng!' : 'Đã đảo từ trường B: ⊙ Hướng ra ngoài mặt phẳng!', 'info');
    }

    function lorSetGraphMode(mode) {
      lor.graphMode = mode;
      ['spec', 'rb'].forEach(m => {
        const b = document.getElementById('lor-gm-' + m);
        if (!b) return;
        b.className = m === mode
          ? 'lor-gm-btn px-2.5 py-1 rounded-lg bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 font-bold transition'
          : 'lor-gm-btn px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 border border-slate-700 font-medium transition';
      });
      const sub = document.getElementById('lor-graph-sub');
      if (sub) sub.textContent = mode === 'spec' ? 'Vị trí vết đập 2R (cm)' : 'Sự phụ thuộc R(B) = √(2mU/|q|) / B';
      lorDrawGraph();
    }

    function lorToggle() {
      const keys = lorActiveKeys();
      if (!document.getElementById('lor-keep')?.checked) lor.impacts = [];
      lor.beams = keys.map((k, idx) => {
        const ph = lorCalcPhysics(k, lor.U, lor.B);
        return {
          key: k, ph,
          stage: 'accel', // 'accel' -> 'mag' -> 'hit'
          accelP: 0, arcP: 0, flash: 0,
          speedMul: 0.72 + idx * 0.06
        };
      });
      lor.running = true;
    }

    function lorReset() {
      lor.running = false;
      lor.beams = [];
      lor.impacts = [];
      lorUpdate();
    }

    function lorRecordSample() {
      const keys = lorActiveKeys();
      keys.forEach(k => {
        const ph = lorCalcPhysics(k, lor.U, lor.B);
        const jitter = 1 + (Math.random() - 0.5) * 0.008;
        const Rmeas = ph.R * jitter;
        const mMeasKg = (Math.abs(ph.p.q) * lor.B * lor.B * Rmeas * Rmeas) / (2 * lor.U * 1000);
        const mMeasU = mMeasKg / LOR_AMU;
        lor.logs.unshift({
          lbl: ph.p.lbl, U: lor.U, B: lor.B,
          Dcm: Rmeas * 200, mMeasU, mq: ph.p.mU / Math.abs(ph.p.qE)
        });
      });
      if (lor.logs.length > 16) lor.logs.length = 16;
      lorRenderLogs();
      showToast(`Đã ghi nhận ${keys.length} vết khối phổ vào bảng thực hành!`, 'success');
    }

    function lorClearLogs() {
      lor.logs = [];
      lorRenderLogs();
    }

    function lorRenderLogs() {
      const tb = document.getElementById('lor-log-body');
      if (!tb) return;
      if (!lor.logs.length) {
        tb.innerHTML = '<tr><td colspan="5" class="py-3 text-slate-500 font-sans">Bấm "🚀 Bắn chùm" và "📏 Ghi vết" để đo khối lượng nguyên tử &amp; so sánh các đồng vị...</td></tr>';
        return;
      }
      tb.innerHTML = lor.logs.map(r => `
        <tr>
          <td class="py-1 px-1.5 font-bold text-slate-200">${r.lbl}</td>
          <td class="py-1 px-1.5 text-cyan-300">${r.U.toFixed(1)}kV/${r.B.toFixed(2)}T</td>
          <td class="py-1 px-1.5 text-emerald-300 font-bold">${r.Dcm < 1 ? r.Dcm.toFixed(3) : r.Dcm.toFixed(2)}</td>
          <td class="py-1 px-1.5 text-amber-300">${r.mMeasU < 0.01 ? r.mMeasU.toFixed(5) : r.mMeasU.toFixed(2)}</td>
          <td class="py-1 px-1.5 text-violet-300">${r.mq < 0.01 ? r.mq.toFixed(5) : r.mq.toFixed(2)}</td>
        </tr>
      `).join('');
    }

    function lorExportCSV() {
      if (!lor.logs.length) lorRecordSample();
      let csv = '\uFEFFHat,U (kV),B (T),Vi tri vet 2R (cm),Khoi luong do m (u),Ti so m/q (u/e)\n';
      lor.logs.slice().reverse().forEach(r => {
        csv += `${r.lbl},${r.U.toFixed(2)},${r.B.toFixed(2)},${r.Dcm.toFixed(4)},${r.mMeasU.toFixed(5)},${r.mq.toFixed(5)}\n`;
      });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
      a.download = `VLab_KhoiPhoKe_Lorentz.csv`;
      a.click();
      showToast('Đã xuất bảng số liệu Khối phổ kế (.csv)!', 'success');
    }

    function lorUpdate() {
      lor.U = parseFloat(document.getElementById('lor-U')?.value || 2.0);
      lor.B = parseFloat(document.getElementById('lor-B')?.value || 0.20);
      document.getElementById('lor-U-val').textContent = lor.U.toFixed(1);
      document.getElementById('lor-B-val').textContent = lor.B.toFixed(2);

      const keys = lorActiveKeys();
      const primary = lorCalcPhysics(keys[0], lor.U, lor.B);
      lor.R = primary.R;

      const setT = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
      setT('lor-b-badge', `B = ${lor.B.toFixed(2)} T (${lor.bDir > 0 ? '⊗ Vào trong' : '⊙ Ra ngoài'})`);

      if (lor.mode === 'single') {
        const Rcm = primary.R * 100;
        setT('lor-R', (Rcm < 1 ? Rcm.toFixed(3) : Rcm.toFixed(2)) + ' cm');
        setT('lor-2R', (Rcm * 2 < 1 ? (Rcm * 2).toFixed(3) : (Rcm * 2).toFixed(2)) + ' cm');
        setT('lor-mq', `m/q = ${(primary.p.mU / Math.abs(primary.p.qE) < 0.01 ? (primary.p.mU / Math.abs(primary.p.qE)).toFixed(5) : (primary.p.mU / Math.abs(primary.p.qE)).toFixed(2))} u/e`);
        setT('lor-sep', primary.deflSign < 0 ? 'Lệch lên trên' : 'Lệch xuống dưới');
        setT('lor-v', (primary.v / 1000).toFixed(0) + ' km/s');
        setT('lor-fl', `F_L = ${(primary.Fl * 1e14).toFixed(2)}×10⁻¹⁴ N`);
        setT('lor-T', (primary.T * 1e6).toFixed(3) + ' µs');
        setT('lor-fc', `f_c = ${(primary.fc / 1e6).toFixed(2)} MHz`);
      } else {
        const list = keys.map(k => lorCalcPhysics(k, lor.U, lor.B));
        const rMin = Math.min(...list.map(x => x.R * 100));
        const rMax = Math.max(...list.map(x => x.R * 100));
        const delta2R = (rMax - rMin) * 2;
        setT('lor-R', `${rMin.toFixed(1)}–${rMax.toFixed(1)} cm`);
        setT('lor-2R', `Δ(2R) = ${delta2R.toFixed(2)} cm`);
        setT('lor-mq', `${keys.length} chùm đồng vị`);
        setT('lor-sep', LOR_MIXTURES[lor.mixKey].label);
        setT('lor-v', `${(list[0].v / 1000).toFixed(0)} km/s`);
        setT('lor-fl', `Tách khe: ${delta2R.toFixed(2)} cm`);
        setT('lor-T', `${(list[0].T * 1e6).toFixed(2)} µs`);
        setT('lor-fc', `B = ${lor.B.toFixed(2)} T`);
      }

      // Cập nhật thông số cho các chùm đang hiển thị
      lor.beams.forEach(b => { b.ph = lorCalcPhysics(b.key, lor.U, lor.B); });

      lorDrawGraph();
      updateAITutorContextUI();
    }

    function lorDrawArrow(ctx, x1, y1, x2, y2, color, label) {
      const dx = x2 - x1, dy = y2 - y1;
      if (Math.hypot(dx, dy) < 6) return;
      ctx.save();
      ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      const a = Math.atan2(dy, dx);
      ctx.beginPath();
      ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - 7 * Math.cos(a - 0.42), y2 - 7 * Math.sin(a - 0.42));
      ctx.lineTo(x2 - 7 * Math.cos(a + 0.42), y2 - 7 * Math.sin(a + 0.42));
      ctx.closePath(); ctx.fill();
      if (label) {
        ctx.font = 'bold 9px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText(label, x2 + Math.cos(a) * 11, y2 + Math.sin(a) * 11 + 3);
      }
      ctx.restore();
    }

    function stepLorentz(dt) {
      const scale = document.getElementById('lor-slow')?.checked ? 0.5 : 1.0;
      const effDt = dt * scale;

      if (lor.running && lor.beams.length) {
        let allHit = true;
        lor.beams.forEach(b => {
          if (b.stage === 'accel') {
            b.accelP += effDt * 2.2;
            if (b.accelP >= 1) { b.accelP = 1; b.stage = 'mag'; }
            allHit = false;
          } else if (b.stage === 'mag') {
            b.arcP += effDt * b.speedMul;
            if (b.arcP >= 1) {
              b.arcP = 1; b.stage = 'hit'; b.flash = 1.0;
              lor.impacts.push({ key: b.key, Dcm: b.ph.D * 100, deflSign: b.ph.deflSign, col: b.ph.p.col, lbl: b.ph.p.lbl });
              if (lor.impacts.length > 24) lor.impacts.shift();
              lorDrawGraph();
            } else {
              allHit = false;
            }
          } else if (b.flash > 0) {
            b.flash = Math.max(0, b.flash - dt * 2.0);
          }
        });
        if (allHit) lor.running = false;
      }

      // === VẼ BUỒNG KHỐI PHỔ KẾ TƯƠNG TÁC SÁNG ===
      const c = setupCanvas('cv-lor');
      if (!c) return;
      const { ctx, w, h } = c;

      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#F5FAFF'); bg.addColorStop(1, '#FFFFFF');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

      const wallX = Math.max(96, w * 0.21);
      const slitY = h * 0.50;

      // Vùng 1: Buồng gia tốc điện trường U (bên trái wallX)
      ctx.fillStyle = '#FEF3C7';
      ctx.fillRect(14, slitY - 36, wallX - 24, 72);
      ctx.strokeStyle = '#F59E0B'; ctx.lineWidth = 1.5;
      ctx.strokeRect(14, slitY - 36, wallX - 24, 72);

      // Nguồn ion & Mũi tên điện trường gia tốc
      ctx.fillStyle = '#B45309'; ctx.font = 'bold 9px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
      ctx.fillText('NGUỒN ION', 14 + (wallX - 24) / 2, slitY - 42);
      ctx.fillText(`U = ${lor.U.toFixed(1)} kV`, 14 + (wallX - 24) / 2, slitY + 49);
      ctx.strokeStyle = 'rgba(217, 119, 6, 0.55)'; ctx.lineWidth = 1.4;
      [-14, 14].forEach(dy => {
        ctx.beginPath(); ctx.moveTo(26, slitY + dy); ctx.lineTo(wallX - 20, slitY + dy); ctx.stroke();
      });

      // Vùng 2: Buồng từ trường đều B (bên phải wallX)
      ctx.fillStyle = lor.bDir > 0 ? 'rgba(224, 242, 254, 0.55)' : 'rgba(209, 250, 229, 0.55)';
      ctx.fillRect(wallX, 12, w - wallX - 12, h - 24);
      ctx.strokeStyle = lor.bDir > 0 ? '#93C5FD' : '#6EE7B7'; ctx.lineWidth = 1.6;
      ctx.strokeRect(wallX, 12, w - wallX - 12, h - 24);

      // Lưới ký hiệu từ trường ⊗ (vào trong) hoặc ⊙ (ra ngoài)
      ctx.fillStyle = lor.bDir > 0 ? 'rgba(37, 99, 235, 0.25)' : 'rgba(5, 150, 105, 0.28)';
      ctx.font = '13px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
      for (let gx = wallX + 30; gx < w - 22; gx += 44) {
        for (let gy = 34; gy < h - 20; gy += 40) {
          ctx.fillText(lor.bDir > 0 ? '⊗' : '⊙', gx, gy);
        }
      }

      // Tính thang đo tuyến tính theo bán kính lớn nhất của tập hạt đang chọn
      const keys = lorActiveKeys();
      const activePhys = keys.map(k => lorCalcPhysics(k, lor.U, lor.B));
      const maxDcm = Math.max(0.2, ...activePhys.map(x => x.D * 100));
      const useLog = lor.mode === 'beam' && lor.mixKey === 'opp'; // e- và p+ lệch nhau ~43 lần bán kính
      const maxSpanPx = Math.min(h * 0.43, w - wallX - 36);
      const mapRpx = (Dcm) => {
        if (useLog) {
          const norm = Math.log10(Dcm * 20 + 1) / Math.log10(maxDcm * 20 + 1);
          return Math.max(16, norm * maxSpanPx * 0.48);
        }
        return Math.max(12, (Dcm / (maxDcm * 1.15)) * (maxSpanPx * 0.48));
      };

      const scaleTag = document.getElementById('lor-scale-tag');
      if (scaleTag) {
        scaleTag.textContent = useLog
          ? 'Thang log (e⁻ vs p⁺)'
          : `Thang tuyến tính • 2R max: ${(maxDcm * 1.15).toFixed(1)} cm`;
      }

      // Bản dò Detector dọc theo tường x = wallX (chừa khe hẹp S ở slitY)
      ctx.fillStyle = '#334155';
      ctx.fillRect(wallX - 5, 12, 7, slitY - 22);
      ctx.fillRect(wallX - 5, slitY + 10, 7, h - 12 - (slitY + 10));
      // Dải phim cảm quang xanh trên mặt bản dò
      ctx.fillStyle = '#0EA5E9';
      ctx.fillRect(wallX - 1, 14, 3, slitY - 26);
      ctx.fillRect(wallX - 1, slitY + 12, 3, h - 28 - slitY);

      // Vạch chia thước cm dọc theo bản dò (chế độ tuyến tính)
      if (!useLog) {
        ctx.font = '8px "JetBrains Mono", monospace'; ctx.fillStyle = '#64748B'; ctx.textAlign = 'right';
        const stepCm = maxDcm > 50 ? 20 : maxDcm > 15 ? 5 : maxDcm > 4 ? 2 : 0.5;
        for (let cm = stepCm; cm <= maxDcm * 1.12; cm += stepCm) {
          const dPx = mapRpx(cm) * 2;
          [-1, 1].forEach(sgn => {
            const yy = slitY + sgn * dPx;
            if (yy > 20 && yy < h - 18) {
              ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 1;
              ctx.beginPath(); ctx.moveTo(wallX - 9, yy); ctx.lineTo(wallX - 4, yy); ctx.stroke();
              if (cm % (stepCm * 2) === 0 || stepCm >= 1) {
                ctx.fillText(`${cm.toFixed(stepCm < 1 ? 1 : 0)}`, wallX - 11, yy + 3);
              }
            }
          });
        }
      }

      // Vẽ quỹ đạo dự kiến (nét đứt mảnh) cho các hạt đang chọn
      activePhys.forEach(ph => {
        const rPx = mapRpx(ph.D * 100);
        const cy = slitY + ph.deflSign * rPx;
        ctx.strokeStyle = ph.p.col + '45'; ctx.lineWidth = 1.5; ctx.setLineDash([4, 4]);
        ctx.beginPath();
        if (ph.deflSign < 0) ctx.arc(wallX, cy, rPx, Math.PI / 2, -Math.PI / 2, true);
        else ctx.arc(wallX, cy, rPx, -Math.PI / 2, Math.PI / 2, false);
        ctx.stroke(); ctx.setLineDash([]);
      });

      // Vẽ các vết đập đã lưu trên bản dò
      lor.impacts.forEach(imp => {
        const rPx = mapRpx(imp.Dcm);
        const hitY = slitY + imp.deflSign * 2 * rPx;
        if (hitY > 14 && hitY < h - 14) {
          ctx.fillStyle = imp.col;
          ctx.beginPath(); ctx.arc(wallX + 1, hitY, 4.2, 0, Math.PI * 2); ctx.fill();
        }
      });

      // Vẽ các hạt đang bay + Quỹ đạo phát sáng + Vectơ v & F_L
      const showVec = !!document.getElementById('lor-vec')?.checked;
      lor.beams.forEach(b => {
        const ph = b.ph;
        const rPx = mapRpx(ph.D * 100);
        const cy = slitY + ph.deflSign * rPx;
        const srcX = 22;

        // Vệt gia tốc từ nguồn -> khe S
        const curAx = srcX + (wallX - srcX) * b.accelP;
        ctx.strokeStyle = ph.p.col; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.moveTo(srcX, slitY); ctx.lineTo(curAx, slitY); ctx.stroke();

        let px = curAx, py = slitY, vxDir = 1, vyDir = 0;

        if (b.stage === 'mag' || b.stage === 'hit') {
          ctx.strokeStyle = ph.p.col; ctx.lineWidth = 3;
          ctx.beginPath();
          const aStart = ph.deflSign < 0 ? Math.PI / 2 : -Math.PI / 2;
          const aCur = ph.deflSign < 0 ? (Math.PI / 2 - Math.PI * b.arcP) : (-Math.PI / 2 + Math.PI * b.arcP);
          ctx.arc(wallX, cy, rPx, aStart, aCur, ph.deflSign < 0);
          ctx.stroke();

          px = wallX + Math.cos(aCur) * rPx;
          py = cy + Math.sin(aCur) * rPx;
          // Tiếp tuyến vận tốc & hướng tâm lực Lorentz
          vxDir = ph.deflSign < 0 ? Math.sin(aCur) : -Math.sin(aCur);
          vyDir = ph.deflSign < 0 ? -Math.cos(aCur) : Math.cos(aCur);

          if (showVec && b.stage === 'mag') {
            lorDrawArrow(ctx, px, py, px + vxDir * 30, py + vyDir * 30, '#2563EB', 'v');
            const fxDir = (wallX - px) / Math.max(1, rPx), fyDir = (cy - py) / Math.max(1, rPx);
            lorDrawArrow(ctx, px, py, px + fxDir * 28, py + fyDir * 28, '#DC2626', 'F_L');
          }

          if (b.stage === 'hit') {
            if (b.flash > 0.05) {
              ctx.strokeStyle = ph.p.col; ctx.globalAlpha = b.flash; ctx.lineWidth = 2;
              ctx.beginPath(); ctx.arc(px, py, 6 + (1 - b.flash) * 18, 0, Math.PI * 2); ctx.stroke();
              ctx.globalAlpha = 1;
            }
            ctx.fillStyle = ph.p.col; ctx.font = 'bold 10px "JetBrains Mono", monospace'; ctx.textAlign = 'left';
            ctx.fillText(`${ph.p.lbl} (${(ph.D * 100).toFixed(1)}cm)`, wallX + 10, py + (ph.deflSign < 0 ? 12 : -4));
          }
        }

        // Hạt tích điện chuyển động
        ctx.fillStyle = ph.p.col;
        ctx.beginPath(); ctx.arc(px, py, 5.5, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 1.5; ctx.stroke();
      });

      // Nhãn khe chuẩn trực S
      ctx.fillStyle = '#0F172A'; ctx.font = 'bold 9px "JetBrains Mono", monospace'; ctx.textAlign = 'left';
      ctx.fillText('Khe S', wallX + 8, slitY + 3);
      ctx.restore();
    }

    function lorDrawGraph() {
      const c = setupCanvas('cv-lor-spec');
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

      ctx.font = '9px "JetBrains Mono", monospace';
      const keys = lorActiveKeys();
      const activePhys = keys.map(k => lorCalcPhysics(k, lor.U, lor.B));

      if (lor.graphMode === 'spec') {
        const maxD = Math.max(1, ...activePhys.map(x => x.D * 100), ...lor.impacts.map(x => x.Dcm)) * 1.18;
        const toX = d => padL + Math.min(1, Math.max(0, d / maxD)) * pw;
        ctx.fillStyle = '#64748B'; ctx.textAlign = 'right';
        ctx.fillText('Đỉnh', padL - 4, padT + 7);
        ctx.fillText('0', padL - 4, padT + ph + 2);
        ctx.textAlign = 'center';
        ctx.fillText('0 cm', padL, h - 6);
        ctx.fillText(`${(maxD / 2).toFixed(1)} cm`, padL + pw / 2, h - 6);
        ctx.fillText(`${maxD.toFixed(1)} cm`, padL + pw - 10, h - 6);

        // Vẽ phổ Gaussian cho từng vạch khối phổ đang hoạt động
        activePhys.forEach((pInfo, idx) => {
          const d0 = pInfo.D * 100;
          const sig = Math.max(0.08, maxD * 0.018);
          ctx.strokeStyle = pInfo.p.col; ctx.lineWidth = 2.2; ctx.beginPath();
          for (let i = 0; i <= 140; i++) {
            const xVal = (i / 140) * maxD;
            const yVal = Math.exp(-0.5 * Math.pow((xVal - d0) / sig, 2));
            const px = toX(xVal), py = padT + ph - yVal * (ph * 0.82);
            i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
          }
          ctx.stroke();

          ctx.fillStyle = pInfo.p.col; ctx.font = 'bold 9px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
          ctx.fillText(`${pInfo.p.lbl}`, toX(d0), padT + 10 + (idx % 2) * 11);
        });
      } else {
        // Đồ thị R(B) = C / B với B ∈ [0.05, 1.00] T
        const pInfo = activePhys[0];
        const Cconst = pInfo.R * lor.B * 100; // R(cm) * B(T)
        const maxR = Math.min(200, Math.max(5, Cconst / 0.12));
        const toX = b => padL + ((b - 0.05) / 0.95) * pw;
        const toY = r => padT + ph - Math.min(1, Math.max(0, r / maxR)) * ph;

        ctx.fillStyle = '#64748B'; ctx.textAlign = 'right';
        ctx.fillText(`${maxR.toFixed(0)}cm`, padL - 3, padT + 7);
        ctx.fillText(`${(maxR / 2).toFixed(0)}`, padL - 3, padT + ph / 2 + 3);
        ctx.fillText('0', padL - 3, padT + ph + 2);
        ctx.textAlign = 'center';
        ctx.fillText('0.05T', padL + 6, h - 6);
        ctx.fillText('B = 0.5T', padL + pw / 2, h - 6);
        ctx.fillText('1.0T', padL + pw - 6, h - 6);

        ctx.strokeStyle = pInfo.p.col; ctx.lineWidth = 2.2; ctx.beginPath();
        let started = false;
        for (let i = 0; i <= 80; i++) {
          const b = 0.05 + (i / 80) * 0.95;
          const r = Cconst / b;
          if (r <= maxR * 1.05) {
            started ? ctx.lineTo(toX(b), toY(r)) : ctx.moveTo(toX(b), toY(r));
            started = true;
          }
        }
        ctx.stroke();

        const rNow = pInfo.R * 100;
        if (rNow <= maxR) {
          ctx.fillStyle = '#E11D48';
          ctx.beginPath(); ctx.arc(toX(lor.B), toY(rNow), 4.5, 0, Math.PI * 2); ctx.fill();
        }
      }
      ctx.restore();
    }

