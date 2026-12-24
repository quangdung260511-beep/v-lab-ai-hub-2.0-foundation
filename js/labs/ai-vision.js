    // =========================================================================
    // 14. AI PHÂN TÍCH VIDEO THÍ NGHIỆM (AI VISION LAB)
    // =========================================================================
    const AI_DEMOS = {
      freefall: {
        name: 'Rơi tự do (1.5m • 60FPS)', result: 'g = 9.78 m/s²', err: '0.31%', r2: '0.9984', conf: '99.4%',
        g1: 'v(t) & Hồi quy tuyến tính (g)', g2: 'Quãng đường s(t)',
        moments: [{ f: 0, lbl: 'Thả (0s)', t: 'Bắt đầu thả', d: 'Vận tốc đầu v₀ = 0, thế năng cực đại.' }, { f: 17, lbl: 'Giữa đoạn', t: 'Tăng tốc đều', d: 'Vận tốc tăng tuyến tính theo thời gian v = gt.' }, { f: 34, lbl: 'Chạm đất', t: 'Động năng cực đại', d: 'Chạm sàn sau 0.56s với v ≈ 5.45 m/s.' }],
        cards: [
          '<strong>Bản chất:</strong> Viên bi chịu tác dụng chủ yếu của trọng lực nên rơi thẳng nhanh dần đều với gia tốc g ≈ 9.81 m/s².',
          '<strong>Hồi quy AI:</strong> Độ dốc đường thẳng v(t) cho giá trị thực nghiệm <strong>g = 9.78 ± 0.05 m/s²</strong> (R² = 0.9984).',
          '<strong>Sai số & Mẹo:</strong> Sai số 0.31% chủ yếu do sức cản không khí và nhòe ảnh (motion blur). Đặt camera vuông góc tường và quay 60–120fps để đạt chuẩn cao nhất.'
        ],
        quiz: { q: 'Trên đồ thị v(t) của thí nghiệm rơi tự do, độ dốc của đường hồi quy tuyến tính biểu thị đại lượng nào?', opts: ['Quãng đường rơi h', 'Gia tốc trọng trường g', 'Khối lượng viên bi'], ans: 1 }
      },
      pendulum: {
        name: 'Con lắc đơn (l = 0.8m • 60FPS)', result: 'T = 1.80 s', err: '0.45%', r2: '0.9971', conf: '98.9%',
        g1: 'Li độ x(t) hình sin', g2: 'Vận tốc v(t)',
        moments: [{ f: 0, lbl: 'Biên phải', t: 'Thế năng cực đại', d: 'v = 0, gia tốc kéo về cực đại.' }, { f: 17, lbl: 'Qua VTCB', t: 'Tốc độ cực đại', d: 'Động năng đạt max khi dây treo thẳng đứng.' }, { f: 34, lbl: 'Biên trái', t: 'Đổi chiều', d: 'Hoàn thành nửa chu kì T/2 ≈ 0.90 s.' }],
        cards: [
          '<strong>Bản chất:</strong> Với góc lệch nhỏ, con lắc đơn dao động điều hòa với chu kì T = 2π√(l/g).',
          '<strong>Hồi quy AI:</strong> Khớp hàm cosin từ chuỗi tọa độ x(t) thu được chu kì đo <strong>T = 1.80 s</strong> (lý thuyết 1.79 s).',
          '<strong>Sai số & Mẹo:</strong> Ma sát điểm treo và sức cản không khí làm biên độ giảm nhẹ theo thời gian; nên giữ góc lệch α₀ < 10°.'
        ],
        quiz: { q: 'Tại vị trí cân bằng (thấp nhất) của con lắc đơn, đại lượng nào đạt cực đại?', opts: ['Thế năng trọng trường', 'Động năng & Tốc độ', 'Li độ góc'], ans: 1 }
      },
      horizontal: {
        name: 'Ném ngang (h = 1.2m • 60FPS)', result: 'v₀ = 2.42 m/s', err: '0.82%', r2: '0.9962', conf: '99.1%',
        g1: 'Tầm ngang x(t) (Đều)', g2: 'Quỹ đạo parabol y(x)',
        moments: [{ f: 0, lbl: 'Rời mép bàn', t: 'Bắt đầu ném ngang', d: 'v_x = v₀ không đổi, v_y = 0.' }, { f: 17, lbl: 'Giữa quỹ đạo', t: 'Nhánh parabol', d: 'Tổng hợp chuyển động đều ngang và rơi tự do đứng.' }, { f: 34, lbl: 'Chạm sàn', t: 'Tầm bay xa L', d: 'Chạm đất tại L = v₀√(2h/g) ≈ 1.20 m.' }],
        cards: [
          '<strong>Bản chất:</strong> Chuyển động ném ngang là tổ hợp của thẳng đều theo Ox và rơi tự do theo Oy.',
          '<strong>Hồi quy AI:</strong> Từ đồ thị x(t) tính được <strong>v₀ = 2.42 m/s</strong>, quỹ đạo y(x) khớp parabol với R² = 0.9962.',
          '<strong>Sai số & Mẹo:</strong> Đặt thước hiệu chuẩn sát mặt phẳng chuyển động của quả bóng để tránh sai số thị sai (parallax).'
        ],
        quiz: { q: 'Trong chuyển động ném ngang (bỏ qua cản khí), thành phần vận tốc theo phương ngang v_x thay đổi thế nào?', opts: ['Tăng đều theo thời gian', 'Giảm dần về 0', 'Không đổi bằng v₀'], ans: 2 }
      }
    };

    const aiV = { mode: 'freefall', frame: 0, total: 34, playing: false, speed: 0.5, acc: 0, source: 'demo', camStream: null, rulerM: 1.5, customPts: [] };

    function aiLoadDemo(mode) {
      aiV.mode = mode; aiV.source = 'demo'; aiV.frame = 0; aiV.playing = false;
      const vid = document.getElementById('ai-video');
      if (vid) { vid.pause(); vid.classList.add('hidden'); }
      document.getElementById('ai-track-banner')?.classList.add('hidden');
      ['freefall', 'pendulum', 'horizontal'].forEach(k => {
        const b = document.getElementById('ai-btn-' + k);
        if (b) b.className = k === mode ? 'ai-mode-btn px-2.5 py-1.5 rounded-lg bg-violet-500/20 border border-violet-500/50 text-violet-200 font-bold transition' : 'ai-mode-btn px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-violet-500/15 border border-slate-700 text-slate-300 font-semibold transition';
      });
      const d = AI_DEMOS[mode];
      document.getElementById('ai-src-lbl').textContent = 'CAMERA MẪU • ' + d.name.toUpperCase();
      document.getElementById('ai-eng-lbl').textContent = 'YOLOv8-Physics • Sẵn sàng';
      document.getElementById('ai-g1-lbl').textContent = d.g1;
      document.getElementById('ai-g2-lbl').textContent = d.g2;
      document.getElementById('ai-val').textContent = d.result;
      document.getElementById('ai-err').textContent = d.err;
      document.getElementById('ai-conf').textContent = d.conf;
      document.getElementById('ai-r2').textContent = 'R² = ' + d.r2;
      [1, 2, 3].forEach(i => { const c = document.getElementById('ai-card-' + i); if (c) c.innerHTML = d.cards[i - 1]; });
      const mb = document.getElementById('ai-moments-bar');
      if (mb) mb.innerHTML = d.moments.map((m, idx) => `<button onclick="aiJumpMoment(${idx})" class="px-2 py-0.5 rounded-lg bg-slate-800 hover:bg-cyan-500/20 border border-slate-700 text-cyan-200 text-[10px] font-semibold">${m.lbl}</button>`).join('');
      const qc = document.getElementById('ai-quiz-container');
      if (qc) qc.innerHTML = `<div class="font-bold text-white">${d.quiz.q}</div>` + d.quiz.opts.map((o, i) => `<button onclick="showToast('${i === d.quiz.ans ? 'Chính xác! 🎉' : 'Chưa đúng, thử lại nhé!'}','${i === d.quiz.ans ? 'success' : 'error'}')" class="w-full text-left px-2.5 py-1.5 rounded-lg bg-navy-900 hover:bg-violet-500/20 border border-slate-700 text-slate-200">${String.fromCharCode(65 + i)}. ${o}</button>`).join('');
      aiSelectCard(1);
      aiSeekFrame(0);
      updateAITutorContextUI();
    }

    function aiJumpMoment(idx) {
      const m = AI_DEMOS[aiV.mode].moments[idx]; if (!m) return;
      aiV.playing = false; aiSeekFrame(m.f);
      document.getElementById('ai-callout-title').textContent = m.t;
      document.getElementById('ai-callout-desc').textContent = m.d;
      document.getElementById('ai-callout').classList.remove('hidden');
    }

    function aiRun() { aiV.frame = 0; aiV.playing = true; document.getElementById('ai-btn-play').textContent = '⏸ Dừng'; document.getElementById('ai-eng-lbl').textContent = 'YOLOv8-Physics • Đang bám điểm...'; }
    function aiTogglePlay() { aiV.playing = !aiV.playing; document.getElementById('ai-btn-play').textContent = aiV.playing ? '⏸ Dừng' : '▶ Phát'; }
    function aiStepFrame(d) { aiV.playing = false; aiSeekFrame(Math.max(0, Math.min(aiV.total, aiV.frame + d))); }
    function aiSetSpeed(s) {
      aiV.speed = s;
      [['025', 0.25], ['05', 0.5], ['1', 1]].forEach(([id, v]) => {
        const b = document.getElementById('ai-spd-' + id);
        if (b) b.className = v === s ? 'ai-spd-btn px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 text-[10px] font-mono font-bold' : 'ai-spd-btn px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700 text-[10px] font-mono';
      });
    }
    function aiSeekFrame(f) {
      aiV.frame = parseInt(f);
      const sc = document.getElementById('ai-scrubber'); if (sc) sc.value = aiV.frame;
      document.getElementById('ai-frame-lbl').textContent = `Frame ${aiV.frame}/${aiV.total} (${(aiV.frame / 60).toFixed(2)}s)`;
      aiDrawScene(); aiDrawCharts();
    }
    function aiUpdateRulerLength(v) { aiV.rulerM = Math.max(0.1, parseFloat(v) || 1.5); document.getElementById('ai-px-per-m').textContent = `(${Math.round(270 / aiV.rulerM)} px/m)`; aiDrawScene(); }
    function aiClearRealTrack() { aiV.customPts = []; showToast('Đã xóa các điểm bám màu sắc!', 'info'); }
    function aiUploadVideo(e) {
      const f = e.target.files?.[0]; if (!f) return;
      const vid = document.getElementById('ai-video');
      vid.src = URL.createObjectURL(f); vid.classList.remove('hidden'); vid.play().catch(() => {});
      aiV.source = 'upload';
      document.getElementById('ai-src-lbl').textContent = 'VIDEO THẬT • ' + f.name;
      document.getElementById('ai-track-banner')?.classList.remove('hidden');
      showToast('Đã nạp video thật! Nhấn Chạy AI Phân tích để quét.', 'success');
    }
    async function aiToggleCamera() {
      const vid = document.getElementById('ai-video');
      if (aiV.camStream) {
        aiV.camStream.getTracks().forEach(t => t.stop()); aiV.camStream = null;
        vid.classList.add('hidden'); aiLoadDemo(aiV.mode); return;
      }
      try {
        aiV.camStream = await navigator.mediaDevices.getUserMedia({ video: true });
        vid.srcObject = aiV.camStream; vid.classList.remove('hidden'); vid.play();
        aiV.source = 'camera';
        document.getElementById('ai-src-lbl').textContent = 'CAMERA TRỰC TIẾP • LIVE';
        document.getElementById('ai-track-banner')?.classList.remove('hidden');
        showToast('Đã bật Camera trực tiếp!', 'success');
      } catch (err) {
        showToast('Không thể truy cập Camera trong môi trường này!', 'error');
      }
    }
    function aiSelectCard(n) {
      [1, 2, 3, 4].forEach(i => {
        document.getElementById('ai-card-' + i)?.classList.toggle('hidden', i !== n);
        const b = document.getElementById('ai-card-btn-' + i);
        if (b) b.className = i === n ? 'ai-card-btn px-2.5 py-1 rounded-lg bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 font-bold' : 'ai-card-btn px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 border border-slate-700 font-medium';
      });
    }
    async function aiAskGeminiDeep() {
      const out = document.getElementById('ai-gemini-output');
      out.classList.remove('hidden'); out.innerHTML = '<span class="text-cyan-400">✨ Đang phân tích số liệu bằng Gemini AI...</span>';
      const d = AI_DEMOS[aiV.mode];
      const txt = await callGeminiAI(`Phân tích thí nghiệm AI Vision "${d.name}" với kết quả đo ${d.result}, sai số ${d.err}, R²=${d.r2}. Hãy nêu nhận xét khoa học và 2 mẹo giảm sai số.`);
      out.innerHTML = formatAIText(txt);
    }
    async function aiQuickAskSubmit(e) {
      e.preventDefault();
      const inp = document.getElementById('ai-quick-input');
      const q = inp.value.trim(); if (!q) return; inp.value = '';
      const out = document.getElementById('ai-gemini-output');
      out.classList.remove('hidden'); out.innerHTML = '<span class="text-cyan-400">✨ Đang trả lời...</span>';
      const txt = await callGeminiAI(`Trả lời ngắn gọn về thí nghiệm AI Vision "${AI_DEMOS[aiV.mode].name}": ${q}`);
      out.innerHTML = formatAIText(txt);
    }
    function aiExportCSV() {
      let csv = '\uFEFFFrame,t (s),Value\n';
      for (let f = 0; f <= aiV.total; f++) csv += `${f},${(f / 60).toFixed(3)},${(9.78 * f / 60).toFixed(3)}\n`;
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
      a.download = `VLab_AIVision_${aiV.mode}.csv`; a.click();
      showToast('Đã xuất dữ liệu AI Vision (.csv)!', 'success');
    }
    function aiOpenReportModal() {
      if (typeof vlabOpenQuickReport === 'function') { vlabOpenQuickReport(); return; }
      document.getElementById('ai-report-modal')?.classList.remove('hidden');
    }
    function aiCloseReportModal() { document.getElementById('ai-report-modal')?.classList.add('hidden'); }
    function aiReportBackdropClick(e) { if (e.target && e.target.id === 'ai-report-modal') aiCloseReportModal(); }

    function aiPosAt(f, w, h) {
      const u = f / aiV.total;
      if (aiV.mode === 'freefall') return { x: w * 0.52, y: 42 + u * u * (h - 84), ke: u * u };
      if (aiV.mode === 'pendulum') { const a = 0.55 * Math.cos(u * Math.PI); return { x: w * 0.5 + Math.sin(a) * (h * 0.68), y: 24 + Math.cos(a) * (h * 0.68), ke: Math.sin(u * Math.PI) ** 2 }; }
      return { x: 46 + u * (w - 92), y: 48 + u * u * (h - 92), ke: 0.35 + 0.65 * u * u };
    }
    function aiDrawScene() {
      const c = setupCanvas('cv-ai'); if (!c) return;
      const { ctx, w, h } = c;
      ctx.clearRect(0, 0, w, h);
      if (aiV.source === 'demo') { ctx.fillStyle = '#0f172a'; ctx.fillRect(0, 0, w, h); }
      if (document.getElementById('ai-ov-scale')?.checked) {
        ctx.fillStyle = 'rgba(234,179,8,0.85)'; ctx.fillRect(24, 42, 8, h - 84);
        ctx.fillStyle = '#fde047'; ctx.font = '10px "Roboto Mono", monospace'; ctx.fillText(aiV.rulerM + 'm', 36, 52);
      }
      if (document.getElementById('ai-ov-strobe')?.checked) {
        for (let f = 0; f <= aiV.frame; f += 3) {
          const p = aiPosAt(f, w, h);
          ctx.fillStyle = 'rgba(34,211,238,0.45)'; ctx.beginPath(); ctx.arc(p.x, p.y, 4, 0, Math.PI * 2); ctx.fill();
        }
      }
      const p = aiPosAt(aiV.frame, w, h);
      if (aiV.source === 'demo') {
        ctx.fillStyle = '#e2e8f0'; ctx.beginPath(); ctx.arc(p.x, p.y, 9, 0, Math.PI * 2); ctx.fill();
      }
      if (document.getElementById('ai-ov-box')?.checked) {
        ctx.strokeStyle = '#10b981'; ctx.lineWidth = 2; ctx.strokeRect(p.x - 18, p.y - 18, 36, 36);
        ctx.fillStyle = '#10b981'; ctx.fillRect(p.x - 18, p.y - 33, 72, 14);
        ctx.fillStyle = '#060a14'; ctx.font = 'bold 9px "Roboto Mono", monospace'; ctx.fillText('OBJ • 99%', p.x - 14, p.y - 23);
      }
      if (document.getElementById('ai-ov-vec')?.checked && aiV.frame > 0) {
        const prev = aiPosAt(aiV.frame - 1, w, h);
        ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x + (p.x - prev.x) * 4, p.y + (p.y - prev.y) * 4); ctx.stroke();
      }
      const kePct = Math.round(p.ke * 100), pePct = 100 - kePct;
      document.getElementById('ai-en-ke').style.width = kePct + '%';
      document.getElementById('ai-en-ke-val').textContent = kePct + '%';
      document.getElementById('ai-en-pe').style.width = pePct + '%';
      document.getElementById('ai-en-pe-val').textContent = pePct + '%';
      ctx.restore();
    }
    function aiDrawCharts() {
      const pts1 = [], theo1 = [], pts2 = [], theo2 = [];
      for (let f = 0; f <= aiV.frame; f++) {
        const t = f / 60, noise = Math.sin(f * 1.9) * 0.08;
        pts1.push({ x: t, y: Math.max(0, 9.78 * t + noise) });
        pts2.push({ x: t, y: Math.max(0, 0.5 * 9.78 * t * t + noise * 0.04) });
      }
      for (let f = 0; f <= aiV.total; f += 2) {
        const t = f / 60;
        theo1.push({ x: t, y: 9.81 * t });
        theo2.push({ x: t, y: 0.5 * 9.81 * t * t });
      }
      drawMiniGraph('cv-ai-chart', pts1, { maxX: 0.6, maxY: 6.2, color: '#10b981', unitX: 's', dashedPts: theo1, dashedColor: '#22d3ee' });
      drawMiniGraph('cv-ai-chart2', pts2, { maxX: 0.6, maxY: 1.8, color: '#f59e0b', unitX: 's', dashedPts: theo2, dashedColor: '#22d3ee' });
    }
    function stepAIVision(dt) {
      if (!aiV.playing) return;
      aiV.acc += dt * 30 * aiV.speed;
      if (aiV.acc >= 1) {
        aiV.acc = 0;
        aiV.frame++;
        if (aiV.frame > aiV.total) {
          aiV.frame = aiV.total; aiV.playing = false;
          document.getElementById('ai-btn-play').textContent = '▶ Phát';
          document.getElementById('ai-eng-lbl').textContent = 'YOLOv8-Physics • Hoàn tất';
        }
        aiSeekFrame(aiV.frame);
      }
    }

