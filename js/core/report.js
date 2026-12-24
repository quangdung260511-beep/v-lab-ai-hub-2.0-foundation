    // =========================================================================
    // HỆ THỐNG XUẤT PHIẾU BÁO CÁO THỰC HÀNH CHUẨN A4 (PDF + WORD .DOC + ẢNH)
    // =========================================================================
    const vlabReportState = {
      snapshots: [],
      timestamp: '',
      reportCode: '',
      meta: { name: '', cls: '', school: '', teacher: '' }
    };

    function vlabLoadReportMeta() {
      try {
        const raw = localStorage.getItem('vlab2026_report_meta');
        if (raw) {
          const d = JSON.parse(raw);
          vlabReportState.meta = {
            name: d.name || '', cls: d.cls || '', school: d.school || '', teacher: d.teacher || ''
          };
        }
      } catch (e) {}
      const setV = (id, v) => { const el = document.getElementById(id); if (el) el.value = v; };
      setV('rpt-student-name', vlabReportState.meta.name);
      setV('rpt-student-class', vlabReportState.meta.cls);
      setV('rpt-school', vlabReportState.meta.school);
      setV('rpt-teacher', vlabReportState.meta.teacher);
    }

    function vlabSaveReportMeta() {
      const getV = id => (document.getElementById(id)?.value || '').trim();
      vlabReportState.meta = {
        name: getV('rpt-student-name'),
        cls: getV('rpt-student-class'),
        school: getV('rpt-school'),
        teacher: getV('rpt-teacher')
      };
      try { localStorage.setItem('vlab2026_report_meta', JSON.stringify(vlabReportState.meta)); } catch (e) {}
      vlabSyncMetaPreviewOnly();
    }

    function vlabSyncMetaPreviewOnly() {
      const m = vlabReportState.meta;
      const setT = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
      setT('rpt-out-school', m.school ? m.school.toUpperCase() : 'TRƯỜNG THPT .................................');
      setT('rpt-out-name', m.name || '........................................');
      setT('rpt-out-class', m.cls || '....................');
      setT('rpt-out-teacher', m.teacher || '........................................');
      setT('rpt-out-sign-student', m.name || '........................................');
      setT('rpt-out-sign-teacher', m.teacher || '........................................');
    }

    function vlabSaveConclusion(val) {
      try { localStorage.setItem('vlab2026_rpt_note_' + activeTab, val); } catch (e) {}
      const pr = document.getElementById('rpt-concl-print');
      if (pr) pr.innerHTML = escapeHTML(val).replace(/\n/g, '<br>') || '<em class="text-slate-400">Học sinh ghi nhận xét, đánh giá sai số và kết luận thực nghiệm tại đây...</em>';
    }

    function vlabLoadConclusion() {
      try { return localStorage.getItem('vlab2026_rpt_note_' + activeTab) || ''; } catch (e) { return ''; }
    }

    function vlabCaptureTabCanvases() {
      const snaps = [];
      const captionMap = {
        'cv-ff': 'Tháp Rơi tự do & Ống Newton', 'cv-ff-vt': 'Đồ thị vận tốc v(t)', 'cv-ff-st': 'Đồ thị quãng đường s(t)',
        'cv-pj': 'Quỹ đạo Ném xiên / Ném ngang', 'cv-pj-graph': 'Đồ thị v_x(t) & v_y(t)',
        'cv-col': 'Bàn đệm khí Va chạm 1D', 'cv-col-graph': 'Đồ thị vận tốc v₁, v₂(t)',
        'cv-pd': 'Thí nghiệm Con lắc đơn & Cổng quang', 'cv-pd-graph': 'Đồ thị dao động / Pha',
        'cv-yg-bench': 'Sơ đồ sóng cầu Huygens (S₁, S₂)', 'cv-yg': 'Hệ vân giao thoa & Cường độ I(x)',
        'cv-ohm': 'Sơ đồ Mạch điện kín (Ôm toàn mạch)', 'cv-ohm-graph': 'Đồ thị P(R_N) / Đặc tuyến U(I)',
        'cv-gas': 'Xi-lanh Khí lí tưởng, Áp kế & Nhiệt kế', 'cv-gas-pv': 'Đồ thị trạng thái p–V / Maxwell',
        'cv-far': 'Thí nghiệm Cảm ứng Faraday – Lenz', 'cv-far-graph': 'Đồ thị Từ thông Φ(t) & e_c(t)',
        'cv-dec': 'Buồng Phóng xạ, Tấm chắn & Geiger', 'cv-dec-graph': 'Đồ thị phân rã N(t)',
        'cv-res': 'Hệ Lò xo – Giảm chấn – Ngoại lực', 'cv-res-xt': 'Đồ thị li độ x(t) / Pha', 'cv-res-aw': 'Đường cong Cộng hưởng A(ω)',
        'cv-pe': 'Ống Quang điện chân không', 'cv-pe-iu': 'Đặc tuyến I(U_AK)', 'cv-pe-kf': 'Đồ thị Einstein K_max(f)',
        'cv-mc-opt': 'Bàn quang học Michelson', 'cv-mc-fringe': 'Hệ vân giao thoa màn dò', 'cv-mc-graph': 'Tín hiệu Photodiode I(Δd)',
        'cv-lor': 'Buồng Khối phổ kế & Lực Lorentz', 'cv-lor-spec': 'Phổ khối Bản dò I(2R) / R(B)',
        'cv-ai': 'Khung hình AI Computer Vision', 'cv-ai-chart': 'Đồ thị Hồi quy AI #1', 'cv-ai-chart2': 'Đồ thị Hồi quy AI #2',
        'cv-curr-demo': 'Mô phỏng minh họa bài học Vật lí', 'cv-chem-demo': 'Mô phỏng minh họa bài học Hóa học',
        'cv-ct': 'Bộ Buret Chuẩn độ & Máy đo pH', 'cv-ct-graph': 'Đường cong chuẩn độ pH(V)',
        'cv-ck': 'Bình phản ứng 2D Thuyết va chạm', 'cv-ck-graph': 'Đồ thị Động học / Năng lượng Eₐ',
        'cv-ce': 'Sơ đồ Pin điện hóa Galvani', 'cv-ce-graph': 'Thang Thế điện cực E° / Phóng điện',
        'cv-ch': 'Sân khấu Thử thách Thực hành STEM'
      };

      if (activeTab === 'chem-3d' && typeof mol3d !== 'undefined' && mol3d.inited && mol3d.renderer) {
        try {
          mol3d.renderer.render(mol3d.scene, mol3d.camera);
          const url = mol3d.renderer.domElement.toDataURL('image/png');
          const lbl = mol3d.mode === 'atom'
            ? `Mô hình Nguyên tử 3D: ${ATOM3D_DATA[mol3d.atomKey]?.sym || mol3d.atomKey} (Z = ${ATOM3D_DATA[mol3d.atomKey]?.Z || ''})`
            : `Mô hình Phân tử 3D: ${MOL3D_DATA[mol3d.key]?.formula || mol3d.key}`;
          snaps.push({ caption: lbl, url });
        } catch (e) {}
        return snaps;
      }

      const sec = document.getElementById('tab-' + activeTab);
      if (!sec) return snaps;
      const canvases = Array.from(sec.querySelectorAll('canvas')).slice(0, 3);
      canvases.forEach((cv, idx) => {
        if (!cv || cv.width <= 0 || cv.height <= 0) return;
        try {
          const url = cv.toDataURL('image/png');
          if (url && url.length > 100) {
            snaps.push({ caption: captionMap[cv.id] || `Hình minh họa #${idx + 1}`, url });
          }
        } catch (e) {}
      });
      return snaps;
    }

    function vlabBuildReportTableHTML() {
      const makeTbl = (headers, rows) => {
        if (!rows || !rows.length) return '';
        return `
          <table class="text-[11px] font-mono text-center">
            <thead><tr>${headers.map(h => `<th>${h}</th>`).join('')}</tr></thead>
            <tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody>
          </table>
        `;
      };

      switch (activeTab) {
        case 'freefall':
          if (ff.rows.length) {
            return makeTbl(['Mốc', 't (s)', 's (m)', 'v (m/s)', 'a (m/s²)'],
              ff.rows.slice(0, 12).map((r, i) => [`#${i + 1}`, r.t.toFixed(2), r.s.toFixed(2), r.v.toFixed(2), r.a.toFixed(2)]));
          }
          break;
        case 'projectile':
          if (pj.history.length) {
            return makeTbl(['Lần bắn', 'Góc α / v₀', 'Độ cao H (m)', 'Tầm xa L (m)', 'Thời gian T (s)'],
              pj.history.map((r, i) => [`#${i + 1}`, `${r.ang}° / ${r.v0} m/s`, r.H.toFixed(1), r.L.toFixed(1), r.T.toFixed(2)]));
          }
          break;
        case 'collision': {
          const P = col.m1 * col.v1 + col.m2 * col.v2;
          const KE = 0.5 * col.m1 * col.v1 * col.v1 + 0.5 * col.m2 * col.v2 * col.v2;
          return makeTbl(['Thông số', 'Vật 1 (m₁)', 'Vật 2 (m₂)', 'Tổng P (kg·m/s)', 'Tổng W_đ (J)'], [
            ['Hiện tại', `${col.m1} kg • v₁ = ${col.v1.toFixed(2)} m/s`, `${col.m2} kg • v₂ = ${col.v2.toFixed(2)} m/s`, P.toFixed(2), KE.toFixed(1)]
          ]);
        }
        case 'pendulum':
          if (pd.logs.length) {
            return makeTbl(['Lần', 'Chiều dài l (m)', 'Góc α₀', 'Chu kì T_đo (s)', 'Gia tốc g_đo (m/s²)', 'Sai lệch'],
              pd.logs.slice(0, 10).map((r, i) => [`#${pd.logs.length - i}`, r.l.toFixed(1), `${r.a0.toFixed(0)}°`, r.T.toFixed(3), r.gMeas.toFixed(2), `${r.err.toFixed(1)}%`]));
          }
          break;
        case 'young':
          if (yg.logs.length) {
            return makeTbl(['Lần', 'a (mm) / D (m)', 'L (5i) (mm)', 'i_đo (mm)', 'λ_đo (nm)', 'Sai lệch'],
              yg.logs.slice(0, 10).map((r, i) => [`#${yg.logs.length - i}`, `${r.a.toFixed(1)} / ${r.D.toFixed(1)}`, r.L5.toFixed(2), r.iMeas.toFixed(3), r.lamMeas.toFixed(1), `${r.err.toFixed(2)}%`]));
          }
          break;
        case 'ohm':
          if (ohm.logs.length) {
            return makeTbl(['Lần', 'R_N (Ω)', 'Cường độ I (A)', 'Áp U_N (V)', 'Công suất P (W)', 'Hiệu suất H (%)'],
              ohm.logs.slice(0, 10).map((r, i) => [`#${ohm.logs.length - i}`, Number.isFinite(r.Rn) ? r.Rn.toFixed(2) : '∞', r.I.toFixed(2), r.Un.toFixed(2), r.P.toFixed(1), `${r.H.toFixed(1)}%`]));
          }
          return makeTbl(['Phần tử', 'Điện trở R (Ω)', 'Dòng I (A)', 'Áp U (V)', 'Công suất P (W)'], [
            ['R₁', ohm.R1.toFixed(1), ohm.I1.toFixed(2), ohm.U1.toFixed(2), (ohm.I1 * ohm.U1).toFixed(2)],
            ['R₂', ohm.R2.toFixed(1), ohm.I2.toFixed(2), ohm.U2.toFixed(2), (ohm.I2 * ohm.U2).toFixed(2)],
            ['Nội trở r', ohm.r.toFixed(1), ohm.I.toFixed(2), ohm.Ur.toFixed(2), ohm.Pr.toFixed(2)]
          ]);
        case 'gas':
          if (gas.logs.length) {
            return makeTbl(['TT', 'Áp suất p (atm)', 'Thể tích V (L)', 'Nhiệt độ T (K)', 'Tích p·V', 'Tỉ số pV/T'],
              gas.logs.slice(0, 10).map((r, i) => [`#${gas.logs.length - i}`, r.p.toFixed(2), r.V.toFixed(2), r.T.toFixed(0), r.pV.toFixed(2), r.pVT.toFixed(4)]));
          }
          break;
        case 'faraday':
          if (far.logs.length) {
            return makeTbl(['Lần', 'Chế độ', 'Số vòng N', 'B₀ (T)', 'ω (rad/s)', '|e_c|_max (V)', 'I_max (A)'],
              far.logs.slice(0, 10).map((r, i) => [`#${far.logs.length - i}`, r.mode, r.N, r.B0.toFixed(1), r.spd.toFixed(1), r.ePeak.toFixed(2), r.iPeak.toFixed(2)]));
          }
          break;
        case 'decay':
          if (dec.logs.length) {
            return makeTbl(['Mốc chu kì', 'N thực nghiệm', 'N lý thuyết', 'Đã phân rã ΔN', 'Độ phóng xạ H (Bq)', 'Sai lệch'],
              dec.logs.map(r => [r.k === 0 ? '0' : `${r.k}T`, r.N, r.Ntheo.toFixed(1), r.dN, r.H.toFixed(1), `${r.err.toFixed(1)}%`]));
          }
          break;
        case 'resonance':
          if (res.logs.length) {
            return makeTbl(['Lần', 'ω (rad/s)', 'Tỉ số ω/ω₀', 'Biên độ A_∞ (m)', 'Trễ pha φ (°)', 'Công suất P̄ (W)'],
              res.logs.slice(0, 10).map((r, i) => [`#${res.logs.length - i}`, r.w.toFixed(2), r.ratio.toFixed(2), r.A.toFixed(2), `${r.phi.toFixed(1)}°`, r.Pavg.toFixed(2)]));
          }
          break;
        case 'photoelectric':
          if (pe.logs.length) {
            return makeTbl(['Lần', 'Kim loại', 'λ (nm)', 'f (10¹⁴Hz)', 'U_h (V)', 'K_max (eV)'],
              pe.logs.slice(0, 10).map((r, i) => [`#${pe.logs.length - i}`, r.metal, r.lam, r.f14.toFixed(2), r.Uh.toFixed(2), r.K.toFixed(2)]));
          }
          break;
        case 'michelson':
          if (mc.logs.length) {
            return makeTbl(['Lần', 'Chế độ', 'Thông số (Δd / P)', 'Số vân ΔN', 'Kết quả đo', 'Sai lệch'],
              mc.logs.slice(0, 10).map((r, i) => [`#${mc.logs.length - i}`, r.label, r.inputTxt, r.dN.toFixed(2), r.resultTxt, `${r.err.toFixed(2)}%`]));
          }
          break;
        case 'lorentz':
          if (lor.logs.length) {
            return makeTbl(['Hạt', 'U (kV) / B (T)', 'Vết đập 2R (cm)', 'm_đo (u)', 'Tỉ số m/q (u/e)'],
              lor.logs.slice(0, 10).map(r => [r.lbl, `${r.U.toFixed(1)} / ${r.B.toFixed(2)}`, r.Dcm.toFixed(2), r.mMeasU < 0.01 ? r.mMeasU.toFixed(5) : r.mMeasU.toFixed(2), r.mq < 0.01 ? r.mq.toFixed(5) : r.mq.toFixed(2)]));
          }
          break;
        case 'aivision': {
          const d = AI_DEMOS[aiV.mode];
          return makeTbl(['Bài đo AI Vision', 'Kết quả đo được', 'Sai số δ (%)', 'Hệ số khớp R²', 'Độ tin cậy CV'], [
            [d.name, d.result, d.err, d.r2, d.conf]
          ]);
        }
        case 'chem-titration':
          if (ct.logs.length) {
            return makeTbl(['Lần', 'V_NaOH (mL)', 'pH', '[H⁺] (M)', 'Màu chỉ thị', 'Giai đoạn'],
              ct.logs.slice(0, 10).map((r, i) => [`#${ct.logs.length - i}`, r.v.toFixed(2), r.ph.toFixed(2), r.hStr, r.colName, r.stage]));
          }
          break;
        case 'chem-kinetics':
          if (ck.logs.length) {
            return makeTbl(['Lần', 'Điều kiện', 'Nhiệt độ T (K)', 't₅₀% (s)', 'Va chạm hiệu quả', 'Hiệu suất'],
              ck.logs.slice(0, 10).map((r, i) => [`#${ck.logs.length - i}`, r.cond, r.T, r.t50 ? r.t50.toFixed(1) : '--', `${r.effPct.toFixed(1)}%`, `${r.yldPct.toFixed(0)}%`]));
          }
          break;
        case 'chem-electrochem':
          if (ce.logs.length) {
            return makeTbl(['Pin (Anode→Cathode)', 'C_A / C_C (M)', 'E° chuẩn (V)', 'E Nernst (V)', 'ΔG (kJ/mol)'],
              ce.logs.slice(0, 10).map(r => [r.pin, r.conc, r.E0.toFixed(2), r.E.toFixed(3), r.dG.toFixed(1)]));
          }
          break;
        case 'chem-3d':
          if (mol3d.mode === 'atom') {
            const a = ATOM3D_DATA[mol3d.atomKey];
            const sh = mol3dCalcShellsForE(a.shells, a.Z, mol3d.charge);
            return makeTbl(['Nguyên tố', 'Số hiệu Z', 'NTK (amu)', 'Độ âm điện χ', 'Phân bố lớp e', 'Cấu hình gốc'], [
              [`${a.sym} (${a.name})`, a.Z, a.mass, a.en !== null ? a.en.toFixed(2) : '--', sh.join(' / ') || '0', a.config]
            ]);
          } else {
            const m = MOL3D_DATA[mol3d.key];
            return makeTbl(['Công thức', 'Khối lượng M', 'Lai hóa', 'Tính phân cực', 'Hình học VSEPR'], [
              [m.formula, m.M, m.hyb, m.polar, m.geom]
            ]);
          }
        case 'challenges': {
          const rows = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(i => [
            `Nhiệm vụ ${i}`, CH_MISSION_NAMES[i], '★'.repeat(chState.stars[i] || 0) + '☆'.repeat(3 - (chState.stars[i] || 0)), `${chState.stars[i] || 0} / 3`
          ]);
          const tot = Object.values(chState.stars).reduce((a, b) => a + b, 0);
          rows.push(['<strong>TỔNG CỘNG</strong>', `XP: ${chState.xp} • Chuỗi: ${chState.streak}`, `<strong>${tot} / 30 ★</strong>`, `${Math.round((tot / 30) * 100)}%`]);
          return makeTbl(['STT', 'Tên Nhiệm vụ Thực hành', 'Thành tích', 'Tỉ lệ'], rows);
        }
        case 'curriculum': {
          const b = PHYS_DB[currState.idx];
          return makeTbl(['Công thức / Biểu thức', 'Ý nghĩa & Đơn vị SI'], b.formulas.map(f => [f.eq, f.desc]));
        }
        case 'chem-curriculum': {
          const it = CHEM_DB[chemState.idx];
          return makeTbl(['Phương trình / Công thức Hóa học', 'Ý nghĩa trọng tâm'], it.formulas.map(f => [f.eq, f.desc]));
        }
        case 'youtube-lab': {
          const key = ytCurKey();
          const list = ytState.notes[key] || [];
          if (list.length) {
            return makeTbl(['STT', 'Mốc thời gian', 'Ghi chú hiện tượng & số liệu quan sát'],
              list.map((n, i) => [`#${i + 1}`, n.time, escapeHTML(n.text)]));
          }
          const v = ytState.current;
          if (v) {
            return makeTbl(['Video thí nghiệm', 'Phân môn / Lớp', 'Kênh YouTube', 'Công thức trọng tâm'], [
              [escapeHTML(v.title), escapeHTML(v.grade), escapeHTML(v.channel), escapeHTML(v.formula || '--')]
            ]);
          }
          break;
        }
      }

      // Mặc định nếu người dùng chưa nhấn Ghi vào bảng: hiển thị trạng thái đo tức thời
      const { meta, details } = typeof getLiveContext === 'function' ? getLiveContext() : { meta: TAB_META[activeTab], details: '' };
      return makeTbl(['Phân hệ', 'Công thức chuẩn', 'Số liệu đo trực tiếp hiện tại'], [
        [escapeHTML(meta.title), escapeHTML(meta.formula), escapeHTML(details)]
      ]);
    }

    function vlabRenderReportBody() {
      const body = document.getElementById('ai-report-body');
      if (!body) return;
      const { meta, details } = typeof getLiveContext === 'function' ? getLiveContext() : { meta: TAB_META[activeTab], details: '' };
      const m = vlabReportState.meta;
      const showImg   = !!document.getElementById('rpt-opt-img')?.checked;
      const showTable = !!document.getElementById('rpt-opt-table')?.checked;
      const showAI    = !!document.getElementById('rpt-opt-ai')?.checked;
      const showSign  = !!document.getElementById('rpt-opt-sign')?.checked;

      const snaps = vlabReportState.snapshots;
      const snapHtml = (showImg && snaps.length) ? `
        <div class="rpt-avoid-break space-y-2">
          <div class="font-bold text-slate-900 text-xs uppercase border-l-4 border-blue-600 pl-2">II. Hình ảnh Thí nghiệm &amp; Đồ thị ghi nhận trực tiếp</div>
          <div class="grid grid-cols-1 ${snaps.length >= 2 ? 'sm:grid-cols-2' : ''} gap-3">
            ${snaps.map((s, idx) => `
              <figure class="border border-slate-300 rounded-lg overflow-hidden bg-slate-50 ${snaps.length === 3 && idx === 0 ? 'sm:col-span-2' : ''}">
                <img src="${s.url}" alt="${escapeHTML(s.caption)}" class="w-full max-h-[240px] object-contain bg-white mx-auto block" />
                <figcaption class="px-2.5 py-1 text-[10px] text-center font-medium text-slate-600 border-t border-slate-200 bg-slate-50">Hình ${idx + 1}: ${escapeHTML(s.caption)}</figcaption>
              </figure>
            `).join('')}
          </div>
        </div>
      ` : '';

      const tableHtml = showTable ? `
        <div class="rpt-avoid-break space-y-2">
          <div class="font-bold text-slate-900 text-xs uppercase border-l-4 border-emerald-600 pl-2">III. Bảng số liệu &amp; Kết quả thực nghiệm</div>
          <div class="overflow-x-auto">${vlabBuildReportTableHTML()}</div>
        </div>
      ` : '';

      const aiRaw = typeof aiAnalyzeLive === 'function' ? aiAnalyzeLive() : details;
      const aiFormatted = escapeHTML(aiRaw)
        .replace(/\*\*(.*?)\*\*/g, '<strong class="text-slate-900">$1</strong>')
        .replace(/\n/g, '<br>');

      const aiHtml = showAI ? `
        <div class="rpt-avoid-break space-y-1.5">
          <div class="font-bold text-slate-900 text-xs uppercase border-l-4 border-violet-600 pl-2">IV. Nhận xét &amp; Phân tích Khoa học (V-Lab AI)</div>
          <div class="p-3 rounded-lg border border-slate-300 bg-slate-50 text-slate-800 leading-relaxed">${aiFormatted}</div>
        </div>
      ` : '';

      const savedNote = vlabLoadConclusion();
      const signHtml = showSign ? `
        <div class="rpt-avoid-break pt-4 border-t border-slate-300 grid grid-cols-3 gap-4 text-center text-[11px] text-slate-700">
          <div class="space-y-1">
            <div class="font-bold uppercase">Học sinh thực hiện</div>
            <div class="text-[10px] italic text-slate-500">(Ký và ghi rõ họ tên)</div>
            <div class="h-12"></div>
            <div id="rpt-out-sign-student" class="font-semibold text-slate-900">${escapeHTML(m.name || '........................................')}</div>
          </div>
          <div class="border border-slate-300 rounded-lg p-2.5 flex flex-col justify-between bg-slate-50">
            <div class="font-bold uppercase text-slate-800">Đánh giá / Điểm số</div>
            <div class="text-2xl font-mono font-extrabold text-slate-300 py-2">...... / 10</div>
            <div class="text-[10px] text-slate-500">Xếp loại: Đạt / Tốt / Xuất sắc</div>
          </div>
          <div class="space-y-1">
            <div class="font-bold uppercase">Giáo viên hướng dẫn</div>
            <div class="text-[10px] italic text-slate-500">(Nhận xét và ký tên)</div>
            <div class="h-12"></div>
            <div id="rpt-out-sign-teacher" class="font-semibold text-slate-900">${escapeHTML(m.teacher || '........................................')}</div>
          </div>
        </div>
      ` : '';

      body.innerHTML = `
        <!-- Quốc hiệu / Tiêu đề chuẩn Phiếu Thực hành THPT -->
        <div class="flex flex-wrap items-start justify-between gap-2 pb-3 border-b-2 border-slate-800 text-[11px]">
          <div>
            <div id="rpt-out-school" class="font-extrabold uppercase text-slate-900">${escapeHTML(m.school ? m.school.toUpperCase() : 'TRƯỜNG THPT .................................')}</div>
            <div class="text-slate-600 font-semibold">Tổ Chuyên môn Vật lí – Hóa học</div>
          </div>
          <div class="text-right font-mono text-[10px] text-slate-600">
            <div class="font-bold text-blue-700">V-LAB 2026 • MÃ PHIẾU: ${vlabReportState.reportCode}</div>
            <div>Thời gian: ${vlabReportState.timestamp}</div>
          </div>
        </div>

        <div class="text-center space-y-1 py-1">
          <div class="font-extrabold uppercase text-base sm:text-lg tracking-wide text-slate-900">PHIẾU BÁO CÁO THỰC HÀNH THÍ NGHIỆM</div>
          <div class="text-xs font-bold text-blue-700">${escapeHTML(meta.grade)} — ${escapeHTML(meta.title)}</div>
        </div>

        <!-- Thông tin Học sinh -->
        <div class="grid grid-cols-2 gap-x-6 gap-y-1.5 p-3 rounded-lg bg-slate-50 border border-slate-300 text-xs">
          <div><span class="font-bold text-slate-700">Họ và tên:</span> <span id="rpt-out-name" class="text-slate-900">${escapeHTML(m.name || '........................................')}</span></div>
          <div><span class="font-bold text-slate-700">Lớp / Nhóm:</span> <span id="rpt-out-class" class="text-slate-900">${escapeHTML(m.cls || '....................')}</span></div>
          <div><span class="font-bold text-slate-700">Giáo viên:</span> <span id="rpt-out-teacher" class="text-slate-900">${escapeHTML(m.teacher || '........................................')}</span></div>
          <div><span class="font-bold text-slate-700">Công thức chuẩn:</span> <span class="font-mono font-bold text-blue-700">${escapeHTML(meta.formula)}</span></div>
        </div>

        <!-- Mục I: Mục tiêu & Thông số -->
        <div class="rpt-avoid-break space-y-1.5">
          <div class="font-bold text-slate-900 text-xs uppercase border-l-4 border-slate-700 pl-2">I. Mục tiêu thí nghiệm &amp; Trạng thái cài đặt</div>
          <p class="text-slate-700">${escapeHTML(VLAB_HERO_DESCS[activeTab] || meta.title)}</p>
          <div class="p-2.5 rounded-lg border border-slate-300 bg-white font-mono text-[11px] text-slate-800">
            <strong>Thông số đọc trực tiếp:</strong> ${escapeHTML(details)}
          </div>
        </div>

        ${snapHtml}
        ${tableHtml}
        ${aiHtml}

        <!-- Mục V: Kết luận & Tự đánh giá của học sinh -->
        <div class="rpt-avoid-break space-y-1.5">
          <div class="font-bold text-slate-900 text-xs uppercase border-l-4 border-amber-500 pl-2">V. Kết luận &amp; Đánh giá sai số của Học sinh</div>
          <textarea oninput="vlabSaveConclusion(this.value)" rows="3" placeholder="Ghi kết luận thí nghiệm, nguyên nhân gây sai số hoặc bài học rút ra của em (sẽ hiển thị sạch sẽ khi In PDF / Tải Word)..." class="no-print w-full p-2.5 rounded-lg border border-slate-300 bg-white text-xs text-slate-900 outline-none focus:border-blue-500">${escapeHTML(savedNote)}</textarea>
          <div id="rpt-concl-print" class="report-print-only p-2.5 rounded-lg border border-slate-300 min-h-[54px] text-slate-800">${savedNote ? escapeHTML(savedNote).replace(/\n/g, '<br>') : '<span class="text-slate-400">........................................................................................................................................</span>'}</div>
        </div>

        ${signHtml}
      `;
    }

    function vlabRefreshReport() {
      vlabReportState.snapshots = vlabCaptureTabCanvases();
      vlabReportState.timestamp = new Date().toLocaleString('vi-VN');
      if (!vlabReportState.reportCode) {
        vlabReportState.reportCode = 'VL26-' + String(Math.floor(1000 + Math.random() * 9000));
      }
      vlabRenderReportBody();
      showToast('Đã cập nhật ảnh chụp & số liệu mới nhất vào Phiếu A4!', 'success');
    }

    function vlabOpenQuickReport() {
      vlabLoadReportMeta();
      vlabReportState.snapshots = vlabCaptureTabCanvases();
      vlabReportState.timestamp = new Date().toLocaleString('vi-VN');
      vlabReportState.reportCode = 'VL26-' + String(Math.floor(1000 + Math.random() * 9000));
      vlabRenderReportBody();
      document.getElementById('ai-report-modal')?.classList.remove('hidden');
    }

    function vlabExportReportWord() {
      const bodyEl = document.getElementById('ai-report-body');
      if (!bodyEl) return;
      const clone = bodyEl.cloneNode(true);
      clone.querySelectorAll('.no-print').forEach(el => el.remove());
      clone.querySelectorAll('.report-print-only').forEach(el => { el.style.display = 'block'; });
      const { meta } = typeof getLiveContext === 'function' ? getLiveContext() : { meta: TAB_META[activeTab] };
      const docHtml = `<!DOCTYPE html>
<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">
<head>
  <meta charset="utf-8" />
  <title>Phieu Bao Cao Thuc Hanh - ${escapeHTML(meta.title)}</title>
  <style>
    body { font-family: "Times New Roman", Arial, sans-serif; font-size: 12pt; color: #0f172a; line-height: 1.45; }
    table { border-collapse: collapse; width: 100%; margin: 8pt 0; font-size: 10.5pt; }
    th, td { border: 1px solid #64748b; padding: 4pt 6pt; text-align: center; }
    th { background: #e2e8f0; font-weight: bold; }
    img { max-width: 100%; height: auto; border: 1px solid #cbd5e1; margin: 4pt 0; }
  </style>
</head>
<body>${clone.innerHTML}</body>
</html>`;
      const blob = new Blob(['\uFEFF' + docHtml], { type: 'application/msword;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `PhieuBaoCao_VLab2026_${activeTab}.doc`;
      a.click();
      showToast('Đã tải xuống Phiếu Báo cáo Word (.doc)! Mở trực tiếp bằng MS Word hoặc Google Docs.', 'success');
    }

    function vlabCopyReportText() {
      const { meta, details } = typeof getLiveContext === 'function' ? getLiveContext() : { meta: TAB_META[activeTab], details: '' };
      const m = vlabReportState.meta;
      const aiRaw = typeof aiAnalyzeLive === 'function' ? aiAnalyzeLive().replace(/\*\*/g, '') : '';
      const note = vlabLoadConclusion();
      const text = [
        `PHIẾU BÁO CÁO THỰC HÀNH V-LAB 2026 (${vlabReportState.reportCode})`,
        `Bài thực hành: ${meta.grade} — ${meta.title}`,
        `Học sinh: ${m.name || '(Chưa nhập)'} | Lớp/Nhóm: ${m.cls || '(Chưa nhập)'} | Trường: ${m.school || '(Chưa nhập)'}`,
        `Thời gian: ${vlabReportState.timestamp}`,
        `Công thức: ${meta.formula}`,
        `Thông số đo trực tiếp: ${details}`,
        aiRaw ? `\nNhận xét AI:\n${aiRaw}` : '',
        note ? `\nKết luận của học sinh:\n${note}` : ''
      ].filter(Boolean).join('\n');
      navigator.clipboard?.writeText(text).then(() => {
        showToast('Đã sao chép toàn bộ nội dung Phiếu Báo cáo!', 'success');
      }).catch(() => showToast('Không thể sao chép tự động.', 'info'));
    }

    document.addEventListener('keydown', e => {
      if (e.altKey && (e.key === 'p' || e.key === 'P')) {
        e.preventDefault();
        vlabToggleProjectorMode();
        return;
      }
      if (e.key === 'Escape') {
        const openModal = ['ai-report-modal', 'vlab-share-modal', 'ch-records-modal', 'ch-cert-modal'].some(id => {
          const el = document.getElementById(id);
          return el && !el.classList.contains('hidden');
        });
        if (openModal) {
          aiCloseReportModal(); vlabCloseShareModal(); chCloseRecordsModal(); chCloseCertModal();
        } else if (typeof vlabTourState !== 'undefined' && vlabTourState.active) {
          vlabStopGuidedTour(false);
        } else if (vlabProjState.active) {
          vlabToggleProjectorMode(false);
        }
      }
    });

    function vlabExportQuickCSV() {
      if (activeTab === 'freefall' && typeof ffExportCSV === 'function') { ffExportCSV(); return; }
      if (activeTab === 'pendulum' && typeof pdExportCSV === 'function') { pdExportCSV(); return; }
      if (activeTab === 'young' && typeof ygExportCSV === 'function') { ygExportCSV(); return; }
      if (activeTab === 'ohm' && typeof ohmExportCSV === 'function') { ohmExportCSV(); return; }
      if (activeTab === 'gas' && typeof gasExportCSV === 'function') { gasExportCSV(); return; }
      if (activeTab === 'faraday' && typeof farExportCSV === 'function') { farExportCSV(); return; }
      if (activeTab === 'decay' && typeof decExportCSV === 'function') { decExportCSV(); return; }
      if (activeTab === 'resonance' && typeof resExportCSV === 'function') { resExportCSV(); return; }
      if (activeTab === 'photoelectric' && typeof peExportCSV === 'function') { peExportCSV(); return; }
      if (activeTab === 'michelson' && typeof mcExportCSV === 'function') { mcExportCSV(); return; }
      if (activeTab === 'lorentz' && typeof lorExportCSV === 'function') { lorExportCSV(); return; }
      if (activeTab === 'chem-titration' && typeof ctExportCSV === 'function') { ctExportCSV(); return; }
      if (activeTab === 'chem-kinetics' && typeof ckExportCSV === 'function') { ckExportCSV(); return; }
      if (activeTab === 'chem-electrochem' && typeof ceExportCSV === 'function') { ceExportCSV(); return; }
      if (activeTab === 'aivision' && typeof aiExportCSV === 'function') { aiExportCSV(); return; }
      const { meta, details } = typeof getLiveContext === 'function' ? getLiveContext() : { meta: TAB_META[activeTab], details: '' };
      const csv = '\uFEFFPhan he,Lop,Cong thuc,Thong so do\n' +
        `"${meta.title}","${meta.grade}","${meta.formula}","${String(details).replace(/"/g, '""')}"\n`;
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
      a.download = `VLab_2026_${activeTab}.csv`;
      a.click();
      showToast('Đã xuất tệp số liệu thí nghiệm (.csv)!', 'success');
    }


