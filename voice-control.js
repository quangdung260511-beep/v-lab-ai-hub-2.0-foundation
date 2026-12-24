    // 22. VOICE LAB CONTROL PRO (ĐIỀU KHIỂN 22 PHÂN HỆ & THÔNG SỐ BẰNG GIỌNG NÓI)
    // =========================================================================
    let voiceRec = null, voiceActive = false, voiceRestartTimer = null;
    const voiceState = {
      ttsReply: true,
      lastCmd: '',
      lastTime: 0,
      supported: !!(window.SpeechRecognition || window.webkitSpeechRecognition)
    };

    const VOICE_TAB_CHIPS = {
      home:             ['Mở rơi tự do', 'Mở phân tử 3D', 'Mở thử thách', 'Mở chuẩn độ', 'Giải thích'],
      freefall:         ['Thả vật', 'Mặt Trăng', 'Ống Newton chân không', 'Độ cao 50', 'Phiếu A4'],
      projectile:       ['Bắn vật', 'Góc 30', 'Góc 60', 'Ném ngang', 'Đặt lại'],
      collision:        ['Bắt đầu', 'Đàn hồi', 'Va chạm mềm', 'Đặt lại'],
      pendulum:         ['Tạm dừng', 'Chiều dài 2', 'Mặt Trăng', 'So sánh 2 con lắc'],
      young:            ['Ghi số liệu', 'Bước sóng 633', 'Nước', 'Ánh sáng trắng'],
      ohm:              ['Mở khóa K', 'Công suất cực đại', 'Đoản mạch', 'Ghi số liệu'],
      gas:              ['Ghi số liệu', 'Nhiệt độ 500', 'Đẳng nhiệt', 'Đẳng tích'],
      faraday:          ['Đảo cực', 'Máy phát xoay chiều', 'Ghi số liệu'],
      decay:            ['Bắt đầu', 'Cộng một chu kì', 'Tấm giấy', 'Tấm chì'],
      resonance:        ['Quét tần số', 'Tới hạn', 'Ghi số liệu', 'Đặt lại'],
      photoelectric:    ['Bước sóng 254', 'Tìm điện áp hãm', 'Ghi số liệu'],
      michelson:        ['Cộng một vân', 'Buồng khí', 'Ghi số liệu'],
      lorentz:          ['Bắn chùm', 'Đảo chiều B', 'Tách chùm', 'Ghi số liệu'],
      aivision:         ['Chạy AI phân tích', 'Phiếu A4', 'Giải thích'],
      curriculum:       ['Bài tiếp theo', 'Giải thích', 'Đố vui'],
      'chem-curriculum':['Bài tiếp theo', 'Giải thích', 'Đố vui'],
      'chem-titration': ['Mở khóa buret', 'Nhỏ một giọt', 'Tới tương đương', 'Ghi số liệu'],
      'chem-kinetics':  ['Bắt đầu', 'Nhiệt độ 520', 'Bật xúc tác', 'Bột mịn'],
      'chem-electrochem':['Tháo cầu muối', 'Lắp cầu muối', 'Pin Mg Cu', 'Ghi số liệu'],
      'chem-3d':        ['Nguyên tử 3D', 'Phân tử nước', 'Lấp đầy', 'Chụp ảnh'],
      challenges:       ['Khai hỏa', 'Nhiệm vụ tiếp theo', 'Gợi ý', 'Nhiệm vụ 9'],
      'youtube-lab':    ['Video tiếp theo', 'Video trước', 'Yêu thích', 'Mở mô phỏng', 'Giải thích']
    };

    function voiceRenderQuickChips() {
      const box = document.getElementById('voice-quick-chips');
      if (!box) return;
      const base = VOICE_TAB_CHIPS[activeTab] || ['Bắt đầu', 'Đặt lại', 'Giải thích'];
      const merged = [...base, 'Giải thích', 'Mở thử thách'].filter((v, i, a) => a.indexOf(v) === i).slice(0, 6);
      box.innerHTML = `<span class="text-[10px] font-bold text-slate-400 uppercase mr-0.5">Lệnh nhanh:</span>` +
        merged.map(lbl => {
          const safe = lbl.replace(/'/g, "\\'");
          return `<button type="button" onclick="processVoiceCommand('${safe}', true)" class="px-2 py-0.5 rounded-lg bg-slate-800 hover:bg-cyan-500/20 border border-slate-700 text-slate-200 transition">"${escapeHTML(lbl)}"</button>`;
        }).join('');
    }

    function toggleVoiceHelp(force) {
      const p = document.getElementById('voice-help-panel');
      if (!p) return;
      if (typeof force === 'boolean') p.classList.toggle('hidden', !force);
      else p.classList.toggle('hidden');
    }

    function toggleVoiceFeedbackTTS() {
      voiceState.ttsReply = !voiceState.ttsReply;
      const b = document.getElementById('voice-tts-btn');
      if (b) b.textContent = voiceState.ttsReply ? '🔊' : '🔇';
      if (!voiceState.ttsReply && window.speechSynthesis) window.speechSynthesis.cancel();
      showToast(voiceState.ttsReply ? 'Đã bật phản hồi giọng nói tiếng Việt!' : 'Đã tắt phản hồi giọng nói.', 'info');
    }

    function voiceReply(msg, toastType = 'success') {
      const act = document.getElementById('voice-last-action');
      if (act) act.textContent = `✓ ${msg}`;
      showToast(`🎙️ ${msg}`, toastType);
      if (voiceState.ttsReply && 'speechSynthesis' in window) {
        try {
          window.speechSynthesis.cancel();
          const u = new SpeechSynthesisUtterance(msg.replace(/[🎙️★•→←]/g, ''));
          u.lang = 'vi-VN'; u.rate = 1.12;
          window.speechSynthesis.speak(u);
        } catch (e) {}
      }
    }

    function voiceStartRecognizer() {
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      const tr = document.getElementById('voice-transcript');
      const bd = document.getElementById('voice-bar-dot');
      if (!SR) {
        if (tr) tr.textContent = 'Trình duyệt không có Web Speech — hãy gõ lệnh vào ô bên phải hoặc bấm chip!';
        if (bd) bd.className = 'w-2.5 h-2.5 rounded-full bg-amber-500';
        return;
      }
      try { if (voiceRec) voiceRec.abort(); } catch (e) {}
      try {
        voiceRec = new SR();
        voiceRec.lang = 'vi-VN';
        voiceRec.continuous = true;
        voiceRec.interimResults = true;
        voiceRec.maxAlternatives = 1;

        voiceRec.onstart = () => {
          if (bd) bd.className = 'w-2.5 h-2.5 rounded-full bg-rose-500 pulse-dot';
          if (tr && voiceActive) tr.textContent = 'Đang lắng nghe lệnh tiếng Việt...';
        };
        voiceRec.onresult = ev => {
          const res = ev.results[ev.results.length - 1];
          const txt = (res?.[0]?.transcript || '').trim();
          if (!txt) return;
          if (tr) tr.textContent = res.isFinal ? `Đã nghe: "${txt}"` : `Đang nói: "${txt}..."`;
          if (res.isFinal) processVoiceCommand(txt);
        };
        voiceRec.onerror = ev => {
          if (ev.error === 'not-allowed' || ev.error === 'service-not-allowed') {
            if (tr) tr.textContent = 'Chưa cấp quyền Micro — hãy cho phép Micro hoặc gõ lệnh vào ô bên phải!';
            if (bd) bd.className = 'w-2.5 h-2.5 rounded-full bg-amber-500';
          }
        };
        voiceRec.onend = () => {
          if (voiceActive) {
            clearTimeout(voiceRestartTimer);
            voiceRestartTimer = setTimeout(() => {
              if (voiceActive) voiceStartRecognizer();
            }, 350);
          }
        };
        voiceRec.start();
      } catch (e) {}
    }

    function voiceRestartMic() {
      if (!voiceActive) { toggleVoiceControl(true); return; }
      voiceStartRecognizer();
      showToast('🎙️ Đã làm mới kết nối Micro!', 'info');
    }

    function toggleVoiceControl(force) {
      const next = typeof force === 'boolean' ? force : !voiceActive;
      voiceActive = next;
      clearTimeout(voiceRestartTimer);
      const bar = document.getElementById('voice-cmd-bar');
      const dot = document.getElementById('voice-dot');
      const lbl = document.getElementById('voice-lbl');
      if (bar) bar.classList.toggle('hidden', !next);
      if (dot) dot.className = next ? 'w-2 h-2 rounded-full bg-rose-500 pulse-dot' : 'w-2 h-2 rounded-full bg-blue-500';
      if (lbl) lbl.textContent = next ? '🎙️ Đang nghe' : '🎙️ Giọng nói';
      if (next) {
        voiceRenderQuickChips();
        voiceStartRecognizer();
      } else {
        toggleVoiceHelp(false);
        if (voiceRec) {
          try { voiceRec.onend = null; voiceRec.stop(); } catch (e) {}
        }
      }
    }

    function voiceSubmitText(e) {
      e.preventDefault();
      const inp = document.getElementById('voice-cmd-input');
      const q = (inp?.value || '').trim();
      if (!q) return;
      inp.value = '';
      const tr = document.getElementById('voice-transcript');
      if (tr) tr.textContent = `Lệnh gõ: "${q}"`;
      processVoiceCommand(q, true);
    }

    function voiceExtractNumber(cmd) {
      const m = cmd.match(/-?\d+(?:[.,]\d+)?/);
      if (m) return parseFloat(m[0].replace(',', '.'));
      const words = { 'mot': 1, 'hai': 2, 'ba': 3, 'bon': 4, 'nam': 5, 'sau': 6, 'bay': 7, 'tam': 8, 'chin': 9, 'muoi': 10 };
      for (const [k, v] of Object.entries(words)) {
        if (new RegExp(`\\b${k}\\b`).test(cmd)) return v;
      }
      return null;
    }

    function voiceStartActiveExp() {
      switch (activeTab) {
        case 'home': {
          const totStars = Object.values(chState.stars).reduce((a, b) => a + b, 0);
          details = `Trang chủ V-Lab 2026 • Đã khám phá ${visitedTabs.size}/22 phân hệ • SGK: ${currState.viewed.size}/27 Lý, ${chemState.viewed.size}/18 Hóa • Thử thách: ${totStars}/30★ (${chState.xp} XP).`;
          break;
        }
        case 'freefall': ffStart(); return 'Đã thả vật rơi tự do';
        case 'projectile': pjLaunch(); return 'Đã bắn vật chuyển động parabol';
        case 'collision': if (!col.running) colToggle(); return 'Đã chạy thí nghiệm va chạm';
        case 'pendulum': if (!pd.playing) pdToggle(); return 'Đã cho con lắc dao động';
        case 'faraday': { const c = document.getElementById('far-auto'); if (c) c.checked = true; return 'Đã bật chuyển động nam châm Faraday'; }
        case 'decay': if (!dec.running) decToggle(); return 'Đã bắt đầu phân rã phóng xạ';
        case 'resonance': if (!res.playing) resToggle(); return 'Đã chạy dao động cưỡng bức';
        case 'photoelectric': if (!pe.playing) peToggle(); return 'Đã bật chùm sáng quang điện';
        case 'michelson': if (!mc.auto) mcToggle(); return 'Đã bật quét gương Michelson';
        case 'lorentz': lorToggle(); return 'Đã bắn chùm hạt vào khối phổ kế';
        case 'aivision': aiRun(); return 'Đã chạy AI phân tích video';
        case 'chem-titration': if (!ct.auto) ctToggleAuto(); return 'Đã mở khóa Buret chuẩn độ';
        case 'chem-kinetics': ckToggle(true); return 'Đã bắt đầu phản ứng hóa học';
        case 'chem-electrochem': if (!ce.closed) ceToggle(); return 'Đã đóng mạch Pin Galvani';
        case 'challenges': if (chState.mission === 1) { ch1Shoot(); return 'Đã khai hỏa Parabol!'; } return 'Hãy thao tác ở nhiệm vụ hiện tại';
        case 'ohm': if (!ohm.switchClosed) ohmToggleSwitch(); return 'Đã đóng khóa K mạch điện';
        case 'gas': if (!gas.playing) gasTogglePlay(); return 'Đã chạy mô phỏng khí lí tưởng';
        default: return 'Phân hệ hiện tại đã sẵn sàng';
      }
    }

    function voicePauseActiveExp() {
      switch (activeTab) {
        case 'freefall': ffPause(); return 'Đã tạm dừng rơi tự do';
        case 'projectile': if (pj.running && !pj.paused) pjTogglePause(); return 'Đã tạm dừng ném xiên';
        case 'collision': if (col.running) colToggle(); return 'Đã tạm dừng va chạm';
        case 'pendulum': if (pd.playing) pdToggle(); return 'Đã tạm dừng con lắc đơn';
        case 'ohm': if (ohm.switchClosed) ohmToggleSwitch(); return 'Đã ngắt khóa K mạch điện';
        case 'gas': if (gas.playing) gasTogglePlay(); return 'Đã tạm dừng khí lí tưởng';
        case 'faraday': { const c = document.getElementById('far-auto'); if (c) c.checked = false; return 'Đã dừng nam châm Faraday'; }
        case 'decay': if (dec.running) decToggle(); return 'Đã tạm dừng phóng xạ';
        case 'resonance': if (res.playing) resToggle(); return 'Đã tạm dừng cộng hưởng';
        case 'photoelectric': if (pe.playing) peToggle(); return 'Đã tạm dừng quang điện';
        case 'michelson': if (mc.auto) mcToggle(); return 'Đã dừng quét gương Michelson';
        case 'aivision': if (aiV.playing) aiTogglePlay(); return 'Đã tạm dừng video AI';
        case 'chem-titration': if (ct.auto) ctToggleAuto(); return 'Đã khóa Buret chuẩn độ';
        case 'chem-kinetics': ckToggle(false); return 'Đã tạm dừng phản ứng';
        case 'chem-electrochem': if (ce.closed) ceToggle(); return 'Đã ngắt mạch Pin Galvani';
        default: return 'Đã tạm dừng thí nghiệm';
      }
    }

    function voiceResetActiveExp() {
      const map = {
        freefall: ffReset, projectile: pjReset, collision: colReset, pendulum: pdReset,
        decay: decReset, resonance: resReset, photoelectric: peReset, michelson: mcReset,
        lorentz: lorReset, 'chem-titration': ctReset, 'chem-kinetics': ckReset,
        'chem-electrochem': ceResetRun, 'chem-3d': mol3dResetCam
      };
      if (map[activeTab]) { map[activeTab](); return 'Đã đặt lại thí nghiệm về ban đầu'; }
      return 'Đã làm mới trạng thái hiện tại';
    }

    function voiceRecordActiveExp() {
      const map = {
        young: ygMeasureLambda, ohm: ohmRecordPoint, gas: gasRecordState, faraday: farRecordSample,
        resonance: resRecordPoint, photoelectric: peRecordPoint, michelson: mcRecordSample,
        lorentz: lorRecordSample, 'chem-titration': ctRecordPoint, 'chem-kinetics': ckRecordRun,
        'chem-electrochem': ceRecordSample
      };
      if (map[activeTab]) { map[activeTab](); return 'Đã ghi số liệu vào bảng thực hành'; }
      return 'Phân hệ này tự động ghi số liệu khi chạy';
    }

    function processVoiceCommand(raw, bypassDebounce = false) {
      const norm = navNormalizeVN(raw || '').trim();
      if (!norm) return;
      const now = Date.now();
      if (!bypassDebounce && norm === voiceState.lastCmd && (now - voiceState.lastTime) < 1200) return;
      voiceState.lastCmd = norm; voiceState.lastTime = now;

      const num = voiceExtractNumber(norm);
      const goTab = (tab, label) => { selectTab(tab); voiceRenderQuickChips(); voiceReply(`Đã mở ${label}`); };

      // 1. Lệnh hệ thống: Báo cáo A4 / Word / CSV / Đóng thanh giọng nói / Trợ lý AI
      if (norm.includes('tai word') || norm.includes('xuat word')) {
        vlabOpenQuickReport(); setTimeout(vlabExportReportWord, 220);
        voiceReply('Đang xuất Phiếu Báo cáo ra tệp Word'); return;
      }
      if (norm.includes('bao cao') || norm.includes('phieu a4') || norm.includes('in pdf') || norm.includes('xuat pdf')) {
        vlabOpenQuickReport(); voiceReply('Đã mở Phiếu Báo cáo Thực hành A4'); return;
      }
      if (norm.includes('xuat csv') || norm.includes('tai bang')) {
        vlabExportQuickCSV(); voiceReply('Đã xuất bảng số liệu CSV'); return;
      }
      if (norm.includes('tat giong noi') || norm.includes('tat micro')) {
        toggleVoiceControl(false); showToast('🎙️ Đã tắt điều khiển giọng nói.', 'info'); return;
      }
      if (norm.includes('dong ai') || norm.includes('tat tro ly')) {
        toggleAITutor(false); voiceReply('Đã đóng Trợ lý AI'); return;
      }
      if (norm.includes('do vui') || norm.includes('trac nghiem')) {
        toggleAITutor(true); askAITutor('quiz'); voiceReply('Mở câu hỏi đố vui 4 đáp án'); return;
      }
      if (norm.includes('de hieu')) {
        toggleAITutor(true); askAITutor('simple'); voiceReply('Trợ lý AI đang giải thích dễ hiểu'); return;
      }
      if (norm.includes('cong thuc')) {
        toggleAITutor(true); askAITutor('formula'); voiceReply('Mở tổng hợp công thức và lỗi sai'); return;
      }
      if (norm.includes('giai thich') || norm.includes('phan tich so lieu') || norm.includes('hoi ai')) {
        toggleAITutor(true); askAITutor('analyze'); voiceReply('Trợ lý AI đang phân tích số liệu trực tiếp'); return;
      }

      // 2. Điều hướng sang Trang chủ & toàn bộ 22 phân hệ (Ưu tiên cụm từ rõ ràng)
      if (norm.includes('trang chu') || norm.includes('man hinh chinh') || norm.includes('tong quan')) { goTab('home', 'Trang chủ V-Lab 2026'); return; }
      if (norm.includes('thu vien vat li') || norm.includes('sach giao khoa ly') || norm.includes('chuong trinh vat li')) { goTab('curriculum', 'Thư viện Vật lí THPT 2026'); return; }
      if (norm.includes('thu vien hoa') || norm.includes('sach giao khoa hoa') || norm.includes('chuong trinh hoa')) { goTab('chem-curriculum', 'Thư viện Hóa học THPT 2026'); return; }
      if (norm.includes('youtube') || norm.includes('kho video') || norm.includes('xem video')) { goTab('youtube-lab', 'Kho Video Thí nghiệm YouTube'); return; }
      if (norm.includes('ai vision') || norm.includes('phan tich video') || norm.includes('camera')) { goTab('aivision', 'AI Phân tích Video'); return; }
      if (norm.includes('thu thach') || norm.includes('tro choi') || norm.includes('game')) { goTab('challenges', 'Chế độ Thử thách Thực hành 30 sao'); return; }
      if (norm.includes('nguyen tu 3d') || (norm.includes('nguyen tu') && activeTab === 'chem-3d')) {
        if (activeTab !== 'chem-3d') selectTab('chem-3d');
        mol3dSetMode('atom'); voiceRenderQuickChips(); voiceReply('Đã mở chế độ 118 Nguyên tử 3D'); return;
      }
      if (norm.includes('phan tu nuoc') || (activeTab === 'chem-3d' && (norm.includes('nuoc') || norm.includes('h2o')))) {
        if (activeTab !== 'chem-3d') selectTab('chem-3d');
        mol3dSetMode('mol'); loadMolecule3D('h2o'); voiceReply('Đang hiển thị phân tử nước H2O 3D'); return;
      }
      if (norm.includes('phan tu') || norm.includes('3d') || norm.includes('bang tuan hoan')) { goTab('chem-3d', 'Studio Phân tử và Nguyên tử 3D'); return; }
      if (norm.includes('roi tu do')) { goTab('freefall', 'Thí nghiệm Rơi tự do và Ống Newton'); return; }
      if (norm.includes('nem xien') || norm.includes('parabol')) { goTab('projectile', 'Thí nghiệm Ném xiên và Ném ngang'); return; }
      if (norm.includes('va cham') && !norm.includes('toc do') && activeTab !== 'collision') { goTab('collision', 'Thí nghiệm Va chạm 1D'); return; }
      if (norm.includes('con lac')) { goTab('pendulum', 'Thí nghiệm Con lắc đơn'); return; }
      if (norm.includes('khe y') || norm.includes('y ang') || norm.includes('young') || norm.includes('giao thoa anh sang')) { goTab('young', 'Thí nghiệm Giao thoa khe Y-âng'); return; }
      if (norm.includes('dinh luat om') || norm.includes('mach dien') || norm.includes('toan mach')) { goTab('ohm', 'Thí nghiệm Định luật Ôm toàn mạch'); return; }
      if (norm.includes('khi li tuong') || norm.includes('piston')) { goTab('gas', 'Thí nghiệm Khí lí tưởng'); return; }
      if (norm.includes('faraday') || norm.includes('cam ung dien tu')) { goTab('faraday', 'Thí nghiệm Cảm ứng điện từ Faraday'); return; }
      if (norm.includes('phong xa') || norm.includes('ban ra') || norm.includes('geiger')) { goTab('decay', 'Thí nghiệm Phóng xạ và Chu kì bán rã'); return; }
      if (norm.includes('cong huong') || norm.includes('cuong buc')) { goTab('resonance', 'Thí nghiệm Cộng hưởng cưỡng bức'); return; }
      if (norm.includes('quang dien') || norm.includes('planck')) { goTab('photoelectric', 'Thí nghiệm Hiệu ứng Quang điện'); return; }
      if (norm.includes('michelson') || norm.includes('giao thoa ke')) { goTab('michelson', 'Thí nghiệm Giao thoa kế Michelson'); return; }
      if (norm.includes('lorentz') || norm.includes('khoi pho')) { goTab('lorentz', 'Thí nghiệm Khối phổ kế và Lực Lorentz'); return; }
      if (norm.includes('chuan do') || norm.includes('axit') || norm.includes('acid')) { goTab('chem-titration', 'Thí nghiệm Chuẩn độ Acid Base'); return; }
      if (norm.includes('toc do phan ung')) { goTab('chem-kinetics', 'Thí nghiệm Tốc độ phản ứng hóa học'); return; }
      if (norm.includes('pin dien hoa') || norm.includes('galvani') || (norm.includes('mo pin'))) { goTab('chem-electrochem', 'Thí nghiệm Pin điện hóa Galvani'); return; }

      // 3. Lệnh thông số định lượng & preset chuyên sâu theo thí nghiệm đang mở
      // 3a. Chọn hành tinh (Trái Đất / Mặt Trăng / Sao Hỏa / Sao Mộc)
      if (norm.includes('mat trang') || norm.includes('sao hoa') || norm.includes('trai dat') || norm.includes('sao moc')) {
        const gVal = norm.includes('mat trang') ? 1.62 : norm.includes('sao hoa') ? 3.72 : norm.includes('sao moc') ? 24.79 : 9.81;
        const pName = norm.includes('mat trang') ? 'Mặt Trăng' : norm.includes('sao hoa') ? 'Sao Hỏa' : norm.includes('sao moc') ? 'Sao Mộc' : 'Trái Đất';
        if (activeTab === 'freefall') { ffSetG(gVal); voiceReply(`Đã chuyển sang ${pName}, g bằng ${gVal}`); return; }
        if (activeTab === 'projectile') { pjSetG(gVal); voiceReply(`Đã chuyển sang ${pName}`); return; }
        if (activeTab === 'pendulum') { pdSetG(gVal, pName); voiceReply(`Đã đưa con lắc lên ${pName}`); return; }
      }

      // 3b. Chỉnh số thanh trượt bằng giọng nói
      if (num !== null) {
        if (activeTab === 'freefall' && (norm.includes('do cao') || norm.includes('cao'))) {
          const v = Math.max(5, Math.min(60, num));
          document.getElementById('ff-h').value = v; ffReset();
          voiceReply(`Đã chỉnh độ cao thả thành ${v} mét`); return;
        }
        if (activeTab === 'projectile' && norm.includes('goc')) {
          const v = Math.max(0, Math.min(85, num));
          document.getElementById('pj-ang').value = v; pjUpdateUI();
          voiceReply(`Đã chỉnh góc ném thành ${v} độ`); return;
        }
        if (activeTab === 'projectile' && norm.includes('van toc')) {
          const v = Math.max(10, Math.min(45, num));
          document.getElementById('pj-v0').value = v; pjUpdateUI();
          voiceReply(`Đã chỉnh vận tốc đầu thành ${v} mét trên giây`); return;
        }
        if (activeTab === 'pendulum' && (norm.includes('chieu dai') || norm.includes('day'))) {
          const v = Math.max(0.4, Math.min(3.0, num));
          document.getElementById('pd-l').value = v; pdReset();
          voiceReply(`Đã chỉnh chiều dài dây thành ${v} mét`); return;
        }
        if (activeTab === 'young' && norm.includes('buoc song')) {
          const v = Math.max(380, Math.min(760, num));
          ygSetMode('mono'); document.getElementById('yg-lam').value = v; ygDraw();
          voiceReply(`Đã chỉnh bước sóng khe Y-âng thành ${v} nanomet`); return;
        }
        if (activeTab === 'photoelectric' && norm.includes('buoc song')) {
          const v = Math.max(160, Math.min(720, num));
          document.getElementById('pe-lam').value = v; peUpdate();
          voiceReply(`Đã chỉnh bước sóng quang điện thành ${v} nanomet`); return;
        }
        if (activeTab === 'gas' && norm.includes('nhiet do')) {
          const v = Math.max(150, Math.min(700, num));
          document.getElementById('gas-T').value = v; gasOnSlider('T');
          voiceReply(`Đã chỉnh nhiệt độ khí thành ${v} Kenvin`); return;
        }
        if (activeTab === 'chem-kinetics' && norm.includes('nhiet do')) {
          const v = Math.max(250, Math.min(600, num));
          document.getElementById('ck-T').value = v; ckUpdate();
          voiceReply(`Đã chỉnh nhiệt độ phản ứng thành ${v} Kenvin`); return;
        }
        if (activeTab === 'challenges' && norm.includes('nhiem vu')) {
          const m = Math.max(1, Math.min(10, Math.round(num)));
          chSelectMission(m); voiceReply(`Đã chuyển sang Nhiệm vụ số ${m}`); return;
        }
      }

      // 3c. Các preset & thao tác chuyên biệt từng phân hệ
      if (activeTab === 'freefall' && norm.includes('newton')) {
        const hasAir = norm.includes('khong khi');
        ffPresetNewton(hasAir); voiceReply(hasAir ? 'Chạy Ống Newton có không khí' : 'Chạy Ống Newton chân không'); return;
      }
      if (activeTab === 'projectile' && norm.includes('nem ngang')) { pjPreset('horizontal'); voiceReply('Đã chuyển sang chế độ Ném ngang'); return; }
      if (activeTab === 'collision' && norm.includes('dan hoi')) { colPreset('elastic'); voiceReply('Đã chọn Va chạm đàn hồi hoàn toàn'); return; }
      if (activeTab === 'collision' && norm.includes('mem')) { colPreset('inelastic'); voiceReply('Đã chọn Va chạm mềm'); return; }
      if (activeTab === 'pendulum' && norm.includes('so sanh')) { pdPreset('compare'); voiceReply('Đã bật chế độ so sánh 2 con lắc'); return; }
      if (activeTab === 'young' && norm.includes('trang')) { ygSetMode('white'); voiceReply('Đã bật chế độ giao thoa ánh sáng trắng'); return; }
      if (activeTab === 'young' && norm.includes('nuoc')) { ygSetN(1.33, 'Nước'); voiceReply('Đã nhúng khe Y-âng vào nước'); return; }
      if (activeTab === 'ohm' && norm.includes('doan mach')) { ohmPreset('short'); voiceReply('Cảnh báo đang mô phỏng đoản mạch'); return; }
      if (activeTab === 'ohm' && (norm.includes('cuc dai') || norm.includes('p max'))) { ohmPreset('pmax'); voiceReply('Đã chỉnh mạch đạt công suất cực đại'); return; }
      if (activeTab === 'ohm' && norm.includes('mo khoa')) { if (ohm.switchClosed) ohmToggleSwitch(); voiceReply('Đã mở khóa K'); return; }
      if (activeTab === 'ohm' && norm.includes('dong khoa')) { if (!ohm.switchClosed) ohmToggleSwitch(); voiceReply('Đã đóng khóa K'); return; }
      if (activeTab === 'gas' && norm.includes('dang nhiet')) { gasSetProcess('isothermal'); voiceReply('Đã chọn quá trình đẳng nhiệt'); return; }
      if (activeTab === 'gas' && norm.includes('dang tich')) { gasSetProcess('isochoric'); voiceReply('Đã chọn quá trình đẳng tích'); return; }
      if (activeTab === 'gas' && norm.includes('dang ap')) { gasSetProcess('isobaric'); voiceReply('Đã chọn quá trình đẳng áp'); return; }
      if (activeTab === 'faraday' && norm.includes('dao cuc')) { farFlip(); voiceReply('Đã đảo cực nam châm Bắc Nam'); return; }
      if (activeTab === 'faraday' && (norm.includes('xoay chieu') || norm.includes('may phat'))) { farSetMode('rotate'); voiceReply('Đã chuyển sang chế độ Máy phát xoay chiều'); return; }
      if (activeTab === 'decay' && norm.includes('chu ki')) { decStepHalfLife(); voiceReply('Đã tua nhanh thêm 1 chu kì bán rã'); return; }
      if (activeTab === 'decay' && norm.includes('giay')) { decSetShield('paper'); voiceReply('Đã đặt tấm chắn bằng giấy'); return; }
      if (activeTab === 'decay' && norm.includes('nhom')) { decSetShield('al'); voiceReply('Đã đặt tấm chắn bằng nhôm'); return; }
      if (activeTab === 'decay' && norm.includes('chi')) { decSetShield('lead'); voiceReply('Đã đặt tấm chắn bằng chì'); return; }
      if (activeTab === 'resonance' && norm.includes('quet')) { resToggleSweep(); voiceReply('Đã bật quét tần số cộng hưởng'); return; }
      if (activeTab === 'resonance' && norm.includes('toi han')) { resPreset('critical'); voiceReply('Đã chọn tắt dần tới hạn'); return; }
      if (activeTab === 'photoelectric' && norm.includes('ham')) { peFindStopping(); voiceReply('Đã đưa điện áp về đúng hiệu điện thế hãm'); return; }
      if (activeTab === 'michelson' && norm.includes('van')) { mcStepHalfLambda(); voiceReply('Đã dịch gương đúng nửa bước sóng thêm 1 vân'); return; }
      if (activeTab === 'michelson' && norm.includes('buong khi')) { mcSetMode('gas'); voiceReply('Đã chuyển sang chế độ Buồng khí đo chiết suất'); return; }
      if (activeTab === 'lorentz' && norm.includes('dao chieu')) { lorFlipB(); voiceReply('Đã đảo chiều từ trường B'); return; }
      if (activeTab === 'lorentz' && norm.includes('tach chum')) { lorSetMode('beam'); voiceReply('Đã chuyển sang chế độ tách chùm đồng vị'); return; }
      if (activeTab === 'chem-titration' && norm.includes('giot')) { ctAddVolume(0.05); voiceReply('Đã nhỏ thêm 1 giọt NaOH'); return; }
      if (activeTab === 'chem-titration' && norm.includes('tuong duong')) { ctJumpToEq(); voiceReply('Đã đưa dung dịch tới điểm tương đương'); return; }
      if (activeTab === 'chem-titration' && norm.includes('mau an')) { ctToggleMystery(); voiceReply('Đã chuyển chế độ thử thách mẫu ẩn'); return; }
      if (activeTab === 'chem-kinetics' && norm.includes('xuc tac')) { ckPreset('cat'); voiceReply('Đã thêm chất xúc tác hạ năng lượng hoạt hóa'); return; }
      if (activeTab === 'chem-kinetics' && norm.includes('bot min')) { ckPreset('powder'); voiceReply('Đã chuyển chất rắn sang dạng bột mịn'); return; }
      if (activeTab === 'chem-electrochem' && norm.includes('thao cau muoi')) { if (ce.bridge) ceToggleBridge(); voiceReply('Đã tháo cầu muối, mạch ion bị hở'); return; }
      if (activeTab === 'chem-electrochem' && norm.includes('lap cau muoi')) { if (!ce.bridge) ceToggleBridge(); voiceReply('Đã lắp cầu muối KNO3'); return; }
      if (activeTab === 'chem-electrochem' && norm.includes('mg cu')) { ceSelectPair('Mg-Cu'); voiceReply('Đã ghép Pin Galvani Magie Đồng'); return; }
      if (activeTab === 'chem-3d' && norm.includes('lap day')) { mol3dSetStyle('space'); voiceReply('Đã chuyển sang kiểu mô hình lấp đầy'); return; }
      if (activeTab === 'chem-3d' && norm.includes('chup anh')) { mol3dSnapshot(); voiceReply('Đã chụp ảnh mô hình 3D'); return; }
      if (activeTab === 'challenges' && norm.includes('goi y')) { chToggleHint(); voiceReply('Đã mở gợi ý công thức nhiệm vụ'); return; }
      if ((activeTab === 'curriculum' || activeTab === 'chem-curriculum') && (norm.includes('bai tiep') || norm.includes('tiep theo'))) {
        if (activeTab === 'curriculum') currStepLesson(1); else chemStepLesson(1);
        voiceReply('Đã chuyển sang bài học tiếp theo'); return;
      }
      if (activeTab === 'challenges' && (norm.includes('nhiem vu tiep') || norm.includes('tiep theo'))) { chGoNextMission(); voiceReply(`Đã chuyển sang Nhiệm vụ số ${chState.mission}`); return; }
      if (activeTab === 'youtube-lab' && (norm.includes('video tiep') || norm.includes('tiep theo'))) { ytStepVideo(1); voiceReply('Đã chuyển sang video tiếp theo'); return; }
      if (activeTab === 'youtube-lab' && norm.includes('video truoc')) { ytStepVideo(-1); voiceReply('Đã quay lại video trước'); return; }
      if (activeTab === 'youtube-lab' && norm.includes('yeu thich')) { ytToggleFav(); voiceReply('Đã cập nhật danh sách yêu thích'); return; }
      if (activeTab === 'youtube-lab' && norm.includes('mo mo phong')) { ytOpenSim(); voiceReply('Đã mở phòng mô phỏng tương ứng'); return; }
      if ((activeTab === 'curriculum' || activeTab === 'chem-curriculum') && norm.includes('bai truoc')) {
        if (activeTab === 'curriculum') currStepLesson(-1); else chemStepLesson(-1);
        voiceReply('Đã quay lại bài học trước'); return;
      }

      // 4. Lệnh điều khiển chung (Chạy / Tạm dừng / Đặt lại / Ghi số liệu)
      if (norm.includes('ghi so lieu') || norm.includes('ghi do') || norm.includes('luu so sanh') || norm.includes('ghi vet')) {
        voiceReply(voiceRecordActiveExp()); return;
      }
      if (norm.includes('dat lai') || norm.includes('lam lai') || norm.includes('xoa vet') || norm.includes('reset')) {
        voiceReply(voiceResetActiveExp()); return;
      }
      if (norm.includes('tam dung') || norm.includes('dung lai') || norm.includes('ngat mach') || norm.includes('khoa buret')) {
        voiceReply(voicePauseActiveExp()); return;
      }
      if (norm.includes('tha vat') || norm.includes('ban vat') || norm.includes('khai hoa') || norm.includes('ban chum') || norm.includes('bat dau') || norm.includes('chay') || norm.includes('mo khoa buret')) {
        voiceReply(voiceStartActiveExp()); return;
      }

      showToast(`🎙️ Chưa khớp lệnh "${raw}" — bấm "❓ Lệnh" để xem câu lệnh mẫu!`, 'info');
    }

    // Phím tắt Alt+V bật/tắt nhanh điều khiển giọng nói
    document.addEventListener('keydown', e => {
      if (e.altKey && (e.key === 'v' || e.key === 'V')) {
        e.preventDefault();
        toggleVoiceControl();
      }
    });

