    // =========================================================================
    // 24. KHO VIDEO THÍ NGHIỆM YOUTUBE PRO (OEMBED • GHI CHÚ MỐC • CHECKLIST • QUIZ • MP4)
    // =========================================================================
    const YT_VIDEOS = [
      {
        id: 'oU1k0jqDL_Y', subject: 'physics', grade: 'Vật lí 10', gradeNum: 10, duration: '06:40',
        title: 'Thí nghiệm đo gia tốc rơi tự do (Bài 11 • Vật lí 10)',
        channel: 'Học Vật Lý với thầy Khiêm', simTab: 'freefall', sgkTab: 'curriculum', sgkIdx: 2,
        formula: 's = ½gt² • g = 2s / t²',
        note: 'Quan sát cách sử dụng cổng quang điện và đồng hồ đo thời gian hiện số để xác định gia tốc trọng trường g ≈ 9.8 m/s².',
        checklist: [
          'Cách lắp 2 cổng quang điện và cài đặt chế độ đo thời gian t trên đồng hồ hiện số.',
          'Đo lặp lại ở nhiều độ cao s khác nhau để giảm sai số ngẫu nhiên.',
          'Kiểm chứng tỉ số 2s / t² xấp xỉ không đổi ≈ 9.8 m/s².'
        ],
        quiz: {
          q: 'Trong thí nghiệm đo gia tốc rơi tự do bằng đồng hồ hiện số, đại lượng nào được tính từ đồ thị s theo t²?',
          opts: ['Độ dốc bằng g', 'Độ dốc bằng g/2 (nên g = 2 × độ dốc)', 'Độ dốc bằng 2g', 'Độ dốc bằng 1/g'],
          ans: 1,
          exp: 'Vì s = (1/2)g·t², đường biểu diễn s theo t² là đường thẳng có hệ số góc k = g/2 ⇒ g = 2k.'
        }
      },
      {
        id: 'D4wF6399dXo', subject: 'physics', grade: 'Vật lí 10', gradeNum: 10, duration: '03:45',
        title: 'Thí nghiệm rơi tự do trong ống chân không (Phụ đề tiếng Việt)',
        channel: 'Cơ sở Vật lý', simTab: 'freefall', sgkTab: 'curriculum', sgkIdx: 2,
        formula: 'a = g (không phụ thuộc khối lượng m)',
        note: 'Chứng minh khi loại bỏ sức cản không khí, lông chim và viên bi sắt rơi nhanh như nhau với cùng gia tốc g.',
        checklist: [
          'Lần thả 1 (có không khí): Quan sát viên bi chạm đáy nhanh hơn hẳn lông vũ.',
          'Quá trình hút chân không rút hết không khí ra khỏi buồng thí nghiệm.',
          'Lần thả 2 (chân không): Bi sắt và lông vũ rơi song song và chạm đáy cùng một thời điểm.'
        ],
        quiz: {
          q: 'Nguyên nhân duy nhất khiến chiếc lông chim rơi chậm hơn quả bóng bowling ngoài không khí là gì?',
          opts: ['Lực hút Trái Đất tác dụng lên lông chim bằng 0', 'Sức cản của không khí lớn đáng kể so với trọng lượng của lông chim', 'Khối lượng nhỏ luôn rơi chậm hơn kể cả trong chân không', 'Gia tốc trọng trường ở gần lông chim nhỏ hơn'],
          ans: 1,
          exp: 'Khi hút hết không khí (loại bỏ lực cản), mọi vật đều chịu cùng gia tốc rơi tự do g = P/m bất kể nặng hay nhẹ.'
        }
      },
      {
        id: '7Pdxn9ZI5P0', subject: 'physics', grade: 'Vật lí 11', gradeNum: 11, duration: '00:57',
        title: 'Thí nghiệm khe Young – Hiện tượng giao thoa ánh sáng',
        channel: 'Thầy Thức Vật Lí THPT', simTab: 'young', sgkTab: 'curriculum', sgkIdx: 13,
        formula: 'i = λD / a • x_s = k·i',
        note: 'Quan sát hệ vân sáng – vân tối xen kẽ đều đặn trên màn khi chiếu chùm tia laser qua hai khe hẹp.',
        checklist: [
          'Chùm tia Laser đơn sắc đi qua 2 khe hẹp S₁, S₂ đóng vai trò hai nguồn kết hợp.',
          'Hệ vạch sáng và tối xen kẽ đều nhau với vân sáng trung tâm ở chính giữa.',
          'Nhận xét sự thay đổi khoảng vân i khi thay đổi khoảng cách màn D hoặc bước sóng λ.'
        ],
        quiz: {
          q: 'Hiện tượng giao thoa ánh sáng qua hai khe Y-âng chứng minh trực tiếp tính chất nào của ánh sáng?',
          opts: ['Ánh sáng chỉ truyền thẳng tuyệt đối', 'Ánh sáng có bản chất sóng', 'Ánh sáng không mang năng lượng', 'Ánh sáng luôn bị hấp thụ ở khe hẹp'],
          ans: 1,
          exp: 'Sự xuất hiện các vạch tối (triệt tiêu) và sáng (tăng cường) xen kẽ là bằng chứng kinh điển khẳng định ánh sáng có tính chất sóng.'
        }
      },
      {
        id: 'JVoPXRqdifA', subject: 'physics', grade: 'Vật lí 12', gradeNum: 12, duration: '01:25',
        title: 'Thí nghiệm Hiện tượng Cảm ứng điện từ (Faraday – Lenz)',
        channel: 'THANH TU BOSS', simTab: 'faraday', sgkTab: 'curriculum', sgkIdx: 22,
        formula: 'e_c = −N · ΔΦ / Δt',
        note: 'Đưa thanh nam châm lại gần và ra xa cuộn dây kín để quan sát sự lệch chiều của kim điện kế.',
        checklist: [
          'Khi nam châm đứng yên trong cuộn dây: kim điện kế chỉ đúng số 0 (không có dòng cảm ứng).',
          'Đưa nam châm lại gần vs kéo ra xa: kim điện kế lệch sang hai phía ngược chiều nhau.',
          'Đưa nam châm càng nhanh thì độ lệch cực đại của kim điện kế càng lớn.'
        ],
        quiz: {
          q: 'Khi giữ thanh nam châm đứng yên ngay chính giữa lòng cuộn dây kín, số chỉ kim điện kế bằng bao nhiêu?',
          opts: ['Đạt giá trị cực đại', 'Bằng 0 vì từ thông qua cuộn dây không biến thiên (ΔΦ/Δt = 0)', 'Dao động liên tục qua lại', 'Lệch sang phía dương rồi giữ nguyên'],
          ans: 1,
          exp: 'Dòng điện cảm ứng chỉ xuất hiện khi có sự biến thiên từ thông qua mạch kín; nam châm đứng yên ⇒ ΔΦ = 0 ⇒ e_c = 0.'
        }
      },
      {
        id: 'eJeozuzJQic', subject: 'physics', grade: 'Vật lí 12', gradeNum: 12, duration: '01:33',
        title: 'Thí nghiệm Cảm ứng điện từ | Định luật Faraday và Lenz',
        channel: 'Khám Phá Khoa Học', simTab: 'faraday', sgkTab: 'curriculum', sgkIdx: 22,
        formula: 'Φ = N·B·S·cosα • B⃗_c chống lại ΔΦ',
        note: 'Minh họa trực quan cách từ thông biến thiên sinh ra suất điện động cảm ứng và dòng điện chống lại nguyên nhân sinh ra nó.',
        checklist: [
          'Quan sát chiều dòng cảm ứng khi đảo đầu cực Bắc (N) – Nam (S) của thanh nam châm.',
          'Nhận biết cách từ trường cảm ứng B⃗_c chống lại sự tăng hoặc giảm từ thông ban đầu.',
          'So sánh độ sáng / độ lệch khi thay đổi số vòng dây N của cuộn cảm.'
        ],
        quiz: {
          q: 'Theo định luật Lenz, khi đưa cực Bắc (N) của nam châm lại gần cuộn dây kín thì mặt đối diện của cuộn dây đóng vai trò cực gì?',
          opts: ['Cực Bắc (N) để đẩy nam châm, chống lại sự tăng từ thông', 'Cực Nam (S) để hút mạnh nam châm vào', 'Không tạo ra từ trường', 'Luôn trung hòa về từ tính'],
          ans: 0,
          exp: 'Đưa cực N lại gần làm từ thông tăng ⇒ cuộn dây sinh từ trường cảm ứng ngược chiều (tạo cực N đối diện) để đẩy lại.'
        }
      },
      {
        id: 'ZkEzfQNrYpk', subject: 'chemistry', grade: 'Hóa học 11', gradeNum: 11, duration: '05:48',
        title: 'Thí nghiệm chuẩn độ tìm nồng độ dung dịch Acid HCl bằng NaOH',
        channel: 'Mr.Skeleton Thí Nghiệm', simTab: 'chem-titration', sgkTab: 'chem-curriculum', sgkIdx: 7,
        formula: 'C_a · V_a = C_b · V_b',
        note: 'Theo dõi thao tác nhỏ từng giọt NaOH từ buret vào bình tam giác chứa HCl + Phenolphthalein cho đến điểm tương đương (hồng nhạt).',
        checklist: [
          'Dung dịch HCl ban đầu có thêm Phenolphthalein hoàn toàn không màu.',
          'Vừa nhỏ từng giọt NaOH vừa lắc đều bình tam giác theo vòng tròn.',
          'Dừng khóa buret ngay khi dung dịch xuất hiện màu hồng nhạt bền trong ~30 giây.'
        ],
        quiz: {
          q: 'Trong thí nghiệm chuẩn độ HCl bằng NaOH dùng chỉ thị Phenolphthalein, thời điểm dừng chuẩn độ chuẩn nhất là khi nào?',
          opts: ['Dung dịch chuyển sang đỏ đậm tím', 'Dung dịch vừa chuyển từ không màu sang hồng rất nhạt và bền ~30 giây', 'Buret chảy hết sạch 50 mL', 'Ngay khi nhỏ giọt NaOH đầu tiên'],
          ans: 1,
          exp: 'Gần điểm tương đương, chỉ 1 giọt NaOH dư làm pH nhảy vọt qua 8.2, xuất hiện màu hồng nhạt bền; nếu đỏ đậm nghĩa là đã chuẩn độ quá tay!'
        }
      },
      {
        id: '5us4et6irNY', subject: 'chemistry', grade: 'Hóa học 11', gradeNum: 11, duration: '13:00',
        title: 'Hóa học 11: Thao tác chuẩn độ Acid – Base chuẩn phòng thí nghiệm',
        channel: 'Van Hai Edu', simTab: 'chem-titration', sgkTab: 'chem-curriculum', sgkIdx: 7,
        formula: 'H⁺ + OH⁻ → H₂O • pH_tđ = 7',
        note: 'Hướng dẫn chi tiết kỹ thuật tráng buret, đọc vạch chia chính xác và tính toán nồng độ từ kết quả chuẩn độ.',
        checklist: [
          'Kỹ thuật tráng buret bằng chính dung dịch NaOH chuẩn và đuổi bọt khí ở đầu khóa.',
          'Đặt mắt ngang tầm đáy mặt khum (meniscus) của chất lỏng khi đọc thể tích.',
          'Thực hiện chuẩn độ lặp lại 3 lần và lấy giá trị thể tích trung bình.'
        ],
        quiz: {
          q: 'Vì sao trước khi nạp dung dịch NaOH chuẩn vào buret, cần tráng buret bằng chính dung dịch NaOH đó thay vì để nước cất bám trên thành?',
          opts: ['Để buret đẹp hơn', 'Tránh nước cất còn sót làm pha loãng nồng độ NaOH chuẩn gây sai số', 'Để tăng nhiệt độ phản ứng', 'Để khóa buret không bị rò'],
          ans: 1,
          exp: 'Nếu còn đọng nước cất trong buret, dung dịch NaOH chuẩn sẽ bị pha loãng làm V_NaOH đo được lớn hơn thực tế.'
        }
      },
      {
        id: 'xX81zzU7u3Y', subject: 'chemistry', grade: 'Hóa học 12', gradeNum: 12, duration: '02:59',
        title: 'Hiểu toàn bộ Pin điện hóa Galvani (Zn – Cu) chỉ trong 3 phút',
        channel: 'Học Hóa Đến Chết', simTab: 'chem-electrochem', sgkTab: 'chem-curriculum', sgkIdx: 15,
        formula: 'E°_pin = E°(Cu²⁺/Cu) − E°(Zn²⁺/Zn) = 1.10 V',
        note: 'Giải thích rõ vai trò cực âm (Anode Zn bị oxi hóa), cực dương (Cathode Cu²⁺ bị khử) và cầu muối trung hòa điện tích.',
        checklist: [
          'Tại Anode (−): Thanh kẽm Zn nhường 2e⁻ tan dần thành ion Zn²⁺ vào dung dịch.',
          'Tại Cathode (+): Ion Cu²⁺ nhận 2e⁻ bám thành lớp đồng đỏ trên thanh Cu.',
          'Vai trò của cầu muối (KNO₃/KCl): Khép kín mạch ion và trung hòa điện tích 2 bình.'
        ],
        quiz: {
          q: 'Trong pin Galvani Zn – Cu, dòng electron ở mạch ngoài chuyển động theo chiều nào?',
          opts: ['Từ cực dương Cu sang cực âm Zn', 'Từ cực âm Zn (Anode) sang cực dương Cu (Cathode)', 'Chảy xuyên qua cầu muối', 'Không có dòng electron ở dây dẫn'],
          ans: 1,
          exp: 'Zn có thế điện cực nhỏ hơn (−0.76 V < +0.34 V) nên bị oxi hóa giải phóng electron tại Anode, rồi e⁻ chạy qua dây dẫn sang Cathode Cu.'
        }
      }
    ];

    const YT_STORE_KEY = 'vlab2026_yt_pro_v1';
    const ytState = {
      filter: 'all',
      studyTab: 'guide',
      current: YT_VIDEOS[0],
      customList: [],
      watched: new Set(),
      favs: new Set(),
      checks: {},     // { videoId: [true, false, true] }
      notes: {},      // { videoId: [{ id, time, sec, text }] }
      quizDone: {},   // { videoId: { picked, correct } }
      embedHost: 'https://www.youtube-nocookie.com',
      isLocal: false,
      localName: '',
      theater: false
    };

    function ytLoadPersist() {
      try {
        const raw = localStorage.getItem(YT_STORE_KEY);
        if (!raw) return;
        const d = JSON.parse(raw);
        if (Array.isArray(d.customList)) ytState.customList = d.customList;
        if (Array.isArray(d.watched)) ytState.watched = new Set(d.watched);
        if (Array.isArray(d.favs)) ytState.favs = new Set(d.favs);
        if (d.checks && typeof d.checks === 'object') ytState.checks = d.checks;
        if (d.notes && typeof d.notes === 'object') ytState.notes = d.notes;
        if (d.quizDone && typeof d.quizDone === 'object') ytState.quizDone = d.quizDone;
      } catch (e) {}
    }

    function ytSavePersist() {
      try {
        localStorage.setItem(YT_STORE_KEY, JSON.stringify({
          customList: ytState.customList,
          watched: Array.from(ytState.watched),
          favs: Array.from(ytState.favs),
          checks: ytState.checks,
          notes: ytState.notes,
          quizDone: ytState.quizDone
        }));
      } catch (e) {}
    }

    function ytExtractId(url) {
      if (!url) return null;
      const trimmed = url.trim();
      if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
      const patterns = [
        /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/,
        /[?&]v=([a-zA-Z0-9_-]{11})/
      ];
      for (const re of patterns) {
        const m = trimmed.match(re);
        if (m && m[1]) return m[1];
      }
      return null;
    }

    function ytParseTimeToSec(str) {
      const clean = String(str || '').trim();
      if (!clean) return 0;
      const parts = clean.split(':').map(Number);
      if (parts.some(isNaN)) return 0;
      if (parts.length === 1) return Math.max(0, Math.floor(parts[0]));
      if (parts.length === 2) return Math.max(0, Math.floor(parts[0] * 60 + parts[1]));
      return Math.max(0, Math.floor(parts[0] * 3600 + parts[1] * 60 + parts[2]));
    }

    function ytFormatSec(sec) {
      const s = Math.max(0, Math.floor(sec || 0));
      const m = Math.floor(s / 60), r = s % 60;
      return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
    }

    function ytCurKey() {
      return ytState.isLocal ? ('local_' + (ytState.localName || 'mp4')) : (ytState.current ? ytState.current.id : 'none');
    }

    function ytInit() {
      ytLoadPersist();
      ytUpdateKPIs();
      ytRenderList();
      ytSelectVideo(YT_VIDEOS[0].id, false);
    }

    function ytAllVideos() {
      return [...ytState.customList, ...YT_VIDEOS];
    }

    function ytUpdateKPIs() {
      const all = ytAllVideos();
      const total = all.length;
      const watchedCnt = all.filter(v => ytState.watched.has(v.id)).length;
      const pct = total ? Math.round((watchedCnt / total) * 100) : 0;
      const set = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
      set('yt-kpi-watched', `${watchedCnt} / ${total} (${pct}%)`);
      const bar = document.getElementById('yt-kpi-bar');
      if (bar) bar.style.width = `${pct}%`;
      set('yt-kpi-saved', `${ytState.favs.size} ★ • ${ytState.customList.length} tự thêm`);
      const curNotes = ytState.notes[ytCurKey()] || [];
      set('yt-kpi-notes', `${curNotes.length} ghi chú`);
      set('yt-notes-tab-cnt', String(curNotes.length));
      const quizTotal = YT_VIDEOS.filter(v => v.quiz).length;
      const quizRight = Object.values(ytState.quizDone).filter(x => x && x.correct).length;
      set('yt-kpi-quiz', `${quizRight} / ${quizTotal} câu đúng`);
    }

    function ytFilterSubject(subj) {
      ytState.filter = subj;
      ['all', 'physics', 'chemistry', 'g10', 'g11', 'g12', 'fav', 'custom'].forEach(s => {
        const btn = document.getElementById('yt-f-' + s);
        if (!btn) return;
        btn.className = s === subj
          ? 'yt-filter-btn px-2.5 py-1.5 rounded-lg bg-rose-500/20 text-rose-200 border border-rose-500/50 font-bold transition'
          : 'yt-filter-btn px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 font-semibold transition';
      });
      ytRenderList();
    }

    function ytFilteredVideos() {
      const q = navNormalizeVN(document.getElementById('yt-search')?.value || '').trim();
      return ytAllVideos().filter(v => {
        if (ytState.filter === 'physics' && v.subject !== 'physics') return false;
        if (ytState.filter === 'chemistry' && v.subject !== 'chemistry') return false;
        if (ytState.filter === 'g10' && v.gradeNum !== 10) return false;
        if (ytState.filter === 'g11' && v.gradeNum !== 11) return false;
        if (ytState.filter === 'g12' && v.gradeNum !== 12) return false;
        if (ytState.filter === 'fav' && !ytState.favs.has(v.id)) return false;
        if (ytState.filter === 'custom' && !v.isCustom) return false;
        if (q) {
          const hay = navNormalizeVN(`${v.title} ${v.channel} ${v.grade} ${v.note || ''} ${v.formula || ''}`);
          if (!hay.includes(q)) return false;
        }
        return true;
      });
    }

    function ytRenderList() {
      const box = document.getElementById('yt-playlist');
      if (!box) return;
      const items = ytFilteredVideos();
      const cnt = document.getElementById('yt-count-badge');
      if (cnt) cnt.textContent = `${items.length} video`;

      if (!items.length) {
        box.innerHTML = `<div class="py-8 text-center text-xs text-slate-400">Không có video nào khớp bộ lọc hiện tại.</div>`;
        return;
      }

      box.innerHTML = items.map(v => {
        const isActive = !ytState.isLocal && ytState.current && ytState.current.id === v.id;
        const isWatched = ytState.watched.has(v.id);
        const isFav = ytState.favs.has(v.id);
        const noteCnt = (ytState.notes[v.id] || []).length;
        const badgeCls = v.subject === 'chemistry'
          ? 'bg-teal-500/20 text-teal-300 border-teal-500/30'
          : 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30';
        return `
          <div class="group relative rounded-xl border transition ${isActive ? 'bg-rose-500/15 border-rose-500/60 shadow-sm' : 'bg-navy-900/80 border-slate-800 hover:border-slate-500'}">
            <button onclick="ytSelectVideo('${v.id}', false)" class="w-full text-left p-2.5 flex items-start gap-2.5">
              <div class="relative w-24 h-14 rounded-lg overflow-hidden bg-black shrink-0 border border-slate-700">
                <img src="https://i.ytimg.com/vi/${v.id}/mqdefault.jpg" alt="" class="w-full h-full object-cover" onerror="this.style.display='none'">
                <span class="absolute bottom-0.5 right-0.5 px-1 py-0.2 rounded bg-black/80 text-[9px] font-mono text-white">${escapeHTML(v.duration)}</span>
                ${isWatched ? '<span class="absolute top-0.5 left-0.5 px-1 rounded bg-emerald-600 text-[9px] font-bold text-white">✓</span>' : ''}
              </div>
              <div class="min-w-0 flex-1 space-y-1 pr-4">
                <div class="flex flex-wrap items-center gap-1">
                  <span class="px-1.5 py-0.5 rounded text-[9px] font-bold border ${badgeCls}">${escapeHTML(v.grade)}</span>
                  ${isFav ? '<span class="text-[10px] text-amber-400">★</span>' : ''}
                  ${noteCnt ? `<span class="text-[9px] font-mono text-cyan-400">📝${noteCnt}</span>` : ''}
                  ${isActive ? '<span class="text-[9px] font-mono text-rose-400 font-bold">● Đang mở</span>' : ''}
                </div>
                <div class="text-xs font-semibold text-slate-100 line-clamp-2 leading-snug">${escapeHTML(v.title)}</div>
                <div class="text-[10px] text-slate-400 truncate">${escapeHTML(v.channel)}</div>
              </div>
            </button>
            ${v.isCustom ? `<button onclick="ytDeleteCustom('${v.id}', event)" title="Xóa video tự thêm" class="absolute top-1.5 right-1.5 w-5 h-5 rounded-md bg-rose-500/15 hover:bg-rose-500/30 text-rose-300 text-[10px] font-bold flex items-center justify-center">✕</button>` : ''}
          </div>
        `;
      }).join('');
    }

    function ytSyncActionButtons() {
      const v = ytState.current;
      const favBtn = document.getElementById('yt-btn-fav');
      const watBtn = document.getElementById('yt-btn-watched');
      if (favBtn) {
        const isFav = !ytState.isLocal && v && ytState.favs.has(v.id);
        favBtn.textContent = isFav ? '★ Đã thích' : '☆ Yêu thích';
        favBtn.className = isFav
          ? 'px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/50 font-bold'
          : 'px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 font-semibold';
      }
      if (watBtn) {
        const isW = !ytState.isLocal && v && ytState.watched.has(v.id);
        watBtn.textContent = isW ? '✓ Đã học' : '○ Đánh dấu đã học';
        watBtn.className = isW
          ? 'px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/50 font-bold'
          : 'px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 font-semibold';
      }
    }

    function ytSetStudyTab(tab) {
      ytState.studyTab = tab;
      ['guide', 'notes', 'quiz'].forEach(t => {
        const b = document.getElementById('yt-st-' + t);
        const p = document.getElementById('yt-panel-' + t);
        if (b) {
          b.className = t === tab
            ? 'yt-st-btn px-3 py-1.5 rounded-lg bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 font-bold transition'
            : 'yt-st-btn px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 border border-slate-700 font-semibold transition';
        }
        if (p) p.classList.toggle('hidden', t !== tab);
      });
      if (tab === 'notes' && ytState.isLocal) {
        const lv = document.getElementById('yt-local-video');
        const tInp = document.getElementById('yt-note-time');
        if (lv && tInp && !tInp.value) tInp.value = ytFormatSec(lv.currentTime);
      }
    }

    function ytRenderStudyPanels() {
      const v = ytState.current;
      // 1. Checklist quan sát
      const chkBox = document.getElementById('yt-checklist-box');
      const chkProg = document.getElementById('yt-chk-prog');
      const items = (!ytState.isLocal && v && v.checklist && v.checklist.length)
        ? v.checklist
        : [
            'Xác định rõ dụng cụ, hóa chất hoặc bố trí thí nghiệm trong video.',
            'Ghi lại hiện tượng chính xảy ra khi thay đổi điều kiện thí nghiệm.',
            'Đối chiếu hiện tượng thực tế với công thức lý thuyết và mô phỏng trên V-Lab.'
          ];
      const key = ytCurKey();
      const savedChk = ytState.checks[key] || [];
      const doneCnt = items.filter((_, i) => !!savedChk[i]).length;
      if (chkProg) chkProg.textContent = `${doneCnt}/${items.length}`;
      if (chkBox) {
        chkBox.innerHTML = items.map((txt, idx) => `
          <label class="flex items-start gap-2 p-1.5 rounded-lg bg-white/80 border border-slate-200 cursor-pointer hover:border-emerald-400 transition">
            <input type="checkbox" ${savedChk[idx] ? 'checked' : ''} onchange="ytToggleCheck(${idx}, this.checked)" class="accent-emerald-600 mt-0.5 shrink-0">
            <span class="${savedChk[idx] ? 'line-through text-slate-400' : 'text-slate-700'} leading-snug">${escapeHTML(txt)}</span>
          </label>
        `).join('');
      }

      // 2. Notes list
      const notesList = document.getElementById('yt-notes-list');
      const list = ytState.notes[key] || [];
      if (notesList) {
        if (!list.length) {
          notesList.innerHTML = `<div class="p-3 rounded-xl bg-navy-900 border border-slate-800 text-slate-400 text-center">Chưa có ghi chú nào cho video này. Nhập mốc giờ (VD: <span class="font-mono font-bold">01:15</span>) và nội dung phía trên để lưu lại!</div>`;
        } else {
          notesList.innerHTML = list.map(n => `
            <div class="p-2 rounded-xl bg-navy-900 border border-slate-800 flex items-center justify-between gap-2">
              <div class="flex items-center gap-2 min-w-0 flex-1">
                <button type="button" onclick="ytSeekTo(${n.sec})" title="Tua video tới mốc ${escapeHTML(n.time)}" class="px-2 py-0.5 rounded-md bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 font-mono text-[11px] font-bold shrink-0">⏱ ${escapeHTML(n.time)}</button>
                <span class="text-slate-200 leading-snug break-words">${escapeHTML(n.text)}</span>
              </div>
              <button type="button" onclick="ytDeleteNote('${n.id}')" class="px-1.5 py-0.5 rounded text-rose-400 hover:bg-rose-500/15 text-[11px] shrink-0" title="Xóa ghi chú">✕</button>
            </div>
          `).join('');
        }
      }

      // 3. Quiz panel
      const qBox = document.getElementById('yt-quiz-box');
      if (qBox) {
        if (ytState.isLocal || !v || !v.quiz) {
          qBox.innerHTML = `<div class="text-slate-400 py-2">Video tùy chọn này chưa có câu hỏi mẫu sẵn — bạn hãy bấm <strong class="text-violet-400">"✨ Hỏi AI"</strong> rồi chọn <strong>"❓ Đố vui 4 đáp án"</strong> để Trợ lý AI tạo câu hỏi ngay nhé!</div>`;
        } else {
          const st = ytState.quizDone[v.id];
          qBox.innerHTML = `
            <div class="font-bold text-slate-200 mb-2 leading-snug">Câu hỏi kiểm tra nhanh: ${escapeHTML(v.quiz.q)}</div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              ${v.quiz.opts.map((opt, idx) => {
                let cls = 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-200';
                if (st) {
                  if (idx === v.quiz.ans) cls = 'bg-emerald-500/20 border-emerald-500 text-emerald-300 font-bold';
                  else if (idx === st.picked) cls = 'bg-rose-500/20 border-rose-500 text-rose-300';
                }
                return `<button onclick="ytAnswerQuiz(${idx})" class="p-2 rounded-xl border text-left transition ${cls}"><span class="font-mono font-bold mr-1">${'ABCD'[idx]}.</span>${escapeHTML(opt)}</button>`;
              }).join('')}
            </div>
            ${st ? `<div class="mt-2 p-2.5 rounded-xl ${st.correct ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300' : 'bg-amber-500/15 border-amber-500/40 text-amber-300'} border text-[11px] leading-relaxed"><strong>${st.correct ? '🎉 Chính xác!' : '💡 Chưa đúng rồi!'}</strong> ${escapeHTML(v.quiz.exp)}</div>` : ''}
          `;
        }
      }

      ytUpdateKPIs();
    }

    function ytToggleCheck(idx, checked) {
      const key = ytCurKey();
      if (!ytState.checks[key]) ytState.checks[key] = [];
      ytState.checks[key][idx] = !!checked;
      // Nếu hoàn thành hết 3 mục quan sát thì tự đánh dấu đã học
      const allDone = [0, 1, 2].every(i => ytState.checks[key][i]);
      if (allDone && !ytState.isLocal && ytState.current) {
        ytState.watched.add(ytState.current.id);
        ytSyncActionButtons();
        ytRenderList();
        showToast('🎉 Tuyệt vời! Bạn đã hoàn thành đủ 3 điểm quan sát video!', 'success');
      }
      ytSavePersist();
      ytRenderStudyPanels();
    }

    function ytAddNote(e) {
      e.preventDefault();
      const tInp = document.getElementById('yt-note-time');
      const txtInp = document.getElementById('yt-note-text');
      const text = (txtInp?.value || '').trim();
      if (!text) { showToast('Hãy nhập nội dung ghi chú trước khi lưu!', 'info'); return; }
      let rawTime = (tInp?.value || '').trim();
      if (!rawTime && ytState.isLocal) {
        const lv = document.getElementById('yt-local-video');
        rawTime = ytFormatSec(lv ? lv.currentTime : 0);
      }
      const sec = ytParseTimeToSec(rawTime || '0:00');
      const formatted = ytFormatSec(sec);
      const key = ytCurKey();
      if (!ytState.notes[key]) ytState.notes[key] = [];
      ytState.notes[key].push({ id: String(Date.now()), time: formatted, sec, text });
      ytState.notes[key].sort((a, b) => a.sec - b.sec);
      if (tInp) tInp.value = '';
      if (txtInp) txtInp.value = '';
      ytSavePersist();
      ytRenderStudyPanels();
      ytRenderList();
      showToast(`Đã lưu ghi chú tại mốc ${formatted}!`, 'success');
    }

    function ytDeleteNote(noteId) {
      const key = ytCurKey();
      if (!ytState.notes[key]) return;
      ytState.notes[key] = ytState.notes[key].filter(n => n.id !== noteId);
      ytSavePersist();
      ytRenderStudyPanels();
      ytRenderList();
    }

    function ytSeekTo(sec) {
      if (ytState.isLocal) {
        const lv = document.getElementById('yt-local-video');
        if (lv) { lv.currentTime = sec; lv.play().catch(() => {}); }
        showToast(`Đã tua video cục bộ tới ${ytFormatSec(sec)}`, 'info');
        return;
      }
      if (!ytState.current) return;
      const poster = document.getElementById('yt-poster-overlay');
      const iframe = document.getElementById('yt-iframe');
      if (poster) poster.classList.add('hidden');
      if (iframe) {
        iframe.classList.remove('hidden');
        iframe.src = `${ytState.embedHost}/embed/${ytState.current.id}?rel=0&modestbranding=1&playsinline=1&autoplay=1&start=${Math.max(0, Math.floor(sec))}`;
      }
      showToast(`Đang phát từ mốc ${ytFormatSec(sec)}!`, 'info');
    }

    function ytAnswerQuiz(idx) {
      const v = ytState.current;
      if (ytState.isLocal || !v || !v.quiz) return;
      const correct = idx === v.quiz.ans;
      ytState.quizDone[v.id] = { picked: idx, correct };
      if (correct) {
        ytState.watched.add(v.id);
        showToast('🎉 Trả lời chính xác! Đã cộng điểm hiểu bài Video.', 'success');
      }
      ytSavePersist();
      ytSyncActionButtons();
      ytRenderStudyPanels();
      ytRenderList();
    }

    function ytExportNotesTxt() {
      const key = ytCurKey();
      const list = ytState.notes[key] || [];
      const title = ytState.isLocal ? ytState.localName : (ytState.current?.title || 'Video V-Lab');
      const lines = [
        `GHI CHÚ THỰC HÀNH VIDEO — V-LAB 2026 PRO`,
        `Video: ${title}`,
        `Thời gian xuất: ${new Date().toLocaleString('vi-VN')}`,
        `--------------------------------------------------`
      ];
      if (list.length) {
        list.forEach((n, i) => lines.push(`${i + 1}. [${n.time}] ${n.text}`));
      } else {
        lines.push('(Chưa có ghi chú mốc thời gian. Hãy thêm ghi chú ở tab "📝 Ghi chú mốc giờ".)');
      }
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob(['\uFEFF' + lines.join('\n')], { type: 'text/plain;charset=utf-8' }));
      a.download = `GhiChu_Video_VLab2026_${key}.txt`;
      a.click();
      showToast('Đã tải xuống tệp Ghi chú Video (.txt)!', 'success');
    }

    function ytSelectVideo(videoId, autoplay = false) {
      const found = ytAllVideos().find(v => v.id === videoId);
      if (!found) return;
      ytState.current = found;
      ytState.isLocal = false;

      const localVid = document.getElementById('yt-local-video');
      const localCtrl = document.getElementById('yt-local-controls');
      if (localVid) { localVid.pause(); localVid.classList.add('hidden'); }
      if (localCtrl) localCtrl.classList.add('hidden');

      const iframe = document.getElementById('yt-iframe');
      const poster = document.getElementById('yt-poster-overlay');
      const posterImg = document.getElementById('yt-poster-img');
      if (iframe) iframe.classList.remove('hidden');

      if (autoplay) {
        ytState.watched.add(found.id);
        ytSavePersist();
        if (poster) poster.classList.add('hidden');
        if (iframe) iframe.src = `${ytState.embedHost}/embed/${found.id}?rel=0&modestbranding=1&playsinline=1&autoplay=1`;
      } else {
        if (iframe) iframe.src = 'about:blank';
        if (posterImg) posterImg.src = `https://i.ytimg.com/vi/${found.id}/hqdefault.jpg`;
        if (poster) poster.classList.remove('hidden');
      }

      const set = (id, txt) => { const e = document.getElementById(id); if (e) e.textContent = txt; };
      set('yt-cur-badge', found.grade);
      set('yt-cur-channel', 'Kênh: ' + found.channel);
      set('yt-cur-title', found.title);
      set('yt-cur-formula', found.formula || 'Thực nghiệm + Mô phỏng');
      set('yt-cur-note', found.note || 'Quan sát thí nghiệm thực tế rồi kiểm chứng lại trên phòng mô phỏng V-Lab 2026.');

      const ext = document.getElementById('yt-ext-link');
      if (ext) { ext.href = `https://www.youtube.com/watch?v=${found.id}`; ext.classList.remove('hidden'); }

      const simBtn = document.getElementById('yt-btn-sim');
      if (simBtn) simBtn.classList.toggle('hidden', !found.simTab);
      const sgkBtn = document.getElementById('yt-btn-sgk');
      if (sgkBtn) sgkBtn.classList.toggle('hidden', !found.sgkTab);

      ytSyncActionButtons();
      ytRenderStudyPanels();
      ytRenderList();
      updateAITutorContextUI();
    }

    function ytStepVideo(delta) {
      const items = ytFilteredVideos();
      if (!items.length) return;
      const curIdx = items.findIndex(v => ytState.current && v.id === ytState.current.id);
      const nextIdx = curIdx === -1 ? 0 : (curIdx + delta + items.length) % items.length;
      ytSelectVideo(items[nextIdx].id, false);
    }

    function ytToggleFav() {
      if (ytState.isLocal || !ytState.current) { showToast('Chỉ đánh dấu yêu thích với video YouTube!', 'info'); return; }
      const id = ytState.current.id;
      if (ytState.favs.has(id)) {
        ytState.favs.delete(id);
        showToast('Đã bỏ khỏi danh sách Yêu thích.', 'info');
      } else {
        ytState.favs.add(id);
        showToast('★ Đã lưu video vào danh sách Yêu thích!', 'success');
      }
      ytSavePersist();
      ytSyncActionButtons();
      ytUpdateKPIs();
      ytRenderList();
    }

    function ytToggleWatched() {
      if (ytState.isLocal || !ytState.current) return;
      const id = ytState.current.id;
      if (ytState.watched.has(id)) ytState.watched.delete(id);
      else ytState.watched.add(id);
      ytSavePersist();
      ytSyncActionButtons();
      ytUpdateKPIs();
      ytRenderList();
    }

    function ytToggleTheater() {
      ytState.theater = !ytState.theater;
      const mainCol = document.getElementById('yt-main-col');
      const sideCol = document.getElementById('yt-side-col');
      const btn = document.getElementById('yt-btn-theater');
      if (mainCol && sideCol) {
        mainCol.classList.toggle('xl:col-span-8', !ytState.theater);
        mainCol.classList.toggle('xl:col-span-12', ytState.theater);
        sideCol.classList.toggle('xl:col-span-4', !ytState.theater);
        sideCol.classList.toggle('xl:col-span-12', ytState.theater);
      }
      if (btn) btn.textContent = ytState.theater ? '⮐ Thu gọn' : '⛶ Rạp phim';
    }

    function ytActivateEmbed() {
      if (!ytState.current || ytState.isLocal) return;
      ytState.watched.add(ytState.current.id);
      ytSavePersist();
      ytSyncActionButtons();
      ytUpdateKPIs();
      ytRenderList();
      const poster = document.getElementById('yt-poster-overlay');
      const iframe = document.getElementById('yt-iframe');
      if (poster) poster.classList.add('hidden');
      if (iframe) {
        iframe.classList.remove('hidden');
        iframe.src = `${ytState.embedHost}/embed/${ytState.current.id}?rel=0&modestbranding=1&playsinline=1&autoplay=1`;
      }
    }

    function ytSwitchEmbedHost() {
      ytState.embedHost = ytState.embedHost.includes('nocookie')
        ? 'https://www.youtube.com'
        : 'https://www.youtube-nocookie.com';
      const label = ytState.embedHost.includes('nocookie') ? 'youtube-nocookie.com' : 'youtube.com';
      showToast(`Đã đổi máy chủ nhúng sang ${label}`, 'info');
      ytActivateEmbed();
    }

    function ytOpenPopup() {
      if (!ytState.current) return;
      const url = `https://www.youtube.com/watch?v=${ytState.current.id}`;
      const win = window.open(url, 'VLabYouTubePopup', 'width=900,height=540,noopener,noreferrer');
      if (!win) {
        showToast('Trình duyệt chặn cửa sổ nổi, hãy bấm nút "YouTube ↗" bên dưới!', 'error');
      }
    }

    function ytPlayLocalFile(e) {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      ytState.isLocal = true;
      ytState.localName = file.name;
      const iframe = document.getElementById('yt-iframe');
      const poster = document.getElementById('yt-poster-overlay');
      const localVid = document.getElementById('yt-local-video');
      const localCtrl = document.getElementById('yt-local-controls');
      if (iframe) { iframe.src = 'about:blank'; iframe.classList.add('hidden'); }
      if (poster) poster.classList.add('hidden');
      if (localCtrl) localCtrl.classList.remove('hidden');
      if (localVid) {
        localVid.src = URL.createObjectURL(file);
        localVid.classList.remove('hidden');
        localVid.playbackRate = 1;
        localVid.play().catch(() => {});
      }
      const set = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };
      set('yt-cur-badge', 'Video MP4 cục bộ');
      set('yt-cur-channel', 'Tệp từ thiết bị');
      set('yt-cur-title', file.name);
      set('yt-cur-formula', 'HTML5 Player • Tốc độ & Chụp khung');
      set('yt-cur-note', 'Đang phát video thí nghiệm trực tiếp từ máy của bạn. Có thể chỉnh tốc độ chậm 0.5x, chụp khung hình PNG hoặc ghi chú mốc thời gian!');
      document.getElementById('yt-btn-sim')?.classList.add('hidden');
      document.getElementById('yt-btn-sgk')?.classList.add('hidden');
      document.getElementById('yt-ext-link')?.classList.add('hidden');
      ytSyncActionButtons();
      ytRenderStudyPanels();
      ytRenderList();
      showToast(`Đang phát video cục bộ: ${file.name}`, 'success');
    }

    function ytSetLocalRate(rate) {
      const lv = document.getElementById('yt-local-video');
      if (lv) lv.playbackRate = rate;
      const map = { 0.5: '05', 0.75: '075', 1: '1', 1.5: '15', 2: '2' };
      document.querySelectorAll('.yt-lr-btn').forEach(b => {
        const active = b.id === 'yt-lr-' + map[rate];
        b.className = active
          ? 'yt-lr-btn px-2 py-0.5 rounded bg-cyan-500/25 text-cyan-300 border border-cyan-500/50 font-mono font-bold'
          : 'yt-lr-btn px-2 py-0.5 rounded bg-slate-800 border border-slate-700 font-mono';
      });
    }

    function ytToggleLocalLoop() {
      const lv = document.getElementById('yt-local-video');
      const cb = document.getElementById('yt-local-loop');
      if (lv && cb) lv.loop = cb.checked;
    }

    function ytCaptureLocalFrame() {
      const lv = document.getElementById('yt-local-video');
      if (!lv || !lv.videoWidth) { showToast('Hãy phát video MP4 trước khi chụp khung hình!', 'info'); return; }
      const c = document.createElement('canvas');
      c.width = lv.videoWidth; c.height = lv.videoHeight;
      c.getContext('2d').drawImage(lv, 0, 0, c.width, c.height);
      const a = document.createElement('a');
      a.href = c.toDataURL('image/png');
      a.download = `VLab_Frame_${ytFormatSec(lv.currentTime).replace(':', 'm')}s.png`;
      a.click();
      showToast(`Đã chụp khung hình tại ${ytFormatSec(lv.currentTime)} (.png)!`, 'success');
    }

    async function ytLoadCustomUrl(e) {
      e.preventDefault();
      const inp = document.getElementById('yt-custom-url');
      const subj = document.getElementById('yt-custom-subj')?.value || 'physics';
      const vid = ytExtractId(inp.value);
      if (!vid) {
        showToast('Link YouTube chưa hợp lệ! Hãy dán link dạng youtube.com/watch?v=... hoặc youtu.be/...', 'error');
        return;
      }
      const existing = ytAllVideos().find(v => v.id === vid);
      if (!existing) {
        const item = {
          id: vid,
          subject: subj,
          grade: subj === 'chemistry' ? 'Hóa • Tự thêm' : 'Lý • Tự thêm',
          gradeNum: 0,
          duration: 'YouTube',
          title: `Video thí nghiệm tùy chọn (${vid})`,
          channel: 'Đang tải thông tin kênh...',
          simTab: subj === 'chemistry' ? 'chem-titration' : 'freefall',
          formula: 'Tự thêm bởi người dùng',
          note: 'Video bạn vừa thêm đã được lưu vĩnh viễn trên thiết bị này. Hãy ghi chú mốc thời gian ở tab bên dưới!',
          isCustom: true
        };
        ytState.customList.unshift(item);
        ytSavePersist();
        inp.value = '';
        ytSelectVideo(vid, true);
        showToast('Đã lưu & nạp video YouTube vào Kho PRO!', 'success');

        // Tự động lấy Tiêu đề & Tên kênh thật qua YouTube oEmbed API (không cần API Key)
        try {
          const resp = await fetch(`https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${vid}&format=json`);
          if (resp.ok) {
            const info = await resp.json();
            if (info.title) item.title = info.title;
            if (info.author_name) item.channel = info.author_name;
            ytSavePersist();
            if (ytState.current && ytState.current.id === vid) {
              document.getElementById('yt-cur-title').textContent = item.title;
              document.getElementById('yt-cur-channel').textContent = 'Kênh: ' + item.channel;
            }
            ytRenderList();
          } else {
            item.channel = 'Người dùng thêm';
            ytSavePersist();
            ytRenderList();
          }
        } catch (err) {
          item.channel = 'Người dùng thêm';
          ytSavePersist();
          ytRenderList();
        }
      } else {
        inp.value = '';
        ytSelectVideo(vid, true);
        showToast('Video này đã có trong kho — đang phát ngay!', 'info');
      }
    }

    function ytDeleteCustom(vid, ev) {
      if (ev) ev.stopPropagation();
      ytState.customList = ytState.customList.filter(v => v.id !== vid);
      ytState.favs.delete(vid);
      ytState.watched.delete(vid);
      delete ytState.notes[vid];
      ytSavePersist();
      if (ytState.current && ytState.current.id === vid) {
        ytSelectVideo(YT_VIDEOS[0].id, false);
      } else {
        ytUpdateKPIs();
        ytRenderList();
      }
      showToast('Đã xóa video khỏi danh sách tự thêm.', 'info');
    }

    function ytOpenSim() {
      if (ytState.current && ytState.current.simTab) {
        selectTab(ytState.current.simTab);
        showToast('Đã chuyển sang phòng mô phỏng tương ứng!', 'success');
      }
    }

    function ytOpenSGK() {
      if (ytState.current && ytState.current.sgkTab) {
        const sTab = ytState.current.sgkTab;
        const sIdx = ytState.current.sgkIdx || 0;
        Promise.resolve(selectTab(sTab)).then(() => {
          if (sTab === 'curriculum' && typeof currSelectLesson === 'function') currSelectLesson(sIdx);
          else if (sTab === 'chem-curriculum' && typeof chemSelectLesson === 'function') chemSelectLesson(sIdx);
        });
        showToast('Đã mở đúng bài học SGK tương ứng!', 'success');
      }
    }

    function ytAskAI() {
      toggleAITutor(true);
      askAITutor('simple');
    }

