    // =========================================================================
    // 15. THƯ VIỆN 27 BÀI VẬT LÍ THPT 2026 – BẢN NÂNG CẤP CHUYÊN SÂU
    // =========================================================================
    const PHYS_DB = [
      // --------------------------- LỚP 10 (9 BÀI) ---------------------------
      {
        grade: '10', ch: 'Chương 1 • Động học', title: 'Bài 1: Độ dịch chuyển & Vận tốc', lab: 'freefall',
        summary: 'Phân biệt quãng đường đi được (vô hướng, luôn dương) với độ dịch chuyển (vectơ nối điểm đầu tới điểm cuối) và tốc độ trung bình với vận tốc trung bình.',
        p1: [
          '<strong>Quãng đường (s):</strong> Tổng độ dài quỹ đạo vật thực sự đi qua; là đại lượng vô hướng và luôn không âm.',
          '<strong>Độ dịch chuyển (d⃗):</strong> Vectơ nối từ vị trí ban đầu đến vị trí cuối cùng; có thể dương, âm hoặc bằng 0 (khi vật quay về điểm xuất phát).'
        ],
        p2: [
          'Khi vật chuyển động thẳng <strong>không đổi chiều</strong> thì độ lớn độ dịch chuyển bằng đúng quãng đường: |d| = s.',
          'Vận tốc tổng hợp tuân theo quy tắc cộng vectơ: v⃗₁₃ = v⃗₁₂ + v⃗₂₃ (vận tốc tuyệt đối = vận tốc tương đối + vận tốc kéo theo).'
        ],
        formulas: [
          { eq: 'v_tb = s / t', desc: 'Tốc độ trung bình (m/s); s: quãng đường (m), t: thời gian (s)' },
          { eq: 'v⃗ = d⃗ / t', desc: 'Vận tốc trung bình (m/s); cùng hướng độ dịch chuyển d⃗' },
          { eq: 'v⃗₁₃ = v⃗₁₂ + v⃗₂₃', desc: 'Công thức cộng vận tốc (cùng chiều cộng, ngược chiều trừ)' },
          { eq: 'd = x₂ − x₁', desc: 'Độ dịch chuyển trên trục thẳng Ox (m)' }
        ],
        p4: [
          '<strong>Mẹo đổi đơn vị:</strong> Từ km/h sang m/s chia cho 3,6; ngược lại nhân với 3,6 (VD: 36 km/h = 10 m/s).',
          '<strong>Lỗi sai hay gặp:</strong> Nhầm tốc độ trung bình bằng trung bình cộng (v₁ + v₂)/2 khi hai chặng khác thời gian; luôn phải tính tổng s chia tổng t.'
        ],
        p5: [
          'Hệ thống định vị GPS trên ô tô, điện thoại tính toán đồng thời quãng đường thực tế theo tuyến đường và khoảng cách chim bay (độ dịch chuyển).',
          'Hàng hải và hàng không dùng công thức cộng vận tốc để bù hướng gió ngang hoặc dòng nước chảy.'
        ],
        exp: {
          type: 'uniform', name: 'Ô tô chuyển động trên đường cong & Vectơ độ dịch chuyển',
          paramLbl: 'Tốc độ v', min: 2, max: 14, step: 1, def: 6, unit: 'm/s',
          desc: 'Quan sát xe chạy theo tuyến đường cong (quãng đường s màu lục) so với mũi tên thẳng nối đầu–cuối (độ dịch chuyển d màu xanh dương).',
          concl: 'Quãng đường đi được luôn lớn hơn hoặc bằng độ lớn độ dịch chuyển (s ≥ |d|).'
        },
        ex: {
          prob: 'Một ca nô xuôi dòng từ A đến B cách nhau 36 km hết 1,5 giờ. Biết vận tốc dòng nước là 4 km/h. Tính vận tốc thực của ca nô so với nước.',
          sol: 'Vận tốc xuôi dòng: v_xuôi = s / t = 36 / 1,5 = 24 km/h.<br>Vì xuôi dòng: v_xuôi = v_canô + v_nước ⇒ v_canô = 24 − 4 = <strong>20 km/h</strong> (≈ 5,56 m/s).'
        },
        quiz: {
          q: 'Một vận động viên chạy hết đúng 1 vòng sân vận động dài 400 m trong 50 s. Độ lớn vận tốc trung bình của người đó bằng bao nhiêu?',
          opts: ['8 m/s', '0 m/s', '4 m/s', '20 m/s'], ans: 1,
          exp: 'Chạy đúng 1 vòng quay lại điểm xuất phát nên độ dịch chuyển d = 0 ⇒ độ lớn vận tốc trung bình v = d/t = 0 m/s (khác với tốc độ trung bình là 8 m/s).'
        }
      },
      {
        grade: '10', ch: 'Chương 1 • Động học', title: 'Bài 2: Chuyển động thẳng biến đổi đều', lab: 'freefall',
        summary: 'Chuyển động thẳng có gia tốc a không đổi theo thời gian, gồm chuyển động nhanh dần đều (a·v > 0) và chậm dần đều (a·v < 0).',
        p1: [
          '<strong>Gia tốc (a⃗):</strong> Đặc trưng cho sự biến thiên nhanh hay chậm của vận tốc trong một đơn vị thời gian, đơn vị m/s².',
          '<strong>Đồ thị v(t):</strong> Là đường thẳng có độ dốc bằng gia tốc a; diện tích hình thang dưới đồ thị v(t) bằng đúng độ dịch chuyển d.'
        ],
        p2: [
          '<strong>Nhanh dần đều:</strong> Vectơ a⃗ cùng chiều v⃗ (a·v > 0), vận tốc tăng đều theo thời gian.',
          '<strong>Chậm dần đều:</strong> Vectơ a⃗ ngược chiều v⃗ (a·v < 0), vận tốc giảm đều cho tới khi dừng lại (v = 0).'
        ],
        formulas: [
          { eq: 'a = (v − v₀) / Δt', desc: 'Gia tốc không đổi (m/s²)' },
          { eq: 'v = v₀ + a·t', desc: 'Phương trình vận tốc tức thời (m/s)' },
          { eq: 'd = v₀·t + ½a·t²', desc: 'Phương trình độ dịch chuyển (m)' },
          { eq: 'v² − v₀² = 2·a·d', desc: 'Công thức độc lập với thời gian t' }
        ],
        p4: [
          '<strong>Mẹo giải nhanh:</strong> Đề bài không cho thời gian t hãy dùng ngay công thức độc lập v² − v₀² = 2ad.',
          '<strong>Lỗi sai hay gặp:</strong> Khi vật phanh chậm dần đều quên lấy dấu âm cho gia tốc a (nếu chọn chiều dương là chiều chuyển động).'
        ],
        p5: [
          'Tính toán quãng đường phanh an toàn của ô tô, hệ thống phanh ABS và thiết kế chiều dài đường băng cất/hạ cánh máy bay.',
          'Cảm biến gia tốc kế (Accelerometer) trong smartphone dùng phát hiện rơi, đếm bước chân và kích hoạt túi khí ô tô.'
        ],
        exp: {
          type: 'accel', name: 'Ảnh hoạt nghiệm xe tăng tốc đều (Quy luật 1 : 3 : 5)',
          paramLbl: 'Gia tốc a', min: 1, max: 8, step: 0.5, def: 3, unit: 'm/s²',
          desc: 'Chụp vị trí xe sau những khoảng thời gian bằng nhau (Δt). Khi tăng gia tốc a, khoảng cách giữa các ảnh hoạt nghiệm dãn rộng nhanh theo tỉ lệ 1 : 3 : 5 : 7.',
          concl: 'Quãng đường đi được trong chuyển động thẳng nhanh dần đều tỉ lệ với bình phương thời gian (d = ½at² khi v₀ = 0).'
        },
        ex: {
          prob: 'Một ô tô đang chạy với tốc độ 54 km/h thì hãm phanh chậm dần đều với gia tốc có độ lớn 3 m/s². Tính quãng đường xe đi thêm cho đến khi dừng hẳn.',
          sol: 'Đổi v₀ = 54 / 3,6 = 15 m/s; dừng hẳn nên v = 0; chậm dần đều nên a = −3 m/s².<br>Áp dụng v² − v₀² = 2as ⇒ 0 − 15² = 2·(−3)·s ⇒ s = 225 / 6 = <strong>37,5 m</strong>.'
        },
        quiz: {
          q: 'Trong chuyển động thẳng chậm dần đều, nhận xét nào sau đây luôn đúng?',
          opts: ['Gia tốc a luôn âm', 'Vận tốc v luôn âm', 'Tích a·v < 0 (a⃗ ngược chiều v⃗)', 'Quãng đường giảm theo thời gian'], ans: 2,
          exp: 'Chậm dần đều chỉ cần vectơ gia tốc ngược chiều vectơ vận tốc (a·v < 0); nếu vật đi theo chiều âm thì v < 0 và a > 0.'
        }
      },
      {
        grade: '10', ch: 'Chương 1 • Động học', title: 'Bài 3: Sự rơi tự do', lab: 'freefall',
        summary: 'Sự rơi chỉ dưới tác dụng của trọng lực (bỏ qua sức cản không khí), là chuyển động thẳng nhanh dần đều theo phương thẳng đứng từ trên xuống.',
        p1: [
          '<strong>Điều kiện rơi tự do:</strong> Vật thả không vận tốc đầu (v₀ = 0) trong chân không hoặc khi lực cản không khí rất nhỏ so với trọng lượng.',
          '<strong>Ống Newton:</strong> Trong ống hút chân không, viên bi sắt và chiếc lông vũ rơi nhanh như nhau và chạm đáy cùng một thời điểm.'
        ],
        p2: [
          'Tại một nơi nhất định trên Trái Đất và ở gần mặt đất, mọi vật rơi tự do với <strong>cùng một gia tốc trọng trường g</strong> (thường lấy g ≈ 9,81 m/s²).',
          'Gia tốc g phụ thuộc vào vĩ độ địa lý và độ cao so với mặt đất (ở cực lớn hơn ở xích đạo).'
        ],
        formulas: [
          { eq: 'v = g·t', desc: 'Vận tốc tại thời điểm t (m/s)' },
          { eq: 's = h = ½g·t²', desc: 'Quãng đường rơi sau thời gian t (m)' },
          { eq: 't = √(2h / g)', desc: 'Thời gian rơi từ độ cao h (s)' },
          { eq: 'v = √(2g·h)', desc: 'Vận tốc khi chạm đất từ độ cao h (m/s)' }
        ],
        p4: [
          '<strong>Mẹo giải nhanh:</strong> Quãng đường rơi trong giây cuối cùng: Δs = h − ½g(t − 1)² = g(t − 0,5).',
          '<strong>Lỗi sai hay gặp:</strong> Tưởng vật nặng hơn rơi nhanh hơn trong chân không – thực tế gia tốc rơi tự do g hoàn toàn không phụ thuộc khối lượng vật.'
        ],
        p5: [
          'Đo gia tốc trọng trường g địa phương bằng cổng quang điện và đồng hồ hiện số trong khảo sát địa vật lý.',
          'Tính toán thiết kế dù nhảy, tháp thả rơi không trọng lượng (Drop Tower) nghiên cứu vật liệu.'
        ],
        exp: {
          type: 'freefall', name: 'Tháp thả bi rơi tự do trên các hành tinh',
          paramLbl: 'Gia tốc g', min: 1.6, max: 20, step: 0.2, def: 9.8, unit: 'm/s²',
          desc: 'Thay đổi gia tốc trọng trường g (1.6 m/s² Mặt Trăng, 9.8 m/s² Trái Đất, 20 m/s² Sao Mộc) để quan sát tốc độ rơi và vệt hoạt nghiệm.',
          concl: 'Khi g càng lớn, thời gian rơi t = √(2h/g) càng ngắn và vận tốc chạm đất v = √(2gh) càng lớn.'
        },
        ex: {
          prob: 'Thả một hòn đá rơi tự do từ độ cao 45 m xuống đất, lấy g = 10 m/s². Tính thời gian rơi và vận tốc ngay trước khi chạm đất.',
          sol: 'Thời gian rơi: t = √(2h / g) = √(2·45 / 10) = √9 = <strong>3 s</strong>.<br>Vận tốc chạm đất: v = g·t = 10 · 3 = <strong>30 m/s</strong>.'
        },
        quiz: {
          q: 'Thả một vật rơi tự do từ độ cao h. Nếu tăng độ cao thả lên 4 lần thì thời gian rơi tăng bao nhiêu lần?',
          opts: ['2 lần', '4 lần', '8 lần', 'Không đổi'], ans: 0,
          exp: 'Vì t = √(2h/g) tỉ lệ thuận với √h, nên khi h tăng 4 lần thì thời gian rơi t tăng √4 = 2 lần.'
        }
      },
      {
        grade: '10', ch: 'Chương 1 • Động học', title: 'Bài 4: Chuyển động ném ngang & ném xiên', lab: 'projectile',
        summary: 'Sự tổng hợp độc lập giữa chuyển động thẳng đều theo phương ngang (Ox) và chuyển động rơi tự do/ném thẳng đứng dưới tác dụng trọng lực (Oy).',
        p1: [
          '<strong>Nguyên lí độc lập chuyển động:</strong> Chuyển động theo trục ngang Ox (a_x = 0) không ảnh hưởng đến chuyển động theo trục đứng Oy (a_y = −g).',
          '<strong>Hình dạng quỹ đạo:</strong> Là một nhánh parabol trong không gian không có sức cản không khí.'
        ],
        p2: [
          '<strong>Ném ngang:</strong> Thời gian rơi t = √(2h/g) chỉ phụ thuộc độ cao h, không phụ thuộc vận tốc ném v₀; tầm xa L = v₀√(2h/g).',
          '<strong>Ném xiên (từ mặt đất):</strong> Tầm bay xa L = v₀²·sin(2α)/g đạt cực đại khi góc ném <strong>α = 45°</strong>; hai góc phụ nhau (α₁ + α₂ = 90°) cho cùng tầm xa L.'
        ],
        formulas: [
          { eq: 'v_x = v₀·cosα ; v_y = v₀·sinα − gt', desc: 'Thành phần vận tốc tại thời điểm t' },
          { eq: 'H = v₀²·sin²α / (2g)', desc: 'Độ cao cực đại (tính từ điểm ném, m)' },
          { eq: 'L = v₀²·sin(2α) / g', desc: 'Tầm bay xa khi ném từ mặt đất (m)' },
          { eq: 'L_ngang = v₀·√(2h / g)', desc: 'Tầm bay xa của chuyển động ném ngang' }
        ],
        p4: [
          '<strong>Mẹo giải nhanh:</strong> Tại đỉnh cao nhất của quỹ đạo ném xiên, v_y = 0 nhưng vận tốc toàn phần vẫn khác 0 (v = v_x = v₀·cosα).',
          '<strong>Lỗi sai hay gặp:</strong> Quên cộng thêm độ cao ban đầu h₀ khi tính độ cao cực đại so với mặt đất.'
        ],
        p5: [
          'Tối ưu góc đẩy tạ, ném lao, sút bóng và phun nước tưới tiêu nông nghiệp để đạt tầm xa lớn nhất.',
          'Tính toán quỹ đạo thả hàng cứu trợ từ máy bay và quỹ đạo đạn đạo học.'
        ],
        exp: {
          type: 'projectile', name: 'Bệ phóng Parabol theo góc ném α',
          paramLbl: 'Góc ném α', min: 10, max: 80, step: 5, def: 45, unit: '°',
          desc: 'Thay đổi góc phóng α từ 10° đến 80° (cùng vận tốc đầu v₀ = 28 m/s) để đối chiếu độ cao cực đại H và tầm bay xa L.',
          concl: 'Góc 45° cho tầm bay xa cực đại; góc 30° và 60° có quỹ đạo khác nhau nhưng chạm đất tại cùng một điểm.'
        },
        ex: {
          prob: 'Ném ngang một vật từ độ cao 20 m với vận tốc đầu v₀ = 15 m/s, lấy g = 10 m/s². Tính thời gian bay và tầm bay xa L.',
          sol: 'Thời gian bay: t = √(2h / g) = √(2·20 / 10) = <strong>2 s</strong>.<br>Tầm bay xa: L = v₀·t = 15 · 2 = <strong>30 m</strong>.'
        },
        quiz: {
          q: 'Bỏ qua sức cản không khí, từ mặt đất ném một vật với tốc độ đầu không đổi v₀. Góc ném α bằng bao nhiêu để tầm bay xa lớn nhất?',
          opts: ['30°', '45°', '60°', '90°'], ans: 1,
          exp: 'Tầm xa L = v₀²·sin(2α)/g đạt cực đại khi sin(2α) = 1 ⇒ 2α = 90° ⇒ α = 45°.'
        }
      },
      {
        grade: '10', ch: 'Chương 2 • Động lực học', title: 'Bài 5: Ba định luật Newton', lab: 'collision',
        summary: 'Nền tảng cơ học cổ điển giải thích mối quan hệ giữa lực tác dụng, khối lượng (quán tính), gia tốc và sự tương tác qua lại giữa các vật.',
        p1: [
          '<strong>Định luật I (Quán tính):</strong> Nếu hợp lực tác dụng lên vật bằng 0 thì vật đứng yên tiếp tục đứng yên, vật đang chuyển động sẽ chuyển động thẳng đều.',
          '<strong>Khối lượng (m):</strong> Là đại lượng đặc trưng cho mức quán tính của vật – vật khối lượng càng lớn càng khó thay đổi vận tốc.'
        ],
        p2: [
          '<strong>Định luật II:</strong> Gia tốc của vật cùng hướng với hợp lực, tỉ lệ thuận với độ lớn hợp lực và tỉ lệ nghịch với khối lượng (a⃗ = F⃗ / m).',
          '<strong>Định luật III:</strong> Khi vật A tác dụng lên B một lực F⃗_AB thì B tác dụng lại A một lực F⃗_BA cùng giá, cùng độ lớn, ngược chiều (cặp lực trực đối không cân bằng nhau vì đặt vào 2 vật khác nhau).'
        ],
        formulas: [
          { eq: 'F⃗_hợp = m · a⃗', desc: 'Định luật II Newton (F: N, m: kg, a: m/s²)' },
          { eq: 'F⃗_AB = −F⃗_BA', desc: 'Định luật III Newton (lực và phản lực)' },
          { eq: 'ΣF⃗ = 0 ⇒ v⃗ = const', desc: 'Điều kiện cân bằng động/tĩnh (ĐL I)' }
        ],
        p4: [
          '<strong>Mẹo giải nhanh:</strong> Luôn vẽ sơ đồ phân tích lực, chọn hệ trục Oxy có Ox trùng hướng chuyển động rồi chiếu phương trình F⃗ = ma⃗ lên từng trục.',
          '<strong>Lỗi sai hay gặp:</strong> Cho rằng lực và phản lực trong ĐL III triệt tiêu nhau – sai vì chúng tác dụng lên HAI vật khác nhau!'
        ],
        p5: [
          'Dây đai an toàn và túi khí ô tô chống lại chuyển động theo quán tính của hành khách khi xe phanh gấp.',
          'Động cơ phản lực tên lửa đẩy khí nóng về sau để nhận phản lực đẩy tên lửa bay lên (Định luật III).'
        ],
        exp: {
          type: 'newton2', name: 'Xe lăn chịu lực kéo F (Định luật II Newton)',
          paramLbl: 'Lực kéo F', min: 2, max: 20, step: 1, def: 10, unit: 'N',
          desc: 'Tăng/giảm lực kéo F tác dụng lên xe có khối lượng m = 4 kg (không ma sát) để thấy mũi tên lực và gia tốc a = F/m thay đổi tỉ lệ thuận.',
          concl: 'Với khối lượng m không đổi, gia tốc a tỉ lệ thuận trực tiếp với độ lớn hợp lực F.'
        },
        ex: {
          prob: 'Một vật khối lượng m = 2 kg đang đứng yên chịu tác dụng của hợp lực không đổi F = 6 N. Tính gia tốc và vận tốc của vật sau 4 s.',
          sol: 'Gia tốc: a = F / m = 6 / 2 = <strong>3 m/s²</strong>.<br>Vận tốc sau 4 s: v = v₀ + at = 0 + 3 · 4 = <strong>12 m/s</strong>.'
        },
        quiz: {
          q: 'Một ô tô đâm vào bức tường. So sánh độ lớn lực ô tô tác dụng lên tường (F₁) và lực tường tác dụng lên ô tô (F₂):',
          opts: ['F₁ > F₂', 'F₁ < F₂', 'F₁ = F₂', 'Tùy tốc độ ô tô'], ans: 2,
          exp: 'Theo Định luật III Newton, lực và phản lực luôn có cùng độ lớn (F₁ = F₂), ngược chiều và xuất hiện đồng thời.'
        }
      },
      {
        grade: '10', ch: 'Chương 2 • Động lực học', title: 'Bài 6: Trọng lực, Lực ma sát & Lực căng', lab: 'freefall',
        summary: 'Phân tích bản chất, điểm đặt và biểu thức tính các lực cơ học phổ biến: trọng lực, phản lực pháp tuyến, lực ma sát trượt/nghỉ và lực căng dây.',
        p1: [
          '<strong>Trọng lực (P⃗):</strong> Lực hút của Trái Đất tác dụng lên vật, phương thẳng đứng hướng xuống, độ lớn P = m·g.',
          '<strong>Lực ma sát trượt (F_mst):</strong> Xuất hiện ở mặt tiếp xúc, ngược chiều chuyển động tương đối, cản trở sự trượt của vật.'
        ],
        p2: [
          'Độ lớn lực ma sát trượt <strong>không phụ thuộc diện tích tiếp xúc và tốc độ</strong>, chỉ phụ thuộc bản chất bề mặt (μ) và áp lực N: F_mst = μ·N.',
          'Lực ma sát nghỉ (F_msn) có độ lớn tự điều chỉnh cân bằng với ngoại lực kéo cho đến giá trị cực đại F_msn(max) ≈ μ_n·N.'
        ],
        formulas: [
          { eq: 'P = m · g', desc: 'Trọng lượng của vật (N)' },
          { eq: 'F_mst = μ · N', desc: 'Lực ma sát trượt (μ: hệ số ma sát không đơn vị)' },
          { eq: 'N = m·g·cosα', desc: 'Áp lực trên mặt phẳng nghiêng góc α' },
          { eq: 'F_A = ρ · g · V', desc: 'Lực đẩy Archimedes trong chất lỏng (N)' }
        ],
        p4: [
          '<strong>Mẹo giải nhanh:</strong> Trên mặt phẳng ngang nếu lực kéo nằm ngang thì N = mg; nếu kéo xiên lên góc α thì N = mg − F·sinα (giảm ma sát).',
          '<strong>Lỗi sai hay gặp:</strong> Luôn mặc định N = mg ngay cả khi vật nằm trên mặt phẳng nghiêng hoặc có lực kéo chếch.'
        ],
        p5: [
          'Rãnh gai lốp xe và đế giày tăng hệ số ma sát nghỉ giúp bám đường, chống trơn trượt khi phanh.',
          'Vòng bi (ổ bi) chuyển ma sát trượt thành ma sát lăn giúp giảm hao mòn và tiết kiệm nhiên liệu động cơ.'
        ],
        exp: {
          type: 'friction', name: 'Kéo khối gỗ trên mặt bàn nhám (Lực kéo vs Ma sát)',
          paramLbl: 'Hệ số μ', min: 0.1, max: 0.8, step: 0.05, def: 0.3, unit: '',
          desc: 'Khối gỗ m = 5 kg chịu lực kéo F_k = 25 N. Thay đổi độ nhám bề mặt (hệ số μ) để thấy khi F_ms ≥ F_k khối gỗ bị giữ đứng yên do ma sát nghỉ!',
          concl: 'Vật chỉ trượt khi lực kéo vượt quá ma sát cực đại (F_k > μ·m·g).'
        },
        ex: {
          prob: 'Kéo một thùng hàng khối lượng m = 10 kg trượt trên sàn ngang với lực kéo ngang F = 40 N. Biết hệ số ma sát trượt μ = 0,25 và g = 10 m/s². Tính gia tốc thùng.',
          sol: 'Lực ma sát trượt: F_ms = μ·m·g = 0,25 · 10 · 10 = 25 N.<br>Gia tốc: a = (F − F_ms) / m = (40 − 25) / 10 = <strong>1,5 m/s²</strong>.'
        },
        quiz: {
          q: 'Lực ma sát trượt tác dụng lên một vật trượt trên mặt phẳng ngang KHÔNG phụ thuộc vào yếu tố nào?',
          opts: ['Khối lượng vật', 'Tình trạng nhám của bề mặt', 'Diện tích mặt tiếp xúc', 'Gia tốc trọng trường g'], ans: 2,
          exp: 'F_mst = μ·N = μ·m·g nên chỉ phụ thuộc hệ số ma sát μ và áp lực N, không phụ thuộc diện tích tiếp xúc.'
        }
      },
      {
        grade: '10', ch: 'Chương 3 • Năng lượng', title: 'Bài 7: Công, Công suất & Động năng', lab: 'collision',
        summary: 'Công cơ học đo lượng năng lượng truyền cho vật khi lực làm vật dịch chuyển; công suất đặc trưng cho tốc độ thực hiện công.',
        p1: [
          '<strong>Công cơ học (A):</strong> Đại lượng vô hướng có thể dương (công phát động, α < 90°), âm (công cản, α > 90°) hoặc bằng 0 (lực vuông góc độ dịch chuyển, α = 90°).',
          '<strong>Động năng (W_đ):</strong> Năng lượng vật có được do chuyển động, tỉ lệ với khối lượng và bình phương vận tốc.'
        ],
        p2: [
          '<strong>Định lí động năng:</strong> Độ biến thiên động năng của vật bằng tổng công của tất cả các ngoại lực tác dụng lên vật (ΔW_đ = A_ngoại lực).',
          '<strong>Hiệu suất (H):</strong> Tỉ số giữa công có ích (hoặc công suất có ích) và công toàn phần, luôn nhỏ hơn 100%.'
        ],
        formulas: [
          { eq: 'A = F · s · cosα', desc: 'Công cơ học (J); α là góc giữa F⃗ và độ dịch chuyển s⃗' },
          { eq: 'P = A / t = F · v', desc: 'Công suất tức thời và trung bình (W = J/s)' },
          { eq: 'W_đ = ½ · m · v²', desc: 'Động năng của vật chuyển động (J)' },
          { eq: '½mv₂² − ½mv₁² = ΣA', desc: 'Định lí biến thiên động năng' }
        ],
        p4: [
          '<strong>Mẹo giải nhanh:</strong> 1 kW = 1000 W; 1 mã lực (HP) ≈ 746 W; 1 kWh (số điện) = 3,6 × 10⁶ J.',
          '<strong>Lỗi sai hay gặp:</strong> Dùng sai góc α hoặc quên rằng lực vuông góc phương chuyển động (như trọng lực khi đi đường ngang) sinh công bằng 0.'
        ],
        p5: [
          'Đánh giá sức kéo động cơ ô tô, xe máy và cần cẩu công nghiệp qua thông số công suất (kW / HP).',
          'Khi lên dốc cao, người lái xe về số thấp để giảm tốc độ v nhằm tăng lực kéo F = P / v.'
        ],
        exp: {
          type: 'work', name: 'Ảnh hưởng góc kéo α đến Công cơ học A = F·s·cosα',
          paramLbl: 'Góc kéo α', min: 0, max: 120, step: 5, def: 30, unit: '°',
          desc: 'Kéo khối hàng bằng lực F = 50 N trên quãng đường s = 10 m. Thay đổi góc kéo α để thấy thành phần sinh công F·cosα đổi từ dương → 0 (tại 90°) → âm!',
          concl: 'Khi α = 0° công cực đại; α = 90° công bằng 0; α > 90° lực sinh công cản (A < 0).'
        },
        ex: {
          prob: 'Một cần cẩu nâng đều kiện hàng nặng 500 kg lên cao 12 m trong thời gian 20 s (g = 10 m/s²). Tính công và công suất trung bình của cần cẩu.',
          sol: 'Lực nâng đều F = P = m·g = 5000 N.<br>Công thực hiện: A = F·h = 5000 · 12 = <strong>60.000 J (60 kJ)</strong>.<br>Công suất: P = A / t = 60.000 / 20 = <strong>3.000 W (3 kW)</strong>.'
        },
        quiz: {
          q: 'Một người xách chiếc cặp đi đều trên sàn nhà nằm ngang một đoạn 20 m. Công của trọng lực tác dụng lên chiếc cặp bằng:',
          opts: ['Dương', 'Âm', 'Bằng 0', 'Phụ thuộc vận tốc đi'], ans: 2,
          exp: 'Trọng lực có phương thẳng đứng vuông góc với phương dịch chuyển nằm ngang (α = 90° ⇒ cos90° = 0) nên công bằng 0.'
        }
      },
      {
        grade: '10', ch: 'Chương 3 • Năng lượng', title: 'Bài 8: Thế năng & Bảo toàn cơ năng', lab: 'pendulum',
        summary: 'Trong trường trọng lực không có lực cản/ma sát, động năng và thế năng chuyển hóa qua lại cho nhau sao cho tổng cơ năng không đổi.',
        p1: [
          '<strong>Thế năng trọng trường (W_t):</strong> Năng lượng tương tác giữa vật và Trái Đất, phụ thuộc độ cao z so với mốc thế năng chọn trước.',
          '<strong>Cơ năng (W):</strong> Tổng động năng và thế năng của vật: W = W_đ + W_t.'
        ],
        p2: [
          '<strong>Định luật bảo toàn cơ năng:</strong> Khi vật chỉ chịu tác dụng của lực thế (trọng lực, lực đàn hồi) thì W_đ + W_t = hằng số.',
          'Khi có lực ma sát hoặc lực cản, độ biến thiên cơ năng bằng công của các lực không phải lực thế (W₂ − W₁ = A_cản < 0).'
        ],
        formulas: [
          { eq: 'W_t = m · g · h', desc: 'Thế năng trọng trường (J); h là độ cao so với mốc' },
          { eq: 'W = ½mv² + mgh = const', desc: 'Định luật bảo toàn cơ năng (hệ không ma sát)' },
          { eq: 'W₂ − W₁ = A_ma sát', desc: 'Độ hao hụt cơ năng chuyển hóa thành nhiệt' }
        ],
        p4: [
          '<strong>Mẹo giải nhanh:</strong> Chọn mốc thế năng (h = 0) tại vị trí thấp nhất trong bài toán để thế năng luôn không âm và triệt tiêu 1 ẩn số.',
          '<strong>Lỗi sai hay gặp:</strong> Áp dụng bảo toàn cơ năng ngay cả khi đề bài có hệ số ma sát μ ≠ 0.'
        ],
        p5: [
          'Nhà máy thủy điện tích nước trên hồ cao (thế năng) xả xuống quay tua-bin (động năng → điện năng).',
          'Thiết kế tàu lượn siêu tốc (Roller Coaster) lợi dụng bảo toàn cơ năng để vượt các vòng lượn không cần động cơ.'
        ],
        exp: {
          type: 'energy', name: 'Bi lăn trên máng parabol – Chuyển hóa W_t ⇄ W_đ',
          paramLbl: 'Độ cao thả h', min: 2, max: 10, step: 0.5, def: 7, unit: 'm',
          desc: 'Thả viên bi trượt không ma sát trên máng chữ U. Theo dõi đồng thời 2 cột Thế năng (xanh) và Động năng (vàng) chuyển hóa liên tục nhưng tổng Cơ năng giữ nguyên.',
          concl: 'Ở đáy máng động năng cực đại (W_t = 0); ở hai đỉnh thế năng cực đại (W_đ = 0), tổng W_đ + W_t luôn bảo toàn.'
        },
        ex: {
          prob: 'Thả một vật rơi không ma sát từ độ cao 20 m (g = 10 m/s²). Ở độ cao nào thì động năng bằng 3 lần thế năng?',
          sol: 'Cơ năng ban đầu: W = mgh₀. Tại vị trí cần tìm: W_đ = 3W_t ⇒ W = W_đ + W_t = 4W_t.<br>Do đó: mgh₀ = 4mgh ⇒ h = h₀ / 4 = 20 / 4 = <strong>5 m</strong>.'
        },
        quiz: {
          q: 'Một vật được ném thẳng đứng lên cao (bỏ qua sức cản không khí). Trong quá trình vật đi lên:',
          opts: ['Động năng tăng, thế năng giảm', 'Động năng giảm, thế năng tăng, cơ năng không đổi', 'Cả động năng và thế năng đều tăng', 'Cơ năng tăng dần'], ans: 1,
          exp: 'Khi đi lên, vận tốc giảm nên W_đ giảm, độ cao tăng nên W_t tăng; vì không có lực cản nên tổng cơ năng W bảo toàn.'
        }
      },
      {
        grade: '10', ch: 'Chương 4 • Động lượng', title: 'Bài 9: Động lượng & Va chạm', lab: 'collision',
        summary: 'Động lượng đặc trưng cho khả năng truyền chuyển động của vật. Tổng động lượng của một hệ cô lập luôn được bảo toàn trong mọi va chạm.',
        p1: [
          '<strong>Động lượng (p⃗):</strong> Đại lượng vectơ bằng tích khối lượng và vận tốc (p⃗ = m·v⃗), đơn vị kg·m/s (hoặc N·s).',
          '<strong>Xung lượng của lực:</strong> Tích F⃗·Δt bằng độ biến thiên động lượng của vật (F⃗·Δt = Δp⃗).'
        ],
        p2: [
          '<strong>Va chạm đàn hồi:</strong> Bảo toàn cả tổng động lượng và tổng động năng (hệ số đàn hồi e = 1).',
          '<strong>Va chạm mềm (không đàn hồi hoàn toàn):</strong> Hai vật dính vào nhau sau va chạm; bảo toàn động lượng nhưng một phần động năng chuyển hóa thành nhiệt (ΔQ > 0).'
        ],
        formulas: [
          { eq: 'p⃗ = m · v⃗', desc: 'Vectơ động lượng (kg·m/s)' },
          { eq: 'm₁v⃗₁ + m₂v⃗₂ = m₁v⃗₁′ + m₂v⃗₂′', desc: 'Định luật bảo toàn động lượng hệ kín' },
          { eq: 'v = (m₁v₁ + m₂v₂) / (m₁ + m₂)', desc: 'Vận tốc chung sau va chạm mềm' },
          { eq: 'F⃗ · Δt = p⃗₂ − p⃗₁', desc: 'Liên hệ xung lượng lực và biến thiên động lượng' }
        ],
        p4: [
          '<strong>Mẹo giải nhanh:</strong> Luôn chọn 1 chiều dương trên đường thẳng; vật đi ngược chiều dương phải mang dấu trừ (−) trong phương trình bảo toàn!',
          '<strong>Lỗi sai hay gặp:</strong> Cộng đại số độ lớn p₁ + p₂ mà quên xét chiều chuyển động của hai vật.'
        ],
        p5: [
          'Vùng hấp thụ xung lực (crumple zone) đầu xe ô tô và nệm nhảy cao kéo dài thời gian va chạm Δt để giảm mạnh lực tác dụng F = Δp/Δt.',
          'Hiện tượng súng giật lùi khi bắn và chuyển động phản lực của tên lửa đẩy vệ tinh.'
        ],
        exp: {
          type: 'momentum', name: 'Va chạm đàn hồi 1D trên đệm khí',
          paramLbl: 'Khối lượng m₁', min: 1, max: 8, step: 1, def: 3, unit: 'kg',
          desc: 'Xe m₁ chạy tới va chạm vào xe m₂ = 3 kg đang đứng yên. Thay đổi m₁ để quan sát sự trao đổi vận tốc (khi m₁ = m₂, xe 1 dừng hẳn và truyền trọn vận tốc cho xe 2!).',
          concl: 'Tổng động lượng P = m₁v₁ + m₂v₂ trước và sau va chạm luôn hoàn toàn bằng nhau.'
        },
        ex: {
          prob: 'Xe 1 (m₁ = 2 kg) chạy với v₁ = 6 m/s đến tông và dính chặt vào xe 2 (m₂ = 4 kg) đang đứng yên. Tính vận tốc chung của hai xe sau va chạm.',
          sol: 'Bảo toàn động lượng: m₁v₁ + 0 = (m₁ + m₂)·v ⇒ 2·6 = (2 + 4)·v ⇒ v = 12 / 6 = <strong>2 m/s</strong>.'
        },
        quiz: {
          q: 'Trong va chạm mềm giữa hai vật thuộc hệ cô lập, đại lượng nào sau đây KHÔNG được bảo toàn?',
          opts: ['Tổng động lượng', 'Tổng khối lượng', 'Tổng động năng', 'Tổng năng lượng toàn phần'], ans: 2,
          exp: 'Va chạm mềm luôn bảo toàn động lượng và tổng năng lượng, nhưng một phần động năng đã biến thành nhiệt năng và năng lượng biến dạng nên động năng không bảo toàn.'
        }
      },

      // --------------------------- LỚP 11 (9 BÀI) ---------------------------
      {
        grade: '11', ch: 'Chương 1 • Dao động', title: 'Bài 10: Dao động điều hòa', lab: 'pendulum',
        summary: 'Chuyển động qua lại quanh vị trí cân bằng có li độ mô tả bằng hàm cosin (hoặc sin) theo thời gian; có mối liên hệ mật thiết với chuyển động tròn đều.',
        p1: [
          '<strong>Li độ x, Biên độ A, Pha ban đầu φ:</strong> x = A·cos(ωt + φ), trong đó A > 0 là độ lệch cực đại khỏi vị trí cân bằng (VTCB).',
          '<strong>Vận tốc & Gia tốc:</strong> Vận tốc sớm pha π/2 so với li độ; gia tốc ngược pha (lệch π) với li độ và luôn hướng về VTCB.'
        ],
        p2: [
          'Tại <strong>VTCB (x = 0):</strong> |v|_max = ωA, gia tốc a = 0, động năng cực đại.',
          'Tại <strong>hai biên (x = ±A):</strong> v = 0, |a|_max = ω²A, thế năng cực đại.'
        ],
        formulas: [
          { eq: 'x = A · cos(ωt + φ)', desc: 'Phương trình li độ (cm hoặc m)' },
          { eq: 'ω = 2π / T = 2π·f', desc: 'Tần số góc (rad/s), Chu kì T (s), Tần số f (Hz)' },
          { eq: 'a = −ω² · x', desc: 'Hệ thức liên hệ gia tốc và li độ' },
          { eq: 'A² = x² + (v / ω)²', desc: 'Hệ thức độc lập thời gian giữa x và v' }
        ],
        p4: [
          '<strong>Mẹo giải nhanh:</strong> Trong 1 chu kì T vật luôn đi được quãng đường 4A; trong nửa chu kì T/2 luôn đi được đúng 2A bất kể điểm xuất phát.',
          '<strong>Lỗi sai hay gặp:</strong> Nhầm đơn vị giữa rad và độ khi bấm máy tính hàm cos(ωt + φ).'
        ],
        p5: [
          'Dao động của màng loa tạo âm thanh, piston động cơ đốt trong và tinh thể thạch anh giữ nhịp đồng hồ điện tử.',
          'Phân tích tín hiệu điện tim (ECG) và sóng rung động cơ khí bằng phép biến đổi Fourier.'
        ],
        exp: {
          type: 'shm', name: 'Vòng tròn lượng giác Fresnel & Đồ thị x(t)',
          paramLbl: 'Tần số góc ω', min: 1, max: 6, step: 0.5, def: 2.5, unit: 'rad/s',
          desc: 'Hình chiếu điểm chuyển động tròn đều lên trục thẳng đứng tạo thành dao động điều hòa và vẽ ra đồ thị hình sin x(t) đồng bộ theo thời gian.',
          concl: 'Tăng tần số góc ω làm chu kì T = 2π/ω ngắn lại và sóng đồ thị dày hơn.'
        },
        ex: {
          prob: 'Một chất điểm dao động điều hòa với phương trình x = 6·cos(4πt + π/3) (cm). Tìm biên độ, chu kì và tốc độ cực đại.',
          sol: 'Biên độ <strong>A = 6 cm</strong>; ω = 4π rad/s.<br>Chu kì: T = 2π / ω = 2π / 4π = <strong>0,5 s</strong>.<br>Tốc độ cực đại: v_max = ω·A = 4π · 6 = <strong>24π ≈ 75,4 cm/s</strong>.'
        },
        quiz: {
          q: 'Trong dao động điều hòa, vectơ gia tốc a⃗ có đặc điểm nào sau đây?',
          opts: ['Luôn cùng chiều vận tốc', 'Luôn hướng ra biên', 'Luôn hướng về vị trí cân bằng và tỉ lệ với độ lớn li độ', 'Có độ lớn không đổi'], ans: 2,
          exp: 'Vì a = −ω²x nên gia tốc luôn trái dấu với li độ (hướng về VTCB) và độ lớn tỉ lệ thuận với |x|.'
        }
      },
      {
        grade: '11', ch: 'Chương 1 • Dao động', title: 'Bài 11: Con lắc đơn & Con lắc lò xo', lab: 'pendulum',
        summary: 'Hai hệ dao động điều hòa kinh điển minh họa sự chuyển hóa động năng – thế năng và quy luật chu kì phụ thuộc cấu tạo hệ.',
        p1: [
          '<strong>Con lắc lò xo:</strong> Chu kì T = 2π√(m/k) phụ thuộc khối lượng vật m và độ cứng lò xo k, không phụ thuộc gia tốc trọng trường g.',
          '<strong>Con lắc đơn (góc nhỏ α₀ ≤ 10°):</strong> Chu kì T = 2π√(l/g) phụ thuộc chiều dài dây l và g, không phụ thuộc khối lượng quả nặng.'
        ],
        p2: [
          'Lực kéo về (hợp lực hướng về VTCB) của con lắc lò xo là F = −k·x; cơ năng W = ½kA² = ½mω²A² tỉ lệ với bình phương biên độ A.',
          'Động năng và thế năng biến thiên tuần hoàn với tần số góc <strong>2ω</strong> (chu kì T/2).'
        ],
        formulas: [
          { eq: 'T_lx = 2π · √(m / k)', desc: 'Chu kì con lắc lò xo (s)' },
          { eq: 'T_đơn = 2π · √(l / g)', desc: 'Chu kì con lắc đơn góc nhỏ (s)' },
          { eq: 'W = ½k·A² = ½m·ω²·A²', desc: 'Cơ năng dao động điều hòa (J)' },
          { eq: 'g = 4π² · l / T²', desc: 'Công thức đo gia tốc trọng trường g' }
        ],
        p4: [
          '<strong>Mẹo giải nhanh:</strong> Tỉ số chu kì con lắc đơn T₁/T₂ = √(l₁/l₂); nếu dây dài tăng 4 lần thì chu kì tăng 2 lần.',
          '<strong>Lỗi sai hay gặp:</strong> Quên đổi biên độ A từ cm sang mét (m) khi tính cơ năng W = ½kA² (J).'
        ],
        p5: [
          'Đồng hồ quả lắc cổ điển dựa vào tính đẳng thời của con lắc đơn để đo thời gian chính xác.',
          'Hệ thống phuộc nhún (lò xo) trên ô tô, xe máy hấp thụ xung chấn từ mặt đường.'
        ],
        exp: {
          type: 'pendulum', name: 'Khảo sát chu kì Con lắc đơn theo chiều dài dây l',
          paramLbl: 'Chiều dài l', min: 0.4, max: 2.5, step: 0.1, def: 1.0, unit: 'm',
          desc: 'Thay đổi chiều dài dây treo l để thấy dây càng dài con lắc dao động càng chậm (chu kì T tăng theo √l).',
          concl: 'Chu kì con lắc đơn T = 2π√(l/g) tỉ lệ thuận với căn bậc hai chiều dài dây treo.'
        },
        ex: {
          prob: 'Con lắc lò xo có k = 100 N/m, vật m = 0,25 kg dao động với biên độ A = 4 cm. Tính chu kì T và cơ năng W.',
          sol: 'Chu kì: T = 2π√(0,25 / 100) = 2π · 0,05 = <strong>0,1π ≈ 0,314 s</strong>.<br>Đổi A = 0,04 m ⇒ Cơ năng: W = ½ · 100 · (0,04)² = <strong>0,08 J</strong>.'
        },
        quiz: {
          q: 'Đưa một đồng hồ quả lắc (con lắc đơn) từ Trái Đất lên Mặt Trăng (nơi có g nhỏ hơn 6 lần) thì chu kì dao động của nó sẽ:',
          opts: ['Tăng √6 lần (chạy chậm hơn)', 'Giảm √6 lần (chạy nhanh hơn)', 'Không đổi', 'Tăng 6 lần'], ans: 0,
          exp: 'Vì T = 2π√(l/g) tỉ lệ nghịch với √g nên khi g giảm 6 lần thì chu kì T tăng √6 lần (đồng hồ chạy chậm hơn).'
        }
      },
      {
        grade: '11', ch: 'Chương 1 • Dao động', title: 'Bài 12: Dao động tắt dần & Cộng hưởng', lab: 'resonance',
        summary: 'Trong thực tế lực cản làm dao động tắt dần; để duy trì dao động cần ngoại lực tuần hoàn – và khi tần số ngoại lực bằng tần số riêng sẽ xảy ra cộng hưởng.',
        p1: [
          '<strong>Dao động tắt dần:</strong> Biên độ và cơ năng giảm dần theo thời gian do ma sát/lực cản môi trường; ma sát càng lớn tắt dần càng nhanh.',
          '<strong>Dao động cưỡng bức:</strong> Có tần số bằng đúng tần số f của ngoại lực tuần hoàn (không phụ thuộc tần số riêng f₀).'
        ],
        p2: [
          '<strong>Hiện tượng cộng hưởng cơ:</strong> Xảy ra khi tần số ngoại lực bằng tần số riêng của hệ (<strong>f = f₀</strong>), làm biên độ dao động tăng vọt lên cực đại.',
          'Ma sát của môi trường càng nhỏ thì đỉnh cộng hưởng càng cao và càng nhọn.'
        ],
        formulas: [
          { eq: 'f_cưỡng bức = f_ngoại lực', desc: 'Tần số dao động cưỡng bức ổn định' },
          { eq: 'f = f₀  (hoặc T = T₀)', desc: 'Điều kiện xảy ra cộng hưởng cực đại' },
          { eq: 'v_nguy hiểm = L_nhịp / T₀', desc: 'Tốc độ xe/tàu gây xóc cộng hưởng trên cầu' }
        ],
        p4: [
          '<strong>Mẹo giải nhanh:</strong> Bài toán tàu chạy qua thanh ray dài L (hoặc người gánh nước bước dài s) bị xóc mạnh nhất khi thời gian đi 1 nhịp bằng chu kì riêng: t = L/v = T₀.',
          '<strong>Lỗi sai hay gặp:</strong> Nhầm tần số của dao động cưỡng bức bằng tần số riêng f₀.'
        ],
        p5: [
          '<strong>Cộng hưởng có lợi:</strong> Hộp đàn guitar/violin cộng hưởng khuếch đại âm thanh; lò vi sóng làm cộng hưởng phân tử nước; chụp cộng hưởng từ MRI trong y tế.',
          '<strong>Tránh cộng hưởng có hại:</strong> Bộ đội không đi đều bước khi qua cầu treo; lắp giảm chấn thủy lực cho ô tô và tòa nhà chọc trời.'
        ],
        exp: {
          type: 'resonance', name: 'Đường cong Cộng hưởng A(f) & Con lắc cưỡng bức',
          paramLbl: 'Tần số lực f', min: 1.0, max: 5.0, step: 0.1, def: 3.0, unit: 'Hz',
          desc: 'Hệ có tần số riêng f₀ = 3.0 Hz. Kéo thanh trượt tần số ngoại lực f tiến gần 3.0 Hz để thấy điểm đỏ leo lên đỉnh cộng hưởng và vật rung biên độ cực lớn!',
          concl: 'Biên độ cưỡng bức đạt cực đại đúng tại f = f₀ = 3.0 Hz.'
        },
        ex: {
          prob: 'Một khung xe ô tô có chu kì dao động riêng T₀ = 1,5 s chạy qua đoạn đường có các gờ giảm tốc cách đều nhau 12 m. Xe xóc mạnh nhất ở tốc độ nào?',
          sol: 'Cộng hưởng xảy ra khi thời gian đi giữa 2 gờ bằng T₀: t = L / v = T₀ ⇒ v = L / T₀ = 12 / 1,5 = <strong>8 m/s (28,8 km/h)</strong>.'
        },
        quiz: {
          q: 'Điều kiện để xảy ra hiện tượng cộng hưởng cơ trong dao động cưỡng bức là:',
          opts: ['Biên độ ngoại lực rất lớn', 'Tần số ngoại lực bằng tần số riêng của hệ', 'Lực cản môi trường rất lớn', 'Pha ban đầu bằng 0'], ans: 1,
          exp: 'Cộng hưởng cơ xảy ra khi tần số của ngoại lực cưỡng bức bằng đúng tần số dao động riêng của hệ (f = f₀).'
        }
      },
      {
        grade: '11', ch: 'Chương 2 • Sóng', title: 'Bài 13: Sóng cơ & Sóng điện từ', lab: 'young',
        summary: 'Sóng là quá trình lan truyền dao động và năng lượng trong không gian; phân biệt sóng dọc, sóng ngang và thang sóng điện từ.',
        p1: [
          '<strong>Bản chất truyền sóng:</strong> Các phần tử môi trường chỉ dao động tại chỗ quanh VTCB, KHÔNG bị cuốn đi theo sóng; chỉ có pha dao động và năng lượng truyền đi.',
          '<strong>Bước sóng (λ):</strong> Quãng đường sóng truyền đi trong 1 chu kì T, cũng là khoảng cách ngắn nhất giữa 2 điểm cùng pha trên phương truyền sóng.'
        ],
        p2: [
          '<strong>Sóng ngang:</strong> Phương dao động vuông góc phương truyền (mặt nước, chất rắn, sóng điện từ). <strong>Sóng dọc:</strong> Phương dao động trùng phương truyền (sóng âm trong không khí).',
          '<strong>Sóng điện từ:</strong> Truyền được trong cả chân không với tốc độ c = 3×10⁸ m/s (gồm sóng vô tuyến, hồng ngoại, ánh sáng nhìn thấy, tử ngoại, tia X, tia gamma).'
        ],
        formulas: [
          { eq: 'λ = v · T = v / f', desc: 'Bước sóng (m); v: tốc độ truyền sóng (m/s)' },
          { eq: 'Δφ = 2π · d / λ', desc: 'Độ lệch pha giữa hai điểm cách nhau d' },
          { eq: 'c = 3 × 10⁸ m/s', desc: 'Tốc độ sóng điện từ trong chân không' }
        ],
        p4: [
          '<strong>Mẹo giải nhanh:</strong> Hai điểm cùng pha cách nhau kλ; ngược pha cách nhau (k + 0,5)λ; vuông pha cách nhau (k + 0,5)λ/2.',
          '<strong>Lỗi sai hay gặp:</strong> Tưởng sóng cơ (sóng âm) truyền được trong chân không – chỉ sóng điện từ mới truyền được trong chân không!'
        ],
        p5: [
          'Truyền thông Wi-Fi, 5G, vệ tinh (sóng vô tuyến); điều khiển từ xa, camera nhiệt (tia hồng ngoại); chụp X-quang chẩn đoán y khoa (tia X).',
          'Siêu âm y tế và radar sonar định vị tàu ngầm sử dụng sóng cơ tần số cao.'
        ],
        exp: {
          type: 'wave', name: 'Sóng ngang truyền trên dây & Chuyển động phần tử tại chỗ',
          paramLbl: 'Tần số f', min: 1, max: 5, step: 0.5, def: 2, unit: 'Hz',
          desc: 'Theo dõi hạt màu vàng chỉ dao động lên xuống tại chỗ trong khi đỉnh sóng lan sang phải. Khi tăng f (v không đổi), bước sóng λ = v/f thu ngắn lại.',
          concl: 'Trong cùng môi trường (v không đổi), bước sóng λ tỉ lệ nghịch với tần số f.'
        },
        ex: {
          prob: 'Một sóng cơ truyền trên mặt nước với tần số f = 20 Hz, khoảng cách giữa 5 gợn lồi liên tiếp đo được là 8 cm. Tính tốc độ truyền sóng.',
          sol: '5 gợn lồi liên tiếp chứa 4 khoảng bước sóng: 4λ = 8 cm ⇒ λ = 2 cm.<br>Tốc độ truyền sóng: v = λ · f = 2 · 20 = <strong>40 cm/s (0,4 m/s)</strong>.'
        },
        quiz: {
          q: 'Bức xạ nào sau đây có bước sóng ngắn nhất trong thang sóng điện từ?',
          opts: ['Sóng vô tuyến', 'Tia hồng ngoại', 'Ánh sáng tím', 'Tia X (Rơnghen)'], ans: 3,
          exp: 'Thứ tự giảm dần bước sóng: Vô tuyến > Hồng ngoại > Ánh sáng nhìn thấy > Tử ngoại > Tia X > Tia gamma.'
        }
      },
      {
        grade: '11', ch: 'Chương 2 • Sóng', title: 'Bài 14: Giao thoa ánh sáng khe Y-âng', lab: 'young',
        summary: 'Hai chùm sáng kết hợp phát ra từ hai khe hẹp S₁, S₂ chồng chất lên nhau tạo hệ vân sáng – vân tối xen kẽ đều đặn trên màn, chứng minh bản chất sóng của ánh sáng.',
        p1: [
          '<strong>Điều kiện giao thoa:</strong> Hai nguồn sáng phải là nguồn kết hợp (cùng tần số và hiệu số pha không đổi theo thời gian).',
          '<strong>Khoảng vân (i):</strong> Khoảng cách giữa 2 vân sáng liên tiếp hoặc 2 vân tối liên tiếp trên màn quan sát.'
        ],
        p2: [
          '<strong>Vân sáng bậc k:</strong> Hiệu đường đi d₂ − d₁ = kλ; tọa độ x_s = k·i (k = 0 là vân sáng trung tâm).',
          '<strong>Vân tối:</strong> Hiệu đường đi d₂ − d₁ = (k + 0,5)λ; tọa độ x_t = (k + 0,5)·i.'
        ],
        formulas: [
          { eq: 'i = λ · D / a', desc: 'Khoảng vân (mm) nếu λ(µm), D(m), a(mm)' },
          { eq: 'x_s = k · i', desc: 'Vị trí vân sáng bậc k (k ∈ ℤ)' },
          { eq: 'x_t = (k + ½) · i', desc: 'Vị trí vân tối (k = 0 là vân tối thứ nhất)' },
          { eq: 'λ_khả kiến: 380 – 760 nm', desc: 'Dải bước sóng ánh sáng từ Tím đến Đỏ' }
        ],
        p4: [
          '<strong>Mẹo đơn vị "vàng":</strong> Giữ nguyên λ tính theo µm, D theo m, a theo mm thì công thức i = λD/a cho kết quả thẳng ra <strong>mm</strong> không cần nhân 10⁻³!',
          '<strong>Lỗi sai hay gặp:</strong> Lấy vân tối thứ 3 ứng với k = 3 – sai, vân tối thứ n cách trung tâm (n − 0,5)·i (tức vân tối thứ 3 là 2,5i).'
        ],
        p5: [
          'Đo chính xác bước sóng laser, đo độ dày lớp màng mỏng quang học và kiểm tra độ phẳng bề mặt gương kính thiên văn.',
          'Màu sắc sặc sỡ trên bong bóng xà phòng và lớp dầu loang trên mặt nước chính là hiện tượng giao thoa màng mỏng.'
        ],
        exp: {
          type: 'young', name: 'Hệ vân giao thoa ánh sáng đơn sắc theo bước sóng λ',
          paramLbl: 'Bước sóng λ', min: 400, max: 740, step: 10, def: 530, unit: 'nm',
          desc: 'Thay đổi bước sóng laser từ Tím (400 nm) sang Đỏ (740 nm) để quan sát cả màu sắc quang phổ lẫn độ rộng khoảng vân i trên màn thay đổi tức thì.',
          concl: 'Ánh sáng đỏ có bước sóng dài nhất nên khoảng vân i rộng nhất; ánh sáng tím có khoảng vân hẹp nhất.'
        },
        ex: {
          prob: 'Trong thí nghiệm Y-âng, a = 1 mm, D = 2 m, chiếu ánh sáng λ = 0,6 µm. Tính khoảng vân i và vị trí vân sáng bậc 4.',
          sol: 'Khoảng vân: i = λ·D / a = 0,6 · 2 / 1 = <strong>1,2 mm</strong>.<br>Vị trí vân sáng bậc 4: x₄ = 4·i = 4 · 1,2 = <strong>4,8 mm</strong>.'
        },
        quiz: {
          q: 'Trong thí nghiệm khe Y-âng, nếu giữ nguyên λ và D nhưng tăng khoảng cách giữa hai khe a lên 2 lần thì khoảng vân i sẽ:',
          opts: ['Tăng 2 lần', 'Giảm 2 lần', 'Tăng 4 lần', 'Không đổi'], ans: 1,
          exp: 'Vì i = λD / a tỉ lệ nghịch với a nên khi a tăng 2 lần thì khoảng vân i giảm đi 2 lần.'
        }
      },
      {
        grade: '11', ch: 'Chương 2 • Sóng', title: 'Bài 15: Sóng dừng trên dây', lab: 'young',
        summary: 'Giao thoa giữa sóng tới và sóng phản xạ trên cùng một phương truyền tạo ra các điểm đứng yên cố định (nút sóng) và dao động cực đại (bụng sóng).',
        p1: [
          '<strong>Nút sóng:</strong> Điểm luôn đứng yên (biên độ = 0). <strong>Bụng sóng:</strong> Điểm dao động với biên độ cực đại (2A).',
          'Khoảng cách giữa 2 nút liên tiếp (hoặc 2 bụng liên tiếp) là <strong>λ/2</strong>; khoảng cách giữa 1 nút và 1 bụng kề nhau là <strong>λ/4</strong>.'
        ],
        p2: [
          '<strong>Dây hai đầu cố định:</strong> Chiều dài dây l = k·(λ/2) với k là số bó sóng (số bụng = k, số nút = k + 1).',
          '<strong>Dây một đầu cố định, một đầu tự do:</strong> Chiều dài dây l = (2k + 1)·(λ/4).'
        ],
        formulas: [
          { eq: 'l = k · (λ / 2)', desc: 'Điều kiện sóng dừng 2 đầu cố định (k = 1, 2, 3...)' },
          { eq: 'l = (2k + 1) · (λ / 4)', desc: 'Điều kiện sóng dừng 1 đầu cố định, 1 đầu tự do' },
          { eq: 'f_k = k · v / (2l)', desc: 'Các tần số họa âm trên dây đàn 2 đầu cố định' }
        ],
        p4: [
          '<strong>Mẹo giải nhanh:</strong> Hai đầu cố định có k bó sóng ⇒ số bụng = k, số nút = k + 1 (tính cả 2 đầu dây).',
          '<strong>Lỗi sai hay gặp:</strong> Nhầm khoảng cách 2 nút liên tiếp là 1 bước sóng λ (đúng phải là nửa bước sóng λ/2).'
        ],
        p5: [
          'Nguyên lý tạo nốt nhạc trên dây đàn guitar, piano, violin (nhấn phím làm ngắn chiều dài l để tăng tần số f phát âm cao hơn).',
          'Ống sáo, kèn tạo sóng dừng cột khí; đo nhanh tốc độ âm thanh trong không khí bằng ống cộng hưởng.'
        ],
        exp: {
          type: 'standing', name: 'Tạo bó sóng dừng trên dây hai đầu cố định',
          paramLbl: 'Số bó sóng k', min: 1, max: 6, step: 1, def: 3, unit: 'bó',
          desc: 'Điều chỉnh bậc họa âm k (từ 1 đến 6 bó sóng) để quan sát trực tiếp vị trí các điểm Nút (đỏ, đứng yên) và Bụng (xanh, rung cực đại).',
          concl: 'Dây hai đầu cố định dài l có k bó sóng ứng với k bụng, k + 1 nút và bước sóng λ = 2l/k.'
        },
        ex: {
          prob: 'Một sợi dây đàn dài 60 cm hai đầu cố định rung tạo sóng dừng với 3 bó sóng, tần số f = 150 Hz. Tính bước sóng λ và tốc độ truyền sóng trên dây.',
          sol: 'Có 3 bó sóng: l = 3·(λ/2) ⇒ 60 = 1,5·λ ⇒ <strong>λ = 40 cm (0,4 m)</strong>.<br>Tốc độ truyền sóng: v = λ·f = 0,4 · 150 = <strong>60 m/s</strong>.'
        },
        quiz: {
          q: 'Trên một sợi dây hai đầu cố định đang có sóng dừng với 4 bó sóng. Tổng số nút sóng (kể cả 2 đầu) và số bụng sóng lần lượt là:',
          opts: ['4 nút, 4 bụng', '5 nút, 4 bụng', '4 nút, 5 bụng', '5 nút, 5 bụng'], ans: 1,
          exp: 'Với k = 4 bó sóng ở dây 2 đầu cố định: số bụng = k = 4; số nút = k + 1 = 5.'
        }
      },
      {
        grade: '11', ch: 'Chương 3 • Điện trường', title: 'Bài 16: Định luật Coulomb & Điện trường', lab: 'ohm',
        summary: 'Quy luật lực tương tác tĩnh điện giữa hai điện tích điểm và khái niệm cường độ điện trường E đặc trưng cho tác dụng lực của điện trường.',
        p1: [
          '<strong>Tương tác điện:</strong> Hai điện tích cùng dấu đẩy nhau, trái dấu hút nhau dọc theo đường thẳng nối hai điện tích.',
          '<strong>Điện trường:</strong> Môi trường vật chất bao quanh điện tích và truyền lực điện; cường độ điện trường E không phụ thuộc vào điện tích thử q.'
        ],
        p2: [
          'Độ lớn lực Coulomb tỉ lệ thuận với tích |q₁q₂| và <strong>tỉ lệ nghịch với bình phương khoảng cách r²</strong>.',
          'Trong môi trường điện môi đồng chất có hằng số điện môi ε > 1, lực tương tác và cường độ điện trường giảm đi ε lần.'
        ],
        formulas: [
          { eq: 'F = k · |q₁q₂| / (ε · r²)', desc: 'Định luật Coulomb; k = 9×10⁹ N·m²/C²' },
          { eq: 'E = F / |q| = k·|Q| / (ε·r²)', desc: 'Cường độ điện trường (V/m hoặc N/C)' },
          { eq: 'U = E · d', desc: 'Liên hệ hiệu điện thế và điện trường đều' }
        ],
        p4: [
          '<strong>Mẹo giải nhanh:</strong> Nhớ các tiền tố đơn vị điện tích: 1 mC = 10⁻³ C, 1 µC = 10⁻⁶ C, 1 nC = 10⁻⁹ C.',
          '<strong>Lỗi sai hay gặp:</strong> Quên đổi khoảng cách r từ cm sang mét (m) hoặc quên bình phương r trong mẫu số.'
        ],
        p5: [
          'Máy lọc bụi tĩnh điện trong nhà máy nhiệt điện và máy lọc không khí gia đình hút hạt bụi mịn nhờ lực điện.',
          'Công nghệ sơn tĩnh điện phủ đều bề mặt khung xe và máy photocopy laser.'
        ],
        exp: {
          type: 'coulomb', name: 'Tương tác Coulomb giữa hai điện tích điểm theo khoảng cách r',
          paramLbl: 'Khoảng cách r', min: 2, max: 10, step: 0.5, def: 5, unit: 'cm',
          desc: 'Kéo thay đổi khoảng cách r giữa hai điện tích trái dấu q₁ (+), q₂ (−) để thấy mũi tên lực hút F thay đổi cực mạnh theo quy luật nghịch đảo bình phương 1/r².',
          concl: 'Giảm khoảng cách r đi 2 lần làm lực tương tác tĩnh điện tăng vọt lên 4 lần.'
        },
        ex: {
          prob: 'Hai điện tích điểm q₁ = 2 µC và q₂ = −3 µC đặt cách nhau 30 cm trong chân không. Tính độ lớn lực hút tĩnh điện giữa chúng.',
          sol: 'Đổi r = 0,3 m.<br>F = 9×10⁹ · |2×10⁻⁶ · (−3×10⁻⁶)| / (0,3)² = 0,054 / 0,09 = <strong>0,6 N</strong>.'
        },
        quiz: {
          q: 'Nếu tăng khoảng cách giữa hai điện tích điểm lên 3 lần trong chân không thì lực tương tác tĩnh điện giữa chúng sẽ:',
          opts: ['Giảm 3 lần', 'Giảm 6 lần', 'Giảm 9 lần', 'Tăng 9 lần'], ans: 2,
          exp: 'Theo Định luật Coulomb F tỉ lệ nghịch với r², nên r tăng 3 lần làm F giảm 3² = 9 lần.'
        }
      },
      {
        grade: '11', ch: 'Chương 3 • Điện trường', title: 'Bài 17: Tụ điện & Năng lượng điện trường', lab: 'ohm',
        summary: 'Tụ điện là linh kiện điện tử gồm hai vật dẫn ngăn cách bởi lớp điện môi, dùng để tích điện và dự trữ năng lượng điện trường.',
        p1: [
          '<strong>Điện dung (C):</strong> Đặc trưng cho khả năng tích điện của tụ ở một hiệu điện thế nhất định; đơn vị Fara (F), thường dùng µF (10⁻⁶ F), nF, pF.',
          'Điện dung C chỉ phụ thuộc cấu tạo hình học và chất điện môi của tụ, không phụ thuộc điện áp U đặt vào.'
        ],
        p2: [
          '<strong>Ghép song song:</strong> C_b = C₁ + C₂ + ... (tăng điện dung tương đương).',
          '<strong>Ghép nối tiếp:</strong> 1/C_b = 1/C₁ + 1/C₂ + ... (chịu được hiệu điện thế cao hơn).'
        ],
        formulas: [
          { eq: 'Q = C · U', desc: 'Điện tích tụ tích được (C); U là hiệu điện thế (V)' },
          { eq: 'W = ½C·U² = ½Q·U = Q²/(2C)', desc: 'Năng lượng điện trường trong tụ điện (J)' },
          { eq: 'C_song song = C₁ + C₂', desc: 'Ghép tụ song song (U bằng nhau)' }
        ],
        p4: [
          '<strong>Mẹo giải nhanh:</strong> Trên vỏ tụ ghi "100 µF – 25 V" nghĩa là điện dung C = 100 µF và điện áp giới hạn tối đa U_max = 25 V (vượt quá tụ sẽ đánh thủng).',
          '<strong>Lỗi sai hay gặp:</strong> Nhầm công thức ghép tụ điện với công thức ghép điện trở (tụ song song cộng trực tiếp, ngược với điện trở!).'
        ],
        p5: [
          'Đèn flash máy ảnh và máy sốc tim (defibrillator) nạp năng lượng vào tụ rồi phóng ra dòng điện cực mạnh trong tích tắc.',
          'Màn hình cảm ứng điện dung trên điện thoại thông minh phát hiện vị trí ngón tay nhờ sự thay đổi điện dung cục bộ.'
        ],
        exp: {
          type: 'capacitor', name: 'Nạp điện & Mật độ đường sức trong Tụ điện phẳng',
          paramLbl: 'Điện áp U', min: 1, max: 12, step: 1, def: 6, unit: 'V',
          desc: 'Tăng hiệu điện thế U đặt vào tụ C = 100 µF để thấy số điện tích +/− trên hai bản cực tăng tuyến tính (Q = CU) còn năng lượng tích trữ W = ½CU² tăng theo bình phương!',
          concl: 'Tăng hiệu điện thế nạp lên 2 lần làm năng lượng điện trường dự trữ trong tụ tăng gấp 4 lần.'
        },
        ex: {
          prob: 'Một tụ điện có điện dung C = 20 µF được nạp dưới hiệu điện thế U = 100 V. Tính điện tích Q và năng lượng W của tụ.',
          sol: 'Điện tích: Q = C·U = 20×10⁻⁶ · 100 = <strong>2×10⁻³ C (2 mC)</strong>.<br>Năng lượng: W = ½C·U² = 0,5 · 20×10⁻⁶ · 100² = <strong>0,1 J</strong>.'
        },
        quiz: {
          q: 'Khi tăng hiệu điện thế giữa hai bản tụ điện lên 2 lần (vẫn trong giới hạn cho phép), điện dung C và năng lượng W của tụ thay đổi thế nào?',
          opts: ['C tăng 2 lần, W tăng 2 lần', 'C không đổi, W tăng 4 lần', 'C không đổi, W tăng 2 lần', 'C giảm 2 lần, W không đổi'], ans: 1,
          exp: 'Điện dung C là hằng số cấu tạo nên không đổi; năng lượng W = ½CU² tỉ lệ với U² nên tăng 4 lần.'
        }
      },
      {
        grade: '11', ch: 'Chương 4 • Dòng điện', title: 'Bài 18: Định luật Ôm cho toàn mạch', lab: 'ohm',
        summary: 'Mối quan hệ giữa cường độ dòng điện trong mạch kín với suất điện động E, điện trở trong r của nguồn điện và điện trở mạch ngoài R_N.',
        p1: [
          '<strong>Suất điện động (E):</strong> Đặc trưng cho khả năng sinh công của nguồn điện, bằng công dịch chuyển 1 đơn vị điện tích dương đi hết 1 vòng kín (E = A/q).',
          'Mọi nguồn điện thực tế đều có <strong>điện trở trong r</strong> làm sụt áp một phần (I·r) khi có dòng điện chạy qua.'
        ],
        p2: [
          'Cường độ dòng điện toàn mạch tỉ lệ thuận với E và tỉ lệ nghịch với tổng điện trở (R_N + r).',
          '<strong>Hiện tượng đoản mạch:</strong> Khi R_N ≈ 0, dòng điện tăng vọt I_max = E/r gây nóng chảy dây dẫn, cháy nổ pin/ắc quy.'
        ],
        formulas: [
          { eq: 'I = E / (R_N + r)', desc: 'Định luật Ôm toàn mạch (A)' },
          { eq: 'U_N = I·R_N = E − I·r', desc: 'Hiệu điện thế hai cực nguồn điện (V)' },
          { eq: 'P_N = I²·R_N ; H = R_N / (R_N + r)', desc: 'Công suất mạch ngoài & Hiệu suất nguồn' }
        ],
        p4: [
          '<strong>Mẹo giải nhanh:</strong> Công suất tiêu thụ mạch ngoài P_N đạt cực đại P_max = E²/(4r) khi điện trở mạch ngoài bằng điện trở trong (<strong>R_N = r</strong>).',
          '<strong>Lỗi sai hay gặp:</strong> Dùng U_N = E ngay cả khi mạch đang kín và nguồn có điện trở trong r ≠ 0.'
        ],
        p5: [
          'Cầu chì và aptomat (CB) tự động ngắt mạch ngay lập tức để bảo vệ thiết bị gia đình khi xảy ra hiện tượng đoản mạch.',
          'Đo điện trở trong của pin xe điện giúp đánh giá độ chai pin và tuổi thọ ắc quy.'
        ],
        exp: {
          type: 'ohm', name: 'Mạch điện kín & Hiện tượng sụt áp nguồn (E = 12 V, r = 2 Ω)',
          paramLbl: 'Điện trở R_N', min: 1, max: 20, step: 1, def: 6, unit: 'Ω',
          desc: 'Giảm điện trở mạch ngoài R_N để thấy dòng điện I chạy nhanh hơn, điện áp hai cực U_N = E − Ir sụt giảm và hiệu suất nguồn H giảm theo.',
          concl: 'Khi R_N = r = 2 Ω, công suất mạch ngoài đạt cực đại (18 W) với hiệu suất 50%.'
        },
        ex: {
          prob: 'Nguồn điện có E = 12 V, r = 1 Ω nối với điện trở ngoài R = 5 Ω. Tính cường độ dòng điện I, hiệu điện thế mạch ngoài U_N và hiệu suất H.',
          sol: 'I = E / (R + r) = 12 / (5 + 1) = <strong>2 A</strong>.<br>U_N = I·R = 2 · 5 = <strong>10 V</strong>.<br>Hiệu suất: H = R / (R + r) = 5 / 6 ≈ <strong>83,3%</strong>.'
        },
        quiz: {
          q: 'Một nguồn điện có suất điện động E và điện trở trong r. Để công suất tỏa nhiệt ở điện trở ngoài R đạt giá trị cực đại thì:',
          opts: ['R = 0', 'R = r', 'R = 2r', 'R càng lớn càng tốt'], ans: 1,
          exp: 'Theo bất đẳng thức Cauchy, P = E²·R / (R + r)² đạt cực đại P_max = E²/(4r) đúng tại R = r.'
        }
      },

      // --------------------------- LỚP 12 (9 BÀI) ---------------------------
      {
        grade: '12', ch: 'Chương 1 • Vật lí nhiệt', title: 'Bài 19: Nội năng & Định luật I Nhiệt động lực học', lab: 'gas',
        summary: 'Nội năng là tổng động năng và thế năng của các phân tử cấu tạo nên vật; nội năng thay đổi bằng hai cách: thực hiện công và truyền nhiệt.',
        p1: [
          '<strong>Nội năng (U):</strong> Phụ thuộc vào nhiệt độ T (quyết định động năng phân tử) và thể tích V (quyết định thế năng tương tác phân tử).',
          '<strong>Quy ước dấu (ĐL I):</strong> Vật NHẬN nhiệt (Q > 0) hoặc NHẬN công (A > 0); vật TRUYỀN nhiệt (Q < 0) hoặc THỰC HIỆN công (A < 0).'
        ],
        p2: [
          '<strong>Định luật I NĐLH:</strong> Độ biến thiên nội năng bằng tổng công và nhiệt lượng mà hệ nhận được: <strong>ΔU = A + Q</strong>.',
          '<strong>Nhiệt dung riêng (c):</strong> Nhiệt lượng cần truyền cho 1 kg chất tăng thêm 1 K (hoặc 1°C), đơn vị J/(kg·K).'
        ],
        formulas: [
          { eq: 'ΔU = A + Q', desc: 'Định luật I Nhiệt động lực học (J)' },
          { eq: 'Q = m · c · ΔT', desc: 'Nhiệt lượng thu vào / tỏa ra khi đổi nhiệt độ' },
          { eq: 'T(K) = t(°C) + 273,15', desc: 'Đổi từ nhiệt độ Celsius sang thang Kelvin' }
        ],
        p4: [
          '<strong>Mẹo giải nhanh:</strong> Ghi nhớ câu "Nhận dương (+), Sinh/Truyền âm (−)" để điền dấu A và Q không bao giờ nhầm.',
          '<strong>Lỗi sai hay gặp:</strong> Quên đổi dấu A thành âm khi khí dãn nở đẩy piston (khí sinh công).'
        ],
        p5: [
          'Động cơ nhiệt đốt trong (xe máy, ô tô) đốt nhiên liệu cung cấp Q để khí dãn nở sinh công cơ học quay bánh xe.',
          'Nước có nhiệt dung riêng rất lớn (4200 J/kg·K) nên được dùng làm chất tản nhiệt động cơ và điều hòa khí hậu vùng biển.'
        ],
        exp: {
          type: 'thermo1', name: 'Nén & Đốt nóng khí trong xi-lanh (ĐL I NĐLH)',
          paramLbl: 'Nhiệt lượng Q', min: -100, max: 200, step: 20, def: 80, unit: 'J',
          desc: 'Cung cấp nhiệt lượng Q (ngọn lửa) hoặc làm lạnh khí trong xi-lanh nhận công nén A = 50 J để theo dõi tốc độ chuyển động nhiệt của phân tử và độ tăng nội năng ΔU = A + Q.',
          concl: 'Nội năng tăng (ΔU > 0) làm các phân tử chuyển động hỗn loạn nhanh hơn và nhiệt độ tăng lên.'
        },
        ex: {
          prob: 'Truyền nhiệt lượng Q = 120 J cho một khối khí trong xi-lanh, khí nở ra thực hiện công 70 J đẩy piston. Tính độ biến thiên nội năng ΔU của khí.',
          sol: 'Khí nhận nhiệt nên Q = +120 J; khí thực hiện công nên A = −70 J.<br>Theo ĐL I NĐLH: ΔU = A + Q = −70 + 120 = <strong>+50 J</strong> (nội năng tăng 50 J).'
        },
        quiz: {
          q: 'Một khối khí nhận công nén 80 J và đồng thời truyền ra môi trường ngoài một nhiệt lượng 30 J. Độ biến thiên nội năng của khí là:',
          opts: ['+110 J', '+50 J', '−50 J', '−110 J'], ans: 1,
          exp: 'Nhận công ⇒ A = +80 J; truyền nhiệt ra ngoài ⇒ Q = −30 J ⇒ ΔU = 80 + (−30) = +50 J.'
        }
      },
      {
        grade: '12', ch: 'Chương 1 • Vật lí nhiệt', title: 'Bài 20: Nhiệt nóng chảy & Nhiệt hóa hơi', lab: 'gas',
        summary: 'Trong quá trình chuyển thể (nóng chảy, hóa hơi) của chất tinh khiết ở áp suất chuẩn, nhiệt độ giữ nguyên không đổi dù vẫn tiếp tục nhận nhiệt.',
        p1: [
          '<strong>Nhiệt nóng chảy riêng (λ):</strong> Nhiệt lượng cần để làm nóng chảy hoàn toàn 1 kg chất rắn tại nhiệt độ nóng chảy (J/kg).',
          '<strong>Nhiệt hóa hơi riêng (L):</strong> Nhiệt lượng cần để làm hóa hơi hoàn toàn 1 kg chất lỏng tại nhiệt độ sôi (J/kg).'
        ],
        p2: [
          'Trên đồ thị nhiệt độ theo thời gian, các giai đoạn chuyển thể là những <strong>đoạn nằm ngang</strong> (toàn bộ nhiệt lượng dùng để phá vỡ liên kết giữa các phân tử).',
          'Nước đá tan ở 0°C (λ ≈ 3,34×10⁵ J/kg) và nước sôi ở 100°C (L ≈ 2,26×10⁶ J/kg tại 1 atm).'
        ],
        formulas: [
          { eq: 'Q_nc = λ · m', desc: 'Nhiệt lượng nóng chảy hoàn toàn (J)' },
          { eq: 'Q_hh = L · m', desc: 'Nhiệt lượng hóa hơi hoàn toàn (J)' },
          { eq: 'Q_tổng = mcΔT + λm', desc: 'Tổng nhiệt lượng khi vừa tăng nhiệt vừa chuyển thể' }
        ],
        p4: [
          '<strong>Mẹo giải nhanh:</strong> Luôn vẽ sơ đồ các giai đoạn nhiệt độ (VD: đá −10°C → đá 0°C → nước 0°C → nước 100°C) để không sót nhiệt lượng chuyển thể!',
          '<strong>Lỗi sai hay gặp:</strong> Bỏng do hơi nước 100°C nặng hơn bỏng nước sôi 100°C vì hơi nước còn tỏa thêm nhiệt ngưng tụ rất lớn L·m.'
        ],
        p5: [
          'Cơ thể người tiết mồ hôi bay hơi lấy đi nhiệt hóa hơi giúp hạ thân nhiệt hiệu quả khi trời nóng.',
          'Hệ thống điều hòa không khí và tủ lạnh hoạt động dựa trên chu trình bay hơi (thu nhiệt trong phòng) và ngưng tụ (tỏa nhiệt ngoài trời) của gas lạnh.'
        ],
        exp: {
          type: 'phase', name: 'Đường cong gia nhiệt nước đá (−20°C → 120°C)',
          paramLbl: 'Nhiệt cấp Q', min: 0, max: 100, step: 2, def: 40, unit: '%',
          desc: 'Kéo thanh nhiệt lượng Q cấp cho khối nước đá để thấy 2 đoạn nằm ngang đặc trưng: nóng chảy ở 0°C (Rắn → Lỏng) và sôi ở 100°C (Lỏng → Hơi).',
          concl: 'Trong suốt thời gian nóng chảy và sôi, nhiệt độ của chất tinh khiết hoàn toàn không thay đổi.'
        },
        ex: {
          prob: 'Tính nhiệt lượng cần thiết để làm nóng chảy hoàn toàn 2 kg nước đá ở 0°C rồi đun nóng nước đó lên 50°C. Biết λ = 3,34×10⁵ J/kg, c = 4200 J/(kg·K).',
          sol: 'Nhiệt nóng chảy: Q₁ = λ·m = 3,34×10⁵ · 2 = 668.000 J.<br>Nhiệt đun nóng: Q₂ = m·c·ΔT = 2 · 4200 · 50 = 420.000 J.<br>Tổng: Q = Q₁ + Q₂ = <strong>1.088.000 J (1,088 MJ)</strong>.'
        },
        quiz: {
          q: 'Trong quá trình nước tinh khiết đang sôi ở áp suất 1 atm, nhiệt độ của nước sẽ thay đổi như thế nào nếu tiếp tục đun?',
          opts: ['Tăng liên tục', 'Giảm nhẹ', 'Giữ nguyên không đổi ở 100°C', 'Tăng rồi giảm'], ans: 2,
          exp: 'Khi đang sôi (hóa hơi), toàn bộ nhiệt lượng cung cấp dùng để thắng lực liên kết phân tử tạo thành hơi nên nhiệt độ giữ nguyên 100°C.'
        }
      },
      {
        grade: '12', ch: 'Chương 2 • Khí lí tưởng', title: 'Bài 21: Định luật Boyle & Charles', lab: 'gas',
        summary: 'Hai định luật thực nghiệm quan trọng mô tả quá trình đẳng nhiệt (nhiệt độ không đổi) và quá trình đẳng áp (áp suất không đổi) của một lượng khí xác định.',
        p1: [
          '<strong>Quá trình đẳng nhiệt (T = const):</strong> Áp suất tỉ lệ nghịch với thể tích (Định luật Boyle); đường đẳng nhiệt trên hệ tọa độ p–V là một nhánh đường cong <strong>hypebol</strong>.',
          '<strong>Quá trình đẳng áp (p = const):</strong> Thể tích tỉ lệ thuận với nhiệt độ tuyệt đối T tính theo Kelvin (Định luật Charles).'
        ],
        p2: [
          'Trên hệ tọa độ p–V, đường đẳng nhiệt ở nhiệt độ cao hơn nằm ở phía trên (xa gốc tọa độ hơn).',
          'Nhiệt độ không tuyệt đối 0 K (−273,15°C) là giới hạn nhiệt độ thấp nhất mà tại đó động năng nhiệt phân tử tiến về 0.'
        ],
        formulas: [
          { eq: 'p₁ · V₁ = p₂ · V₂', desc: 'Định luật Boyle (đẳng nhiệt, T = const)' },
          { eq: 'V₁ / T₁ = V₂ / T₂', desc: 'Định luật Charles (đẳng áp, p = const; T theo K)' },
          { eq: 'p₁ / T₁ = p₂ / T₂', desc: 'Quá trình đẳng tích (V = const; T theo K)' }
        ],
        p4: [
          '<strong>Mẹo giải nhanh:</strong> Trong p₁V₁ = p₂V₂ hai vế có thể dùng chung bất kì đơn vị áp suất (atm, Pa, mmHg) và thể tích (L, cm³) nào miễn giống nhau.',
          '<strong>Lỗi sai hay gặp:</strong> Thay trực tiếp nhiệt độ °C vào công thức Charles V₁/T₁ = V₂/T₂ mà quên cộng 273 để đổi sang Kelvin!'
        ],
        p5: [
          'Hoạt động hít thở của phổi người: cơ hoành hạ xuống làm tăng thể tích lồng ngực ⇒ áp suất phổi giảm ⇒ không khí tràn vào (ĐL Boyle).',
          'Khinh khí cầu đốt nóng không khí làm thể tích nở ra, khối lượng riêng giảm để bay lên (ĐL Charles).'
        ],
        exp: {
          type: 'boyle', name: 'Nén đẳng nhiệt xi-lanh & Đường cong Hypebol p–V',
          paramLbl: 'Thể tích V', min: 1.0, max: 5.0, step: 0.2, def: 2.5, unit: 'L',
          desc: 'Đẩy piston thu nhỏ thể tích V (nhiệt độ giữ nguyên 300 K) để thấy áp suất p tăng vọt theo đường cong hypebol p·V = const.',
          concl: 'Ở nhiệt độ không đổi, khi nén thể tích giảm 2 lần thì áp suất khí tăng đúng 2 lần.'
        },
        ex: {
          prob: 'Một lượng khí có thể tích 6 lít ở áp suất 1 atm. Nén đẳng nhiệt lượng khí này xuống còn 2 lít thì áp suất mới bằng bao nhiêu?',
          sol: 'Áp dụng Định luật Boyle: p₁V₁ = p₂V₂ ⇒ 1 · 6 = p₂ · 2 ⇒ p₂ = <strong>3 atm</strong>.'
        },
        quiz: {
          q: 'Trong quá trình đẳng áp của một lượng khí lí tưởng xác định, khi nhiệt độ tuyệt đối T (Kelvin) tăng lên 2 lần thì thể tích V sẽ:',
          opts: ['Giảm 2 lần', 'Không đổi', 'Tăng 2 lần', 'Tăng 4 lần'], ans: 2,
          exp: 'Theo Định luật Charles (V/T = const), thể tích V tỉ lệ thuận với nhiệt độ tuyệt đối T (K).'
        }
      },
      {
        grade: '12', ch: 'Chương 2 • Khí lí tưởng', title: 'Bài 22: Phương trình trạng thái Khí lí tưởng', lab: 'gas',
        summary: 'Liên hệ đồng thời 3 thông số trạng thái (p, V, T) của khối khí lí tưởng và giải thích áp suất, nhiệt độ ở mức độ vi mô theo thuyết động học phân tử.',
        p1: [
          '<strong>Mô hình khí lí tưởng:</strong> Các phân tử coi là chất điểm, chỉ tương tác khi va chạm hoàn toàn đàn hồi với nhau và với thành bình.',
          '<strong>Bản chất nhiệt độ tuyệt đối:</strong> Nhiệt độ T tỉ lệ thuận trực tiếp với động năng tịnh tiến trung bình của phân tử khí (W_đ = 3/2·k·T).'
        ],
        p2: [
          '<strong>Phương trình Clapeyron:</strong> p·V = n·R·T liên kết áp suất, thể tích, số mol khí và nhiệt độ tuyệt đối.',
          'Áp suất khí tăng khi mật độ phân tử μ tăng hoặc động năng trung bình của phân tử tăng (p = ⅓·μ·m·v²_tb).'
        ],
        formulas: [
          { eq: 'p₁V₁ / T₁ = p₂V₂ / T₂', desc: 'Phương trình trạng thái khí lí tưởng' },
          { eq: 'p · V = n · R · T', desc: 'Clapeyron (R = 8,31 J/mol·K nếu p: Pa, V: m³)' },
          { eq: 'W_đ(tb) = (3/2) · k · T', desc: 'Động năng trung bình phân tử (k = 1,38×10⁻²³ J/K)' },
          { eq: 'p = ⅓ · μ · m · v²_tb', desc: 'Áp suất khí theo mô hình động học phân tử' }
        ],
        p4: [
          '<strong>Mẹo đơn vị Clapeyron:</strong> Nếu dùng p (Pa), V (m³) thì R = 8,31; nếu dùng p (atm), V (lít) thì R = 0,082.',
          '<strong>Lỗi sai hay gặp:</strong> Quên đổi thể tích từ lít sang m³ (1 m³ = 1000 lít) khi sử dụng R = 8,31 J/(mol·K).'
        ],
        p5: [
          'Bơm lốp ô tô không bơm quá căng vào mùa hè vì nhiệt độ mặt đường tăng làm áp suất khí trong lốp tăng cao dễ nổ lốp.',
          'Thiết kế bình khí nén oxy y tế, bình lặn biển và nồi áp suất nấu chín thực phẩm nhanh.'
        ],
        exp: {
          type: 'idealgas', name: 'Động học phân tử khí lí tưởng theo nhiệt độ T',
          paramLbl: 'Nhiệt độ T', min: 150, max: 600, step: 25, def: 300, unit: 'K',
          desc: 'Tăng nhiệt độ tuyệt đối T của bình kín để quan sát các phân tử khí chuyển động nhanh hơn (màu chuyển xanh → đỏ) và va đập vào thành bình gây áp suất p tăng tỉ lệ thuận.',
          concl: 'Động năng trung bình của phân tử khí tỉ lệ thuận với nhiệt độ tuyệt đối T.'
        },
        ex: {
          prob: 'Một bình kín thể tích 10 lít chứa 0,5 mol khí lí tưởng ở nhiệt độ 27°C. Tính áp suất khí trong bình (lấy R = 8,31 J/mol·K).',
          sol: 'Đổi V = 0,01 m³; T = 27 + 273 = 300 K.<br>p = nRT / V = (0,5 · 8,31 · 300) / 0,01 = <strong>124.650 Pa (≈ 1,23 atm)</strong>.'
        },
        quiz: {
          q: 'Động năng tịnh tiến trung bình của phân tử khí lí tưởng phụ thuộc trực tiếp vào đại lượng nào?',
          opts: ['Thể tích bình chứa', 'Nhiệt độ tuyệt đối T', 'Khối lượng mol phân tử', 'Hình dạng bình chứa'], ans: 1,
          exp: 'W_đ = (3/2)·k·T chỉ phụ thuộc vào nhiệt độ tuyệt đối T (không phụ thuộc loại khí hay kích thước bình).'
        }
      },
      {
        grade: '12', ch: 'Chương 3 • Từ trường', title: 'Bài 23: Lực từ tác dụng lên dây dẫn & Hạt mang điện', lab: 'lorentz',
        summary: 'Từ trường tác dụng lực Ampère lên đoạn dây dẫn mang dòng điện và lực Lorentz lên hạt tích điện chuyển động theo quy tắc bàn tay trái.',
        p1: [
          '<strong>Cảm ứng từ (B⃗):</strong> Đại lượng vectơ đặc trưng cho từ trường về phương diện tác dụng lực, đơn vị Tesla (T).',
          '<strong>Quy tắc bàn tay trái:</strong> Đặt bàn tay trái sao cho đường sức B⃗ xuyên vào lòng bàn tay, chiều từ cổ tay đến ngón tay là chiều dòng I thì ngón cái choãi 90° chỉ chiều lực từ F⃗.'
        ],
        p2: [
          'Lực từ F = B·I·L·sinα đạt cực đại khi dây dẫn vuông góc đường sức từ (α = 90°) và <strong>bằng 0 khi dây song song từ trường</strong> (α = 0°).',
          'Lực Lorentz luôn vuông góc với vận tốc v⃗ nên không làm thay đổi độ lớn vận tốc hạt mà chỉ bẻ cong quỹ đạo hạt thành đường tròn trong từ trường đều.'
        ],
        formulas: [
          { eq: 'F = B · I · L · sinα', desc: 'Lực từ Ampère (N); B(T), I(A), L(m)' },
          { eq: 'f_L = |q| · v · B · sinα', desc: 'Lực Lorentz tác dụng lên hạt mang điện' },
          { eq: 'R = m·v / (|q|·B)', desc: 'Bán kính quỹ đạo tròn của hạt trong từ trường đều' }
        ],
        p4: [
          '<strong>Mẹo giải nhanh:</strong> Với hạt mang điện âm (electron e⁻), chiều từ cổ tay đến ngón tay trong quy tắc bàn tay trái đặt NGƯỢC chiều vận tốc v⃗.',
          '<strong>Lỗi sai hay gặp:</strong> Quên hệ số sinα khi dây dẫn đặt hợp với đường sức từ góc khác 90°.'
        ],
        p5: [
          'Động cơ điện một chiều/xoay chiều, loa điện động và đồng hồ đo điện kế khung quay hoạt động dựa trên lực Ampère.',
          'Máy gia tốc hạt, khối phổ kế phân tích đồng vị và từ trường Trái Đất làm lệch gió Mặt Trời tạo cực quang (lực Lorentz).'
        ],
        exp: {
          type: 'ampere', name: 'Cân dòng điện & Lực từ Ampère trong từ trường đều B (⊗)',
          paramLbl: 'Dòng điện I', min: -10, max: 10, step: 1, def: 5, unit: 'A',
          desc: 'Thay đổi cường độ và đảo chiều dòng điện I chạy qua thanh dẫn treo trong từ trường B hướng vào mặt phẳng (⊗) để quan sát thanh dẫn bị đẩy lệch sang trái/phải.',
          concl: 'Đảo chiều dòng điện I làm lực từ F đổi chiều ngược lại; độ lớn F tỉ lệ thuận với I.'
        },
        ex: {
          prob: 'Đoạn dây dẫn dài L = 0,5 m mang dòng điện I = 4 A đặt vuông góc với từ trường đều B = 0,2 T. Tính độ lớn lực từ tác dụng lên đoạn dây.',
          sol: 'Vì dây vuông góc B nên sin90° = 1.<br>F = B · I · L · sin90° = 0,2 · 4 · 0,5 · 1 = <strong>0,4 N</strong>.'
        },
        quiz: {
          q: 'Đặt một đoạn dây dẫn mang dòng điện SONG SONG với các đường sức của từ trường đều thì lực từ tác dụng lên dây có độ lớn:',
          opts: ['Cực đại F = BIL', 'Bằng 0', 'Bằng ½BIL', 'Phụ thuộc chiều dòng điện'], ans: 1,
          exp: 'Khi dây song song với B⃗ thì góc α = 0° (hoặc 180°) ⇒ sinα = 0 ⇒ lực từ F = 0.'
        }
      },
      {
        grade: '12', ch: 'Chương 3 • Từ trường', title: 'Bài 24: Hiện tượng Cảm ứng điện từ Faraday', lab: 'faraday',
        summary: 'Khi từ thông gửi qua một mạch kín biến thiên theo thời gian, trong mạch xuất hiện suất điện động và dòng điện cảm ứng chống lại sự biến thiên đó.',
        p1: [
          '<strong>Từ thông (Φ):</strong> Đặc trưng cho số đường sức từ xuyên qua diện tích S của vòng dây: Φ = N·B·S·cosα (đơn vị Vêbe, Wb).',
          '<strong>Điều kiện xuất hiện dòng cảm ứng:</strong> Từ thông Φ qua mạch kín PHẢI biến thiên (nếu nam châm đứng yên trong cuộn dây thì không có dòng điện!).'
        ],
        p2: [
          '<strong>Định luật Faraday:</strong> Độ lớn suất điện động cảm ứng tỉ lệ thuận với tốc độ biến thiên từ thông: |e_c| = |ΔΦ / Δt|.',
          '<strong>Định luật Lenz:</strong> Dòng điện cảm ứng có chiều sao cho từ trường do nó sinh ra <strong>chống lại nguyên nhân</strong> (sự tăng/giảm từ thông) sinh ra nó.'
        ],
        formulas: [
          { eq: 'Φ = N · B · S · cosα', desc: 'Từ thông qua N vòng dây (Wb); α = (n⃗, B⃗)' },
          { eq: 'e_c = −ΔΦ / Δt', desc: 'Định luật Faraday – Lenz (V)' },
          { eq: 'i_c = |e_c| / R', desc: 'Cường độ dòng điện cảm ứng trong mạch kín (A)' }
        ],
        p4: [
          '<strong>Mẹo nhớ góc α:</strong> α là góc giữa B⃗ và <strong>pháp tuyến n⃗</strong> của mặt phẳng khung dây (KHÔNG phải góc hợp với mặt phẳng khung; nếu đề cho góc β với mặt phẳng thì α = 90° − β!).',
          '<strong>Lỗi sai hay gặp:</strong> Quên nhân số vòng dây N khi tính từ thông hoặc quên đổi diện tích S từ cm² sang m² (chia 10⁴).'
        ],
        p5: [
          'Máy phát điện xoay chiều trong các nhà máy thủy điện, điện gió, nhiệt điện cung cấp toàn bộ điện năng cho nhân loại.',
          'Bếp từ nấu chín thức ăn nhờ dòng điện cảm ứng Foucault, sạc không dây điện thoại và đàn guitar điện.'
        ],
        exp: {
          type: 'faraday', name: 'Đưa nam châm qua ống dây kín & Kim điện kế',
          paramLbl: 'Tốc độ đẩy v', min: 0.5, max: 5.0, step: 0.5, def: 2.0, unit: 'x',
          desc: 'Tăng tốc độ đưa nam châm qua lại ống dây để thấy từ thông biến thiên nhanh hơn, làm kim điện kế lệch mạnh hơn và bóng đèn sáng rực lên.',
          concl: 'Suất điện động cảm ứng tỉ lệ thuận với tốc độ biến thiên từ thông |ΔΦ/Δt|.'
        },
        ex: {
          prob: 'Một khung dây gồm 100 vòng, diện tích mỗi vòng 20 cm² đặt vuông góc với từ trường đều. Trong 0,05 s, cảm ứng từ giảm đều từ 0,4 T về 0. Tính độ lớn suất điện động cảm ứng.',
          sol: 'Đổi S = 20×10⁻⁴ m²; α = 0° (vuông góc mặt khung ⇒ song song pháp tuyến).<br>|ΔΦ| = N·S·|ΔB| = 100 · 20×10⁻⁴ · 0,4 = 0,08 Wb.<br>|e_c| = |ΔΦ| / Δt = 0,08 / 0,05 = <strong>1,6 V</strong>.'
        },
        quiz: {
          q: 'Đưa cực Bắc (N) của một thanh nam châm lại gần một vòng dây kín, mặt vòng dây đối diện nam châm sẽ trở thành cực từ nào?',
          opts: ['Cực Bắc (để đẩy nam châm lại)', 'Cực Nam (để hút nam châm)', 'Không có cực từ', 'Đổi cực liên tục'], ans: 0,
          exp: 'Theo Định luật Lenz, dòng cảm ứng chống lại sự lại gần của cực Bắc nên tạo ra mặt cực Bắc đối diện để đẩy nam châm ra.'
        }
      },
      {
        grade: '12', ch: 'Chương 3 • Từ trường', title: 'Bài 25: Dòng điện xoay chiều & Máy biến áp', lab: 'faraday',
        summary: 'Dòng điện biến thiên điều hòa theo thời gian được tạo bởi máy phát điện xoay chiều và biến đổi điện áp hiệu quả bằng máy biến áp để truyền tải đi xa.',
        p1: [
          '<strong>Giá trị hiệu dụng:</strong> Dòng xoay chiều lưới điện Việt Nam có tần số f = 50 Hz (đổi chiều 100 lần/giây) và điện áp hiệu dụng U = 220 V (biên độ U₀ = 220√2 ≈ 311 V).',
          '<strong>Máy biến áp:</strong> Hoạt động dựa trên hiện tượng cảm ứng điện từ, làm thay đổi điện áp xoay chiều mà <strong>không làm thay đổi tần số f</strong>.'
        ],
        p2: [
          '<strong>Tăng áp (N₂ > N₁):</strong> Nâng điện áp trước khi truyền tải điện đi xa nhằm giảm mạnh công suất hao phí tỏa nhiệt trên đường dây (ΔP = P²·R / U²).',
          'Nếu tăng điện áp truyền tải lên n lần thì công suất hao phí trên đường dây giảm đi <strong>n² lần</strong>.'
        ],
        formulas: [
          { eq: 'U = U₀ / √2 ; I = I₀ / √2', desc: 'Giá trị hiệu dụng và cực đại của dòng xoay chiều' },
          { eq: 'U₁ / U₂ = N₁ / N₂ = I₂ / I₁', desc: 'Công thức máy biến áp lí tưởng' },
          { eq: 'ΔP = P² · R / U²', desc: 'Công suất hao phí tỏa nhiệt trên đường dây tải điện' }
        ],
        p4: [
          '<strong>Mẹo giải nhanh:</strong> Các chỉ số trên vôn kế, ampe kế và nhãn thiết bị điện (220 V – 50 Hz) luôn là <strong>giá trị hiệu dụng</strong>.',
          '<strong>Lỗi sai hay gặp:</strong> Cắm máy biến áp vào nguồn điện một chiều (pin, ắc quy) – máy biến áp KHÔNG hoạt động với dòng một chiều không đổi vì ΔΦ = 0!'
        ],
        p5: [
          'Hệ thống lưới điện siêu cao áp 500 kV Bắc – Nam nâng áp để giảm tổn thất điện năng trên quãng đường hàng nghìn km.',
          'Bộ sạc điện thoại, máy tính và các trạm biến áp hạ áp từ 22 kV xuống 220 V cấp cho khu dân cư.'
        ],
        exp: {
          type: 'ac_trans', name: 'Máy biến áp lí tưởng & Dạng sóng xoay chiều U₁, U₂',
          paramLbl: 'Tỉ số N₂/N₁', min: 0.25, max: 3.0, step: 0.25, def: 2.0, unit: 'x',
          desc: 'Điều chỉnh tỉ số vòng dây thứ cấp/sơ cấp (N₂/N₁) để xem máy hoạt động ở chế độ Hạ áp (< 1) hay Tăng áp (> 1) qua biên độ sóng U₂ mà tần số giữ nguyên.',
          concl: 'Điện áp đầu ra U₂ = U₁·(N₂/N₁) thay đổi tỉ lệ thuận với số vòng dây nhưng tần số sóng giữ nguyên.'
        },
        ex: {
          prob: 'Một máy biến áp lí tưởng có cuộn sơ cấp N₁ = 1000 vòng nối vào điện áp xoay chiều 220 V. Muốn lấy ra điện áp 11 V ở cuộn thứ cấp thì N₂ phải bằng bao nhiêu?',
          sol: 'Áp dụng U₁ / U₂ = N₁ / N₂ ⇒ 220 / 11 = 1000 / N₂ ⇒ N₂ = 1000 / 20 = <strong>50 vòng</strong>.'
        },
        quiz: {
          q: 'Trong truyền tải điện năng đi xa, nếu tăng điện áp ở nơi phát lên 10 lần (giữ nguyên công suất phát) thì công suất hao phí tỏa nhiệt trên dây dẫn giảm:',
          opts: ['10 lần', '20 lần', '50 lần', '100 lần'], ans: 3,
          exp: 'Công suất hao phí ΔP = P²·R / U² tỉ lệ nghịch với U², nên tăng U lên 10 lần thì ΔP giảm 10² = 100 lần.'
        }
      },
      {
        grade: '12', ch: 'Chương 4 • Hạt nhân', title: 'Bài 26: Năng lượng liên kết & Phản ứng hạt nhân', lab: 'decay',
        summary: 'Khối lượng hạt nhân luôn nhỏ hơn tổng khối lượng các nucleon tạo nên nó (độ hụt khối Δm); năng lượng liên kết riêng quyết định mức độ bền vững của hạt nhân.',
        p1: [
          '<strong>Cấu tạo hạt nhân ᴬ_Z X:</strong> Gồm Z proton và N = A − Z neutron (tổng A nucleon), liên kết chặt bằng lực hạt nhân tầm rất ngắn (~10⁻¹⁵ m).',
          '<strong>Độ hụt khối (Δm):</strong> Sự chênh lệch giữa tổng khối lượng các nucleon riêng lẻ và khối lượng hạt nhân tạo thành.'
        ],
        p2: [
          '<strong>Năng lượng liên kết riêng (W_lkr = W_lk / A):</strong> Hạt nhân có W_lkr càng lớn thì càng bền vững; bền vững nhất là các hạt nhân trung bình (50 ≤ A ≤ 80, đỉnh là ⁵⁶Fe).',
          '<strong>Phân hạch & Nhiệt hạch:</strong> Hạt nhân rất nặng (U-235) tách ra hoặc hạt nhân rất nhẹ (H-2, H-3) kết hợp lại đều tạo hạt nhân bền hơn và tỏa năng lượng khổng lồ.'
        ],
        formulas: [
          { eq: 'Δm = Z·m_p + (A−Z)·m_n − m_X', desc: 'Độ hụt khối của hạt nhân (amu)' },
          { eq: 'W_lk = Δm · c² ≈ Δm(amu) · 931,5 MeV', desc: 'Năng lượng liên kết (MeV)' },
          { eq: 'W_lkr = W_lk / A', desc: 'Năng lượng liên kết riêng (MeV/nucleon)' },
          { eq: 'ΔE = (m_trước − m_sau) · c²', desc: 'Năng lượng tỏa ra (>0) hoặc thu vào (<0)' }
        ],
        p4: [
          '<strong>Mẹo giải nhanh:</strong> Đổi 1 amu·c² = 931,5 MeV; khi so sánh độ bền vững của 2 hạt nhân phải so <strong>W_lkr = W_lk/A</strong> chứ KHÔNG so W_lk!',
          '<strong>Lỗi sai hay gặp:</strong> Cân bằng phản ứng hạt nhân quên áp dụng đồng thời bảo toàn số khối A (chỉ số trên) và bảo toàn điện tích Z (chỉ số dưới).'
        ],
        p5: [
          'Nhà máy điện hạt nhân dùng phản ứng phân hạch có kiểm soát của ²³⁵U tạo điện năng không phát thải CO₂.',
          'Năng lượng của Mặt Trời và các ngôi sao sinh ra từ phản ứng nhiệt hạch tổng hợp Hydrogen thành Helium.'
        ],
        exp: {
          type: 'binding', name: 'Đường cong Năng lượng liên kết riêng (W_lk / A)',
          paramLbl: 'Số khối A', min: 2, max: 238, step: 2, def: 56, unit: '',
          desc: 'Di chuyển thanh trượt số khối A từ nhẹ (H, He) đến nặng (U-235) trên đường cong bền vững để thấy vùng Nhiệt hạch (A < 56), đỉnh bền vững nhất Fe-56 và vùng Phân hạch (A > 200).',
          concl: 'Hạt nhân có số khối trung bình quanh ⁵⁶Fe (≈ 8,8 MeV/nucleon) là bền vững nhất trong tự nhiên.'
        },
        ex: {
          prob: 'Hạt nhân α (⁴₂He) có độ hụt khối Δm = 0,0304 amu. Tính năng lượng liên kết và năng lượng liên kết riêng của hạt nhân α.',
          sol: 'Năng lượng liên kết: W_lk = 0,0304 · 931,5 ≈ <strong>28,32 MeV</strong>.<br>Năng lượng liên kết riêng: W_lkr = 28,32 / 4 ≈ <strong>7,08 MeV/nucleon</strong>.'
        },
        quiz: {
          q: 'Đại lượng nào sau đây đặc trưng trực tiếp cho mức độ bền vững của một hạt nhân nguyên tử?',
          opts: ['Số khối A', 'Độ hụt khối Δm', 'Năng lượng liên kết riêng (W_lk / A)', 'Điện tích hạt nhân Z'], ans: 2,
          exp: 'Hạt nhân càng bền vững khi năng lượng liên kết tính cho mỗi nucleon (W_lk / A) càng lớn.'
        }
      },
      {
        grade: '12', ch: 'Chương 4 • Hạt nhân', title: 'Bài 27: Hiện tượng Phóng xạ & Chu kì bán rã', lab: 'decay',
        summary: 'Quá trình phân rã tự phát của hạt nhân không bền thành hạt nhân mới kèm tia phóng xạ (α, β⁻, β⁺, γ), tuân theo quy luật hàm mũ với chu kì bán rã T đặc trưng.',
        p1: [
          '<strong>Bản chất phóng xạ:</strong> Là quá trình tự phát, ngẫu nhiên và hoàn toàn <strong>không phụ thuộc</strong> các yếu tố bên ngoài như nhiệt độ, áp suất hay liên kết hóa học.',
          '<strong>Chu kì bán rã (T):</strong> Khoảng thời gian để một nửa số hạt nhân phóng xạ ban đầu bị phân rã thành hạt nhân khác.'
        ],
        p2: [
          '<strong>Tia α (⁴₂He):</strong> Đâm xuyên kém (bị giấy chặn), ion hóa mạnh. <strong>Tia β (e⁻/e⁺):</strong> Xuyên qua giấy, bị tấm nhôm chặn. <strong>Tia γ (sóng điện từ):</strong> Không mang điện, đâm xuyên cực mạnh (cần chì dày).',
          'Độ phóng xạ H = λ·N giảm theo quy luật hàm mũ giống số hạt nhân còn lại N(t); đơn vị Becơren (1 Bq = 1 phân rã/giây).'
        ],
        formulas: [
          { eq: 'N(t) = N₀ · 2^(−t/T) = N₀ · e^(−λt)', desc: 'Số hạt nhân mẹ còn lại sau thời gian t' },
          { eq: 'ΔN = N₀ · [1 − 2^(−t/T)]', desc: 'Số hạt nhân đã phân rã (= số hạt nhân con)' },
          { eq: 'λ = ln(2) / T ≈ 0,693 / T', desc: 'Hằng số phóng xạ (s⁻¹)' },
          { eq: 'H(t) = λ · N(t) = H₀ · 2^(−t/T)', desc: 'Độ phóng xạ của mẫu chất (Bq)' }
        ],
        p4: [
          '<strong>Mẹo giải nhanh:</strong> Sau 1T còn 50%, sau 2T còn 25%, sau 3T còn 12,5% (phân rã 87,5%). Tỉ số hạt con / hạt mẹ = 2^(t/T) − 1.',
          '<strong>Lỗi sai hay gặp:</strong> Đọc không kỹ đề hỏi "số hạt/khối lượng CÒN LẠI" hay "ĐÃ PHÂN RÃ" dẫn tới chọn đáp án bù.'
        ],
        p5: [
          'Định tuổi cổ vật khảo cổ bằng đồng vị Carbon-14 (T = 5730 năm) và tuổi đá địa chất bằng Uranium-238.',
          'Y học hạt nhân dùng đồng vị I-131 điều trị bệnh tuyến giáp, xạ trị ung thư bằng tia gamma và chụp PET-CT.'
        ],
        exp: {
          type: 'decay', name: 'Mô phỏng Phân rã phóng xạ & Đồ thị N(t) = N₀·2^(−t/T)',
          paramLbl: 'Thời gian t', min: 0, max: 4.0, step: 0.25, def: 1.0, unit: 'T',
          desc: 'Kéo thời gian t theo đơn vị chu kì bán rã T (từ 0T đến 4T) để đếm trực tiếp số hạt nhân mẹ còn lại (xanh) chuyển hóa thành hạt nhân con (vàng) khớp khít đường hàm mũ.',
          concl: 'Cứ sau mỗi chu kì bán rã T, số hạt nhân mẹ giảm đi đúng một nửa (100% → 50% → 25% → 12,5% → 6,25%).'
        },
        ex: {
          prob: 'Một mẫu đồng vị phóng xạ I-131 ban đầu có khối lượng m₀ = 40 g, chu kì bán rã T = 8 ngày. Sau 24 ngày, khối lượng I-131 còn lại và đã phân rã là bao nhiêu?',
          sol: 'Số chu kì: t / T = 24 / 8 = 3.<br>Khối lượng còn lại: m = m₀ · 2⁻³ = 40 / 8 = <strong>5 g</strong>.<br>Khối lượng đã phân rã: Δm = 40 − 5 = <strong>35 g</strong>.'
        },
        quiz: {
          q: 'Sau khoảng thời gian bằng 3 lần chu kì bán rã (t = 3T), phần trăm số hạt nhân phóng xạ ĐÃ BỊ PHÂN RÃ là:',
          opts: ['12,5%', '25,0%', '75,0%', '87,5%'], ans: 3,
          exp: 'Sau 3T số hạt nhân còn lại là (1/2)³ = 1/8 = 12,5% ⇒ phần trăm ĐÃ PHÂN RÃ là 100% − 12,5% = 87,5%.'
        }
      }
    ];

    const currState = {
      grade: 'all', idx: 0, viewed: new Set([0]), quizCorrect: new Set(),
      sliderVal: 6, t: 0, playing: true, decaySeed: Array.from({ length: 64 }, (_, i) => ((i * 37 + 13) % 64) / 64)
    };

    function currFilterGrade(g) {
      currState.grade = g;
      ['all', '10', '11', '12'].forEach(k => {
        const b = document.getElementById('curr-f-' + k);
        if (b) b.className = k === g ? 'curr-grade-btn px-3 py-1.5 rounded-lg bg-sky-500/20 text-sky-300 border border-sky-500/50 font-bold transition' : 'curr-grade-btn px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 font-semibold transition';
      });
      currRenderList();
    }

    function currFilterSection(sec) {
      ['p1', 'p2', 'p3', 'p4', 'p5'].forEach(id => document.getElementById('curr-sec-' + id)?.classList.toggle('hidden', sec !== 'all' && sec !== id));
      ['all', 'p1', 'p2', 'p3', 'p4', 'p5'].forEach(k => {
        const b = document.getElementById('curr-st-' + k);
        if (b) b.className = k === sec ? 'curr-sec-btn px-2.5 py-1 rounded-lg bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 font-bold transition' : 'curr-sec-btn px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 border border-slate-700 font-medium transition';
      });
    }

    function currRenderList() {
      const box = document.getElementById('curr-lesson-list'); if (!box) return;
      const q = navNormalizeVN(document.getElementById('curr-search')?.value || '');
      const list = PHYS_DB.map((it, idx) => ({ it, idx })).filter(({ it }) => {
        const matchGrade = currState.grade === 'all' || it.grade === currState.grade;
        const hay = navNormalizeVN(it.title + ' ' + it.ch + ' ' + it.summary + ' ' + it.formulas.map(f => f.eq).join(' '));
        return matchGrade && (!q || hay.includes(q));
      });
      if (!list.length) {
        box.innerHTML = '<div class="text-center py-8 text-xs text-slate-500">Không tìm thấy bài học phù hợp.</div>';
        return;
      }
      box.innerHTML = list.map(({ it, idx }) => {
        const active = idx === currState.idx;
        const viewed = currState.viewed.has(idx);
        const mastered = currState.quizCorrect.has(idx);
        const gCol = it.grade === '10' ? 'text-cyan-400' : it.grade === '11' ? 'text-emerald-400' : 'text-amber-400';
        return `<button onclick="currSelectLesson(${idx})" class="w-full text-left p-2.5 rounded-xl border transition ${active ? 'bg-sky-500/20 border-sky-500/60 text-white shadow-md shadow-sky-500/10' : 'bg-navy-900/70 border-slate-800 text-slate-300 hover:border-slate-600'}">
          <div class="flex items-center justify-between text-[10px] mb-0.5">
            <span class="${gCol} font-bold">Lớp ${it.grade} • ${it.ch.split('•')[1]?.trim() || it.ch}</span>
            <span class="font-mono">${mastered ? '<span class="text-amber-400" title="Đã trả lời đúng trắc nghiệm">★</span>' : viewed ? '<span class="text-emerald-400">✓</span>' : ''}</span>
          </div>
          <div class="text-xs font-semibold line-clamp-1">${it.title}</div>
        </button>`;
      }).join('');
    }

    function currSelectLesson(idx) {
      currState.idx = Math.max(0, Math.min(PHYS_DB.length - 1, idx));
      currState.viewed.add(currState.idx);
      currState.t = 0;
      currState.playing = true;
      const playBtn = document.getElementById('curr-demo-play-btn');
      if (playBtn) playBtn.textContent = '⏸ Dừng';

      const it = PHYS_DB[currState.idx];
      document.getElementById('curr-progress-badge').textContent = `Đã xem: ${currState.viewed.size}/27`;
      const navCurrProg = document.getElementById('nav-curr-prog');
      if (navCurrProg) navCurrProg.textContent = `${currState.viewed.size}/27 BÀI`;

      const gradeBadge = document.getElementById('curr-v-grade');
      gradeBadge.textContent = 'Vật lí ' + it.grade;
      gradeBadge.className = it.grade === '10'
        ? 'px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
        : it.grade === '11'
          ? 'px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
          : 'px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40';

      document.getElementById('curr-v-chapter').textContent = it.ch;
      document.getElementById('curr-v-title').textContent = it.title;
      document.getElementById('curr-v-summary').textContent = it.summary;
      document.getElementById('curr-btn-full-lab').classList.toggle('hidden', !it.lab);

      document.getElementById('curr-v-p1').innerHTML = it.p1.map(s => `<li class="flex gap-1.5"><span class="text-cyan-400">•</span><span>${s}</span></li>`).join('');
      document.getElementById('curr-v-p2').innerHTML = it.p2.map(s => `<li class="flex gap-1.5"><span class="text-sky-400">•</span><span>${s}</span></li>`).join('');
      document.getElementById('curr-v-formulas').innerHTML = it.formulas.map(f => `
        <div class="p-2.5 rounded-xl bg-navy-900 border border-emerald-500/25 space-y-0.5">
          <div class="font-mono text-emerald-300 font-bold text-xs">${f.eq}</div>
          <div class="text-[11px] text-slate-400">${f.desc}</div>
        </div>
      `).join('');
      document.getElementById('curr-v-p4').innerHTML = it.p4.map(s => `<li class="flex gap-1.5"><span class="text-amber-400">•</span><span>${s}</span></li>`).join('');
      document.getElementById('curr-v-p5').innerHTML = it.p5.map(s => `<li class="flex gap-1.5"><span class="text-violet-400">•</span><span>${s}</span></li>`).join('');

      // Cấu hình thanh trượt & thí nghiệm riêng cho từng bài
      const sl = document.getElementById('curr-demo-slider');
      document.getElementById('curr-demo-param-lbl').textContent = it.exp.paramLbl + ':';
      sl.min = it.exp.min; sl.max = it.exp.max; sl.step = it.exp.step; sl.value = it.exp.def;
      currState.sliderVal = it.exp.def;
      document.getElementById('curr-demo-param-val').textContent = `${it.exp.def}${it.exp.unit ? ' ' + it.exp.unit : ''}`;
      document.getElementById('curr-v-exp-name').textContent = it.exp.name;
      document.getElementById('curr-v-exp-desc').textContent = it.exp.desc;
      document.getElementById('curr-v-exp-concl').textContent = it.exp.concl;

      // Ví dụ vận dụng có số liệu & lời giải chi tiết
      document.getElementById('curr-v-example').innerHTML = `
        <div class="p-2.5 rounded-lg bg-sky-500/10 border border-sky-500/25 text-sky-100"><strong>Đề bài:</strong> ${it.ex.prob}</div>
        <div class="p-2.5 rounded-lg bg-navy-900 border border-slate-800 text-slate-200 leading-relaxed"><strong class="text-emerald-300">Lời giải:</strong><br>${it.ex.sol}</div>
      `;

      // Trắc nghiệm 4 đáp án có giải thích
      document.getElementById('curr-v-quiz').innerHTML = `
        <div class="font-semibold text-white leading-snug">${it.quiz.q}</div>
        <div class="grid grid-cols-1 gap-1.5" id="curr-quiz-opts">
          ${it.quiz.opts.map((o, i) => `
            <button onclick="currAnswerQuiz(${i})" id="curr-qopt-${i}" class="w-full text-left px-3 py-2 rounded-lg bg-navy-900 hover:bg-slate-800 border border-slate-700 text-slate-200 transition">
              <span class="font-mono font-bold text-violet-300 mr-1.5">${String.fromCharCode(65 + i)}.</span>${o}
            </button>
          `).join('')}
        </div>
        <div id="curr-quiz-exp" class="hidden p-2.5 rounded-lg text-[11px] leading-relaxed"></div>
      `;

      // Cập nhật thanh chuyển bài
      document.getElementById('curr-lesson-counter').textContent = `Bài ${currState.idx + 1} / ${PHYS_DB.length}`;
      document.getElementById('curr-btn-prev').disabled = currState.idx === 0;
      document.getElementById('curr-btn-next').disabled = currState.idx === PHYS_DB.length - 1;
      document.getElementById('curr-btn-prev').classList.toggle('opacity-40', currState.idx === 0);
      document.getElementById('curr-btn-next').classList.toggle('opacity-40', currState.idx === PHYS_DB.length - 1);

      currRenderList();
      updateAITutorContextUI();
    }

    function currStepLesson(delta) {
      currSelectLesson(currState.idx + delta);
    }

    function currAnswerQuiz(optIdx) {
      const it = PHYS_DB[currState.idx];
      const ok = optIdx === it.quiz.ans;
      it.quiz.opts.forEach((_, i) => {
        const b = document.getElementById('curr-qopt-' + i);
        if (!b) return;
        if (i === it.quiz.ans) {
          b.className = 'w-full text-left px-3 py-2 rounded-lg bg-emerald-500/20 border border-emerald-500/60 text-emerald-200 font-semibold transition';
        } else if (i === optIdx && !ok) {
          b.className = 'w-full text-left px-3 py-2 rounded-lg bg-rose-500/20 border border-rose-500/60 text-rose-200 transition';
        } else {
          b.className = 'w-full text-left px-3 py-2 rounded-lg bg-navy-900/50 border border-slate-800 text-slate-400 transition';
        }
      });
      const expEl = document.getElementById('curr-quiz-exp');
      if (expEl) {
        expEl.classList.remove('hidden');
        expEl.className = ok
          ? 'p-2.5 rounded-lg bg-emerald-500/15 border border-emerald-500/40 text-emerald-200 text-[11px] leading-relaxed'
          : 'p-2.5 rounded-lg bg-amber-500/15 border border-amber-500/40 text-amber-200 text-[11px] leading-relaxed';
        expEl.innerHTML = `<strong>${ok ? '✅ Chính xác!' : '❌ Chưa chính xác.'}</strong> ${it.quiz.exp}`;
      }
      if (ok) {
        currState.quizCorrect.add(currState.idx);
        const sc = document.getElementById('curr-quiz-score');
        if (sc) sc.textContent = `Đúng: ${currState.quizCorrect.size}/27`;
        currRenderList();
      }
      showToast(ok ? 'Chính xác! Đã ghi nhận ★ cho bài học này.' : 'Hãy xem phần giải thích ngay bên dưới nhé!', ok ? 'success' : 'info');
    }

    function currUpdateDemoSlider() {
      const it = PHYS_DB[currState.idx];
      currState.sliderVal = parseFloat(document.getElementById('curr-demo-slider').value);
      document.getElementById('curr-demo-param-val').textContent = `${currState.sliderVal}${it.exp.unit ? ' ' + it.exp.unit : ''}`;
    }

    function currToggleDemoPlay() {
      currState.playing = !currState.playing;
      const b = document.getElementById('curr-demo-play-btn');
      if (b) b.textContent = currState.playing ? '⏸ Dừng' : '▶ Chạy';
    }

    function currResetDemo() {
      currState.t = 0;
      currState.playing = true;
      const b = document.getElementById('curr-demo-play-btn');
      if (b) b.textContent = '⏸ Dừng';
    }

    function currOpenFullLab() { const t = PHYS_DB[currState.idx]?.lab; if (t) selectTab(t); }
    function currAskAI() { toggleAITutor(true); askAITutor('simple'); }

    // Bộ động cơ vẽ 27 thí nghiệm minh họa tương tác riêng biệt
    function stepCurrDemo(dt) {
      if (currState.playing) currState.t += dt;
      const c = setupCanvas('cv-curr-demo'); if (!c) return;
      const { ctx, w, h } = c;
      const it = PHYS_DB[currState.idx];
      const type = it.exp.type;
      const val = currState.sliderVal;
      const t = currState.t;

      ctx.fillStyle = '#060a14'; ctx.fillRect(0, 0, w, h);
      ctx.font = '10px "Roboto Mono", monospace';

      const drawArrow = (x1, y1, x2, y2, color, lbl) => {
        ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
        const a = Math.atan2(y2 - y1, x2 - x1);
        ctx.beginPath();
        ctx.moveTo(x2, y2);
        ctx.lineTo(x2 - 7 * Math.cos(a - 0.4), y2 - 7 * Math.sin(a - 0.4));
        ctx.lineTo(x2 - 7 * Math.cos(a + 0.4), y2 - 7 * Math.sin(a + 0.4));
        ctx.closePath(); ctx.fill();
        if (lbl) { ctx.textAlign = 'center'; ctx.fillText(lbl, (x1 + x2) / 2, Math.min(y1, y2) - 6); }
      };

      if (type === 'uniform') {
        const u = (t * val * 0.045) % 1;
        const sx = 30, ex = w - 30, baseY = h * 0.65;
        ctx.strokeStyle = '#10b981'; ctx.lineWidth = 2.5; ctx.beginPath();
        for (let i = 0; i <= 40; i++) {
          const p = i / 40, px = sx + p * (ex - sx), py = baseY - Math.sin(p * Math.PI) * 75;
          i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
        }
        ctx.stroke();
        const cx = sx + u * (ex - sx), cy = baseY - Math.sin(u * Math.PI) * 75;
        drawArrow(sx, baseY, cx, cy, '#38bdf8', 'Độ dịch chuyển d⃗');
        ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(cx, cy, 7, 0, Math.PI * 2); ctx.fill();
        const sLen = (u * 124).toFixed(1), dLen = (Math.hypot(cx - sx, cy - baseY) / (ex - sx) * 100).toFixed(1);
        ctx.fillStyle = '#94a3b8'; ctx.textAlign = 'left';
        ctx.fillText(`v = ${val} m/s  |  Quãng đường s = ${sLen} m  |  |d⃗| = ${dLen} m`, 14, h - 14);
      } else if (type === 'accel') {
        const maxT = Math.sqrt(2 * 100 / val), tt = t % (maxT + 0.6);
        const curT = Math.min(tt, maxT);
        const trackY = h * 0.68, left = 26, span = w - 52;
        ctx.strokeStyle = '#475569'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(left, trackY); ctx.lineTo(w - 26, trackY); ctx.stroke();
        for (let k = 0; k <= 5; k++) {
          const tk = (maxT * k) / 5;
          if (tk <= curT) {
            const sk = 0.5 * val * tk * tk;
            const px = left + (sk / 100) * span;
            ctx.beginPath(); ctx.arc(px, trackY - 12, 4, 0, Math.PI * 2); ctx.fillStyle = 'rgba(16,185,129,0.5)'; ctx.fill();
            ctx.fillStyle = '#64748b'; ctx.textAlign = 'center'; ctx.fillText(`${sk.toFixed(0)}m`, px, trackY + 14);
          }
        }
        const s = 0.5 * val * curT * curT, v = val * curT, x = left + (s / 100) * span;
        ctx.fillStyle = '#38bdf8'; ctx.fillRect(x - 14, trackY - 22, 28, 16);
        drawArrow(x, trackY - 32, x + Math.min(60, v * 1.8), trackY - 32, '#facc15', `v=${v.toFixed(1)}m/s`);
        ctx.fillStyle = '#e2e8f0'; ctx.textAlign = 'left'; ctx.fillText(`a = ${val} m/s²  •  s = ½at² = ${s.toFixed(1)} m`, 14, 22);
      } else if (type === 'freefall') {
        const H = 30, T = Math.sqrt(2 * H / val), tt = Math.min(t % (T + 0.7), T);
        const top = 28, bot = h - 26, cx = w * 0.5;
        ctx.strokeStyle = '#10b981'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(24, bot); ctx.lineTo(w - 24, bot); ctx.stroke();
        for (let k = 0; k <= 5; k++) {
          const tk = (T * k) / 5;
          if (tk <= tt) {
            const py = top + (0.5 * val * tk * tk / H) * (bot - top - 10);
            ctx.beginPath(); ctx.arc(cx, py, 3.5, 0, Math.PI * 2); ctx.fillStyle = 'rgba(34,211,238,0.45)'; ctx.fill();
          }
        }
        const s = 0.5 * val * tt * tt, v = val * tt, by = top + (s / H) * (bot - top - 10);
        ctx.beginPath(); ctx.arc(cx, by, 8, 0, Math.PI * 2); ctx.fillStyle = '#38bdf8'; ctx.fill();
        drawArrow(cx + 18, by, cx + 18, Math.min(bot - 4, by + v * 2.2), '#facc15', '');
        ctx.fillStyle = '#e2e8f0'; ctx.textAlign = 'left';
        ctx.fillText(`g = ${val.toFixed(1)} m/s²`, 14, 22);
        ctx.fillText(`t = ${tt.toFixed(2)} s | v = ${v.toFixed(1)} m/s`, 14, 38);
      } else if (type === 'projectile') {
        const v0 = 28, g = 9.81, rad = val * Math.PI / 180;
        const T = 2 * v0 * Math.sin(rad) / g, L = v0 * Math.cos(rad) * T, H = (v0 * Math.sin(rad)) ** 2 / (2 * g);
        const tt = t % (T + 0.6), curT = Math.min(tt, T);
        const left = 26, gY = h - 26, sx = x => left + (x / 95) * (w - 52), sy = y => gY - (y / 45) * (gY - 22);
        ctx.strokeStyle = '#10b981'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(16, gY); ctx.lineTo(w - 16, gY); ctx.stroke();
        ctx.strokeStyle = 'rgba(56,189,248,0.5)'; ctx.setLineDash([4, 4]); ctx.beginPath();
        for (let i = 0; i <= 32; i++) {
          const ti = T * i / 32;
          const px = sx(v0 * Math.cos(rad) * ti), py = sy(v0 * Math.sin(rad) * ti - 0.5 * g * ti * ti);
          i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
        }
        ctx.stroke(); ctx.setLineDash([]);
        const bx = sx(v0 * Math.cos(rad) * curT), by = sy(Math.max(0, v0 * Math.sin(rad) * curT - 0.5 * g * curT * curT));
        ctx.beginPath(); ctx.arc(bx, by, 6.5, 0, Math.PI * 2); ctx.fillStyle = '#facc15'; ctx.fill();
        ctx.fillStyle = '#e2e8f0'; ctx.textAlign = 'left'; ctx.fillText(`α=${val}°  •  H=${H.toFixed(1)}m  •  L=${L.toFixed(1)}m`, 14, 20);
      } else if (type === 'newton2') {
        const m = 4, a = val / m, maxT = Math.sqrt(2 * 60 / a), tt = t % (maxT + 0.5), curT = Math.min(tt, maxT);
        const s = 0.5 * a * curT * curT, x = 34 + (s / 60) * (w - 90), y = h * 0.65;
        ctx.strokeStyle = '#475569'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(16, y + 14); ctx.lineTo(w - 16, y + 14); ctx.stroke();
        ctx.fillStyle = '#22d3ee'; ctx.fillRect(x - 20, y - 14, 40, 28);
        ctx.fillStyle = '#060a14'; ctx.textAlign = 'center'; ctx.fillText('4kg', x, y + 4);
        drawArrow(x + 20, y, x + 20 + val * 3.2, y, '#fb7185', `F=${val}N`);
        ctx.fillStyle = '#10b981'; ctx.textAlign = 'left'; ctx.fillText(`Gia tốc a = F / m = ${a.toFixed(2)} m/s²`, 14, 24);
      } else if (type === 'friction') {
        const m = 5, g = 10, Fk = 25, Fmax = val * m * g, moving = Fk > Fmax;
        const a = moving ? (Fk - Fmax) / m : 0;
        const x = moving ? 40 + ((t * (18 + a * 18)) % (w - 100)) : w * 0.45, y = h * 0.64;
        ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(16, y + 16); ctx.lineTo(w - 16, y + 16); ctx.stroke();
        ctx.fillStyle = '#38bdf8'; ctx.fillRect(x - 22, y - 16, 44, 32);
        drawArrow(x + 22, y, x + 70, y, '#10b981', `Fk=25N`);
        drawArrow(x - 22, y, x - 22 - Math.min(55, Math.min(Fk, Fmax) * 1.9), y, '#fb7185', `Fms=${Math.min(Fk, Fmax).toFixed(1)}N`);
        ctx.fillStyle = moving ? '#10b981' : '#fbbf24'; ctx.textAlign = 'left';
        ctx.fillText(moving ? `Đang trượt • a = ${a.toFixed(2)} m/s²` : `Đứng yên (Ma sát nghỉ = 25 N ≤ ${Fmax.toFixed(1)} N)`, 14, 24);
      } else if (type === 'work') {
        const F = 50, s = 10, rad = val * Math.PI / 180, A = F * s * Math.cos(rad);
        const cx = w * 0.45, cy = h * 0.68;
        ctx.strokeStyle = '#475569'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(16, cy + 16); ctx.lineTo(w - 16, cy + 16); ctx.stroke();
        ctx.fillStyle = '#22d3ee'; ctx.fillRect(cx - 22, cy - 16, 44, 32);
        const fx = cx + Math.cos(rad) * 72, fy = cy - Math.sin(rad) * 72;
        drawArrow(cx, cy, fx, fy, '#facc15', `F=50N (${val}°)`);
        drawArrow(cx, cy + 28, cx + 65, cy + 28, '#10b981', 's = 10 m');
        ctx.fillStyle = A > 0 ? '#10b981' : A < 0 ? '#fb7185' : '#94a3b8';
        ctx.textAlign = 'left'; ctx.fillText(`Công A = F·s·cos(${val}°) = ${A.toFixed(1)} J`, 14, 24);
      } else if (type === 'energy') {
        const cy = h - 34, cx = w * 0.45, rx = w * 0.28, ry = (val / 10) * (h - 75);
        ctx.strokeStyle = '#475569'; ctx.lineWidth = 3; ctx.beginPath();
        for (let i = -20; i <= 20; i++) {
          const u = i / 20, px = cx + u * rx, py = cy - u * u * ry;
          i === -20 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
        }
        ctx.stroke();
        const u = Math.cos(t * 2.2), bx = cx + u * rx, by = cy - u * u * ry;
        const pePct = u * u, kePct = 1 - pePct;
        ctx.beginPath(); ctx.arc(bx, by - 7, 7, 0, Math.PI * 2); ctx.fillStyle = '#facc15'; ctx.fill();
        const bxBar = w - 76, bh = h - 60;
        ctx.fillStyle = '#1e293b'; ctx.fillRect(bxBar, 30, 18, bh); ctx.fillRect(bxBar + 26, 30, 18, bh);
        ctx.fillStyle = '#22d3ee'; ctx.fillRect(bxBar, 30 + bh * (1 - pePct), 18, bh * pePct);
        ctx.fillStyle = '#f59e0b'; ctx.fillRect(bxBar + 26, 30 + bh * (1 - kePct), 18, bh * kePct);
        ctx.fillStyle = '#94a3b8'; ctx.textAlign = 'center';
        ctx.fillText('Wt', bxBar + 9, h - 14); ctx.fillText('Wđ', bxBar + 35, h - 14);
        ctx.textAlign = 'left'; ctx.fillStyle = '#10b981'; ctx.fillText(`W = mgh = ${(val * 10).toFixed(0)} J (Bảo toàn)`, 14, 22);
      } else if (type === 'momentum') {
        const m1 = val, m2 = 3, u1 = 6, v1p = ((m1 - m2) / (m1 + m2)) * u1, v2p = (2 * m1 / (m1 + m2)) * u1;
        const cycle = t % 3.2, mid = 1.4, y = h * 0.65;
        let x1, x2, curV1, curV2;
        if (cycle < mid) {
          x1 = 30 + (cycle / mid) * (w * 0.45 - 48); x2 = w * 0.5; curV1 = u1; curV2 = 0;
        } else {
          const dt2 = cycle - mid;
          x1 = w * 0.45 - 18 + v1p * dt2 * 14; x2 = w * 0.5 + v2p * dt2 * 14; curV1 = v1p; curV2 = v2p;
        }
        ctx.strokeStyle = '#475569'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(14, y + 16); ctx.lineTo(w - 14, y + 16); ctx.stroke();
        ctx.fillStyle = '#22d3ee'; ctx.fillRect(x1 - 16, y - 16, 32, 32);
        ctx.fillStyle = '#fb7185'; ctx.fillRect(x2 - 16, y - 16, 32, 32);
        ctx.fillStyle = '#060a14'; ctx.textAlign = 'center';
        ctx.fillText(`${m1}kg`, x1, y + 4); ctx.fillText(`3kg`, x2, y + 4);
        ctx.fillStyle = '#e2e8f0'; ctx.textAlign = 'left';
        ctx.fillText(`P = ${(m1 * u1).toFixed(1)} kg·m/s | v₁=${curV1.toFixed(1)} | v₂=${curV2.toFixed(1)} m/s`, 14, 22);
      } else if (type === 'shm') {
        const cx = 68, cy = h / 2, R = 48, ang = t * val;
        ctx.strokeStyle = '#334155'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();
        const px = cx + Math.cos(ang) * R, py = cy - Math.sin(ang) * R;
        ctx.strokeStyle = 'rgba(250,204,21,0.5)'; ctx.setLineDash([3, 3]);
        ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(135, py); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(px, py, 5, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#22d3ee'; ctx.lineWidth = 2.2; ctx.beginPath();
        for (let x = 135; x < w - 14; x++) {
          const y = cy - Math.sin(ang - (x - 135) * 0.03 * val) * R;
          x === 135 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.fillStyle = '#10b981'; ctx.beginPath(); ctx.arc(135, py, 5.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#e2e8f0'; ctx.textAlign = 'left'; ctx.fillText(`ω = ${val} rad/s • T = ${(2 * Math.PI / val).toFixed(2)} s`, 14, 18);
      } else if (type === 'pendulum') {
        const T = 2 * Math.PI * Math.sqrt(val / 9.81), w0 = 2 * Math.PI / T;
        const ang = 0.45 * Math.cos(w0 * t), ox = w / 2, oy = 26, len = 48 + val * 52;
        const bx = ox + Math.sin(ang) * len, by = oy + Math.cos(ang) * len;
        ctx.strokeStyle = '#475569'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(ox - 40, oy); ctx.lineTo(ox + 40, oy); ctx.stroke();
        ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(bx, by); ctx.stroke();
        ctx.fillStyle = '#10b981'; ctx.beginPath(); ctx.arc(bx, by, 11, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#e2e8f0'; ctx.textAlign = 'left'; ctx.fillText(`l = ${val.toFixed(1)} m  •  Chu kì T = ${T.toFixed(2)} s`, 14, 20);
      } else if (type === 'resonance') {
        const f0 = 3.0, amp = f => 1 / Math.sqrt((f0 * f0 - f * f) ** 2 + (0.65 * f) ** 2);
        const curA = amp(val), maxA = amp(f0);
        const pL = 28, pB = h - 26, pw = w * 0.58, ph = h - 58;
        ctx.strokeStyle = '#fb7185'; ctx.lineWidth = 2.2; ctx.beginPath();
        for (let i = 0; i <= 50; i++) {
          const ff = 1 + (i / 50) * 4, px = pL + (i / 50) * pw, py = pB - (amp(ff) / maxA) * ph;
          i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
        }
        ctx.stroke();
        const mx = pL + ((val - 1) / 4) * pw, my = pB - (curA / maxA) * ph;
        ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(mx, my, 5.5, 0, Math.PI * 2); ctx.fill();
        const ox = w * 0.82, oy = h / 2 + Math.sin(t * val * 2.5) * (curA / maxA) * 65;
        ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(ox, 20); ctx.lineTo(ox, oy); ctx.stroke();
        ctx.fillStyle = '#38bdf8'; ctx.fillRect(ox - 14, oy - 12, 28, 24);
        ctx.fillStyle = '#e2e8f0'; ctx.textAlign = 'left'; ctx.fillText(`f = ${val.toFixed(1)} Hz (f₀ = 3.0 Hz)`, 14, 18);
      } else if (type === 'wave') {
        const cy = h / 2, k = val * 0.045;
        ctx.strokeStyle = '#22d3ee'; ctx.lineWidth = 2.2; ctx.beginPath();
        for (let x = 16; x < w - 16; x++) {
          const y = cy - Math.sin(k * x - t * val * 2.2) * 46;
          x === 16 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.stroke();
        const dotX = w * 0.45, dotY = cy - Math.sin(k * dotX - t * val * 2.2) * 46;
        ctx.strokeStyle = 'rgba(250,204,21,0.35)'; ctx.beginPath(); ctx.moveTo(dotX, cy - 52); ctx.lineTo(dotX, cy + 52); ctx.stroke();
        ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(dotX, dotY, 6, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#e2e8f0'; ctx.textAlign = 'left'; ctx.fillText(`f = ${val} Hz • Hạt vàng chỉ dao động tại chỗ`, 14, 20);
      } else if (type === 'young') {
        const rgb = wavelengthToRGB(val), iMm = val * 0.002;
        for (let px = 16; px < w - 16; px++) {
          const xm = ((px - w / 2) / (w - 32)) * 12;
          const I = Math.pow(Math.cos(Math.PI * xm / iMm), 2);
          ctx.fillStyle = rgb; ctx.globalAlpha = I; ctx.fillRect(px, 34, 1.5, h * 0.48);
        }
        ctx.globalAlpha = 1; ctx.fillStyle = '#e2e8f0'; ctx.textAlign = 'left';
        ctx.fillText(`λ = ${val} nm  •  Khoảng vân i = ${iMm.toFixed(2)} mm`, 14, 20);
      } else if (type === 'standing') {
        const k = Math.round(val), left = 24, span = w - 48, cy = h / 2, env = Math.cos(t * 5);
        ctx.strokeStyle = 'rgba(56,189,248,0.28)'; ctx.lineWidth = 1.5; ctx.beginPath();
        for (let x = 0; x <= span; x++) {
          const y = cy - Math.sin((x / span) * k * Math.PI) * 52;
          x ? ctx.lineTo(left + x, y) : ctx.moveTo(left + x, y);
        }
        ctx.stroke();
        ctx.strokeStyle = '#22d3ee'; ctx.lineWidth = 2.5; ctx.beginPath();
        for (let x = 0; x <= span; x++) {
          const y = cy - Math.sin((x / span) * k * Math.PI) * 52 * env;
          x ? ctx.lineTo(left + x, y) : ctx.moveTo(left + x, y);
        }
        ctx.stroke();
        for (let n = 0; n <= k; n++) {
          ctx.fillStyle = '#fb7185'; ctx.beginPath(); ctx.arc(left + (n / k) * span, cy, 4.5, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = '#e2e8f0'; ctx.textAlign = 'left'; ctx.fillText(`${k} bó sóng  •  ${k} bụng  •  ${k + 1} nút (đỏ)`, 14, 20);
      } else if (type === 'coulomb') {
        const cy = h / 2, dist = 36 + val * 18, x1 = w / 2 - dist / 2, x2 = w / 2 + dist / 2;
        const F = 900 / (val * val), arr = Math.min(62, F * 0.7);
        drawArrow(x1 + 12, cy, x1 + 12 + arr, cy, '#facc15', '');
        drawArrow(x2 - 12, cy, x2 - 12 - arr, cy, '#facc15', '');
        ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(x1, cy, 13, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#3b82f6'; ctx.beginPath(); ctx.arc(x2, cy, 13, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.fillText('+', x1, cy + 4); ctx.fillText('−', x2, cy + 4);
        ctx.fillStyle = '#e2e8f0'; ctx.textAlign = 'left'; ctx.fillText(`r = ${val.toFixed(1)} cm  •  Lực hút F ~ 1/r² = ${F.toFixed(1)} đv`, 14, 22);
      } else if (type === 'capacitor') {
        const px1 = w * 0.32, px2 = w * 0.68, top = 44, bot = h - 32;
        ctx.fillStyle = '#ef4444'; ctx.fillRect(px1 - 6, top, 12, bot - top);
        ctx.fillStyle = '#3b82f6'; ctx.fillRect(px2 - 6, top, 12, bot - top);
        const nLines = Math.max(2, Math.round(val));
        for (let i = 0; i < nLines; i++) {
          const ly = top + 12 + (i / Math.max(1, nLines - 1)) * (bot - top - 24);
          drawArrow(px1 + 10, ly, px2 - 12, ly, 'rgba(34,211,238,0.65)', '');
        }
        ctx.fillStyle = '#e2e8f0'; ctx.textAlign = 'left';
        ctx.fillText(`U=${val}V  •  Q=${(val * 0.1).toFixed(1)}mC  •  W=½CU²=${(0.5 * 0.1 * val * val).toFixed(2)}mJ`, 14, 22);
      } else if (type === 'ohm') {
        const E = 12, r = 2, I = E / (val + r), Un = I * val, P = I * I * val;
        const x1 = 44, x2 = w - 44, y1 = 46, y2 = h - 34;
        ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2.5; ctx.strokeRect(x1, y1, x2 - x1, y2 - y1);
        ctx.strokeStyle = '#facc15'; ctx.setLineDash([4, 16]); ctx.lineDashOffset = -t * I * 34;
        ctx.strokeRect(x1, y1, x2 - x1, y2 - y1); ctx.setLineDash([]);
        ctx.fillStyle = '#0f172a'; ctx.fillRect(w / 2 - 42, y1 - 14, 84, 28); ctx.strokeStyle = '#f59e0b'; ctx.strokeRect(w / 2 - 42, y1 - 14, 84, 28);
        ctx.fillStyle = '#f59e0b'; ctx.textAlign = 'center'; ctx.fillText(`R = ${val} Ω`, w / 2, y1 + 4);
        ctx.fillStyle = '#10b981'; ctx.textAlign = 'left'; ctx.fillText(`I = ${I.toFixed(2)}A  •  U_N = ${Un.toFixed(2)}V  •  P_N = ${P.toFixed(1)}W`, 14, 22);
      } else if (type === 'thermo1') {
        const A = 50, dU = A + val, spd = Math.max(0.4, 1 + dU / 120);
        ctx.strokeStyle = '#64748b'; ctx.lineWidth = 2.5; ctx.strokeRect(w * 0.25, 36, w * 0.5, h - 66);
        for (let i = 0; i < 18; i++) {
          const px = w * 0.28 + ((Math.sin(t * spd * 2 + i * 2.1) * 0.5 + 0.5) * (w * 0.44));
          const py = 46 + ((Math.cos(t * spd * 2.3 + i * 1.7) * 0.5 + 0.5) * (h - 86));
          ctx.fillStyle = dU > 80 ? '#fb7185' : dU > 0 ? '#f59e0b' : '#38bdf8';
          ctx.beginPath(); ctx.arc(px, py, 4, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = '#e2e8f0'; ctx.textAlign = 'left'; ctx.fillText(`A = +50J, Q = ${val >= 0 ? '+' : ''}${val}J  ⇒  ΔU = ${dU >= 0 ? '+' : ''}${dU} J`, 14, 22);
      } else if (type === 'phase') {
        const pL = 32, pR = w - 20, pT = 26, pB = h - 26, pw = pR - pL, ph = pB - pT;
        const pts = [[0, -20], [15, 0], [35, 0], [60, 100], [88, 100], [100, 120]];
        const toX = q => pL + (q / 100) * pw, toY = tc => pB - ((tc + 20) / 140) * ph;
        ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2.5; ctx.beginPath();
        pts.forEach(([q, tc], i) => i ? ctx.lineTo(toX(q), toY(tc)) : ctx.moveTo(toX(q), toY(tc)));
        ctx.stroke();
        let curT = 0, st = '';
        for (let i = 0; i < pts.length - 1; i++) {
          if (val >= pts[i][0] && val <= pts[i + 1][0]) {
            const f = (val - pts[i][0]) / (pts[i + 1][0] - pts[i][0]);
            curT = pts[i][1] + f * (pts[i + 1][1] - pts[i][1]);
            st = i === 0 ? 'Đá rắn' : i === 1 ? 'Đang nóng chảy (0°C)' : i === 2 ? 'Nước lỏng' : i === 3 ? 'Đang sôi (100°C)' : 'Hơi nước';
            break;
          }
        }
        ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(toX(val), toY(curT), 5.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#e2e8f0'; ctx.textAlign = 'left'; ctx.fillText(`T = ${curT.toFixed(0)}°C  •  Trạng thái: ${st}`, 14, 18);
      } else if (type === 'boyle') {
        const p = 3.0 / val, pL = 34, pB = h - 26, pw = w * 0.56, ph = h - 54;
        ctx.strokeStyle = '#22d3ee'; ctx.lineWidth = 2.2; ctx.beginPath();
        for (let i = 0; i <= 40; i++) {
          const vv = 1 + (i / 40) * 4, px = pL + ((vv - 1) / 4) * pw, py = pB - ((3 / vv) / 3.2) * ph;
          i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
        }
        ctx.stroke();
        const mx = pL + ((val - 1) / 4) * pw, my = pB - (p / 3.2) * ph;
        ctx.fillStyle = '#fb7185'; ctx.beginPath(); ctx.arc(mx, my, 5.5, 0, Math.PI * 2); ctx.fill();
        const cylX = w * 0.72, cylW = w * 0.2, cylH = (val / 5) * (h - 70);
        ctx.strokeStyle = '#64748b'; ctx.strokeRect(cylX, 34, cylW, h - 60);
        ctx.fillStyle = '#38bdf8'; ctx.fillRect(cylX, h - 26 - cylH - 8, cylW, 8);
        ctx.fillStyle = '#e2e8f0'; ctx.textAlign = 'left'; ctx.fillText(`V=${val.toFixed(1)}L  •  p=${p.toFixed(2)}atm  •  pV=3.0`, 14, 18);
      } else if (type === 'idealgas') {
        const spd = Math.sqrt(val / 300), p = val / 300;
        ctx.strokeStyle = '#475569'; ctx.lineWidth = 2; ctx.strokeRect(24, 34, w - 48, h - 54);
        for (let i = 0; i < 24; i++) {
          const px = 32 + ((Math.sin(t * spd * 3 + i * 1.9) * 0.5 + 0.5) * (w - 64));
          const py = 42 + ((Math.cos(t * spd * 2.7 + i * 2.3) * 0.5 + 0.5) * (h - 70));
          ctx.fillStyle = val > 420 ? '#fb7185' : val > 280 ? '#f59e0b' : '#38bdf8';
          ctx.beginPath(); ctx.arc(px, py, 3.8, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = '#e2e8f0'; ctx.textAlign = 'left'; ctx.fillText(`T = ${val} K  •  Áp suất p = ${p.toFixed(2)} atm`, 14, 22);
      } else if (type === 'ampere') {
        ctx.fillStyle = 'rgba(148,163,184,0.22)';
        for (let x = 28; x < w - 20; x += 36) for (let y = 34; y < h - 20; y += 34) ctx.fillText('⊗', x, y);
        const cx = w / 2, ang = (val / 10) * 0.45, len = h * 0.52;
        const bx = cx + Math.sin(ang) * len, by = 34 + Math.cos(ang) * len;
        ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(cx, 34); ctx.lineTo(bx, by); ctx.stroke();
        if (Math.abs(val) > 0) drawArrow(bx, by, bx + val * 5, by, '#10b981', `F_từ`);
        ctx.fillStyle = '#e2e8f0'; ctx.textAlign = 'left'; ctx.fillText(`I = ${val} A  •  Từ trường B (⊗) vuông góc màn hình`, 14, 20);
      } else if (type === 'faraday') {
        const mx = w * 0.36 + Math.sin(t * val * 2) * (w * 0.16), cy = h * 0.58;
        const emf = Math.cos(t * val * 2) * val * 1.4;
        ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 2.5;
        for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.ellipse(w * 0.68 + i * 10, cy, 8, 30, 0, 0, Math.PI * 2); ctx.stroke(); }
        ctx.fillStyle = '#ef4444'; ctx.fillRect(mx - 34, cy - 12, 34, 24);
        ctx.fillStyle = '#3b82f6'; ctx.fillRect(mx, cy - 12, 34, 24);
        ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.fillText('N', mx - 17, cy + 4); ctx.fillText('S', mx + 17, cy + 4);
        ctx.fillStyle = `rgba(250,204,21,${Math.min(1, 0.15 + Math.abs(emf) / 5)})`;
        ctx.beginPath(); ctx.arc(w * 0.68, 42, 16, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#e2e8f0'; ctx.textAlign = 'left'; ctx.fillText(`e_c = ${emf.toFixed(2)} V`, 14, 22);
      } else if (type === 'ac_trans') {
        const cy = h * 0.56, U1 = 220, U2 = U1 * val;
        ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2; ctx.beginPath();
        for (let x = 16; x < w * 0.44; x++) {
          const y = cy - Math.sin((x - 16) * 0.08 - t * 4) * 24;
          x === 16 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 3; ctx.strokeRect(w * 0.46, 52, w * 0.08, h - 84);
        const amp2 = Math.min(62, 24 * val);
        ctx.strokeStyle = '#10b981'; ctx.lineWidth = 2.2; ctx.beginPath();
        for (let x = w * 0.56; x < w - 16; x++) {
          const y = cy - Math.sin((x - w * 0.56) * 0.08 - t * 4) * amp2;
          x === w * 0.56 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.fillStyle = '#e2e8f0'; ctx.textAlign = 'left';
        ctx.fillText(`U₁ = 220V  →  U₂ = ${U2.toFixed(0)}V (${val > 1 ? 'Tăng áp' : val < 1 ? 'Hạ áp' : 'Giữ nguyên'})`, 14, 22);
      } else if (type === 'binding') {
        const be = A => A < 4 ? 1.1 + A * 1.5 : 8.8 - 0.00018 * (A - 56) * (A - 56) - 18 / (A + 2);
        const pL = 34, pB = h - 26, pw = w - 52, ph = h - 56;
        ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2.2; ctx.beginPath();
        for (let a = 2; a <= 238; a += 4) {
          const px = pL + (a / 240) * pw, py = pB - (Math.max(0, be(a)) / 9.5) * ph;
          a === 2 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
        }
        ctx.stroke();
        const curBe = Math.max(0, be(val)), mx = pL + (val / 240) * pw, my = pB - (curBe / 9.5) * ph;
        ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(mx, my, 5.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#e2e8f0'; ctx.textAlign = 'left';
        ctx.fillText(`A = ${val} • W_lkr ≈ ${curBe.toFixed(2)} MeV/nuc (${val < 20 ? 'Nhiệt hạch' : val > 180 ? 'Phân hạch' : 'Vùng bền vững'})`, 14, 20);
      } else if (type === 'decay') {
        const remainFrac = Math.pow(2, -val), alive = Math.round(64 * remainFrac);
        for (let i = 0; i < 64; i++) {
          const col = i % 8, row = Math.floor(i / 8);
          const isAlive = currState.decaySeed[i] < remainFrac;
          ctx.fillStyle = isAlive ? '#22d3ee' : '#f59e0b';
          ctx.beginPath(); ctx.arc(28 + col * 16, 46 + row * 19, 5, 0, Math.PI * 2); ctx.fill();
        }
        const pL = w * 0.54, pB = h - 28, pw = w * 0.4, ph = h - 66;
        ctx.strokeStyle = '#22d3ee'; ctx.lineWidth = 2; ctx.beginPath();
        for (let i = 0; i <= 32; i++) {
          const tt = (i / 32) * 4, px = pL + (tt / 4) * pw, py = pB - Math.pow(2, -tt) * ph;
          i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
        }
        ctx.stroke();
        ctx.fillStyle = '#fb7185'; ctx.beginPath(); ctx.arc(pL + (val / 4) * pw, pB - remainFrac * ph, 5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#e2e8f0'; ctx.textAlign = 'left';
        ctx.fillText(`t = ${val.toFixed(2)}T • Còn lại: ${(remainFrac * 100).toFixed(1)}% (${alive}/64 hạt)`, 14, 22);
      }
      ctx.restore();
    }

