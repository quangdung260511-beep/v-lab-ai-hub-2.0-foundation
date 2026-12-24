    // =========================================================================
    // 25. CHIA SẺ TRẠNG THÁI THÍ NGHIỆM QUA URL (SHAREABLE LINK / TEACHER MODE)
    // =========================================================================
    function vlabBuildShareState(tab) {
      const p = new URLSearchParams();
      p.set('tab', tab);
      const val = id => document.getElementById(id)?.value;
      const chk = id => document.getElementById(id)?.checked ? '1' : '0';
      let summary = (TAB_META[tab]?.title || tab);
      try {
      if (tab === 'freefall') {
        p.set('h', val('ff-h') ?? ff.h);
        p.set('g', val('ff-g') ?? ff.g);
        p.set('drag', chk('ff-drag'));
        p.set('newton', chk('ff-newton'));
        p.set('slow', chk('ff-slow'));
        summary = `h = ${ff.h} m • g = ${ff.g} m/s² • Ống Newton: ${ff.newton ? 'Bật' : 'Tắt'} • Cản khí: ${ff.drag ? 'Bật' : 'Tắt'}`;
      } else if (tab === 'projectile') {
        p.set('v0', val('pj-v0') ?? pj.v0);
        p.set('ang', val('pj-ang') ?? pj.ang);
        p.set('h0', val('pj-h0') ?? pj.h0);
        p.set('g', val('pj-g') ?? pj.g);
        p.set('drag', chk('pj-drag'));
        summary = `v₀ = ${pj.v0} m/s • α = ${pj.ang}° • h₀ = ${pj.h0} m • g = ${pj.g} m/s²`;
      } else if (tab === 'collision') {
        p.set('m1', val('col-m1') ?? col.m1);
        p.set('v1', val('col-v1') ?? col.v1);
        p.set('m2', val('col-m2') ?? col.m2);
        p.set('v2', val('col-v2') ?? col.v2);
        p.set('e', val('col-e') ?? col.e);
        summary = `m₁ = ${col.m1} kg (v₁ = ${col.v1}) • m₂ = ${col.m2} kg (v₂ = ${col.v2}) • e = ${col.e}`;
      } else if (tab === 'pendulum') {
        p.set('l', val('pd-l') ?? pd.l);
        p.set('a0', val('pd-a0') ?? pd.a0);
        p.set('m', val('pd-m') ?? pd.m);
        p.set('damp', val('pd-damp') ?? pd.damp);
        p.set('g', val('pd-g') ?? pd.g);
        p.set('cmp', chk('pd-compare'));
        if (pd.compare) { p.set('l2', val('pd-l2') ?? pd.l2); p.set('a02', val('pd-a02') ?? pd.a02); }
        p.set('gm', pd.graphMode || 'angle');
        summary = `l = ${pd.l} m • α₀ = ${pd.a0}° • g = ${pd.g} m/s² • m = ${pd.m} kg`;
      } else if (tab === 'young') {
        p.set('mode', yg.mode);
        p.set('lam', val('yg-lam') ?? yg.lam);
        if (yg.mode === 'dual') p.set('lam2', val('yg-lam2') ?? yg.lam2);
        p.set('a', val('yg-a') ?? yg.a);
        p.set('D', val('yg-D') ?? yg.D);
        p.set('n', val('yg-n') ?? yg.n);
        p.set('diff', chk('yg-diff'));
        summary = `Chế độ: ${yg.mode} • λ₁ = ${yg.lam} nm • a = ${yg.a} mm • D = ${yg.D} m • n = ${yg.n}`;
      } else if (tab === 'ohm') {
        p.set('mode', ohm.mode);
        p.set('E', val('ohm-E') ?? ohm.E);
        p.set('r', val('ohm-r') ?? ohm.r);
        p.set('R1', val('ohm-R1') ?? ohm.R1);
        p.set('R2', val('ohm-R2') ?? ohm.R2);
        if (ohm.mode === 'mixed') p.set('R3', val('ohm-R3') ?? ohm.R3);
        p.set('k', ohm.switchClosed ? '1' : '0');
        p.set('short', chk('ohm-short'));
        p.set('gm', ohm.graphMode || 'power');
        const mLbl = ohm.mode === 'series' ? 'Nối tiếp' : ohm.mode === 'parallel' ? 'Song song' : 'Hỗn hợp';
        summary = `${mLbl} • E = ${ohm.E} V • r = ${ohm.r} Ω • R₁ = ${ohm.R1} Ω • R₂ = ${ohm.R2} Ω${ohm.mode === 'mixed' ? ` • R₃ = ${ohm.R3} Ω` : ''}`;
      } else if (tab === 'gas') {
        p.set('proc', gas.process);
        p.set('sp', gas.species);
        p.set('V', val('gas-V') ?? gas.V);
        p.set('T', val('gas-T') ?? gas.T);
        p.set('n', val('gas-n') ?? gas.mol);
        p.set('gm', gas.graphMode || 'pv');
        summary = `Khí ${gas.species} • Quá trình: ${gas.process} • V = ${gas.V} L • T = ${gas.T} K • n = ${gas.mol} mol`;
      } else if (tab === 'faraday') {
        p.set('mode', far.mode);
        p.set('N', val('far-N') ?? far.N);
        p.set('B', val('far-B') ?? far.B0);
        p.set('spd', val('far-spd') ?? far.spd);
        p.set('R', val('far-R') ?? far.R);
        p.set('pole', far.pole);
        p.set('auto', chk('far-auto'));
        summary = `${far.mode === 'rotate' ? 'Máy phát AC' : 'Tịnh tiến'} • N = ${far.N} vòng • B₀ = ${far.B0} T • ω = ${far.spd} • R = ${far.R} Ω`;
      } else if (tab === 'decay') {
        p.set('iso', dec.iso);
        p.set('sh', dec.shield);
        p.set('T', val('dec-T') ?? dec.T);
        p.set('N0', val('dec-N0') ?? dec.N0);
        p.set('gm', dec.graphMode || 'exp');
        summary = `Đồng vị ${dec.iso} • T = ${dec.T} s • N₀ = ${dec.N0} hạt • Tấm chắn: ${dec.shield}`;
      } else if (tab === 'resonance') {
        p.set('mode', res.mode);
        p.set('w0', val('res-w0') ?? res.w0);
        p.set('w', val('res-w') ?? res.w);
        p.set('b', val('res-b') ?? res.b);
        p.set('F0', val('res-f0') ?? res.F0);
        summary = `${res.mode === 'forced' ? 'Cưỡng bức' : 'Tắt dần tự do'} • ω₀ = ${res.w0} • ω = ${res.w} • b = ${res.b} • F₀ = ${res.F0}`;
      } else if (tab === 'photoelectric') {
        p.set('metal', pe.metal);
        p.set('lam', val('pe-lam') ?? pe.lam);
        p.set('int', val('pe-int') ?? pe.intensity);
        p.set('U', val('pe-U') ?? pe.U);
        summary = `Catốt ${pe.metal} (A = ${pe.A} eV) • λ = ${pe.lam} nm • U_AK = ${pe.U} V • Cường độ ${pe.intensity}%`;
      } else if (tab === 'michelson') {
        p.set('mode', mc.mode);
        p.set('lam', val('mc-lam') ?? mc.lam);
        if (mc.mode === 'gas') { p.set('gas', mc.gasKey); p.set('P', val('mc-P') ?? mc.P); }
        else { p.set('d', val('mc-d') ?? mc.d); }
        p.set('tilt', chk('mc-tilt'));
        summary = `Chế độ: ${mc.mode === 'gas' ? 'Buồng khí ' + mc.gasKey : 'Dịch gương M₂'} • λ = ${mc.lam} nm`;
      } else if (tab === 'lorentz') {
        p.set('mode', lor.mode);
        if (lor.mode === 'single') p.set('p', lor.key); else p.set('mix', lor.mixKey);
        p.set('U', val('lor-U') ?? lor.U);
        p.set('B', val('lor-B') ?? lor.B);
        p.set('bdir', lor.bDir);
        p.set('gm', lor.graphMode || 'spec');
        summary = `${lor.mode === 'single' ? 'Đơn hạt ' + lor.key : 'Tách chùm ' + lor.mixKey} • U = ${lor.U} kV • B = ${lor.B} T`;
      } else if (tab === 'aivision') {
        p.set('demo', aiV.mode || 'freefall');
        summary = `AI Vision • Video mẫu: ${aiV.mode || 'freefall'}`;
      } else if (tab === 'curriculum') {
        p.set('lesson', currState.idx);
        const item = PHYS_DB[currState.idx];
        summary = `SGK Vật lí • Bài ${currState.idx + 1}: ${item ? item.title : ''}`;
      } else if (tab === 'chem-titration') {
        p.set('acid', ct.acid);
        p.set('ind', ct.ind);
        p.set('Ca', val('ct-ca') ?? ct.Ca);
        p.set('Cb', val('ct-cb') ?? ct.Cb);
        p.set('gm', ct.graphMode || 'ph');
        summary = `Acid: ${ct.acid.toUpperCase()} (Cₐ = ${ct.Ca} M) • NaOH ${ct.Cb} M • Chỉ thị: ${ct.ind}`;
      } else if (tab === 'chem-kinetics') {
        p.set('mode', ck.mode);
        if (ck.mode === 'hetero') p.set('sf', ck.surface); else p.set('P', val('ck-P') ?? ck.P);
        p.set('T', val('ck-T') ?? ck.T);
        p.set('C', val('ck-C') ?? ck.C);
        p.set('cat', chk('ck-cat'));
        p.set('gm', ck.graphMode || 'conc');
        summary = `${ck.mode === 'homo' ? 'Đồng thể' : 'Dị thể (' + ck.surface + ')'} • T = ${ck.T} K • C = ${ck.C} cặp • Xúc tác: ${ck.cat ? 'Có' : 'Không'}`;
      } else if (tab === 'chem-electrochem') {
        p.set('L', ce.left);
        p.set('R', ce.right);
        p.set('cL', val('ce-cL') ?? ce.cL0);
        p.set('cR', val('ce-cR') ?? ce.cR0);
        p.set('T', val('ce-T') ?? ce.T);
        p.set('br', ce.bridge ? '1' : '0');
        p.set('gm', ce.graphMode || 'scale');
        summary = `Pin ${ce.left} – ${ce.right} • C_L = ${ce.cL0} M • C_R = ${ce.cR0} M • T = ${ce.T} K`;
      } else if (tab === 'chem-curriculum') {
        p.set('lesson', chemState.idx);
        const item = CHEM_DB[chemState.idx];
        summary = `SGK Hóa học • Bài ${chemState.idx + 1}: ${item ? item.title : ''}`;
      } else if (tab === 'chem-3d') {
        p.set('mode', mol3d.mode);
        if (mol3d.mode === 'mol') {
          p.set('key', mol3d.key);
          p.set('style', mol3d.style || 'ball');
          p.set('lp', chk('mol3d-lp'));
          const d = MOL3D_DATA[mol3d.key];
          summary = `Phân tử 3D: ${d ? d.formula + ' (' + d.sub + ')' : mol3d.key} • Kiểu: ${mol3d.style}`;
        } else {
          p.set('atom', mol3d.atomKey);
          p.set('orb', mol3d.orbitLayout || '3d');
          if (mol3d.charge) p.set('q', mol3d.charge);
          if (mol3d.dNeutron) p.set('dn', mol3d.dNeutron);
          const a = ATOM3D_DATA[mol3d.atomKey];
          summary = `Nguyên tử 3D: ${mol3d.atomKey}${a ? ' (Z=' + a.Z + ')' : ''}${mol3d.charge ? ' • Ion ' + (mol3d.charge > 0 ? '+' + mol3d.charge : mol3d.charge) : ''}`;
        }
        p.set('lbl', chk('mol3d-labels'));
      } else if (tab === 'challenges') {
        p.set('m', chState.mission);
        if (chState.hardMode) p.set('hard', '1');
        summary = `Đấu trường Thử thách • Nhiệm vụ ${chState.mission}/10 (${CH_MISSION_NAMES[chState.mission] || ''})${chState.hardMode ? ' • Chế độ Khó' : ''}`;
      } else if (tab === 'youtube-lab') {
        if (ytState.current && ytState.current.id) p.set('vid', ytState.current.id);
        summary = `Video Thí nghiệm • ${ytState.current ? ytState.current.title : ''}`;
      } else {
        summary = 'Trang chủ Tổng quan V-Lab AI Hub 2026';
      }
      } catch (_) {}

      if (vlabProjState.active) {
        p.set('proj', '1');
        if (!vlabProjState.focus) p.set('split', '1');
      }
      const note = (document.getElementById('vlab-share-note')?.value || '').trim();
      if (note) p.set('note', note);

      const base = window.location.origin && window.location.origin !== 'null'
        ? window.location.origin + window.location.pathname
        : window.location.href.split('?')[0].split('#')[0];
      return { url: `${base}?${p.toString()}`, summary };
    }

    function vlabOpenShareModal() {
      const meta = TAB_META[activeTab] || { title: activeTab };
      const tEl = document.getElementById('vlab-share-title');
      const bEl = document.getElementById('vlab-share-tab-badge');
      if (tEl) tEl.textContent = meta.title || activeTab;
      if (bEl) bEl.textContent = activeTab;
      vlabRefreshShareURL();
      document.getElementById('vlab-share-modal')?.classList.remove('hidden');
    }

    function vlabCloseShareModal() {
      document.getElementById('vlab-share-modal')?.classList.add('hidden');
    }

    function vlabRefreshShareURL() {
      const { url, summary } = vlabBuildShareState(activeTab);
      const sEl = document.getElementById('vlab-share-summary');
      const uEl = document.getElementById('vlab-share-url');
      const lEl = document.getElementById('vlab-share-len');
      if (sEl) sEl.textContent = summary;
      if (uEl) uEl.value = url;
      if (lEl) lEl.textContent = `${url.length} ký tự`;
      return url;
    }

    function vlabCopyShareURL() {
      const url = vlabRefreshShareURL();
      try { window.history.replaceState(null, '', url); } catch (_) {}
      const done = () => showToast('🔗 Đã sao chép link chia sẻ bài thí nghiệm!', 'success');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(done).catch(() => {
          const uEl = document.getElementById('vlab-share-url');
          if (uEl) { uEl.select(); document.execCommand('copy'); done(); }
        });
      } else {
        const uEl = document.getElementById('vlab-share-url');
        if (uEl) { uEl.select(); document.execCommand('copy'); done(); }
      }
    }

    function vlabTestShareURL() {
      const url = vlabRefreshShareURL();
      window.open(url, '_blank', 'noopener');
    }

    function vlabClearURLParams() {
      try {
        const clean = window.location.href.split('?')[0];
        window.history.replaceState(null, '', clean);
      } catch (_) {}
      const nEl = document.getElementById('vlab-share-note');
      if (nEl) nEl.value = '';
      document.getElementById('vlab-teacher-banner')?.classList.add('hidden');
      vlabRefreshShareURL();
      showToast('Đã xóa tham số chia sẻ trên thanh địa chỉ!', 'info');
    }

    async function vlabRestoreFromURL() {
      const sp = new URLSearchParams(window.location.search);
      if (sp.get('tour') === '1') {
        setTimeout(() => vlabStartGuidedTour(), 260);
        return;
      }
      const tab = sp.get('tab');
      if (!tab || !TAB_META[tab]) return;

      const setV = (id, key) => {
        if (!sp.has(key)) return;
        const el = document.getElementById(id);
        if (el) el.value = sp.get(key);
      };
      const setC = (id, key) => {
        if (!sp.has(key)) return;
        const el = document.getElementById(id);
        if (el) el.checked = sp.get(key) === '1' || sp.get(key) === 'true';
      };

      await selectTab(tab);

      if (tab === 'freefall') {
        setV('ff-h', 'h'); setV('ff-g', 'g');
        setC('ff-drag', 'drag'); setC('ff-newton', 'newton'); setC('ff-slow', 'slow');
        ffReset();
      } else if (tab === 'projectile') {
        setV('pj-v0', 'v0'); setV('pj-ang', 'ang'); setV('pj-h0', 'h0'); setV('pj-g', 'g');
        setC('pj-drag', 'drag');
        pjUpdateUI();
      } else if (tab === 'collision') {
        setV('col-m1', 'm1'); setV('col-v1', 'v1'); setV('col-m2', 'm2'); setV('col-v2', 'v2'); setV('col-e', 'e');
        colReset();
      } else if (tab === 'pendulum') {
        setV('pd-l', 'l'); setV('pd-a0', 'a0'); setV('pd-m', 'm'); setV('pd-damp', 'damp'); setV('pd-g', 'g');
        setC('pd-compare', 'cmp');
        if (sp.get('cmp') === '1') { setV('pd-l2', 'l2'); setV('pd-a02', 'a02'); pdToggleCompare(); }
        if (sp.has('gm')) pdSetGraphMode(sp.get('gm'));
        pdReset();
      } else if (tab === 'young') {
        if (sp.has('mode')) ygSetMode(sp.get('mode'));
        setV('yg-lam', 'lam'); setV('yg-lam2', 'lam2'); setV('yg-a', 'a'); setV('yg-D', 'D'); setV('yg-n', 'n');
        setC('yg-diff', 'diff');
        ygDraw();
      } else if (tab === 'ohm') {
        if (sp.has('mode')) ohmSetMode(sp.get('mode'));
        setV('ohm-E', 'E'); setV('ohm-r', 'r'); setV('ohm-R1', 'R1'); setV('ohm-R2', 'R2'); setV('ohm-R3', 'R3');
        setC('ohm-short', 'short');
        if (sp.has('k')) {
          const wantClosed = sp.get('k') !== '0';
          if (ohm.switchClosed !== wantClosed) ohmToggleSwitch();
        }
        if (sp.has('gm')) ohmSetGraphMode(sp.get('gm'));
        ohmCalc();
      } else if (tab === 'gas') {
        if (sp.has('sp')) gasSetSpecies(sp.get('sp'));
        if (sp.has('proc')) gasSetProcess(sp.get('proc'));
        setV('gas-V', 'V'); setV('gas-T', 'T'); setV('gas-n', 'n');
        gasInitParticles();
        if (sp.has('gm')) gasSetGraphMode(sp.get('gm'));
      } else if (tab === 'faraday') {
        if (sp.has('mode')) farSetMode(sp.get('mode'));
        setV('far-N', 'N'); setV('far-B', 'B'); setV('far-spd', 'spd'); setV('far-R', 'R');
        setC('far-auto', 'auto');
        if (sp.has('pole') && parseInt(sp.get('pole'), 10) !== far.pole) farFlip();
        farUpdateParams();
      } else if (tab === 'decay') {
        if (sp.has('iso')) decPreset(sp.get('iso'), parseFloat(sp.get('T') || '4'));
        if (sp.has('sh')) decSetShield(sp.get('sh'));
        setV('dec-T', 'T'); setV('dec-N0', 'N0');
        if (sp.has('gm')) decSetGraphMode(sp.get('gm'));
        decReset();
      } else if (tab === 'resonance') {
        if (sp.has('mode')) resSetMode(sp.get('mode'));
        setV('res-w0', 'w0'); setV('res-w', 'w'); setV('res-b', 'b'); setV('res-f0', 'F0');
        resUpdate();
      } else if (tab === 'photoelectric') {
        if (sp.has('metal') && PE_METALS[sp.get('metal')]) peSetMetal(sp.get('metal'), PE_METALS[sp.get('metal')].A);
        setV('pe-lam', 'lam'); setV('pe-int', 'int'); setV('pe-U', 'U');
        peUpdate();
      } else if (tab === 'michelson') {
        if (sp.has('mode')) mcSetMode(sp.get('mode'));
        if (sp.has('gas')) mcSetGas(sp.get('gas'));
        setV('mc-lam', 'lam'); setV('mc-d', 'd'); setV('mc-P', 'P');
        setC('mc-tilt', 'tilt');
        mcUpdate();
      } else if (tab === 'lorentz') {
        if (sp.has('mode')) lorSetMode(sp.get('mode'));
        if (sp.has('p')) lorSetParticle(sp.get('p'));
        if (sp.has('mix')) lorSetMixture(sp.get('mix'));
        setV('lor-U', 'U'); setV('lor-B', 'B');
        if (sp.has('bdir') && parseInt(sp.get('bdir'), 10) !== lor.bDir) lorFlipB();
        if (sp.has('gm')) lorSetGraphMode(sp.get('gm'));
        lorUpdate();
      } else if (tab === 'aivision') {
        if (sp.has('demo')) aiLoadDemo(sp.get('demo'));
      } else if (tab === 'curriculum') {
        const idx = parseInt(sp.get('lesson') || '0', 10);
        if (!isNaN(idx)) currSelectLesson(idx);
      } else if (tab === 'chem-titration') {
        if (sp.has('acid')) ctSetAcid(sp.get('acid'));
        if (sp.has('ind')) ctSetIndicator(sp.get('ind'));
        setV('ct-ca', 'Ca'); setV('ct-cb', 'Cb');
        if (sp.has('gm')) ctSetGraphMode(sp.get('gm'));
        ctReset();
      } else if (tab === 'chem-kinetics') {
        if (sp.has('mode')) ckSetMode(sp.get('mode'));
        if (sp.has('sf')) ckSetSurface(sp.get('sf'));
        setV('ck-T', 'T'); setV('ck-C', 'C'); setV('ck-P', 'P');
        setC('ck-cat', 'cat');
        if (sp.has('gm')) ckSetGraphMode(sp.get('gm'));
        ckReset();
      } else if (tab === 'chem-electrochem') {
        if (sp.has('L')) ceSetHalf('L', sp.get('L'));
        if (sp.has('R')) ceSetHalf('R', sp.get('R'));
        setV('ce-cL', 'cL'); setV('ce-cR', 'cR'); setV('ce-T', 'T');
        if (sp.has('br') && (sp.get('br') === '0') === ce.bridge) ceToggleBridge();
        if (sp.has('gm')) ceSetGraphMode(sp.get('gm'));
        ceUpdateParams();
      } else if (tab === 'chem-curriculum') {
        const idx = parseInt(sp.get('lesson') || '0', 10);
        if (!isNaN(idx)) chemSelectLesson(idx);
      } else if (tab === 'chem-3d') {
        setTimeout(() => {
          try {
            initMol3D();
            setC('mol3d-labels', 'lbl');
            setC('mol3d-lp', 'lp');
            const mMode = sp.get('mode') === 'atom' ? 'atom' : 'mol';
            if (sp.has('style')) mol3dSetStyle(sp.get('style'));
            if (sp.has('orb')) mol3dSetOrbitLayout(sp.get('orb'));
            mol3dSetMode(mMode);
            if (mMode === 'mol' && sp.has('key') && MOL3D_DATA[sp.get('key')]) {
              loadMolecule3D(sp.get('key'));
            } else if (mMode === 'atom' && sp.has('atom') && ATOM3D_DATA[sp.get('atom')]) {
              mol3d.charge = parseInt(sp.get('q') || '0', 10) || 0;
              mol3d.dNeutron = parseInt(sp.get('dn') || '0', 10) || 0;
              loadAtom3D(sp.get('atom'), true);
            }
            resizeMol3D();
          } catch (e) {}
        }, 120);
      } else if (tab === 'challenges') {
        if (sp.get('hard') === '1' && !chState.hardMode) chToggleHardMode();
        const mNum = Math.max(1, Math.min(CH_TOTAL_MISSIONS, parseInt(sp.get('m') || '1', 10) || 1));
        chSelectMission(mNum);
      } else if (tab === 'youtube-lab') {
        if (sp.has('vid')) ytSelectVideo(sp.get('vid'), false);
      }

      const note = (sp.get('note') || '').trim();
      if (note) {
        const banner = document.getElementById('vlab-teacher-banner');
        const txtEl = document.getElementById('vlab-teacher-note-txt');
        const inpEl = document.getElementById('vlab-share-note');
        if (txtEl) txtEl.textContent = note;
        if (inpEl) inpEl.value = note;
        if (banner) banner.classList.remove('hidden');
      }

      if (sp.get('proj') === '1') {
        vlabToggleProjectorMode(true, sp.get('split') !== '1');
      }
      const title = TAB_META[tab]?.title || tab;
      showToast(`🔗 Đã mở bài chia sẻ: ${title}`, 'success');
    }



    // =========================================================================
    // 26. CHẾ ĐỘ TRÌNH CHIẾU LỚP HỌC (PROJECTOR / CLASSROOM MODE)
    // =========================================================================
    const vlabProjState = { active: false, focus: true, xlKpi: false };
    const VLAB_PROJ_TAB_ORDER = [
      'freefall', 'projectile', 'collision', 'pendulum', 'young', 'ohm',
      'gas', 'faraday', 'decay', 'resonance', 'photoelectric', 'michelson',
      'lorentz', 'aivision', 'chem-titration', 'chem-kinetics', 'chem-electrochem',
      'chem-3d', 'challenges', 'curriculum', 'chem-curriculum'
    ];
    const VLAB_NO_FOCUS_TABS = new Set(['home', 'youtube-lab']);

    function vlabRedrawAfterLayout() {
      const run = () => {
        try { resizeVisibleCanvases(); } catch (_) {}
        try {
          if (activeTab === 'young') ygDraw();
          else if (activeTab === 'ohm') ohmDrawGraph();
          else if (activeTab === 'pendulum') pdDrawGraph();
          else if (activeTab === 'gas') gasDrawGraph();
          else if (activeTab === 'faraday') farDrawGraph();
          else if (activeTab === 'decay') decDrawGraph();
          else if (activeTab === 'resonance') { resDrawLeftGraph(); resDrawRightGraph(); }
          else if (activeTab === 'photoelectric') peDrawGraphs();
          else if (activeTab === 'michelson') mcUpdate();
          else if (activeTab === 'lorentz') lorDrawGraph();
          else if (activeTab === 'aivision') { aiDrawScene(); aiDrawCharts(); }
          else if (activeTab === 'chem-titration') ctDrawGraph();
          else if (activeTab === 'chem-kinetics') ckDrawGraph();
          else if (activeTab === 'chem-electrochem') ceDrawGraph();
          else if (activeTab === 'chem-3d') resizeMol3D();
          else if (activeTab === 'challenges') chDraw();
        } catch (_) {}
      };
      requestAnimationFrame(() => { run(); setTimeout(run, 140); });
    }

    function vlabSyncProjectorUI() {
      const fBtn = document.getElementById('vlab-proj-focus-btn');
      const kBtn = document.getElementById('vlab-proj-kpi-btn');
      const fsBtn = document.getElementById('vlab-proj-fs-btn');
      const hasFocus = vlabProjState.focus && !VLAB_NO_FOCUS_TABS.has(activeTab);
      document.body.classList.toggle('vlab-proj-focus', vlabProjState.active && hasFocus);
      document.body.classList.toggle('vlab-proj-xl', vlabProjState.active && vlabProjState.xlKpi);

      if (fBtn) {
        if (VLAB_NO_FOCUS_TABS.has(activeTab)) {
          fBtn.classList.add('hidden');
        } else {
          fBtn.classList.remove('hidden');
          fBtn.textContent = hasFocus ? '🎛️ Hiện bảng điều khiển' : '📐 Toàn màn hình Canvas';
          fBtn.className = hasFocus
            ? 'vp-btn vp-btn-active px-3 py-1.5 rounded-lg font-bold text-xs'
            : 'vp-btn px-3 py-1.5 rounded-lg font-bold text-xs';
        }
      }
      if (kBtn) {
        kBtn.textContent = vlabProjState.xlKpi ? '🔤 KPI: Rất lớn' : '🔤 KPI: Lớn';
        kBtn.className = vlabProjState.xlKpi
          ? 'vp-btn vp-btn-active px-2.5 py-1.5 rounded-lg font-bold text-xs'
          : 'vp-btn px-2.5 py-1.5 rounded-lg font-bold text-xs';
      }
      if (fsBtn) {
        const isFs = !!document.fullscreenElement;
        fsBtn.textContent = isFs ? '↙ Thu gọn' : '⛶ Fullscreen';
        fsBtn.className = isFs
          ? 'vp-btn vp-btn-active px-2.5 py-1.5 rounded-lg font-bold text-xs'
          : 'vp-btn px-2.5 py-1.5 rounded-lg font-bold text-xs';
      }
    }

    function vlabToggleProjectorMode(forceState, forceFocus) {
      const next = typeof forceState === 'boolean' ? forceState : !vlabProjState.active;
      vlabProjState.active = next;
      if (typeof forceFocus === 'boolean') vlabProjState.focus = forceFocus;
      else if (next) vlabProjState.focus = !VLAB_NO_FOCUS_TABS.has(activeTab);

      document.body.classList.toggle('vlab-projector', next);
      if (!next && document.fullscreenElement) {
        try { document.exitFullscreen(); } catch (_) {}
      }
      vlabSyncHeroBanner(activeTab);
      vlabSyncProjectorUI();
      vlabRedrawAfterLayout();
      if (next) {
        showToast('🖥️ Đã bật Chế độ Trình chiếu lớp học (nhấn Esc để thoát)!', 'success');
      } else {
        showToast('Đã thoát Chế độ Trình chiếu.', 'info');
      }
    }

    function vlabToggleProjectorFocus(forceFocus) {
      if (!vlabProjState.active) return;
      vlabProjState.focus = typeof forceFocus === 'boolean' ? forceFocus : !vlabProjState.focus;
      vlabSyncProjectorUI();
      vlabRedrawAfterLayout();
    }

    function vlabToggleProjectorKpiSize() {
      if (!vlabProjState.active) return;
      vlabProjState.xlKpi = !vlabProjState.xlKpi;
      vlabSyncProjectorUI();
      vlabRedrawAfterLayout();
    }

    function vlabToggleBrowserFullscreen() {
      try {
        if (!document.fullscreenElement) {
          document.documentElement.requestFullscreen?.();
        } else {
          document.exitFullscreen?.();
        }
      } catch (_) {
        showToast('Trình duyệt không cho phép toàn màn hình tự động (bạn có thể nhấn phím F11).', 'info');
      }
    }

    function vlabProjectorStepTab(delta) {
      let idx = VLAB_PROJ_TAB_ORDER.indexOf(activeTab);
      if (idx === -1) idx = 0;
      else idx = (idx + delta + VLAB_PROJ_TAB_ORDER.length) % VLAB_PROJ_TAB_ORDER.length;
      selectTab(VLAB_PROJ_TAB_ORDER[idx]);
      vlabSyncProjectorUI();
      vlabRedrawAfterLayout();
    }

    document.addEventListener('fullscreenchange', () => {
      vlabSyncProjectorUI();
      vlabRedrawAfterLayout();
    });



    // =========================================================================
    // 27. CHẾ ĐỘ TRÌNH DIỄN / GUIDED TOUR 30 GIÂY (3 TÍNH NĂNG ĐỈNH NHẤT)
    // =========================================================================
    const vlabTourState = {
      active: false,
      stepIdx: 0,
      paused: false,
      done: false,
      stepMs: 10000,
      elapsedMs: 0,
      lastTick: 0,
      rafId: null,
      subTimer: null,
      spotlightEl: null
    };

    const VLAB_TOUR_STEPS = [
      {
        tab: 'aivision',
        badge: 'BƯỚC 1/3 • AI VISION PHÂN TÍCH VIDEO',
        title: 'Biến Camera điện thoại thành Cảm biến Vật lý AI',
        desc: 'AI tự động khóa mục tiêu, bám quỹ đạo từng khung hình, chiếu lớp phủ X-Ray (vectơ v, a, hoạt nghiệm), chồng đồ thị Lý thuyết vs Thực tế và xuất Phiếu Báo cáo A4 chỉ trong 5 giây.',
        spotlightId: 'cv-ai',
        onEnter: () => {
          try {
            aiLoadDemo('freefall');
            setTimeout(() => {
              if (vlabTourState.active && vlabTourState.stepIdx === 0) aiRun();
            }, 220);
          } catch (_) {}
        },
        actions: [
          { label: '🔄 Thử mẫu Con lắc', fn: "vlabTourActionAI('pendulum')" },
          { label: '🎯 Thử mẫu Ném ngang', fn: "vlabTourActionAI('horizontal')" }
        ]
      },
      {
        tab: 'chem-3d',
        badge: 'BƯỚC 2/3 • STUDIO 3D WEBGL 360°',
        title: '45 Phân tử VSEPR & 118 Nguyên tử 3D tương tác trực tiếp',
        desc: 'Xoay 360° mượt mà trên trình duyệt: quan sát hình học không gian, cặp electron tự do của H₂O và tự thêm/bớt electron, neutron trên 118 nguyên tố để tạo Ion & Đồng vị tức thì.',
        spotlightId: 'mol3d-wrap',
        onEnter: () => {
          setTimeout(() => {
            try {
              initMol3D();
              const spEl = document.getElementById('mol3d-spin');
              if (spEl) spEl.checked = true;
              const lpEl = document.getElementById('mol3d-lp');
              if (lpEl) lpEl.checked = true;
              const lbEl = document.getElementById('mol3d-labels');
              if (lbEl) lbEl.checked = true;
              mol3dSetStyle('ball');
              mol3dSetMode('mol');
              loadMolecule3D('H2O');
              resizeMol3D();
            } catch (_) {}
          }, 120);
          // Tự chuyển sang Nguyên tử Carbon 3D ở giữa bước (5.2s) để giám khảo thấy cả 2 chế độ
          vlabTourState.subTimer = setTimeout(() => {
            if (!vlabTourState.active || vlabTourState.paused || vlabTourState.stepIdx !== 1) return;
            try {
              mol3dSetMode('atom');
              loadAtom3D('C');
              resizeMol3D();
              showToast('⚛️ Đang chuyển sang chế độ 118 Nguyên tử & Ion 3D (Carbon Z=6)', 'info');
            } catch (_) {}
          }, 5200);
        },
        actions: [
          { label: '💧 Phân tử H₂O', fn: "vlabTourAction3D('mol','H2O')" },
          { label: '⬡ Vòng Benzen C₆H₆', fn: "vlabTourAction3D('mol','C6H6')" },
          { label: '⚛️ Nguyên tử Carbon 3D', fn: "vlabTourAction3D('atom','C')" }
        ]
      },
      {
        tab: 'challenges',
        badge: 'BƯỚC 3/3 • ĐẤU TRƯỜNG THỬ THÁCH 30★',
        title: 'Thực hành kiểu Game: 10 Nhiệm vụ Lý – Hóa & Chứng nhận PNG',
        desc: 'Học sinh kéo trực tiếp nòng pháo Parabol, mở khóa Buret chuẩn độ, quét đầu dò Geiger C-14 ngay trên Canvas — kèm Máy tính STEM, Đua tốc độ 3 phút, Chế độ Khó (+50% XP) và cấp Chứng nhận.',
        spotlightId: 'cv-ch',
        onEnter: () => {
          try {
            chSelectMission(1);
            // Tự căn góc bắn đẹp gần trúng bia rồi khai hỏa minh họa sau 1.1s
            vlabTourState.subTimer = setTimeout(() => {
              if (!vlabTourState.active || vlabTourState.stepIdx !== 2) return;
              try {
                const target = chState.m1.target || 65;
                const v0 = Math.min(40, Math.max(16, Math.round(Math.sqrt(target * 9.81) * 2) / 2));
                const vInp = document.getElementById('ch1-v0');
                const aInp = document.getElementById('ch1-ang');
                if (vInp) vInp.value = v0;
                if (aInp) aInp.value = 45;
                ch1ParamChange();
                ch1Shoot();
              } catch (_) {}
            }, 1100);
          } catch (_) {}
        },
        actions: [
          { label: '🚀 Bắn thử lại', fn: 'vlabTourActionChallenge(1, true)' },
          { label: '🧪 Thử Chuẩn độ (NV2)', fn: 'vlabTourActionChallenge(2, false)' },
          { label: '🏺 Định tuổi C-14 (NV9)', fn: 'vlabTourActionChallenge(9, false)' }
        ]
      }
    ];

    function vlabTourClearSpotlight() {
      if (vlabTourState.spotlightEl) {
        vlabTourState.spotlightEl.classList.remove('vlab-tour-spotlight');
        vlabTourState.spotlightEl = null;
      }
      if (vlabTourState.subTimer) {
        clearTimeout(vlabTourState.subTimer);
        vlabTourState.subTimer = null;
      }
    }

    function vlabTourApplySpotlight(targetId) {
      vlabTourClearSpotlight();
      const raw = document.getElementById(targetId);
      if (!raw) return;
      const box = raw.tagName === 'CANVAS' ? raw.parentElement : raw;
      if (!box) return;
      box.classList.add('vlab-tour-spotlight');
      vlabTourState.spotlightEl = box;
      try {
        box.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } catch (_) {}
    }

    function vlabTourActionAI(mode) {
      vlabTourState.paused = true;
      vlabTourSyncPauseUI();
      try { aiLoadDemo(mode); aiRun(); } catch (_) {}
    }

    function vlabTourAction3D(mode, key) {
      vlabTourState.paused = true;
      vlabTourSyncPauseUI();
      try {
        initMol3D();
        mol3dSetMode(mode);
        if (mode === 'mol') loadMolecule3D(key);
        else loadAtom3D(key);
        resizeMol3D();
      } catch (_) {}
    }

    function vlabTourActionChallenge(m, shootNow) {
      vlabTourState.paused = true;
      vlabTourSyncPauseUI();
      try {
        chSelectMission(m);
        if (shootNow && m === 1) ch1Shoot();
      } catch (_) {}
    }

    function vlabTourSyncPauseUI() {
      const pBtn = document.getElementById('vt-btn-pause');
      const tLbl = document.getElementById('vt-timer-lbl');
      if (pBtn) pBtn.textContent = vlabTourState.paused ? '▶ Tiếp tục' : '⏸ Tạm dừng';
      if (tLbl && vlabTourState.paused) {
        const rem = Math.max(0, Math.ceil((vlabTourState.stepMs - vlabTourState.elapsedMs) / 1000));
        tLbl.textContent = `⏸ Đang tạm dừng (${rem}s) — Bạn có thể tự do thao tác`;
      }
    }

    function vlabTourUpdateProgressBars() {
      for (let i = 0; i < VLAB_TOUR_STEPS.length; i++) {
        const seg = document.getElementById('vt-seg-' + i);
        const lbl = document.getElementById('vt-seg-lbl-' + i);
        let pct = 0;
        if (vlabTourState.done || i < vlabTourState.stepIdx) pct = 100;
        else if (i === vlabTourState.stepIdx) pct = Math.min(100, (vlabTourState.elapsedMs / vlabTourState.stepMs) * 100);
        if (seg) seg.style.width = pct.toFixed(1) + '%';
        if (lbl) {
          lbl.className = (!vlabTourState.done && i === vlabTourState.stepIdx)
            ? 'text-[10px] font-extrabold vt-gold truncate group-hover:underline'
            : 'text-[10px] font-semibold vt-sub opacity-80 truncate group-hover:underline';
        }
      }
      if (!vlabTourState.done && !vlabTourState.paused) {
        const rem = Math.max(0, Math.ceil((vlabTourState.stepMs - vlabTourState.elapsedMs) / 1000));
        const tLbl = document.getElementById('vt-timer-lbl');
        if (tLbl) tLbl.textContent = `⏱ ${rem}s • Tự động chuyển bước`;
      }
    }

    function vlabTourTick(now) {
      if (!vlabTourState.active) return;
      if (!vlabTourState.done && !vlabTourState.paused) {
        const dt = Math.min(200, Math.max(0, now - vlabTourState.lastTick));
        vlabTourState.elapsedMs += dt;
        vlabTourUpdateProgressBars();
        if (vlabTourState.elapsedMs >= vlabTourState.stepMs) {
          if (vlabTourState.stepIdx < VLAB_TOUR_STEPS.length - 1) {
            vlabTourGo(vlabTourState.stepIdx + 1);
          } else {
            vlabTourComplete();
          }
        }
      }
      vlabTourState.lastTick = now;
      vlabTourState.rafId = requestAnimationFrame(vlabTourTick);
    }

    function vlabTourGo(idx) {
      const step = VLAB_TOUR_STEPS[idx];
      if (!step) return;
      vlabTourClearSpotlight();
      vlabTourState.stepIdx = idx;
      vlabTourState.elapsedMs = 0;
      vlabTourState.done = false;
      vlabTourState.lastTick = performance.now();

      document.getElementById('vt-step-view')?.classList.remove('hidden');
      document.getElementById('vt-done-view')?.classList.add('hidden');
      document.getElementById('vlab-tour-dock')?.classList.remove('hidden');

      const bEl = document.getElementById('vt-step-badge');
      const tEl = document.getElementById('vt-step-title');
      const dEl = document.getElementById('vt-step-desc');
      const aEl = document.getElementById('vt-quick-actions');
      const prevBtn = document.getElementById('vt-btn-prev');
      const nextBtn = document.getElementById('vt-btn-next');

      if (bEl) bEl.textContent = step.badge;
      if (tEl) tEl.textContent = step.title;
      if (dEl) dEl.textContent = step.desc;
      if (aEl) {
        aEl.innerHTML = step.actions.map(ac =>
          `<button onclick="${ac.fn}" class="vt-btn-accent px-2.5 py-1.5 rounded-lg text-[11px] transition">${ac.label}</button>`
        ).join('');
      }
      if (prevBtn) {
        prevBtn.disabled = idx === 0;
        prevBtn.style.opacity = idx === 0 ? '0.45' : '1';
      }
      if (nextBtn) {
        nextBtn.textContent = idx === VLAB_TOUR_STEPS.length - 1 ? 'Hoàn tất ✓' : 'Tiếp theo ▶';
      }

      const wasPaused = vlabTourState.paused;
      vlabTourState.paused = true;
      vlabTourSyncPauseUI();
      vlabTourUpdateProgressBars();

      Promise.resolve(selectTab(step.tab)).then(() => {
        if (!vlabTourState.active || vlabTourState.stepIdx !== idx) return;
        vlabTourState.elapsedMs = 0;
        vlabTourState.lastTick = performance.now();
        vlabTourState.paused = wasPaused;
        vlabTourSyncPauseUI();
        vlabTourUpdateProgressBars();
        setTimeout(() => vlabTourApplySpotlight(step.spotlightId), 140);
        if (typeof step.onEnter === 'function') step.onEnter();
      });
    }

    function vlabTourComplete() {
      vlabTourClearSpotlight();
      vlabTourState.done = true;
      vlabTourUpdateProgressBars();
      document.getElementById('vt-step-view')?.classList.add('hidden');
      document.getElementById('vt-done-view')?.classList.remove('hidden');
      showToast('🎉 Đã hoàn tất Tour trình diễn 3 tính năng đỉnh nhất V-Lab 2026!', 'success');
    }

    function vlabStartGuidedTour() {
      if (vlabTourState.rafId) cancelAnimationFrame(vlabTourState.rafId);
      vlabTourState.active = true;
      vlabTourState.paused = false;
      vlabTourState.done = false;
      vlabTourGo(0);
      vlabTourState.lastTick = performance.now();
      vlabTourState.rafId = requestAnimationFrame(vlabTourTick);
      showToast('▶ Bắt đầu Tour 30 giây: AI Vision → Studio 3D → Đấu trường 30★', 'success');
    }

    function vlabStopGuidedTour(goHome = false) {
      vlabTourState.active = false;
      vlabTourState.paused = false;
      vlabTourState.done = false;
      if (vlabTourState.rafId) {
        cancelAnimationFrame(vlabTourState.rafId);
        vlabTourState.rafId = null;
      }
      vlabTourClearSpotlight();
      document.getElementById('vlab-tour-dock')?.classList.add('hidden');
      if (goHome) selectTab('home');
    }

    function vlabTourTogglePause() {
      if (!vlabTourState.active || vlabTourState.done) return;
      vlabTourState.paused = !vlabTourState.paused;
      vlabTourState.lastTick = performance.now();
      vlabTourSyncPauseUI();
      vlabTourUpdateProgressBars();
    }

    function vlabTourPrev() {
      if (!vlabTourState.active) return;
      if (vlabTourState.stepIdx > 0) vlabTourGo(vlabTourState.stepIdx - 1);
    }

    function vlabTourNext() {
      if (!vlabTourState.active) return;
      if (vlabTourState.stepIdx < VLAB_TOUR_STEPS.length - 1) vlabTourGo(vlabTourState.stepIdx + 1);
      else vlabTourComplete();
    }

    window.addEventListener('DOMContentLoaded', () => vlabSyncHeroBanner(activeTab));
  

    // =========================================================================
    // MAIN ANIMATION LOOP & INITIALIZATION
    // =========================================================================
    function mainLoop(now) {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastLoopTime) / 1000));
      lastLoopTime = now;
      try {
        switch (activeTab) {
          case 'freefall': if (typeof stepFreeFall === 'function') stepFreeFall(dt); break;
          case 'projectile': if (typeof stepProjectile === 'function') stepProjectile(dt); break;
          case 'collision': if (typeof stepCollision === 'function') stepCollision(dt); break;
          case 'pendulum': if (typeof stepPendulum === 'function') stepPendulum(dt); break;
          case 'young': if (typeof stepYoung === 'function') stepYoung(dt); break;
          case 'ohm': if (typeof stepOhm === 'function') stepOhm(dt); break;
          case 'gas': if (typeof stepGas === 'function') stepGas(dt); break;
          case 'faraday': if (typeof stepFaraday === 'function') stepFaraday(dt); break;
          case 'decay': if (typeof stepDecay === 'function') stepDecay(dt); break;
          case 'resonance': if (typeof stepResonance === 'function') stepResonance(dt); break;
          case 'photoelectric': if (typeof stepPhotoelectric === 'function') stepPhotoelectric(dt); break;
          case 'michelson': if (typeof stepMichelson === 'function') stepMichelson(dt); break;
          case 'lorentz': if (typeof stepLorentz === 'function') stepLorentz(dt); break;
          case 'aivision': if (typeof stepAIVision === 'function') stepAIVision(dt); break;
          case 'curriculum': if (typeof stepCurrDemo === 'function') stepCurrDemo(dt); break;
          case 'chem-titration': if (typeof stepChemTitration === 'function') stepChemTitration(dt); break;
          case 'chem-kinetics': if (typeof stepChemKinetics === 'function') stepChemKinetics(dt); break;
          case 'chem-electrochem': if (typeof stepChemElectrochem === 'function') stepChemElectrochem(dt); break;
          case 'chem-curriculum': if (typeof stepChemCurrDemo === 'function') stepChemCurrDemo(dt); break;
          case 'chem-3d': if (typeof stepMol3D === 'function') stepMol3D(dt); break;
          case 'challenges': if (typeof stepChallenges === 'function') stepChallenges(dt); break;
        }
      } catch (err) {
        console.error('Loop error:', err);
      }
      requestAnimationFrame(mainLoop);
    }

    function initApp() {
      if (appInitialized) return;
      appInitialized = true;
      try { vlabInitTheme(); vlabInitSidebar(); vlabSyncZoneNav(activeTab); } catch (e) {}
      try { navMarkVisited(activeTab); } catch (e) {}
      try { vlabSyncHeroBanner(activeTab); homeRefreshDashboard(); } catch (e) {}
      try { vlabRestoreFromURL(); } catch (e) {}
      if (typeof updateAITutorContextUI === 'function') updateAITutorContextUI();
      lastLoopTime = performance.now();
      requestAnimationFrame(mainLoop);
    }

    window.addEventListener('resize', () => {
      resizeVisibleCanvases();
      if (activeTab === 'young' && typeof ygDraw === 'function') ygDraw();
      if (activeTab === 'michelson' && typeof mcUpdate === 'function') mcUpdate();
      if (activeTab === 'aivision' && typeof aiDrawScene === 'function') { aiDrawScene(); aiDrawCharts(); }
      if (activeTab === 'chem-3d' && typeof resizeMol3D === 'function') resizeMol3D();
    });

    window.addEventListener('load', initApp);

