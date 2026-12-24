    // =========================================================================
    // 23. TRỢ LÝ AI PHÂN TÍCH THÍ NGHIỆM PRO (SMART OFFLINE 22 TAB + GEMINI API)
    // =========================================================================
    const aiTutorHistory = [];
    const aiTutorState = {
      style: 'basic', // 'basic' | 'exam' | 'socratic'
      autoTTS: false,
      apiKey: '',
      quizCounter: 0,
      quizBankIndex: {}
    };

    try {
      aiTutorState.apiKey = localStorage.getItem('vlab2026_gemini_key') || '';
    } catch (e) {}

    // Kho tri thức sư phạm chuyên sâu cho toàn bộ 22 phân hệ (giải thích, thử nghiệm, công thức, chip câu hỏi & quiz tương tác)
    const AI_KNOWLEDGE = {
      home: {
        simple: 'Trang chủ V-Lab 2026 là trung tâm điều phối toàn bộ 22 phân hệ Vật lí & Hóa học THPT (10–11–12), giúp bạn theo dõi tiến độ học, tìm nhanh thí nghiệm và mở ngay các công cụ AI Vision, Studio 3D và Thử thách 30★.',
        suggest: '1. Nếu mới bắt đầu, hãy thử **1. Rơi tự do & Ống Newton** (chế độ Chân không vs Không khí).\n2. Trải nghiệm công nghệ nổi bật tại **18. Studio Phân tử & 118 Nguyên tử 3D** hoặc **19. Thử thách 30★**.\n3. Bấm phím **Alt+V** để thử điều khiển cả phòng lab bằng giọng nói tiếng Việt!',
        formula: 'Hệ sinh thái gồm **16 thí nghiệm định lượng PRO** + **2 Thư viện SGK (27 Lý & 18 Hóa)** + **Studio 3D** + **AI Vision** + **Phiếu Báo cáo A4/Word**.',
        chips: ['Nên bắt đầu từ thí nghiệm nào?', 'V-Lab 2026 có những tính năng AI nào?'],
        quizzes: [
          { q: 'V-Lab 2026 tích hợp bao nhiêu phân hệ thí nghiệm & học tập tương tác?', opts: ['10 phân hệ cơ bản', '15 phân hệ chỉ môn Vật lí', '22 phân hệ Vật lí – Hóa học – 3D – AI – Thử thách', '5 video mẫu'], ans: 2, exp: 'V-Lab 2026 gồm đủ 22 phân hệ từ Lớp 10, 11, 12, Đại học đến Hóa học, Studio 3D, AI Vision, Thử thách 30★ và Kho Video!' }
        ]
      },
      freefall: {
        simple: 'Khi không có sức cản không khí, Trái Đất hút vật nặng mạnh hơn đúng tỉ lệ với khối lượng lớn hơn của nó, nhưng vật nặng lại có quán tính lớn hơn y hệt như vậy ⇒ cả hai triệt tiêu nhau nên bi sắt và lông vũ rơi nhanh y hệt nhau với cùng gia tốc g!',
        suggest: '1. Bấm **Ống Newton (Chân không)** rồi chuyển sang **Ống Newton (Có không khí)** để thấy sự khác biệt giữa bi sắt và lông vũ.\n2. So sánh thả ở **Trái Đất (9.81)** và **Mặt Trăng (1.62)** ở cùng độ cao h = 30 m: thời gian rơi tăng hơn 2.4 lần!',
        formula: '• **Quãng đường:** s = ½gt² (đồ thị s(t) là nhánh Parabol cong lên).\n• **Vận tốc:** v = gt (đồ thị v(t) là đường thẳng qua gốc tọa độ).\n• **Độc lập thời gian:** v² = 2gh.\n• **Lỗi hay gặp:** Quên rằng trong chân không, gia tốc g hoàn toàn **không phụ thuộc khối lượng** vật.',
        chips: ['Tại sao đồ thị s(t) cong?', 'Sao bi sắt & lông vũ rơi bằng nhau?', 'Khi nào xuất hiện vận tốc giới hạn?'],
        quizzes: [
          { q: 'Thả rơi tự do một vật từ độ cao h (g = 10 m/s²). Nếu tăng độ cao thả lên 4 lần thì thời gian rơi tăng mấy lần?', opts: ['2 lần', '4 lần', '8 lần', 'Không đổi'], ans: 0, exp: 'Vì t = √(2h/g) tỉ lệ thuận với √h, nên h tăng 4 lần ⇒ t tăng √4 = 2 lần.' },
          { q: 'Trong ống Newton đã hút hết không khí, thả đồng thời viên bi chì và chiếc lông chim ở cùng độ cao thì:', opts: ['Bi chì chạm đáy trước', 'Lông chim chạm đáy trước', 'Cả hai chạm đáy cùng lúc', 'Lông chim lơ lửng không rơi'], ans: 2, exp: 'Trong chân không không có lực cản không khí, mọi vật đều rơi tự do với cùng gia tốc g.' }
        ]
      },
      projectile: {
        simple: 'Chuyển động ném xiên thực chất là ghép 2 chuyển động hoàn toàn độc lập: theo phương ngang vật trôi **đều mãi** với v_x = v₀cosα, còn theo phương đứng vật bị trọng lực kéo lên chậm dần rồi rơi xuống nhanh dần như ném thẳng đứng.',
        suggest: '1. Bấm lần lượt **Góc phụ 30°** và **Góc phụ 60°** (h₀ = 0, tắt cản khí) để thấy 2 quỹ đạo khác độ cao nhưng chạm đất **đúng cùng 1 điểm**!\n2. Chọn **Tầm xa max (45°)** rồi bật **Sức cản khí** xem góc tối ưu thực tế dịch xuống nhỏ hơn 45°.',
        formula: '• **Tầm xa (h₀ = 0):** L = v₀²·sin(2α) / g (cực đại tại α = 45°).\n• **Độ cao cực đại:** H = h₀ + v₀²·sin²α / (2g).\n• **Ném ngang (α = 0°):** t = √(2h₀/g), L = v₀·t.\n• **Bẫy thi:** Tại đỉnh cao nhất, v_y = 0 nhưng vận tốc toàn phần v = v₀·cosα ≠ 0!',
        chips: ['Tại sao 30° và 60° cùng tầm xa?', 'Ở đỉnh quỹ đạo vận tốc bằng mấy?', 'Ném ngang có phụ thuộc v₀ về thời gian rơi?'],
        quizzes: [
          { q: 'Bỏ qua cản khí, từ mặt đất ném 2 vật cùng tốc độ v₀ với góc 25° và 65°. So sánh tầm bay xa L₁ và L₂:', opts: ['L₁ > L₂', 'L₁ < L₂', 'L₁ = L₂', 'L₂ = 2L₁'], ans: 2, exp: 'Vì 25° + 65° = 90° ⇒ sin(2×25°) = sin(50°) = sin(130°) = sin(2×65°) nên L₁ = L₂.' }
        ]
      },
      collision: {
        simple: 'Động lượng giống như "đà" chuyển động của vật (p = m·v). Trong hệ kín không có ngoại lực ngang, tổng "đà" trước và sau va chạm luôn bảo toàn tuyệt đối — dù hai xe nảy bật ra (đàn hồi) hay dính bết vào nhau (va chạm mềm)!',
        suggest: '1. Bấm **Truyền v (v₂ = 0)** với m₁ = m₂ và e = 1: xe 1 dừng hẳn và truyền 100% vận tốc cho xe 2!\n2. Chuyển sang **Va chạm mềm (e = 0)** và đối chiếu bảng: Tổng động lượng P giữ nguyên nhưng động năng W_đ bị hao phí thành nhiệt ΔQ.',
        formula: '• **Bảo toàn động lượng:** m₁v₁ + m₂v₂ = m₁v₁′ + m₂v₂′.\n• **Va chạm mềm (e = 0):** v_chung = (m₁v₁ + m₂v₂) / (m₁ + m₂).\n• **Tâm khối (COM):** Luôn chuyển động đều với v_G = P_tổng / (m₁ + m₂).\n• **Bẫy dấu:** Vật đi ngược chiều dương bắt buộc lấy vận tốc âm (−)!',
        chips: ['Sao động năng mất đi trong va chạm mềm?', 'Tâm khối COM chuyển động thế nào?', 'Khi nào 2 vật đổi vận tốc cho nhau?'],
        quizzes: [
          { q: 'Trong va chạm mềm (e = 0) của một hệ kín, đại lượng nào sau đây KHÔNG bảo toàn?', opts: ['Tổng động lượng', 'Tổng động năng', 'Vận tốc tâm khối', 'Tổng khối lượng'], ans: 1, exp: 'Trong va chạm mềm, một phần động năng chuyển hóa thành nhiệt năng và năng lượng biến dạng.' }
        ]
      },
      pendulum: {
        simple: 'Con lắc đơn dao động giống như trò chơi xích đu: ở đỉnh cao nhất vật đứng yên (100% thế năng), khi lao qua điểm thấp nhất tốc độ đạt cực đại (100% động năng). Điều kỳ diệu là với góc nhỏ (≤ 10°), chu kì T chỉ phụ thuộc chiều dài dây l và g chứ **không phụ thuộc khối lượng**!',
        suggest: '1. Bấm **So sánh 2 con lắc** (12° vs 65°, cùng chiều dài l = 1.5 m) để thấy con lắc góc lớn dao động trễ pha dần so với góc nhỏ.\n2. Bật **Cổng quang** ở góc nhỏ 10°, đợi 3 chu kì và xem bảng tự đo lại gia tốc g ≈ 9.81 m/s²!',
        formula: '• **Chu kì góc nhỏ:** T₀ = 2π√(l/g) ⇒ g = 4π²·l / T².\n• **Lực căng dây:** T_dây = m(g·cosα + v²/l) (lớn nhất tại VTCB).\n• **Giản đồ pha:** Không ma sát là đường Elip khép kín; có ma sát là đường xoắn ốc hội tụ về (0, 0).',
        chips: ['Sao khối lượng m không ảnh hưởng chu kì T?', 'Giản đồ pha xoắn ốc có ý nghĩa gì?', 'Đưa con lắc lên Mặt Trăng chạy nhanh hay chậm?'],
        quizzes: [
          { q: 'Tăng chiều dài dây treo con lắc đơn lên 4 lần và giữ nguyên g, chu kì dao động nhỏ của con lắc sẽ:', opts: ['Tăng 2 lần', 'Giảm 2 lần', 'Tăng 4 lần', 'Không đổi'], ans: 0, exp: 'T = 2π√(l/g) tỉ lệ thuận với √l ⇒ l tăng 4 lần thì T tăng √4 = 2 lần.' }
        ]
      },
      young: {
        simple: 'Khi ánh sáng đi qua 2 khe cực hẹp S₁, S₂, mỗi khe biến thành một nguồn sóng nhỏ tỏa ra giao thoa với nhau giống 2 hòn sỏi ném xuống mặt hồ: nơi 2 đỉnh sóng gặp nhau tạo **vân sáng**, nơi đỉnh gặp đáy triệt tiêu tạo **vân tối**!',
        suggest: '1. Bấm **Trùng 450+600** (chế độ 2 bức xạ) để quan sát vân trùng màu trung tâm xuất hiện cách đều nhau.\n2. Chuyển chiết suất sang **Nước (n = 1.33)** hoặc **Thủy tinh (1.50)** để thấy toàn bộ hệ vân co hẹp lại ngay lập tức (i′ = i/n)!',
        formula: '• **Khoảng vân:** i = λ·D / (n·a) (nếu λ: µm, D: m, a: mm ⇒ i ra thẳng mm!).\n• **Vân sáng bậc k:** x_s = k·i (hiệu quang trình Δd = kλ′).\n• **Vân tối thứ m:** x_t = (m − 0.5)·i.\n• **Ánh sáng trắng:** Vân trung tâm màu trắng, hai bên là các dải quang phổ cầu vồng (Tím ở trong, Đỏ ở ngoài).',
        chips: ['Tại sao nhúng vào nước khoảng vân hẹp đi?', 'Vân trùng của 2 bức xạ tính thế nào?', 'Ánh sáng trắng cho vân trung tâm màu gì?'],
        quizzes: [
          { q: 'Trong thí nghiệm Y-âng, nếu nhúng toàn bộ hệ thí nghiệm từ không khí vào nước (chiết suất n = 4/3) thì khoảng vân i sẽ:', opts: ['Tăng 4/3 lần', 'Giảm 4/3 lần', 'Không đổi', 'Mất hệ vân'], ans: 1, exp: 'Trong môi trường chiết suất n, bước sóng giảm n lần (λ′ = λ/n) nên khoảng vân i′ = i/n giảm đi 4/3 lần.' }
        ]
      },
      ohm: {
        simple: 'Nguồn điện giống như một máy bơm nước đẩy dòng điện đi khắp mạch, nhưng bản thân "máy bơm" cũng có ma sát bên trong (điện trở trong r). Dòng chạy càng mạnh thì áp bị tụt bên trong nguồn (I·r) càng lớn nên hiệu điện thế ngoài U_N = E − I·r giảm xuống!',
        suggest: '1. Bấm **P max (R_N = r)** và xem đồ thị P(R_N): đúng tại R_N = r công suất mạch ngoài đạt đỉnh cao nhất với hiệu suất H = 50%.\n2. Bấm **Mở khóa K** trên sơ đồ: dòng I = 0 và Vôn kế chỉ đúng suất điện động E của pin!',
        formula: '• **Định luật Ôm toàn mạch:** I = E / (R_N + r).\n• **Hiệu điện thế ngoài:** U_N = I·R_N = E − I·r.\n• **Công suất mạch ngoài cực đại:** P_max = E² / (4r) khi **R_N = r**.\n• **Đoản mạch (R_N = 0):** I_đm = E / r (rất lớn, gây nóng chảy dây).',
        chips: ['Tại sao mở khóa K thì U_N = E?', 'Khi nào công suất mạch ngoài đạt cực đại?', 'Vì sao đoản mạch rất nguy hiểm?'],
        quizzes: [
          { q: 'Một nguồn điện (E = 12 V, r = 2 Ω) nối với biến trở R. Để công suất tỏa nhiệt trên R lớn nhất thì phải chỉnh R bằng bao nhiêu?', opts: ['0 Ω', '1 Ω', '2 Ω', '4 Ω'], ans: 2, exp: 'Công suất mạch ngoài đạt cực đại P_max = E²/(4r) đúng khi R = r = 2 Ω.' }
        ]
      },
      gas: {
        simple: 'Áp suất khí thực chất là tổng lực "bắn phá" liên tục của hàng tỉ tỉ phân tử khí đập vào thành xi-lanh! Khi bạn nén nhỏ bình (V giảm) hoặc nung nóng (T tăng làm hạt chạy nhanh hơn), số cú va chạm mỗi giây tăng vọt nên kim áp kế quay mạnh!',
        suggest: '1. Chọn **Đẳng nhiệt (T)** rồi kéo trực tiếp Piston lên/xuống và bấm **Ghi (p,V,T)** 3 lần để kiểm chứng tích p·V không đổi.\n2. Đổi loại khí từ **CO₂ (44)** sang **He (4)** ở cùng 300 K: phân tử He nhẹ hơn nên bay nhanh hơn 3.3 lần nhưng áp suất p vẫn giữ nguyên!',
        formula: '• **Phương trình Clapeyron:** p·V = n·R·T (R = 0.082 L·atm/mol·K = 8.314 J/mol·K).\n• **Đẳng nhiệt (Boyle):** p₁V₁ = p₂V₂.\n• **Đẳng tích (Charles):** p₁/T₁ = p₂/T₂.\n• **Tốc độ căn quân phương:** v_rms = √(3RT / M) (nhớ đổi T sang Kelvin: T = t°C + 273).',
        chips: ['Tại sao khí He bay nhanh hơn CO₂?', 'Tại sao phải dùng nhiệt độ Kelvin (K)?', 'Nội năng khí lí tưởng phụ thuộc gì?'],
        quizzes: [
          { q: 'Nén đẳng nhiệt một khối khí lí tưởng sao cho thể tích giảm đi 3 lần thì áp suất của khí sẽ thay đổi thế nào?', opts: ['Giảm 3 lần', 'Tăng 3 lần', 'Tăng 9 lần', 'Không đổi'], ans: 1, exp: 'Theo định luật Boyle (pV = const), thể tích giảm 3 lần thì áp suất tăng đúng 3 lần.' }
        ]
      },
      faraday: {
        simple: 'Muốn sinh ra dòng điện cảm ứng thì từ trường xuyên qua ống dây bắt buộc phải **thay đổi** (nam châm phải chuyển động hoặc quay). Nếu nam châm nằm im trong ống dây — dù nam châm mạnh đến đâu — bóng đèn vẫn tắt tối om!',
        suggest: '1. Bấm **Đứng yên (e=0)** để thấy Φ cực đại nhưng e_c = 0.\n2. Chuyển sang **Máy phát AC** và quan sát 2 đường đồ thị: khi Φ đạt đỉnh thì e_c = 0, khi Φ cắt trục 0 thì |e_c| đạt cực đại (lệch pha nhau π/2)!',
        formula: '• **Từ thông:** Φ = N·B·S·cosα (đơn vị Wb).\n• **Suất điện động Faraday:** e_c = −N·(dΦ/dt).\n• **Định luật Lenz:** Dòng cảm ứng sinh từ trường B_c **chống lại sự biến thiên** từ thông (tăng thì đẩy ngược, giảm thì níu lại).',
        chips: ['Tại sao nam châm đứng yên lại không có điện?', 'Cách xác định chiều dòng theo định luật Lenz?', 'Vì sao e_c lệch pha π/2 với từ thông Φ?'],
        quizzes: [
          { q: 'Khi đưa cực Bắc (N) của thanh nam châm lại gần một vòng dây kín, mặt vòng dây đối diện nam châm trở thành cực từ nào?', opts: ['Cực Bắc (N) để đẩy lại', 'Cực Nam (S) để hút vào', 'Không có từ tính', 'Luôn thay đổi ngẫu nhiên'], ans: 0, exp: 'Theo định luật Lenz, dòng cảm ứng chống lại sự lại gần của cực Bắc nên tạo mặt đối diện là cực Bắc để đẩy nam châm ra.' }
        ]
      },
      decay: {
        simple: 'Phóng xạ giống như trò tung đồng xu hàng loạt: sau đúng mỗi 1 chu kì bán rã T, một nửa số hạt nhân mẹ còn lại sẽ "ngửa mặt" biến thành hạt nhân con. Quá trình này hoàn toàn ngẫu nhiên và không thể tăng tốc hay làm chậm bằng nhiệt độ hay áp suất!',
        suggest: '1. Chọn đồng vị **Po-210 (tia α)** rồi đặt **Tờ giấy** trước ống Geiger: tốc độ đếm tụt ngay về 0 xung/s!\n2. Đổi sang **Co-60 (tia γ)** và thử lần lượt Giấy → Nhôm → Chì để thấy tia γ đâm xuyên mạnh nhất.',
        formula: '• **Định luật phóng xạ:** N(t) = N₀·2^(−t/T) = N₀·e^(−λt).\n• **Đã phân rã:** ΔN = N₀ − N(t) = N₀·(1 − 2^(−t/T)).\n• **Độ phóng xạ:** H(t) = λ·N(t) (Bq) với λ = ln(2)/T ≈ 0.693/T.\n• **Tuyến tính hóa:** ln(N/N₀) = −λ·t là đường thẳng dốc xuống.',
        chips: ['So sánh khả năng đâm xuyên tia α, β, γ?', 'Sau 3 chu kì bán rã còn lại bao nhiêu %?', 'Nhiệt độ có làm phóng xạ nhanh hơn không?'],
        quizzes: [
          { q: 'Sau khoảng thời gian bằng 3 lần chu kì bán rã (t = 3T), phần trăm số hạt nhân phóng xạ ĐÃ PHÂN RÃ là:', opts: ['12.5%', '25.0%', '75.0%', '87.5%'], ans: 3, exp: 'Còn lại (1/2)³ = 1/8 = 12.5% ⇒ Đã phân rã = 100% − 12.5% = 87.5%.' }
        ]
      },
      resonance: {
        simple: 'Đẩy xích đu đúng nhịp tự nhiên của nó là ví dụ kinh điển nhất về cộng hưởng: mỗi cú đẩy nhỏ đúng tần số riêng ω₀ sẽ cộng dồn năng lượng làm biên độ tăng vọt lên cực đại!',
        suggest: '1. Bấm **🔍 Quét ω** để xem biên độ leo vọt qua đỉnh cộng hưởng tại ω ≈ ω₀ và độ trễ pha φ băng đúng qua mốc **90°**.\n2. Chuyển sang **Tắt dần tự do** rồi bấm **Tới hạn (ζ = 1)** để hiểu nguyên lý bộ giảm xóc ô tô!',
        formula: '• **Biên độ cưỡng bức:** A = F₀ / √[m²(ω₀² − ω²)² + b²ω²].\n• **Độ trễ pha:** tanφ = (bω) / [m(ω₀² − ω²)] (tại ω = ω₀ thì φ = 90°).\n• **Hệ số phẩm chất:** Q = mω₀ / b (ma sát b càng nhỏ, đỉnh cộng hưởng càng nhọn và cao).',
        chips: ['Tại sao cộng hưởng có độ trễ pha 90°?', 'Tắt dần tới hạn (ζ = 1) ứng dụng làm gì?', 'Hiện tượng phách xảy ra khi nào?'],
        quizzes: [
          { q: 'Tại đúng tần số cộng hưởng ω = ω₀ của dao động cưỡng bức, li độ x(t) trễ pha bao nhiêu so với ngoại lực F(t)?', opts: ['0° (cùng pha)', '45°', '90° (π/2)', '180° (ngược pha)'], ans: 2, exp: 'Khi ω = ω₀ thì mẫu số của tanφ bằng 0 ⇒ φ = π/2 = 90°, lúc này công suất truyền từ ngoại lực vào hệ lớn nhất.' }
        ]
      },
      photoelectric: {
        simple: 'Ánh sáng không chảy liên tục như vòi nước mà bắn từng "viên đạn năng lượng" (photon ε = hf). Muốn bắn bật electron ra khỏi tấm kim loại, **mỗi viên đạn đơn lẻ** phải đủ mạnh vượt qua công thoát A (λ ≤ λ₀) — chiếu đèn đỏ thật sáng mà năng lượng mỗi hạt quá yếu vẫn không bật nổi electron nào!',
        suggest: '1. Chọn Catốt **Cs**, lần lượt bấm 4 vạch đèn Thủy ngân (**546, 436, 365, 254 nm**) và bấm **📏 Ghi (f, U_h)** để tự đo hằng số Planck h ≈ 6.626×10⁻³⁴ J·s!\n2. Bấm **🎯 Tìm U_h** để thấy các electron nhanh nhất vừa chạm tới Anốt thì bị đẩy bật ngược lại.',
        formula: '• **Phương trình Einstein:** ε = hf = hc/λ = A + K_max = A + e·U_h.\n• **Giới hạn quang điện:** λ₀ = hc / A ≈ 1240 / A(eV) (nm).\n• **Đồ thị K_max(f):** Là đường thẳng có hệ số góc đúng bằng hằng số Planck **h** (song song cho mọi kim loại).',
        chips: ['Tại sao tăng độ sáng không tăng K_max?', 'Ý nghĩa độ dốc đồ thị K_max(f)?', 'Hiệu điện thế hãm U_h là gì?'],
        quizzes: [
          { q: 'Khi tăng cường độ chùm sáng kích thích (giữ nguyên bước sóng λ < λ₀), đại lượng nào sau đây TĂNG lên?', opts: ['Động năng cực đại K_max', 'Hiệu điện thế hãm U_h', 'Dòng quang điện bão hòa I_bh', 'Công thoát A của kim loại'], ans: 2, exp: 'Tăng cường độ sáng làm tăng số photon tới mỗi giây ⇒ tăng số quang electron bứt ra ⇒ dòng bão hòa I_bh tăng, còn K_max và U_h không đổi.' }
        ]
      },
      michelson: {
        simple: 'Giao thoa kế Michelson tách 1 tia Laser thành 2 tia đi theo 2 nhánh vuông góc rồi ghép lại. Vì tia sáng ở nhánh M₂ đi tới gương rồi phản xạ quay về (2 lượt), nên chỉ cần nhích gương M₂ đi đúng **nửa bước sóng (λ/2 ≈ 0.3 µm)** là đường đi đổi trọn 1 bước sóng và vân giao thoa dịch đúng 1 vân!',
        suggest: '1. Bấm **+1 Vân (λ/2)** nhiều lần và theo dõi đỉnh sóng trên đồ thị Photodiode.\n2. Chuyển sang **Buồng khí (Đo chiết suất n)**, chọn khí **CO₂** rồi kéo áp suất từ 0 → 1 atm và bấm **📏 Ghi đo** để đo chiết suất n = 1.000450!',
        formula: '• **Dịch gương M₂:** ΔL = 2·Δd = ΔN·λ ⇒ λ = 2·Δd / ΔN.\n• **Buồng khí chiều dài L_c:** ΔL = 2·(n − 1)·L_c = ΔN·λ.\n• **Bản bù C:** Đặt song song gương tách BS để hai chùm tia đi qua độ dày thủy tinh như nhau.',
        chips: ['Tại sao có hệ số 2 trong 2Δd = ΔN·λ?', 'Bản bù quang trình C để làm gì?', 'Khác nhau giữa vân tròn & vân thẳng?'],
        quizzes: [
          { q: 'Trong giao thoa kế Michelson dùng Laser λ = 632.8 nm, để hệ vân dịch chuyển đúng 10 vân thì gương di động M₂ phải dịch một đoạn bao nhiêu?', opts: ['6.328 µm', '3.164 µm', '1.582 µm', '12.656 µm'], ans: 1, exp: 'Δd = ΔN·λ / 2 = 10 × 0.6328 / 2 = 3.164 µm.' }
        ]
      },
      lorentz: {
        simple: 'Khối phổ kế là chiếc "cân nguyên tử siêu chính xác": hạt tích điện được tăng tốc qua điện áp U rồi bắn vào từ trường đều B. Hạt càng nặng thì quán tính lớn, khó bẻ cong nên vẽ vòng cung bán kính R càng rộng — nhờ đó tách rời được từng đồng vị như ¹²C và ¹⁴C hay ²³⁵U và ²³⁸U!',
        suggest: '1. Chuyển sang **Tách chùm đồng vị** → chọn **Nhẹ (p⁺ + d⁺ + α)**: xem điều kỳ diệu khi d⁺ (2u, +1e) và α (4u, +2e) rơi vào **đúng 1 điểm** vì cùng tỉ số m/q = 2!\n2. Bấm **⇄ Đảo chiều B** để thấy quỹ đạo lật ngược đối xứng theo quy tắc bàn tay trái.',
        formula: '• **Vận tốc sau gia tốc U:** v = √(2|q|U / m).\n• **Bán kính quỹ đạo:** R = mv/(|q|B) = (1/B)·√(2mU / |q|).\n• **Đo khối lượng từ vết 2R:** m = |q|·B²·R² / (2U).\n• **Chu kì xiclotron:** T = 2πm / (|q|B) (không phụ thuộc vận tốc v!).',
        chips: ['Sao hạt d⁺ và α rơi cùng 1 vị trí?', 'Tại sao lực Lorentz không làm tăng tốc hạt?', 'Đảo chiều B thì quỹ đạo đổi thế nào?'],
        quizzes: [
          { q: 'Hai ion có cùng điện tích (+1e) được gia tốc qua cùng hiệu điện thế U vào cùng từ trường B. Ion nặng hơn sẽ có bán kính quỹ đạo R:', opts: ['Nhỏ hơn', 'Lớn hơn', 'Bằng nhau', 'Bằng 0'], ans: 1, exp: 'R = (1/B)·√(2mU/|q|) tỉ lệ thuận với √m nên ion nặng hơn vẽ vòng cung lớn hơn.' }
        ]
      },
      aivision: {
        simple: 'Phân hệ AI Vision dùng thị giác máy tính (Computer Vision) để tự động tìm tọa độ tâm quả bóng trên từng khung hình video (60 FPS), quy đổi từ pixel sang mét qua thanh thước chuẩn màu vàng, rồi khớp phương trình hồi quy tuyến tính để đo trực tiếp g, T hoặc v₀!',
        suggest: '1. Bấm **▶ Chạy AI Phân tích** rồi nhấn các nút **Khoảnh khắc Vật lý** để tua nhanh tới điểm đặc biệt.\n2. Bấm **🖨️ Báo cáo PDF** để xuất ngay phiếu thực hành chuẩn A4 cho bài nộp trên lớp!',
        formula: '• **Hiệu chuẩn mét:** y(m) = y(px) / (px_per_m).\n• **Vận tốc tức thời:** v_i = (y_{i+1} − y_{i-1}) / (2·Δt).\n• **Độ khớp R²:** Càng gần 1.0000 chứng tỏ số liệu đo càng khớp lý thuyết.',
        chips: ['Sai số trong video thật do đâu?', 'Hệ số R² gần 1 có ý nghĩa gì?', 'Cách quay video thí nghiệm ít sai số?'],
        quizzes: [
          { q: 'Để giảm sai số thị sai (parallax) khi quay video thí nghiệm đo gia tốc rơi tự do, cần đặt camera như thế nào?', opts: ['Đặt lệch góc 45° so với tường', 'Đặt vuông góc với mặt phẳng chuyển động và ngang tầm giữa đoạn rơi', 'Quay thật sát điểm chạm đất', 'Cầm tay di chuyển theo quả bóng'], ans: 1, exp: 'Đặt camera cố định vuông góc với mặt phẳng rơi giúp tỉ lệ px/m đồng đều trên toàn khung hình.' }
        ]
      },
      curriculum: {
        simple: 'Thư viện Vật lí 2026 hệ thống đủ 27 bài trọng tâm lớp 10–11–12 theo cấu trúc 5 phần rõ ràng (Bản chất → Định luật → Công thức → Mẹo & Lỗi sai → Ứng dụng) kèm mô phỏng riêng và trắc nghiệm chấm điểm ngay từng bài.',
        suggest: '1. Dùng thanh lọc **I → V** để tập trung ôn riêng phần **IV. Mẹo & Lỗi sai** trước khi thi.\n2. Kéo thanh trượt trong mục **3. Thí nghiệm minh họa** rồi bấm **Mở Phòng Thí Nghiệm Đầy Đủ** để thực hành sâu hơn!',
        formula: 'Mỗi bài học đều đã trích sẵn hộp công thức và đơn vị SI chuẩn ở **Phần III** và bài tập mẫu ở **Mục 4**.',
        chips: ['Tóm tắt trọng tâm bài đang mở?', 'Lỗi sai hay gặp ở bài này?', 'Cho tôi mẹo nhớ nhanh công thức bài này'],
        quizzes: [
          { q: 'Trong hệ đơn vị chuẩn SI, đơn vị của Công cơ học, Công suất và Từ thông lần lượt là:', opts: ['N, W, T', 'J, W, Wb', 'J, N, Wb', 'W, J, T'], ans: 1, exp: 'Công: Joule (J); Công suất: Watt (W = J/s); Từ thông: Weber (Wb = T·m²).' }
        ]
      },
      'chem-curriculum': {
        simple: 'Thư viện Hóa học 2026 gồm 18 chuyên đề cốt lõi lớp 10–11–12, chia 5 phần từ cấu tạo đến ứng dụng, tích hợp sẵn 18 thí nghiệm minh họa trực quan riêng biệt cho từng bài (Bohr, Δχ, Than hóa đường, Tráng bạc, Bảo vệ vỏ tàu thép...).',
        suggest: '1. Kéo thanh trượt thí nghiệm minh họa của bài đang mở để quan sát hiện tượng màu sắc/kết tủa.\n2. Làm câu hỏi trắc nghiệm 4 đáp án ở cuối bài để tích dấu ★ hoàn thành từng chuyên đề!',
        formula: 'Xem hộp phương trình phản ứng và mẹo giải nhanh ngay ở **Phần III** và **Phần IV** của bài đang mở.',
        chips: ['Tóm tắt ý chính bài Hóa đang mở?', 'Phương trình quan trọng nhất bài này?', 'Mẹo tránh bẫy đề thi bài này?'],
        quizzes: [
          { q: 'Trong chương trình Hóa học THPT, phản ứng nào sau đây là phản ứng MỘT CHIỀU (không thuận nghịch)?', opts: ['Phản ứng ester hóa', 'Thủy phân ester trong môi trường acid', 'Thủy phân ester trong dung dịch NaOH (xà phòng hóa)', 'Tổng hợp NH₃ từ N₂ và H₂'], ans: 2, exp: 'Phản ứng xà phòng hóa (RCOOR′ + NaOH → RCOONa + R′OH) xảy ra một chiều hoàn toàn.' }
        ]
      },
      'chem-titration': {
        simple: 'Chuẩn độ giống như việc cân thăng bằng giữa H⁺ (acid) và OH⁻ (base). Ngay khi giọt NaOH cuối cùng vừa trung hòa hết H⁺, chỉ cần dư thêm **1 giọt nhỏ (0.05 mL)** là pH nhảy vọt một bước dựng đứng từ ~3 lên ~11 làm chất chỉ thị đổi màu rực rỡ ngay lập tức!',
        suggest: '1. Chuyển sang **CH₃COOH (pKₐ 4.76)** rồi so sánh chỉ thị **Phenolphthalein** (đúng!) vs **Methyl Da cam** (đổi màu quá sớm, sai số lớn!).\n2. Bật **🔍 Thử thách Mẫu ẩn Cₐ** và thử tự nhỏ từng giọt để xác định nồng độ acid bí mật!',
        formula: '• **Điểm tương đương:** n_H⁺ = n_OH⁻ ⇒ n_H·Cₐ·Vₐ = C_b·V_b.\n• **Acid yếu (nửa tương đương V = V_tđ/2):** pH = pKₐ (vùng đệm).\n• **Bước nhảy pH:** Acid mạnh + Base mạnh (pH_tđ = 7); Acid yếu + Base mạnh (pH_tđ > 7, chọn Phenolphthalein).',
        chips: ['Tại sao pH nhảy vọt ở điểm tương đương?', 'Sao CH₃COOH không dùng Methyl Da cam?', 'Vùng đệm pH ≈ pKₐ là gì?'],
        quizzes: [
          { q: 'Khi chuẩn độ dung dịch acid yếu CH₃COOH bằng dung dịch base mạnh NaOH, tại điểm tương đương giá trị pH của dung dịch sẽ:', opts: ['Nhỏ hơn 7', 'Bằng 7', 'Lớn hơn 7', 'Bằng 14'], ans: 2, exp: 'Tại điểm tương đương tạo muối CH₃COONa thủy phân tạo môi trường kiềm nhẹ (pH ≈ 8.7 > 7), nên chọn Phenolphthalein.' }
        ]
      },
      'chem-kinetics': {
        simple: 'Để phân tử A và B phản ứng tạo ra C, chúng không chỉ cần đụng vào nhau mà phải đụng **đủ mạnh** vượt qua "ngọn đồi năng lượng" Eₐ. Nung nóng làm hạt chạy nhanh hơn (vượt đồi dễ hơn), còn **Chất xúc tác** thì "đào đường hầm" hạ thấp ngọn đồi Eₐ xuống!',
        suggest: '1. Chạy thử **Chuẩn (300 K)** rồi bấm **📏 Lưu so sánh**, sau đó bấm **⚡ Xúc tác** chạy lại để thấy 2 đường cong [C](t) chồng lên nhau so sánh trực tiếp!\n2. Chuyển sang **Dị thể** và so sánh **Khối lớn** vs **Bột mịn** để thấy vai trò diện tích bề mặt S.',
        formula: '• **Quy tắc Van’t Hoff:** v₂ / v₁ = γ^((T₂ − T₁)/10).\n• **Phương trình Arrhenius:** k = A·e^(−Eₐ / RT).\n• **5 yếu tố ảnh hưởng:** Nồng độ (C), Áp suất khí (P), Nhiệt độ (T), Diện tích bề mặt (S), Chất xúc tác (hạ Eₐ).',
        chips: ['Chất xúc tác có làm tăng lượng sản phẩm cuối?', 'Sao nghiền nhỏ chất rắn phản ứng nhanh hơn?', 'Xem phổ Maxwell-Boltzmann nói lên điều gì?'],
        quizzes: [
          { q: 'Chất xúc tác làm tăng tốc độ phản ứng hóa học bằng cơ chế nào sau đây?', opts: ['Làm tăng nhiệt độ hỗn hợp', 'Hạ thấp năng lượng hoạt hóa Eₐ của phản ứng', 'Tăng nồng độ chất tham gia', 'Làm thay đổi biến thiên enthalpy ΔH'], ans: 1, exp: 'Chất xúc tác mở ra con đường phản ứng mới có năng lượng hoạt hóa Eₐ thấp hơn nên tỉ lệ va chạm hiệu quả tăng vọt.' }
        ]
      },
      'chem-electrochem': {
        simple: 'Pin Galvani khai thác sự "tranh giành electron" giữa 2 kim loại: kim loại mạnh hơn (E° nhỏ hơn) làm **Anode (−)** sẽ chịu nhường electron và bị mòn dần, đẩy electron chạy qua dây dẫn ngoài thắp sáng đèn LED sang **Cathode (+)** nơi ion kim loại nhận e bám dày lên!',
        suggest: '1. Nhấp trực tiếp vào **Cầu muối KNO₃** trên hình để tháo ra: đèn LED tắt phụt và Vôn kế về 0 V ngay lập tức vì mạch ion bị hở!\n2. Chọn cùng 1 kim loại ở 2 bên (VD **Cu–Cu**) nhưng chỉnh C_L = 0.05 M và C_R = 2.00 M để tạo **Pin nồng độ** theo phương trình Nernst!',
        formula: '• **Suất điện động chuẩn:** E°_pin = E°_Cathode(+) − E°_Anode(−).\n• **Phương trình Nernst:** E = E° − (RT / nF)·ln(Q).\n• **Năng lượng tự do Gibbs:** ΔG = −n·F·E_pin < 0.\n• **Mẹo nhớ:** "An – Âm – Oxi" (Anode là cực âm, bị oxi hóa, mòn dần).',
        chips: ['Tháo cầu muối thì chuyện gì xảy ra?', 'Vì sao thanh Anode bị mòn dần?', 'Làm sao tạo được Pin nồng độ?'],
        quizzes: [
          { q: 'Trong pin Galvani Zn – Cu (E°(Zn²⁺/Zn) = −0.76 V; E°(Cu²⁺/Cu) = +0.34 V), nhận định nào ĐÚNG?', opts: ['Electron chạy từ Cu sang Zn', 'Cực Zn tăng khối lượng', 'E°_pin = 1.10 V và Zn là Anode (−)', 'Không cần cầu muối pin vẫn sáng đèn'], ans: 2, exp: 'E°_pin = 0.34 − (−0.76) = 1.10 V; Zn có E° nhỏ hơn nên là Anode (−), bị oxi hóa (mòn) và đẩy electron sang Cu.' }
        ]
      },
      'chem-3d': {
        simple: 'Hình dạng 3D của phân tử tuân theo **thuyết VSEPR**: các cặp electron xung quanh nguyên tử trung tâm đều mang điện âm nên đẩy nhau ra xa hết mức có thể! Cặp e tự do chiếm chỗ rộng và đẩy mạnh hơn cặp e liên kết, nên ép góc H₂O xuống 104.5° và NH₃ xuống 107°.',
        suggest: '1. Ở chế độ **Phân tử 3D**, mở **H₂O** hoặc **XeF₄** và bật/tắt **Cặp e tự do** cùng 3 kiểu **Bóng & Thanh / Lấp đầy / Khung**.\n2. Chuyển sang **118 Nguyên tử & Ion**, chọn **Na (Z=11)** rồi bấm **−e⁻** để thấy lớp vỏ M biến mất hoàn toàn, ion **Na⁺** đạt cấu hình bền Octet của khí hiếm Neon!',
        formula: '• **Lai hóa & Góc chuẩn:** sp (180° – CO₂, C₂H₂); sp² (120° – BF₃, C₂H₄, C₆H₆); sp³ (109.5° – CH₄; 107° – NH₃; 104.5° – H₂O).\n• **Cấu hình ngoại lệ hay thi:** Cr (Z=24): [Ar]3d⁵4s¹; Cu (Z=29): [Ar]3d¹⁰4s¹.',
        chips: ['Tại sao góc nước H₂O là 104.5° chứ không phải 180°?', 'Tại sao Na⁺ và Cl⁻ rất bền?', 'Ngoại lệ cấu hình Cr và Cu là gì?'],
        quizzes: [
          { q: 'Phân tử nào sau đây có hình học không gian dạng VUÔNG PHẲNG (góc 90°) do có 2 cặp electron tự do nằm đối diện trên trục?', opts: ['CH₄', 'SF₆', 'XeF₄', 'BF₃'], ans: 2, exp: 'XeF₄ có 4 liên kết Xe−F và 2 cặp e tự do nằm ở 2 cực đối diện (trên/dưới) ép 4 nguyên tử F nằm đúng trên mặt phẳng vuông.' }
        ]
      },
      challenges: {
        simple: 'Chế độ Thử thách biến 10 bài thực hành cốt lõi (Parabol, Chuẩn độ, Cộng hưởng, Mạch Ôm, Khe Y-âng, Pin Galvani, Con lắc đơn, Khí lí tưởng, Định tuổi C-14, Quang điện) thành nhiệm vụ giải mã thực chiến — kéo thả trực tiếp trên Canvas để đạt trọn 30★!',
        suggest: '1. Ở **Nhiệm vụ 1 (Parabol)**, đặt góc α = 45° rồi tính nhanh v₀ = √(L·9.81) để đạt 3★ ngay phát đầu tiên!\n2. Ở **Nhiệm vụ 4 (Mạch Ôm)**, chỉ cần đọc 1 cặp (I, U_N) bất kỳ rồi bấm máy r = (12 − U_N)/I là ra chính xác 100%!',
        formula: 'Bấm nút **💡 Gợi ý công thức** ở phía trên sân khấu để xem ngay công thức giải nhanh cho từng nhiệm vụ từ 1 đến 10!',
        chips: ['Cách đạt 3 sao nhiệm vụ đang mở?', 'Công thức tính nhanh bài thử thách này?', 'Cần bao nhiêu sao để đạt danh hiệu cao nhất?'],
        quizzes: [
          { q: 'Ở Nhiệm vụ 4 (E = 12 V), khi chỉnh R = 4 Ω đo được U_N = 8 V và I = 2 A. Điện trở trong bí mật r của nguồn bằng bao nhiêu?', opts: ['1.0 Ω', '2.0 Ω', '3.0 Ω', '4.0 Ω'], ans: 1, exp: 'Từ U_N = E − I·r ⇒ r = (E − U_N)/I = (12 − 8)/2 = 2.0 Ω.' }
        ]
      },
      'youtube-lab': {
        simple: 'Kho Video kết nối thí nghiệm thực tế ngoài phòng lab với mô phỏng tương tác trên web: bạn xem hiện tượng thật trước, rồi bấm **"Mở mô phỏng tương ứng →"** để tự thay đổi thông số kiểm chứng!',
        suggest: '1. Dán bất kỳ link YouTube bài giảng/thí nghiệm nào vào ô phía trên để xem ngay trong giao diện V-Lab.\n2. Nếu muốn học offline, bấm **📁 Phát MP4 từ máy** để mở video thực hành lưu sẵn.',
        formula: 'Kết hợp 3 bước học hiệu quả: **Xem video thực tế → Chạy mô phỏng đổi biến số → Ghi bảng & kiểm chứng công thức**.',
        chips: ['Tóm tắt kiến thức video đang xem?', 'Mở thí nghiệm mô phỏng nào tương ứng?'],
        quizzes: [
          { q: 'Ưu điểm lớn nhất khi kết hợp xem video thí nghiệm thực tế với phòng thí nghiệm ảo mô phỏng là gì?', opts: ['Thay thế hoàn toàn sách giáo khoa', 'Vừa thấy hiện tượng thật, vừa tự do thay đổi thông số & đo lặp lại không giới hạn', 'Không cần học công thức', 'Chỉ dùng để giải trí'], ans: 1, exp: 'Video cho trực giác hiện tượng thực tế, còn mô phỏng cho phép chủ động kiểm soát biến số và khảo sát các điều kiện khó (chân không, Mặt Trăng, đồng vị phóng xạ).' }
        ]
      }
    };

    function getLiveContext() {
      const meta = TAB_META[activeTab] || { grade: 'V-Lab', title: activeTab, formula: '' };
      let details = meta.formula;
      try {
      switch (activeTab) {
        case 'freefall': details = `h = ${ff.h}m, g = ${ff.g} m/s², t = ${ff.t.toFixed(2)}s, s = ${ff.s.toFixed(2)}m, v = ${ff.v.toFixed(2)} m/s, cản khí: ${ff.drag ? 'Bật' : 'Tắt'}, Ống Newton: ${ff.newton ? 'Bật' : 'Tắt'}.`; break;
        case 'projectile': details = `v₀ = ${pj.v0} m/s, góc α = ${pj.ang}°, h₀ = ${pj.h0}m, g = ${pj.g} m/s², cản khí: ${pj.drag ? 'Bật' : 'Tắt'}.`; break;
        case 'collision': details = `m₁=${col.m1}kg (v₁=${col.v1.toFixed(1)}), m₂=${col.m2}kg (v₂=${col.v2.toFixed(1)}), e=${col.e}.`; break;
        case 'pendulum': details = `Con lắc đơn l=${pd.l}m, m=${pd.m}kg, g=${pd.g} m/s², α₀=${pd.a0}°, ma sát=${pd.damp}${pd.measuredT ? ', T_đo=' + pd.measuredT.toFixed(3) + 's' : ''}${pd.compare ? ', So sánh con lắc #2 (l₂=' + pd.l2 + 'm, α₀₂=' + pd.a02 + '°)' : ''}.`; break;
        case 'young': details = `Khe Y-âng chế độ ${yg.mode}, λ₁=${yg.lam}nm${yg.mode === 'dual' ? ', λ₂=' + yg.lam2 + 'nm' : ''}, a=${yg.a}mm, D=${yg.D}m, n=${yg.n.toFixed(2)}, đầu dò M tại x=${yg.probeX.toFixed(2)}mm.`; break;
        case 'ohm': details = `Mạch ${ohm.mode} (Khóa K ${ohm.switchClosed ? 'đóng' : 'mở'}${ohm.shortCircuit ? ', ĐOẢN MẠCH' : ''}), E=${ohm.E}V, r=${ohm.r}Ω, R_N=${ohm.Rn.toFixed(2)}Ω, I=${ohm.I.toFixed(2)}A, U_N=${ohm.Un.toFixed(2)}V, P=${ohm.P.toFixed(1)}W, H=${ohm.H.toFixed(1)}%.`; break;
        case 'gas': details = `Khí ${gas.species} (${gas.process}), p=${gas.p.toFixed(2)}atm, V=${gas.V.toFixed(2)}L, T=${Math.round(gas.T)}K, n=${gas.mol.toFixed(2)}mol.`; break;
        case 'faraday': details = `Cảm ứng Faraday (${far.mode === 'rotate' ? 'Máy phát AC' : 'Tịnh tiến'}), N=${far.N} vòng, B₀=${far.B0}T, ω=${far.spd}rad/s, R=${far.R}Ω, Φ=${far.phi.toFixed(2)}mWb, e_c=${far.emf.toFixed(2)}V, |e_c|_max=${far.peakEmf.toFixed(2)}V.`; break;
        case 'decay': details = `Phóng xạ ${dec.iso} (tia ${DEC_ISOTOPES[dec.iso].ray}, tấm chắn ${DEC_SHIELDS[dec.shield].label}), T=${dec.T}s, N₀=${dec.N0}, N(t)=${dec.atoms.filter(a=>a.alive).length}, t=${dec.t.toFixed(1)}s (${(dec.t/dec.T).toFixed(2)}T).`; break;
        case 'resonance': details = `Cộng hưởng (${res.mode === 'forced' ? 'Cưỡng bức' : 'Tắt dần tự do'}), ω₀=${res.w0}rad/s, ω=${res.w.toFixed(2)}rad/s, b=${res.b.toFixed(2)}, F₀=${res.F0}N, A_∞=${resSteadyAmp(res.w,res.w0,res.b,res.F0).toFixed(2)}m, φ=${resPhaseDeg(res.w,res.w0,res.b).toFixed(1)}°.`; break;
        case 'photoelectric': details = `Hiệu ứng Quang điện Catốt ${pe.metal} (A=${pe.A}eV), λ=${pe.lam}nm (f=${pe.f14.toFixed(2)}×10¹⁴Hz), ε=${pe.E.toFixed(2)}eV, K_max=${pe.K.toFixed(2)}eV, U_h=${pe.Uh.toFixed(2)}V, U_AK=${pe.U.toFixed(2)}V, I=${pe.I.toFixed(2)}mA.`; break;
        case 'michelson': details = `Giao thoa kế Michelson (${mc.mode === 'mirror' ? 'Dịch gương M₂' : 'Buồng khí ' + MC_GASES[mc.gasKey].name}), λ=${mc.lam}nm, ΔL=${mcCurrentOPD().toFixed(2)}µm, ΔN=${(mcCurrentOPD()/(mc.lam*1e-3)).toFixed(2)} vân.`; break;
        case 'lorentz': details = `Khối phổ kế (${lor.mode === 'single' ? LOR_P[lor.key].lbl : LOR_MIXTURES[lor.mixKey].label}), U=${lor.U}kV, B=${lor.B}T (${lor.bDir > 0 ? '⊗' : '⊙'}), R=${(lor.R*100).toFixed(2)}cm.`; break;
        case 'aivision': details = `AI Vision: ${AI_DEMOS[aiV.mode].name}, kết quả ${AI_DEMOS[aiV.mode].result}, sai số ${AI_DEMOS[aiV.mode].err}.`; break;
        case 'curriculum': {
          const b = PHYS_DB[currState.idx];
          details = `Vật lí ${b.grade} – ${b.title} (${b.formulas.map(f => f.eq).join(', ')}).`;
          break;
        }
        case 'chem-curriculum': {
          const it = CHEM_DB[chemState.idx];
          details = `Hóa ${it.grade} – ${it.title}: ${it.summary} Công thức chính: ${it.formulas.map(f => f.eq).join('; ')}.`;
          break;
        }
        case 'chem-titration': details = `Chuẩn độ ${CT_ACIDS[ct.acid].name} (${ct.mystery ? 'Mẫu ẩn' : ct.Ca.toFixed(2) + 'M'}) bằng NaOH ${ct.Cb.toFixed(2)}M, chỉ thị ${CT_INDS[ct.ind].name}, đã nhỏ ${ct.Vb.toFixed(2)}mL, pH=${ctCalcPH(ct.Vb).toFixed(2)}.`; break;
        case 'chem-kinetics': details = `Tốc độ phản ứng (${ck.mode === 'homo' ? 'Đồng thể P=' + ck.P + 'atm' : 'Dị thể ' + CK_SURF_LABELS[ck.surface]}), T=${ck.T}K, E_a=${ckEaKj()}kJ/mol (${ck.cat ? 'Có XT' : 'Không XT'}), tạo ${ck.prod}/${ck.C} sản phẩm (${((ck.prod/ck.C)*100).toFixed(0)}%), va chạm hiệu quả ${ck.effColl}/${ck.totalColl}.`; break;
        case 'chem-electrochem': { const st = ceCellState(); details = `Pin điện hóa Galvani (${st.an.sym}|${st.an.ion} ${st.cAn.toFixed(2)}M || ${st.ca.ion} ${st.cCa.toFixed(2)}M|${st.ca.sym}), T=${ce.T}K, E°=${st.E0cell.toFixed(2)}V, E_Nernst=${st.Ecell.toFixed(2)}V, Cầu muối: ${ce.bridge ? 'Lắp' : 'Tháo'}.`; } break;
        case 'chem-3d': {
          if (mol3d.mode === 'atom') {
            const a = ATOM3D_DATA[mol3d.atomKey];
            const shells = mol3dCalcShellsForE(a.shells, a.Z, mol3d.charge);
            const qTxt = mol3d.charge === 0 ? 'trung hòa' : `điện tích ${mol3d.charge > 0 ? '+' : ''}${mol3d.charge}`;
            details = `Nguyên tử 3D ${a.sym} (${a.name}, Z=${a.Z}, ${qTxt}, lớp e: ${shells.join('/') || '0'}, cấu hình gốc ${a.config}).`;
          } else {
            const m = MOL3D_DATA[mol3d.key];
            details = `Phân tử 3D ${m.formula} (${m.geom}, M=${m.M}, lai hóa ${m.hyb}, ${m.polar}).`;
          }
          break;
        }
        case 'challenges': {
          const tot = Object.values(chState.stars).reduce((a, b) => a + b, 0);
          details = `Chế độ Thử thách Thực hành PRO MAX – Nhiệm vụ ${chState.mission}/10 (${CH_MISSION_NAMES[chState.mission] || ''}), thành tích ${tot}/30 sao (${chState.xp} XP, chuỗi thắng ${chState.streak}).`;
          break;
        }
        case 'youtube-lab': {
          const v = ytState.current;
          details = v ? `Đang xem video YouTube "${v.title}" (${v.grade} • Kênh: ${v.channel}).` : 'Kho Video Thí nghiệm YouTube.';
          break;
        }
      }
      } catch (_) {}
      return { meta, details };
    }

    // Bộ phân tích định lượng thời gian thực cho cả 22 phân hệ (tính toán từ số liệu live)
    function aiAnalyzeLive() {
      const { meta, details } = getLiveContext();
      switch (activeTab) {
        case 'freefall': {
          const tTheo = Math.sqrt(2 * ff.h / ff.g), vTheo = ff.g * tTheo;
          const note = ff.drag
            ? 'Bạn đang **bật sức cản khí** nên gia tốc thực tế giảm dần và vật chạm đất chậm hơn lý thuyết.'
            : 'Bạn đang **tắt cản khí (chân không)** nên vật rơi nhanh dần đều hoàn hảo với gia tốc không đổi a = g.';
          return `**📊 Phân tích số liệu Rơi tự do:**\n• **Trạng thái hiện tại:** ${details}\n• **Tính toán lý thuyết:** Từ độ cao h = ${ff.h} m với g = ${ff.g.toFixed(2)} m/s², thời gian rơi chuẩn là **t = √(2h/g) = ${tTheo.toFixed(2)} s** và tốc độ chạm đất đạt **v = ${vTheo.toFixed(2)} m/s**.\n• **Nhận xét:** ${note}`;
        }
        case 'projectile': {
          const rad = pj.ang * Math.PI / 180;
          const vx = pj.v0 * Math.cos(rad), vy = pj.v0 * Math.sin(rad);
          const T = (vy + Math.sqrt(vy * vy + 2 * pj.g * pj.h0)) / pj.g;
          const H = pj.h0 + (vy * vy) / (2 * pj.g), L = vx * T;
          return `**📊 Phân tích Ném xiên / Ném ngang:**\n• **Thành phần vận tốc đầu:** v_x = **${vx.toFixed(2)} m/s** (không đổi), v_y0 = **${vy.toFixed(2)} m/s**.\n• **Dự đoán quỹ đạo (không cản khí):** Thời gian bay **T = ${T.toFixed(2)} s**, độ cao cực đại **H = ${H.toFixed(1)} m**, tầm bay xa **L = ${L.toFixed(1)} m**.\n• **Nhận xét:** ${pj.ang === 45 && pj.h0 === 0 ? 'Góc 45° đang cho **tầm bay xa cực đại** ở mặt đất!' : pj.ang === 0 ? 'Đây là chuyển động **ném ngang**: thời gian rơi chỉ phụ thuộc độ cao h₀.' : 'Thử so sánh góc phụ ' + (90 - pj.ang) + '° (khi h₀ = 0) để thấy cùng tầm xa L!'}`;
        }
        case 'collision': {
          const P = col.m1 * col.v1 + col.m2 * col.v2;
          const KE = 0.5 * col.m1 * col.v1 * col.v1 + 0.5 * col.m2 * col.v2 * col.v2;
          const vG = P / (col.m1 + col.m2);
          return `**📊 Phân tích Va chạm 1D:**\n• **Tổng động lượng hệ:** P = **${P.toFixed(2)} kg·m/s** (vận tốc tâm khối v_G = **${vG.toFixed(2)} m/s**, luôn bảo toàn).\n• **Tổng động năng hiện tại:** W_đ = **${KE.toFixed(1)} J** (hệ số đàn hồi e = ${col.e.toFixed(2)}).\n• **Bản chất:** ${col.e >= 0.99 ? 'Va chạm **đàn hồi hoàn toàn**: cả động lượng và động năng đều bảo toàn 100%.' : col.e <= 0.01 ? 'Va chạm **mềm hoàn toàn**: 2 vật dính làm một và đi chung với vận tốc v_G = ' + vG.toFixed(2) + ' m/s.' : 'Va chạm không đàn hồi một phần: một phần động năng chuyển thành nhiệt.'}`;
        }
        case 'pendulum': {
          const T0 = 2 * Math.PI * Math.sqrt(pd.l / pd.g);
          const w0 = Math.sqrt(pd.g / pd.l);
          return `**📊 Phân tích Con lắc đơn:**\n• **Chu kì góc nhỏ lý thuyết:** T₀ = 2π√(l/g) = **${T0.toFixed(3)} s** (ω₀ = ${w0.toFixed(2)} rad/s).\n• **Góc lệch α₀ = ${pd.a0}°:** ${pd.a0 <= 12 ? 'Thỏa mãn tốt điều kiện **góc nhỏ (sinα ≈ α)** ⇒ dao động điều hòa chuẩn xác!' : 'Góc lệch khá lớn (> 12°), chu kì thực tế sẽ **dài hơn T₀** một chút (phi tuyến).'}\n• **Cổng quang & Ma sát:** ${pd.measuredT ? `Cổng quang đo được T = **${pd.measuredT.toFixed(3)} s** ⇒ g_đo ≈ **${(4 * Math.PI * Math.PI * pd.l / (pd.measuredT * pd.measuredT)).toFixed(2)} m/s²**.` : 'Hãy bật Cổng quang để tự động đo chu kì T và tính lại g.'}`;
        }
        case 'young': {
          const iMm = ((yg.lam / yg.n) * 1e-3 * yg.D) / yg.a;
          const kVal = yg.probeX / iMm;
          return `**📊 Phân tích Giao thoa khe Y-âng:**\n• **Khoảng vân hiện tại:** i′ = λD/(na) = **${iMm.toFixed(3)} mm** (trong môi trường n = ${yg.n.toFixed(2)}).\n• **Tại đầu dò M (x = ${yg.probeX.toFixed(2)} mm):** Bậc vân k = x/i′ = **${kVal.toFixed(2)}** ⇒ ${Math.abs(kVal - Math.round(kVal)) < 0.12 ? 'Đang nằm ngay **Vân sáng bậc ' + Math.abs(Math.round(kVal)) + '** (cực đại giao thoa)!' : Math.abs(Math.abs(kVal) - Math.floor(Math.abs(kVal)) - 0.5) < 0.12 ? 'Đang nằm ngay **Vân tối** (2 sóng ngược pha triệt tiêu nhau)!' : 'Nằm ở vùng cường độ sáng trung gian.'}`;
        }
        case 'ohm': {
          const Pmax = ohm.r > 0 ? (ohm.E * ohm.E) / (4 * ohm.r) : Infinity;
          let diag = `Mạch kín ổn định với hiệu suất **H = ${ohm.H.toFixed(1)}%**.`;
          if (!ohm.switchClosed) diag = 'Khóa K đang **MỞ** ⇒ dòng I = 0, sụt áp trong = 0 nên Vôn kế chỉ đúng suất điện động **U_N = E = ' + ohm.E.toFixed(1) + ' V**.';
          else if (ohm.shortCircuit) diag = '⚠ **ĐANG ĐOẢN MẠCH!** R_N = 0 nên dòng tăng vọt I = E/r = **' + ohm.I.toFixed(2) + ' A**, toàn bộ năng lượng tỏa nhiệt trong nguồn!';
          else if (ohm.r > 0 && Math.abs(ohm.Rn - ohm.r) / ohm.r < 0.08) diag = `★ Đang đạt điều kiện **Công suất cực đại (R_N ≈ r)**: P ≈ P_max = **${Pmax.toFixed(1)} W**, hiệu suất H ≈ 50%!`;
          return `**📊 Phân tích Mạch điện kín:**\n• **Số liệu:** E = ${ohm.E}V, r = ${ohm.r}Ω, R_N = ${ohm.Rn.toFixed(2)}Ω ⇒ I = **${ohm.I.toFixed(2)} A**, U_N = **${ohm.Un.toFixed(2)} V**, P = **${ohm.P.toFixed(1)} W**.\n• **Chẩn đoán:** ${diag}`;
        }
        case 'gas': {
          const pV = gas.p * gas.V;
          return `**📊 Phân tích Trạng thái Khí lí tưởng (${gas.species}):**\n• **Thông số:** p = **${gas.p.toFixed(2)} atm**, V = **${gas.V.toFixed(2)} L**, T = **${Math.round(gas.T)} K** (${Math.round(gas.T - 273)}°C), n = ${gas.mol.toFixed(2)} mol.\n• **Kiểm chứng Clapeyron:** p·V = **${pV.toFixed(2)} L·atm**, tỉ số pV/T = **${(pV / gas.T).toFixed(4)}** (= nR không đổi).\n• **Quá trình đang chọn:** **${gas.process}** — hãy ghi nhiều điểm vào bảng để kiểm chứng định luật Boyle / Charles!`;
        }
        case 'faraday':
          return `**📊 Phân tích Cảm ứng Faraday – Lenz:**\n• **Thông số:** ${details}\n• **Chẩn đoán:** ${Math.abs(far.emf) < 0.08 ? 'Hiện tại tốc độ biến thiên từ thông ΔΦ/Δt ≈ 0 nên **chưa sinh ra dòng cảm ứng**.' : `Từ thông đang biến thiên tạo suất điện động **e_c = ${far.emf.toFixed(2)} V**, dòng I_c = **${far.I.toFixed(2)} A** (công suất đèn ${far.P.toFixed(2)} W).`}\n• **Quy luật:** Tăng số vòng dây N, từ trường B₀ hoặc tốc độ ω đều làm |e_c|_max tăng tỉ lệ thuận!`;
        case 'decay': {
          const alive = dec.atoms.filter(a => a.alive).length;
          const pct = (alive / dec.N0) * 100;
          const theoPct = Math.pow(2, -dec.t / dec.T) * 100;
          return `**📊 Phân tích Phóng xạ (${dec.iso}):**\n• **Tiến trình:** Tại t = ${dec.t.toFixed(2)} s (**${(dec.t / dec.T).toFixed(2)} chu kì T**), còn lại **${alive}/${dec.N0} hạt nhân mẹ (${pct.toFixed(1)}%)** — sát với lý thuyết **${theoPct.toFixed(1)}%**.\n• **Tấm chắn (${DEC_SHIELDS[dec.shield].label}) với tia ${DEC_ISOTOPES[dec.iso].ray}:** Tỉ lệ xuyên qua = **${Math.round(DEC_SHIELDS[dec.shield].pass[DEC_ISOTOPES[dec.iso].rayType] * 100)}%** (${dec.gmRate} xung/s).`;
        }
        case 'resonance': {
          const A = resSteadyAmp(res.w, res.w0, res.b, res.F0);
          const phi = resPhaseDeg(res.w, res.w0, res.b);
          const zeta = res.b / (2 * res.m * res.w0);
          return `**📊 Phân tích Cộng hưởng & Tắt dần:**\n• **Chế độ:** ${res.mode === 'forced' ? `Cưỡng bức (ω/ω₀ = **${(res.w / res.w0).toFixed(2)}**), biên độ ổn định **A_∞ = ${A.toFixed(2)} m**, độ trễ pha **φ = ${phi.toFixed(1)}°**.` : `Tắt dần tự do với hệ số tắt dần tương đối **ζ = ${zeta.toFixed(2)}** (${zeta < 0.98 ? 'tắt dần chậm' : zeta <= 1.04 ? 'tới hạn' : 'quá cản'}).`}\n• **Nhận xét:** ${res.mode === 'forced' && Math.abs(res.w - res.w0) / res.w0 < 0.08 ? '★ Hệ đang ở ngay vùng **CỘNG HƯỞNG**: biên độ vọt cao và năng lượng truyền vào hệ cực đại!' : 'Thử chỉnh ω tiến về ' + res.w0.toFixed(1) + ' rad/s để quan sát đỉnh cộng hưởng!'}`;
        }
        case 'photoelectric': {
          const lam0 = PE_HC_EV_NM / pe.A;
          return `**📊 Phân tích Hiệu ứng Quang điện (Catốt ${pe.metal}):**\n• **Năng lượng Photon:** ε = hc/λ = **${pe.E.toFixed(2)} eV** so với công thoát **A = ${pe.A.toFixed(2)} eV** (giới hạn λ₀ = ${Math.round(lam0)} nm).\n• **Trạng thái:** ${pe.K <= 0 ? '❌ Chưa xảy ra quang điện vì **ε < A (λ > λ₀)**. Hãy giảm bước sóng λ xuống dưới ' + Math.round(lam0) + ' nm!' : pe.U <= -pe.Uh ? `🛑 Quang electron bị **hãm hoàn toàn** vì U_AK = ${pe.U.toFixed(2)} V ≤ −U_h (−${pe.Uh.toFixed(2)} V).` : `✅ Có quang điện: **K_max = ${pe.K.toFixed(2)} eV**, điện áp hãm **U_h = ${pe.Uh.toFixed(2)} V**, dòng I = **${pe.I.toFixed(2)} mA**.`}`;
        }
        case 'michelson': {
          const opd = mcCurrentOPD(), dN = opd / (mc.lam * 1e-3);
          return `**📊 Phân tích Giao thoa kế Michelson:**\n• **Hiệu quang trình:** ΔL = **${opd.toFixed(2)} µm** tương ứng **ΔN = ${dN.toFixed(2)} vân** (Laser λ = ${mc.lam} nm).\n• **Cường độ tâm màn:** I/I₀ = **${Math.round(Math.pow(Math.cos(Math.PI * dN), 2) * 100)}%**.\n• **Kiểm chứng:** Dịch gương thêm đúng **λ/2 = ${(mc.lam / 2000).toFixed(4)} µm** sẽ làm tâm màn đổi trọn 1 chu kì sáng–tối–sáng!`;
        }
        case 'lorentz':
          return `**📊 Phân tích Khối phổ kế & Lực Lorentz:**\n• **Thông số:** ${details}\n• **Quy tắc hướng lệch:** Với từ trường **${lor.bDir > 0 ? '⊗ (vào trong)' : '⊙ (ra ngoài)'}**, ion dương lệch ${lor.bDir > 0 ? 'lên trên' : 'xuống dưới'}, còn electron e⁻ lệch ngược lại.\n• **Tách đồng vị:** Bán kính R tỉ lệ với **√(m/|q|)** — tăng U mở rộng vòng cung, tăng B bẻ cong quỹ đạo chặt hơn.`;
        case 'chem-titration': {
          const ph = ctCalcPH(ct.Vb), veq = ctVeq(), a = CT_ACIDS[ct.acid];
          const pos = ct.mystery ? 'Đang bật **Mẫu ẩn Cₐ**: quan sát màu chỉ thị để tự tìm V_tđ!' : (Math.abs(ct.Vb - veq) <= 0.2 ? '★ Đang ở đúng **Điểm tương đương**!' : ct.Vb < veq ? `Còn cách điểm tương đương **${(veq - ct.Vb).toFixed(2)} mL** NaOH.` : `Đã vượt qua điểm tương đương **${(ct.Vb - veq).toFixed(2)} mL** (dư base NaOH).`);
          return `**📊 Phân tích Chuẩn độ (${a.name} + NaOH):**\n• **Hiện tại:** V_NaOH = **${ct.Vb.toFixed(2)} mL** ⇒ **pH = ${ph.toFixed(2)}** (${ctIndicatorVisual(ph).name} với ${CT_INDS[ct.ind].name}).\n• **Nhận xét:** ${pos}`;
        }
        case 'chem-kinetics': {
          const eff = ck.totalColl > 0 ? (ck.effColl / ck.totalColl) * 100 : 0;
          return `**📊 Phân tích Tốc độ phản ứng:**\n• **Điều kiện:** ${ck.mode === 'homo' ? `Đồng thể (P = ${ck.P} atm)` : `Dị thể (${CK_SURF_LABELS[ck.surface]})`}, T = **${ck.T} K**, rào **Eₐ = ${ckEaKj()} kJ/mol** (${ck.cat ? 'có xúc tác' : 'chưa xúc tác'}).\n• **Kết quả đo:** Đã tạo **${ck.prod}/${ck.C}** sản phẩm C (**${((ck.prod / ck.C) * 100).toFixed(1)}%**), tỉ lệ va chạm hiệu quả = **${eff.toFixed(1)}%** (${ck.t50 ? 't₅₀% = ' + ck.t50.toFixed(1) + ' s' : 'chưa đạt 50%'}).`;
        }
        case 'chem-electrochem': {
          const st = ceCellState();
          return `**📊 Phân tích Pin Galvani (${st.an.sym} – ${st.ca.sym}):**\n• **Cực âm Anode (−):** ${st.an.sym} (${st.an.E0.toFixed(2)} V, bị oxi hóa, mòn dần) → electron chạy sang **Cathode (+):** ${st.ca.sym} (${st.ca.E0 >= 0 ? '+' : ''}${st.ca.E0.toFixed(2)} V, nhận e bám dày).\n• **Suất điện động:** E° = **${st.E0cell.toFixed(2)} V**, theo Nernst tại T = ${ce.T} K đạt **E = ${st.Ecell.toFixed(3)} V** (ΔG = ${st.dGkj.toFixed(1)} kJ/mol).\n• **Mạch điện:** ${!ce.bridge ? '⚠ Cầu muối đang bị tháo nên pin không phát điện!' : !ce.closed ? 'Mạch ngoài đang ngắt.' : 'Mạch kín, đèn LED đang hoạt động!'}`;
        }
        case 'chem-3d': {
          if (mol3d.mode === 'atom') {
            const a = ATOM3D_DATA[mol3d.atomKey];
            const sh = mol3dCalcShellsForE(a.shells, a.Z, mol3d.charge);
            const outer = sh.length ? sh[sh.length - 1] : 0;
            return `**📊 Phân tích Nguyên tử 3D (${a.sym} – ${a.name}):**\n• **Cấu trúc:** Z = **${a.Z}** (${a.group}), điện tích hiện tại **${mol3d.charge > 0 ? '+' + mol3d.charge : mol3d.charge}**, phân bố lớp e: **${sh.join(' / ') || '0'}**.\n• **Độ bền Octet:** Lớp ngoài cùng có **${outer} electron** ${(outer === 8 || (sh.length === 1 && outer === 2)) ? '→ Đạt cấu hình khí hiếm **bền vững**!' : outer <= 3 ? '→ Dễ **nhường ' + outer + 'e** tạo cation dương.' : '→ Dễ **nhận ' + (8 - outer) + 'e** tạo anion âm hoặc góp chung tạo liên kết CHT.'}`;
          }
          const m = MOL3D_DATA[mol3d.key];
          return `**📊 Phân tích Phân tử 3D (${m.formula}):**\n• **Hình học VSEPR:** **${m.geom}** • Lai hóa **${m.hyb}** • Tính phân cực: **${m.polar}** (M = ${m.M}).\n• **Đặc trưng:** ${m.info.replace(/<[^>]+>/g, '')}`;
        }
        case 'challenges': {
          const tot = Object.values(chState.stars).reduce((a, b) => a + b, 0);
          return `**📊 Phân tích Thử thách Thực hành (Nhiệm vụ ${chState.mission}/10):**\n• **Thành tích:** **${tot}/30 ★** • **${chState.xp} XP** • Chuỗi thắng: **${chState.streak}**.\n• **Chiến thuật nhiệm vụ hiện tại:** ${CH_HINTS[chState.mission].replace(/<[^>]+>/g, '')}`;
        }
        case 'curriculum': {
          const b = PHYS_DB[currState.idx];
          return `**📊 Tóm tắt nhanh – ${b.title} (Vật lí ${b.grade}):**\n• **Cốt lõi:** ${b.summary}\n• **Công thức chính:** ${b.formulas.map(f => f.eq).join(' • ')}\n• **Mẹo tránh sai:** ${b.p4[0].replace(/<[^>]+>/g, '')}`;
        }
        case 'chem-curriculum': {
          const it = CHEM_DB[chemState.idx];
          return `**📊 Tóm tắt nhanh – ${it.title} (Hóa ${it.grade}):**\n• **Cốt lõi:** ${it.summary}\n• **Phương trình / Công thức:** ${it.formulas.map(f => f.eq).join(' • ')}\n• **Lưu ý quan trọng:** ${it.p4[0].replace(/<[^>]+>/g, '')}`;
        }
        default:
          return `**📊 Phân tích (${meta.title}):**\n• **Thông số hiện tại:** ${details}\n• **Công thức nền tảng:** **${meta.formula}**.`;
      }
    }

    function aiWrapByStyle(text) {
      if (aiTutorState.style === 'exam') {
        return text + '\n\n📌 **Góc Ôn thi THPT:** Khi làm trắc nghiệm dạng này, hãy kiểm tra kĩ **đơn vị chuẩn SI** (m, s, kg, K, mol, Ω) và xét xem đề hỏi đại lượng **còn lại** hay **biến thiên** nhé!';
      }
      if (aiTutorState.style === 'socratic') {
        return text + '\n\n🤔 **Câu hỏi gợi mở cho bạn:** Nếu bây giờ bạn **tăng gấp đôi** thông số chính trên thanh trượt, bạn dự đoán kết quả đo sẽ tăng gấp đôi, tăng 4 lần hay giảm một nửa? Hãy thử kéo thanh trượt kiểm chứng ngay nhé!';
      }
      return text;
    }

    // Bộ trả lời Offline thông minh theo chế độ & từ khóa câu hỏi tự do
    function aiSmartAnswerOffline(userPrompt, mode = 'custom') {
      const kb = AI_KNOWLEDGE[activeTab] || AI_KNOWLEDGE.freefall;
      const { meta, details } = getLiveContext();

      if (mode === 'analyze') return aiWrapByStyle(aiAnalyzeLive());
      if (mode === 'simple')  return aiWrapByStyle(`**💡 Giải thích cực dễ hiểu (${meta.title}):**\n${kb.simple}`);
      if (mode === 'suggest') return aiWrapByStyle(`**🧪 Gợi ý thử nghiệm nên làm ngay:**\n${kb.suggest}`);
      if (mode === 'formula') return aiWrapByStyle(`**📝 Công thức & Lỗi sai cần tránh (${meta.title}):**\n${kb.formula}`);

      // Xử lý câu hỏi tự do theo từ khóa tiếng Việt không dấu kết hợp ngữ cảnh live
      const q = navNormalizeVN(userPrompt || '');
      if (q.includes('cong thuc') || q.includes('tinh') || q.includes('don vi') || q.includes('bay') || q.includes('loi sai')) {
        return aiWrapByStyle(`**📝 Công thức & Lưu ý (${meta.title}):**\n${kb.formula}\n• **Dữ liệu hiện tại của bạn:** ${details}`);
      }
      if (q.includes('thu nghiem') || q.includes('keo') || q.includes('goi y') || q.includes('3 sao') || q.includes('dat')) {
        return aiWrapByStyle(`**🧪 Gợi ý thao tác (${meta.title}):**\n${kb.suggest}`);
      }
      if (q.includes('sai so') || q.includes('thuc te') || q.includes('lech') || q.includes('r2') || q.includes('video')) {
        return aiWrapByStyle(`**🔍 Phân tích Sai số thực nghiệm (${meta.title}):**\n• Sai số giữa đường đo và lý thuyết thường đến từ **lực cản không khí/ma sát**, **độ phân giải dụng cụ đo** (panme, đồng hồ bấm giây, số khung hình FPS) hoặc **sai số thị sai** góc nhìn.\n• **Cách khắc phục:** Đo lặp lại 3–5 lần lấy giá trị trung bình, giữ nguyên các biến phụ khi khảo sát 1 biến chính.\n• **Thông số hiện tại:** ${details}`);
      }
      if (q.includes('tai sao') || q.includes('vi sao') || q.includes('ban chat') || q.includes('la gi') || q.includes('y nghia')) {
        return aiWrapByStyle(`**💡 Giải đáp bản chất (${meta.title}):**\n${kb.simple}\n\n• **Đang hiển thị trên máy:** ${details}\n• **Liên hệ công thức:** **${meta.formula}**`);
      }
      return aiWrapByStyle(aiAnalyzeLive() + `\n\n💡 **Bản chất dễ nhớ:** ${kb.simple}`);
    }

    function updateAITutorEngineBadge() {
      const badge = document.getElementById('ai-tutor-engine-badge');
      const st = document.getElementById('ai-key-status');
      const hasKey = !!aiTutorState.apiKey;
      if (badge) {
        badge.textContent = hasKey ? 'GEMINI LIVE' : 'PRO OFFLINE';
        badge.className = hasKey
          ? 'px-1.5 py-0.5 text-[9px] rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono'
          : 'px-1.5 py-0.5 text-[9px] rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-mono';
      }
      if (st) {
        st.textContent = hasKey ? '✓ Đã kết nối Gemini API Key' : 'Đang dùng Smart Offline PRO';
        st.className = hasKey ? 'font-mono text-[10px] text-emerald-400 font-bold' : 'font-mono text-[10px] text-amber-400';
      }
    }

    function toggleAITutorSettings() {
      const p = document.getElementById('ai-tutor-settings');
      if (!p) return;
      p.classList.toggle('hidden');
      const inp = document.getElementById('ai-tutor-apikey');
      if (inp && aiTutorState.apiKey) inp.value = aiTutorState.apiKey;
      updateAITutorEngineBadge();
    }

    function saveAITutorApiKey() {
      const inp = document.getElementById('ai-tutor-apikey');
      const key = (inp?.value || '').trim();
      if (!key) { showToast('Hãy dán Gemini API Key trước khi lưu!', 'info'); return; }
      aiTutorState.apiKey = key;
      try { localStorage.setItem('vlab2026_gemini_key', key); } catch (e) {}
      updateAITutorEngineBadge();
      showToast('Đã lưu Gemini API Key cục bộ! Trợ lý AI chuyển sang chế độ GEMINI LIVE.', 'success');
    }

    function clearAITutorApiKey() {
      aiTutorState.apiKey = '';
      const inp = document.getElementById('ai-tutor-apikey'); if (inp) inp.value = '';
      try { localStorage.removeItem('vlab2026_gemini_key'); } catch (e) {}
      updateAITutorEngineBadge();
      showToast('Đã xóa API Key. Đang chạy Smart Offline Engine PRO.', 'info');
    }

    function setAITutorStyle(st) {
      aiTutorState.style = st;
      ['basic', 'exam', 'socratic'].forEach(k => {
        const b = document.getElementById('ai-st-' + k);
        if (!b) return;
        b.className = k === st
          ? 'ai-st-btn px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 font-bold'
          : 'ai-st-btn px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700 font-medium';
      });
    }

    function toggleAITutorAutoTTS() {
      aiTutorState.autoTTS = !aiTutorState.autoTTS;
      const b = document.getElementById('ai-tutor-tts-btn');
      if (b) b.textContent = aiTutorState.autoTTS ? '🔊' : '🔇';
      if (!aiTutorState.autoTTS && window.speechSynthesis) window.speechSynthesis.cancel();
      showToast(aiTutorState.autoTTS ? 'Đã bật tự động đọc giọng nói tiếng Việt!' : 'Đã tắt tự động đọc giọng nói.', 'info');
    }

    function speakAIText(plainText) {
      if (!('speechSynthesis' in window)) { showToast('Trình duyệt không hỗ trợ đọc giọng nói TTS.', 'error'); return; }
      window.speechSynthesis.cancel();
      const clean = String(plainText || '').replace(/[*#•`_]/g, '').replace(/\s+/g, ' ').trim();
      const u = new SpeechSynthesisUtterance(clean);
      u.lang = 'vi-VN'; u.rate = 1.05;
      window.speechSynthesis.speak(u);
    }

    function copyAIText(plainText) {
      navigator.clipboard?.writeText(plainText).then(() => {
        showToast('Đã sao chép câu trả lời vào bộ nhớ tạm!', 'success');
      }).catch(() => showToast('Không thể sao chép tự động.', 'info'));
    }

    function startAITutorVoiceInput() {
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SR) { showToast('Trình duyệt chưa hỗ trợ nhập giọng nói (hãy dùng Chrome/Edge)!', 'error'); return; }
      const btn = document.getElementById('ai-tutor-mic-btn');
      const rec = new SR();
      rec.lang = 'vi-VN'; rec.interimResults = false; rec.maxAlternatives = 1;
      if (btn) btn.textContent = '🔴';
      rec.onresult = e => {
        const text = e.results?.[0]?.[0]?.transcript || '';
        const inp = document.getElementById('ai-tutor-input');
        if (inp && text) { inp.value = text; askAITutor('custom', text); }
      };
      rec.onerror = () => showToast('Không nghe rõ giọng nói, hãy thử lại nhé!', 'info');
      rec.onend = () => { if (btn) btn.textContent = '🎙️'; };
      rec.start();
    }

    function exportAITutorChat() {
      if (!aiTutorHistory.length) { showToast('Chưa có hội thoại nào để xuất!', 'info'); return; }
      const { meta } = getLiveContext();
      let txt = `V-LAB 2026 – LỊCH SỬ HỘI THOẠI TRỢ LÝ AI\nPhân hệ: ${meta.title}\n========================================\n\n`;
      aiTutorHistory.forEach(m => {
        txt += `[${m.role === 'user' ? 'HỌC SINH' : 'TRỢ LÝ AI'}]\n${m.text}\n\n`;
      });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([txt], { type: 'text/plain;charset=utf-8;' }));
      a.download = `VLab_AITutor_${activeTab}.txt`;
      a.click();
      showToast('Đã xuất lịch sử hội thoại AI (.txt)!', 'success');
    }

    function renderAITutorChips() {
      const box = document.getElementById('ai-tutor-chips');
      if (!box) return;
      const kb = AI_KNOWLEDGE[activeTab] || AI_KNOWLEDGE.freefall;
      const chips = kb.chips || [];
      box.innerHTML = chips.map(q => {
        const safe = q.replace(/'/g, "\\'");
        return `<button type="button" onclick="askAITutor('custom','${safe}')" class="px-2 py-0.5 rounded-full bg-slate-800 hover:bg-cyan-500/15 border border-slate-700 text-slate-300 transition text-left">💬 ${escapeHTML(q)}</button>`;
      }).join('');
    }

    function updateAITutorContextUI() {
      const { meta, details } = getLiveContext();
      const nEl = document.getElementById('ai-tutor-exp-name');
      const sEl = document.getElementById('ai-tutor-snapshot');
      if (nEl) nEl.textContent = `Đang kết nối: ${meta.title}`;
      if (sEl) sEl.textContent = details;
      renderAITutorChips();
      updateAITutorEngineBadge();
    }

    function toggleAITutor(open) {
      const dr = document.getElementById('ai-tutor-drawer');
      const bd = document.getElementById('ai-tutor-backdrop');
      if (!dr || !bd) return;
      dr.classList.toggle('translate-x-full', !open);
      bd.classList.toggle('hidden', !open);
      if (open) updateAITutorContextUI();
    }

    function clearAITutorChat() {
      aiTutorHistory.length = 0;
      if (window.speechSynthesis) window.speechSynthesis.cancel();
      const box = document.getElementById('ai-tutor-messages');
      if (box) box.innerHTML = `<div class="p-3.5 rounded-2xl bg-navy-900 border border-slate-800 text-slate-200">Đã làm mới hội thoại! Hãy chọn một nút gợi ý, câu hỏi chip hoặc đặt câu hỏi mới nhé.</div>`;
    }

    function formatAIText(txt) {
      return escapeHTML(txt)
        .replace(/\*\*(.*?)\*\*/g, '<strong class="text-white">$1</strong>')
        .replace(/`([^`]+)`/g, '<code class="px-1 py-0.5 rounded bg-slate-800 font-mono text-cyan-300 text-[11px]">$1</code>')
        .replace(/\n/g, '<br>');
    }

    async function callGeminiAI(prompt, opts = {}) {
      const apiKey = aiTutorState.apiKey || '';
      if (apiKey) {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`;
        try {
          const styleHint = aiTutorState.style === 'exam'
            ? 'Phong cách ôn thi THPT: nêu công thức chuẩn, đơn vị SI và bẫy đề thi.'
            : aiTutorState.style === 'socratic'
              ? 'Phong cách Socratic: giải thích ngắn gọn và kết thúc bằng 1 câu hỏi gợi mở để học sinh tự suy luận.'
              : 'Phong cách gần gũi, dễ hiểu, ví von đời sống sinh động cho học sinh THPT.';
          const res = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ parts: [{ text: `${styleHint}\n${prompt}` }] }]
            })
          });
          if (res.ok) {
            const data = await res.json();
            const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
            if (text) return text;
          }
        } catch (e) {}
      }
      return aiSmartAnswerOffline(opts.rawQuestion || prompt, opts.mode || 'custom');
    }

    function appendTutorBubble(role, html, rawText = '') {
      const box = document.getElementById('ai-tutor-messages');
      if (!box) return null;
      const el = document.createElement('div');
      el.className = role === 'user'
        ? 'ml-8 p-3 rounded-2xl bg-cyan-500/20 border border-cyan-500/40 text-cyan-100'
        : 'mr-2 p-3.5 rounded-2xl bg-navy-900 border border-slate-800 text-slate-200 space-y-2';
      el.innerHTML = html;
      if (role === 'ai' && rawText) {
        const bar = document.createElement('div');
        bar.className = 'flex items-center justify-end gap-1.5 pt-1.5 border-t border-slate-800/80 text-[10px]';
        const bSpeak = document.createElement('button');
        bSpeak.type = 'button';
        bSpeak.className = 'px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 font-medium';
        bSpeak.textContent = '🔊 Nghe';
        bSpeak.onclick = () => speakAIText(rawText);
        const bCopy = document.createElement('button');
        bCopy.type = 'button';
        bCopy.className = 'px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 font-medium';
        bCopy.textContent = '📋 Chép';
        bCopy.onclick = () => copyAIText(rawText);
        bar.appendChild(bSpeak); bar.appendChild(bCopy);
        el.appendChild(bar);
      }
      box.appendChild(el);
      box.scrollTop = box.scrollHeight;
      return el;
    }

    function renderInteractiveTutorQuiz() {
      const kb = AI_KNOWLEDGE[activeTab] || AI_KNOWLEDGE.freefall;
      const bank = kb.quizzes || AI_KNOWLEDGE.freefall.quizzes;
      const curIdx = aiTutorState.quizBankIndex[activeTab] || 0;
      const qObj = bank[curIdx % bank.length];
      aiTutorState.quizBankIndex[activeTab] = curIdx + 1;
      const qid = ++aiTutorState.quizCounter;
      const letters = ['A', 'B', 'C', 'D'];
      const html = `
        <div class="font-bold text-violet-300">❓ Câu hỏi nhanh (${TAB_META[activeTab]?.title || 'V-Lab'}):</div>
        <div class="text-slate-200 font-semibold">${escapeHTML(qObj.q)}</div>
        <div class="space-y-1.5" id="ai-qbox-${qid}">
          ${qObj.opts.map((op, i) => `
            <button type="button" onclick="gradeTutorQuiz(${qid}, ${i}, ${qObj.ans})" id="ai-q-${qid}-${i}" class="w-full text-left px-2.5 py-1.5 rounded-xl bg-navy-950 hover:bg-violet-500/15 border border-slate-700 text-slate-200 transition">
              <span class="font-mono font-bold text-violet-400 mr-1">${letters[i]}.</span>${escapeHTML(op)}
            </button>
          `).join('')}
        </div>
        <div id="ai-qexp-${qid}" class="hidden p-2 rounded-xl text-[11px] leading-relaxed" data-exp="${escapeHTML(qObj.exp)}"></div>
      `;
      appendTutorBubble('ai', html);
      aiTutorHistory.push({ role: 'ai', text: `Câu hỏi trắc nghiệm: ${qObj.q}` });
    }

    function gradeTutorQuiz(qid, picked, ans) {
      const ok = picked === ans;
      for (let i = 0; i < 4; i++) {
        const b = document.getElementById(`ai-q-${qid}-${i}`);
        if (!b) continue;
        b.disabled = true;
        if (i === ans) b.className = 'w-full text-left px-2.5 py-1.5 rounded-xl bg-emerald-500/20 border border-emerald-500/60 text-emerald-300 font-bold';
        else if (i === picked && !ok) b.className = 'w-full text-left px-2.5 py-1.5 rounded-xl bg-rose-500/20 border border-rose-500/60 text-rose-300';
        else b.className = 'w-full text-left px-2.5 py-1.5 rounded-xl bg-navy-950/50 border border-slate-800 text-slate-500';
      }
      const expEl = document.getElementById(`ai-qexp-${qid}`);
      if (expEl) {
        const expText = expEl.dataset.exp || '';
        expEl.classList.remove('hidden');
        expEl.className = ok
          ? 'p-2.5 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-[11px] leading-relaxed'
          : 'p-2.5 rounded-xl bg-amber-500/15 border border-amber-500/40 text-amber-300 text-[11px] leading-relaxed';
        expEl.innerHTML = `<strong>${ok ? '🎉 Chính xác!' : '❌ Chưa đúng.'}</strong> ${expText}`;
      }
      showToast(ok ? 'Chính xác! Rất tốt!' : 'Xem lời giải thích ngay bên dưới nhé!', ok ? 'success' : 'info');
    }

    async function askAITutor(mode, customText = '') {
      const { meta, details } = getLiveContext();
      const prompts = {
        analyze: `Phân tích số liệu hiện tại của "${meta.title}"`,
        simple:  `Giải thích bản chất "${meta.title}" thật dễ hiểu`,
        suggest: `Gợi ý thử nghiệm thú vị trong "${meta.title}"`,
        quiz:    `Đố vui 1 câu trắc nghiệm về "${meta.title}"`,
        formula: `Tổng hợp công thức & bẫy hay gặp ở "${meta.title}"`
      };
      const userLabel = customText || prompts[mode] || prompts.analyze;
      appendTutorBubble('user', escapeHTML(userLabel));
      aiTutorHistory.push({ role: 'user', text: userLabel });

      // Chế độ Đố vui: luôn render câu hỏi tương tác 4 đáp án bấm chọn trực tiếp!
      if (mode === 'quiz' && !customText) {
        renderInteractiveTutorQuiz();
        return;
      }

      const loading = appendTutorBubble('ai', '<span class="text-cyan-400">✨ Trợ lý AI đang phân tích số liệu...</span>');
      const fullPrompt = `Bạn là Trợ lý AI của V-Lab 2026. Phân hệ đang mở: ${meta.title} (${meta.grade}). Thông số trực tiếp: ${details}. Yêu cầu của học sinh: ${userLabel}. Trả lời ngắn gọn, súc tích, thân thiện bằng tiếng Việt.`;
      const reply = await callGeminiAI(fullPrompt, { mode, rawQuestion: userLabel });
      aiTutorHistory.push({ role: 'ai', text: reply });
      if (loading) loading.remove();
      appendTutorBubble('ai', formatAIText(reply), reply);
      if (aiTutorState.autoTTS) speakAIText(reply);
    }

    function handleAITutorSubmit(e) {
      e.preventDefault();
      const inp = document.getElementById('ai-tutor-input');
      const q = inp.value.trim();
      if (!q) return;
      inp.value = '';
      askAITutor('custom', q);
    }

