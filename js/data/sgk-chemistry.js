    // =========================================================================
    // 19. THƯ VIỆN TRỌN BỘ HÓA HỌC THPT 2026 (18 BÀI PRO + 18 MÔ PHỎNG RIÊNG)
    // =========================================================================
    const CHEM_DB = [
      // ===================== HÓA 10 (6 BÀI) =====================
      {
        grade: '10', ch: 'Chương 1 • Cấu tạo nguyên tử',
        title: 'Bài 1: Cấu tạo vỏ nguyên tử & Lớp electron',
        summary: 'Nguyên tử gồm hạt nhân mang điện tích dương (chứa proton, neutron) và lớp vỏ gồm các electron chuyển động xung quanh hạt nhân theo các lớp (K, L, M, N) và phân lớp (s, p, d, f).',
        lab: 'chem-3d',
        p1: [
          '<strong>Thành phần hạt cơ bản:</strong> Proton (p, điện tích +1, m ≈ 1 amu), Neutron (n, không mang điện, m ≈ 1 amu), Electron (e, điện tích −1, khối lượng không đáng kể ≈ 0.00055 amu).',
          '<strong>Số hiệu nguyên tử (Z) & Số khối (A):</strong> Nguyên tử trung hòa điện có Z = p = e; tổng số hạt trong hạt nhân là số khối A = Z + N.',
          '<strong>Orbital nguyên tử (AO):</strong> Là khu vực không gian xung quanh hạt nhân mà tại đó xác suất tìm thấy electron lớn nhất (~90%): AO s (hình cầu), AO p (hình số 8 nổi).'
        ],
        p2: [
          '<strong>Số electron tối đa trên lớp n:</strong> Bằng 2n² (lớp K: 2e, lớp L: 8e, lớp M: 18e, lớp N: 32e — áp dụng đến n ≤ 4).',
          '<strong>Nguyên lí bền vững & Quy tắc Hund:</strong> Electron điền vào các phân lớp theo thứ tự mức năng lượng tăng dần: 1s 2s 2p 3s 3p 4s 3d 4p... và phân bố sao cho số electron độc thân là tối đa.',
          '<strong>Tính chất nguyên tố từ lớp ngoài cùng:</strong> 1–3e thường là kim loại (trừ H, He, B); 5–7e là phi kim; 8e (hoặc 2e ở He) là khí hiếm.'
        ],
        formulas: [
          { eq: 'Z = p = e • A = Z + N', desc: 'Quan hệ số hiệu nguyên tử, số khối & số hạt' },
          { eq: 'Σ hạt = 2Z + N', desc: 'Tổng số hạt cơ bản trong nguyên tử trung hòa' },
          { eq: 'Ā = (A₁·x₁ + A₂·x₂) / 100', desc: 'Nguyên tử khối trung bình từ các đồng vị' },
          { eq: 'Số e tối đa lớp n = 2n²', desc: 'Phân lớp s(2), p(6), d(10), f(14)' }
        ],
        p4: [
          '<strong>Mẹo giải bài tập tổng số hạt:</strong> Với nguyên tử bền có Z ≤ 82 luôn thỏa mãn 1 ≤ N/Z ≤ 1.52 ⇒ Z ≈ Σhạt / 3.0 đến Σhạt / 3.5.',
          '<strong>Lỗi sai hay gặp:</strong> Nhầm thứ tự mức năng lượng (4s viết trước 3d) với thứ tự viết cấu hình electron (3d viết trước 4s, ví dụ Fe: [Ar]3d⁶4s²).'
        ],
        p5: [
          'Định tuổi khảo cổ bằng đồng vị phóng xạ ¹⁴C, xạ trị ung thư bằng đồng vị ⁶⁰Co, ¹³¹I trong y học hạt nhân.',
          'Phổ phát xạ nguyên tử giải thích màu sắc pháo hoa và xác định thành phần hóa học các ngôi sao.'
        ],
        exp: {
          name: 'Mô hình Lớp vỏ Electron Bohr (Z = 1 → 20)',
          desc: 'Kéo thanh trượt chọn số hiệu nguyên tử Z từ Hydrogen (1) đến Calcium (20) để quan sát cách electron lấp đầy các lớp K, L, M, N.',
          concl: 'Số electron lớp ngoài cùng quyết định tính chất hóa học đặc trưng (kim loại, phi kim hay khí hiếm).',
          paramLbl: 'Số hiệu Z', min: 1, max: 20, step: 1, def: 11, unit: ''
        },
        example: '<strong>Đề:</strong> Nguyên tử nguyên tố X có tổng số hạt p, n, e là 34, trong đó số hạt mang điện nhiều hơn số hạt không mang điện là 10. Tìm Z và viết cấu hình e của X.<br><strong>Giải:</strong> Ta có hệ: 2Z + N = 34 và 2Z − N = 10 ⇒ 4Z = 44 ⇒ <strong>Z = 11 (Na)</strong>, N = 12. Cấu hình electron: <span class="font-mono text-teal-300">1s² 2s² 2p⁶ 3s¹</span> (Kim loại kiềm).',
        quiz: {
          q: 'Nguyên tử Chlorine (Z = 17) có bao nhiêu electron ở lớp ngoài cùng?',
          opts: ['5 electron', '6 electron', '7 electron', '8 electron'],
          ans: 2,
          exp: 'Cấu hình electron của Cl (Z = 17) là 1s² 2s² 2p⁶ 3s² 3p⁵ ⇒ lớp ngoài cùng (n = 3) có 2 + 5 = 7 electron.'
        }
      },
      {
        grade: '10', ch: 'Chương 2 • Bảng tuần hoàn',
        title: 'Bài 2: Định luật tuần hoàn & Độ âm điện',
        summary: 'Tính chất của các nguyên tố và đơn chất, cũng như thành phần và tính chất của các hợp chất tạo nên từ chúng biến đổi tuần hoàn theo chiều tăng của điện tích hạt nhân nguyên tử.',
        lab: 'chem-3d',
        p1: [
          '<strong>Nguyên tắc sắp xếp Bảng tuần hoàn:</strong> (1) Tăng dần điện tích hạt nhân Z; (2) Cùng số lớp electron xếp cùng hàng (Chu kì); (3) Cùng số electron hóa trị xếp cùng cột (Nhóm).',
          '<strong>Độ âm điện (χ):</strong> Đặc trưng cho khả năng hút electron của nguyên tử khi tạo thành liên kết hóa học (Fluorine có χ = 3.98 lớn nhất).'
        ],
        p2: [
          '<strong>Trong 1 Chu kì (trái → phải):</strong> Số lớp e không đổi nhưng Z tăng ⇒ lực hút hạt nhân mạnh hơn ⇒ <strong>bán kính r giảm</strong>, độ âm điện χ tăng, tính kim loại giảm, tính phi kim tăng.',
          '<strong>Trong 1 Nhóm A (trên → dưới):</strong> Số lớp e tăng nhanh ⇒ <strong>bán kính r tăng</strong>, độ âm điện χ giảm, tính kim loại tăng, tính phi kim giảm.',
          '<strong>Oxide & Hydroxide cao nhất:</strong> Đi từ trái sang phải trong chu kì, tính base giảm dần và tính acid tăng dần (NaOH → Mg(OH)₂ → Al(OH)₃ lưỡng tính → H₂SiO₃ → H₃PO₄ → H₂SO₄ → HClO₄).'
        ],
        formulas: [
          { eq: 'STT Ô = Z • Chu kì = số lớp e', desc: 'Xác định vị trí nguyên tố từ cấu hình e' },
          { eq: 'STT Nhóm A = số e lớp ngoài cùng', desc: 'Hóa trị cao nhất với O = STT nhóm A' },
          { eq: 'Hóa trị O + Hóa trị H = 8', desc: 'Áp dụng cho phi kim nhóm IVA → VIIA' },
          { eq: 'χ(F) = 3.98 (max) • χ(Cs) = 0.79', desc: 'Cực trị độ âm điện theo thang Pauling' }
        ],
        p4: [
          '<strong>Mẹo nhớ nhanh xu hướng:</strong> Góc <strong>Trên – Phải</strong> (gần F) có χ lớn nhất, phi kim mạnh nhất, bán kính nhỏ nhất; Góc <strong>Dưới – Trái</strong> (gần Cs) có r lớn nhất, kim loại mạnh nhất.',
          '<strong>Lỗi sai cần tránh:</strong> Không gộp nguyên tố nhóm B (như Fe, Cu) vào quy tắc "STT nhóm = số e lớp ngoài cùng".'
        ],
        p5: [
          'Dự đoán tính chất các nguyên tố chưa biết và thiết kế vật liệu bán dẫn (Si, Ge nhóm IVA pha tạp nhóm IIIA/VA).',
          'Giải thích độc tính sinh học của các nguyên tố cùng nhóm (ví dụ Pb, Cd hay Sr thay thế Ca trong xương).'
        ],
        exp: {
          name: 'Biến thiên Bán kính r & Độ âm điện χ trong Chu kì 2',
          desc: 'Trượt qua 7 nguyên tố Chu kì 2 (Li → Be → B → C → N → O → F) để thấy bán kính nguyên tử thu nhỏ dần trong khi độ âm điện tăng vọt.',
          concl: 'Cùng có 2 lớp electron nhưng Z tăng từ 3 → 9 kéo chặt lớp vỏ vào tâm làm bán kính giảm từ 152 pm xuống 64 pm.',
          paramLbl: 'Nguyên tố CK2', min: 1, max: 7, step: 1, def: 4, unit: ''
        },
        example: '<strong>Đề:</strong> Hợp chất khí với hydrogen của nguyên tố R (nhóm VIA) là RH₂. Trong oxide cao nhất, R chiếm 40% về khối lượng. Tìm R.<br><strong>Giải:</strong> Nhóm VIA ⇒ oxide cao nhất là RO₃. Ta có: M_R / (M_R + 48) = 0.40 ⇒ 0.6·M_R = 19.2 ⇒ <strong>M_R = 32 (Sulfur, S)</strong>.',
        quiz: {
          q: 'Trong cùng một chu kì, đi từ trái sang phải (trừ khí hiếm), đại lượng nào sau đây GIẢM dần?',
          opts: ['Độ âm điện', 'Tính phi kim', 'Bán kính nguyên tử', 'Số electron lớp ngoài cùng'],
          ans: 2,
          exp: 'Đi từ trái sang phải trong một chu kì, số lớp e không đổi nhưng điện tích hạt nhân Z tăng nên hút lớp vỏ mạnh hơn ⇒ bán kính nguyên tử giảm dần.'
        }
      },
      {
        grade: '10', ch: 'Chương 3 • Liên kết hóa học',
        title: 'Bài 3: Liên kết Ion & Liên kết Cộng hóa trị',
        summary: 'Các nguyên tử liên kết với nhau để đạt cấu hình electron bền vững của khí hiếm (quy tắc Octet) thông qua việc nhường – nhận electron (liên kết ion) hoặc dùng chung electron (cộng hóa trị).',
        lab: 'chem-3d',
        p1: [
          '<strong>Quy tắc Octet (Bát tử):</strong> Nguyên tử các nguyên tố nhóm A có xu hướng nhường, nhận hoặc góp chung electron để đạt 8e lớp ngoài cùng (hoặc 2e đối với H).',
          '<strong>Liên kết Ion:</strong> Hình thành bởi lực hút tĩnh điện giữa cation (+) và anion (−), thường giữa kim loại điển hình và phi kim điển hình (NaCl, MgO, CaCl₂).',
          '<strong>Liên kết Cộng hóa trị (CHT):</strong> Hình thành bằng một hay nhiều cặp electron dùng chung giữa hai nguyên tử phi kim (H₂, HCl, CO₂, NH₃).'
        ],
        p2: [
          '<strong>Phân loại theo hiệu độ âm điện Δχ:</strong> 0 ≤ Δχ < 0.4 (CHT không cực); 0.4 ≤ Δχ < 1.7 (CHT có cực); Δχ ≥ 1.7 (Liên kết Ion).',
          '<strong>Liên kết Hydrogen & Tương tác Van der Waals:</strong> Liên kết hydrogen (X−H···Y với X, Y là F, O, N) làm tăng mạnh nhiệt độ sôi và độ tan trong nước của H₂O, NH₃, HF, C₂H₅OH.',
          '<strong>Liên kết σ và π:</strong> Liên kết đơn gồm 1σ; liên kết đôi gồm 1σ + 1π; liên kết ba gồm 1σ + 2π.'
        ],
        formulas: [
          { eq: 'Δχ = |χ_A − χ_B|', desc: 'Hiệu độ âm điện dự đoán bản chất liên kết' },
          { eq: 'Δχ ≥ 1.7 → Ion • < 0.4 → Không cực', desc: 'Thang phân loại liên kết hóa học' },
          { eq: 'Na → Na⁺ + 1e ; Cl + 1e → Cl⁻', desc: 'Cơ chế tạo tinh thể ion Na⁺Cl⁻' },
          { eq: 'H−O−H (góc 104.5°) • O=C=O (180°)', desc: 'Phân tử phân cực (H₂O) vs không cực (CO₂)' }
        ],
        p4: [
          '<strong>Mẹo tránh bẫy phân cực phân tử:</strong> Liên kết C=O trong CO₂ có cực (Δχ = 0.89), nhưng vì phân tử đối xứng thẳng hàng 180° nên hai vectơ lưỡng cực triệt tiêu ⇒ <strong>phân tử CO₂ không phân cực</strong>.',
          '<strong>Ngoại lệ Δχ:</strong> HF có Δχ = 1.78 > 1.7 nhưng thực tế vẫn là phân tử cộng hóa trị phân cực mạnh.'
        ],
        p5: [
          'Liên kết hydrogen giữ hai mạch xoắn kép DNA bền vững và giúp nước đá nhẹ hơn nước lỏng (bảo vệ sinh vật dưới băng).',
          'Hợp chất ion (muối ăn, gốm oxit) có nhiệt độ nóng chảy cao, dẫn điện khi nóng chảy hoặc tan trong nước.'
        ],
        exp: {
          name: 'Phổ chuyển hóa Liên kết theo Hiệu độ âm điện Δχ',
          desc: 'Kéo thanh trượt Δχ từ 0.0 (Cl₂) → 1.0 (HCl) → 2.2 (NaCl) để xem đám mây cặp electron lệch dần về nguyên tử âm điện hơn rồi tách hẳn thành cặp ion.',
          concl: 'Không có ranh giới cứng tuyệt đối: liên kết ion là giới hạn cực đại của sự phân cực cặp electron dùng chung.',
          paramLbl: 'Hiệu Δχ', min: 0, max: 3.0, step: 0.1, def: 1.0, unit: ''
        },
        example: '<strong>Đề:</strong> Cho độ âm điện χ(H) = 2.20, χ(Cl) = 3.16, χ(Na) = 0.93. Xác định loại liên kết trong H₂, HCl và NaCl.<br><strong>Giải:</strong><br>• H₂: Δχ = 0 ⇒ <strong>CHT không cực</strong>.<br>• HCl: Δχ = 3.16 − 2.20 = 0.96 ∈ [0.4; 1.7) ⇒ <strong>CHT có cực</strong> (H<sup>δ+</sup>−Cl<sup>δ−</sup>).<br>• NaCl: Δχ = 3.16 − 0.93 = 2.23 ≥ 1.7 ⇒ <strong>Liên kết Ion</strong> (Na⁺Cl⁻).',
        quiz: {
          q: 'Phân tử nào sau đây có liên kết cộng hóa trị phân cực nhưng bản thân toàn phân tử lại KHÔNG phân cực?',
          opts: ['H₂O', 'NH₃', 'HCl', 'CO₂'],
          ans: 3,
          exp: 'CO₂ có cấu tạo thẳng O=C=O đối xứng nên tổng vectơ momen lưỡng cực bằng 0 ⇒ phân tử không phân cực.'
        }
      },
      {
        grade: '10', ch: 'Chương 4 • Phản ứng OXH-K',
        title: 'Bài 4: Phản ứng Oxi hóa – Khử',
        summary: 'Phản ứng oxi hóa – khử là phản ứng hóa học trong đó xảy ra đồng thời sự nhường và sự nhận electron, dẫn đến sự thay đổi số oxi hóa của ít nhất một nguyên tố hóa học.',
        lab: 'chem-electrochem',
        p1: [
          '<strong>Số oxi hóa:</strong> Là điện tích quy ước của nguyên tử trong phân tử nếu giả định các liên kết đều là liên kết ion (đơn chất = 0; H thường +1; O thường −2).',
          '<strong>Khử cho – Oxi nhận:</strong> Chất khử (chất bị oxi hóa) nhường electron ⇒ số oxi hóa tăng; Chất oxi hóa (chất bị khử) nhận electron ⇒ số oxi hóa giảm.'
        ],
        p2: [
          '<strong>4 bước cân bằng thăng bằng electron:</strong> (1) Xác định số oxi hóa các nguyên tố thay đổi; (2) Viết quá trình oxi hóa & quá trình khử; (3) Tìm hệ số sao cho Σe nhường = Σe nhận; (4) Đặt hệ số vào phương trình và kiểm tra cân bằng nguyên tố.',
          '<strong>Mối quan hệ định lượng:</strong> Trong mọi phản ứng oxi hóa – khử, tổng số mol electron chất khử nhường luôn đúng bằng tổng số mol electron chất oxi hóa nhận.'
        ],
        formulas: [
          { eq: 'Σn_e (nhường) = Σn_e (nhận)', desc: 'Định luật Bảo toàn Electron giải nhanh' },
          { eq: 'Zn⁰ + Cu²⁺ → Zn²⁺ + Cu⁰', desc: 'Zn là chất khử; Cu²⁺ là chất oxi hóa' },
          { eq: '3Cu + 8HNO₃ → 3Cu(NO₃)₂ + 2NO↑ + 4H₂O', desc: 'Cân bằng thăng bằng electron kinh điển' },
          { eq: 'Σ(số OXH trong phân tử) = 0', desc: 'Quy tắc xác định số oxi hóa nguyên tố' }
        ],
        p4: [
          '<strong>Mẹo nhớ vĩnh viễn:</strong> "Khử tăng – O nhận giảm" (Chất khử nhường e, số OXH tăng; Chất oxi hóa nhận e, số OXH giảm).',
          '<strong>Lỗi sai hay gặp:</strong> Quên nhân chỉ số nguyên tử khi cân bằng phân tử 2 nguyên tử như Cl₂, O₂, Fe₂O₃ (ví dụ: 2Cl⁻ → Cl₂⁰ + 2e).'
        ],
        p5: [
          'Hô hấp tế bào, quang hợp ở cây xanh, sự đốt cháy nhiên liệu trong động cơ đốt trong đều là phản ứng oxi hóa – khử.',
          'Sản xuất gang thép trong lò cao, pin lithium-ion, ắc quy chì và máy đo nồng độ cồn (Cr⁶⁺ màu da cam → Cr³⁺ xanh lục).'
        ],
        exp: {
          name: 'Thí nghiệm thanh Kẽm (Zn) đẩy Đồng (Cu²⁺) khỏi dung dịch CuSO₄',
          desc: 'Kéo thanh trượt tiến độ phản ứng để quan sát thanh Zn tan dần (nhường 2e), lớp kim loại Cu màu đỏ gạch bám lên thanh và dung dịch CuSO₄ nhạt màu xanh lam.',
          concl: 'Zn có tính khử mạnh hơn Cu nên đẩy được ion Cu²⁺ ra khỏi muối: Zn + Cu²⁺ → Zn²⁺ + Cu↓.',
          paramLbl: 'Tiến độ', min: 0, max: 100, step: 2, def: 45, unit: '%'
        },
        example: '<strong>Đề:</strong> Hòa tan hoàn toàn 6.4 g Cu trong dung dịch HNO₃ loãng dư thu được V lít khí NO duy nhất (đkc, 24.79 L/mol). Tính V.<br><strong>Giải:</strong> n_Cu = 6.4 / 64 = 0.1 mol. Bảo toàn electron: 2·n_Cu = 3·n_NO ⇒ n_NO = 0.2 / 3 ≈ 0.0667 mol ⇒ <strong>V = 0.0667 × 24.79 ≈ 1.65 L</strong>.',
        quiz: {
          q: 'Trong phản ứng Fe + 2HCl → FeCl₂ + H₂↑, vai trò của nguyên tử Fe là gì?',
          opts: ['Chất oxi hóa (nhận 2e)', 'Chất khử (nhường 2e)', 'Môi trường phản ứng', 'Chất xúc tác'],
          ans: 1,
          exp: 'Fe⁰ → Fe⁺² + 2e: Số oxi hóa của Fe tăng từ 0 lên +2 (nhường 2 electron) nên Fe đóng vai trò là chất khử.'
        }
      },
      {
        grade: '10', ch: 'Chương 5 • Năng lượng hóa học',
        title: 'Bài 5: Biến thiên Enthalpy phản ứng',
        summary: 'Mọi phản ứng hóa học đều kèm theo sự hấp thụ hoặc giải phóng năng lượng dưới dạng nhiệt, đặc trưng bởi biến thiên enthalpy chuẩn ΔrH°₂₉₈.',
        lab: 'chem-kinetics',
        p1: [
          '<strong>Phản ứng tỏa nhiệt (ΔrH < 0):</strong> Giải phóng nhiệt năng ra môi trường xung quanh (nhiệt độ môi trường tăng, sản phẩm bền hơn chất đầu).',
          '<strong>Phản ứng thu nhiệt (ΔrH > 0):</strong> Hấp thụ nhiệt năng từ môi trường (nhiệt độ môi trường giảm, cần cung cấp nhiệt liên tục như nung đá vôi CaCO₃).',
          '<strong>Enthalpy tạo thành chuẩn (ΔfH°₂₉₈):</strong> Nhiệt kèm theo khi tạo 1 mol chất từ các đơn chất bền nhất ở điều kiện chuẩn (25°C, 1 bar). Với đơn chất bền: ΔfH°₂₉₈ = 0.'
        ],
        p2: [
          '<strong>Cách 1 (Theo nhiệt tạo thành):</strong> ΔrH° = Tổng ΔfH°(sản phẩm) − Tổng ΔfH°(chất đầu) — nhớ nhân hệ số tỉ lượng trong phương trình.',
          '<strong>Cách 2 (Theo năng lượng liên kết Eb):</strong> ΔrH° = Tổng Eb(chất đầu bị phá vỡ) − Tổng Eb(sản phẩm mới tạo thành) — áp dụng cho các chất ở thể khí.'
        ],
        formulas: [
          { eq: 'ΔrH° = ΣΔfH°(sp) − ΣΔfH°(cđ)', desc: 'Tính theo nhiệt tạo thành chuẩn (SP − CĐ)' },
          { eq: 'ΔrH° = ΣEb(cđ) − ΣEb(sp)', desc: 'Tính theo năng lượng liên kết (CĐ − SP)' },
          { eq: 'ΔrH < 0: Tỏa nhiệt • ΔrH > 0: Thu nhiệt', desc: 'Dấu của biến thiên Enthalpy' },
          { eq: 'ΔfH°(đơn chất bền) = 0 kJ/mol', desc: 'O₂(g), H₂(g), C(graphite), Fe(s)...' }
        ],
        p4: [
          '<strong>Mẹo không bao giờ nhầm dấu:</strong> Nhiệt tạo thành lấy <strong>Sau trừ Trước (SP − CĐ)</strong>; Năng lượng liên kết lấy <strong>Trước trừ Sau (CĐ − SP)</strong> vì phá vỡ liên kết cần thu năng lượng (+).',
          '<strong>Lưu ý trạng thái:</strong> ΔfH° của H₂O(l) = −285.8 kJ/mol khác với H₂O(g) = −241.8 kJ/mol.'
        ],
        p5: [
          'Túi sưởi ấm cầm tay (phản ứng oxi hóa bột sắt tỏa nhiệt) và túi chườm lạnh thể thao (hòa tan NH₄NO₃ thu nhiệt).',
          'Tính năng suất tỏa nhiệt của nhiên liệu (xăng, gas LPG, hydrogen xanh) trong kỹ thuật nhiệt và tên lửa.'
        ],
        exp: {
          name: 'Giản đồ Năng lượng & Nhiệt kế Tỏa nhiệt / Thu nhiệt',
          desc: 'Điều chỉnh thanh trượt ΔrH từ −150 kJ/mol (Tỏa nhiệt mạnh) đến +150 kJ/mol (Thu nhiệt mạnh) để xem bậc năng lượng chất đầu – sản phẩm và cột thủy ngân nhiệt kế.',
          concl: 'Khi ΔrH < 0, năng lượng sản phẩm thấp hơn chất đầu và phần chênh lệch tỏa ra làm nhiệt kế tăng mạnh.',
          paramLbl: 'Biến thiên ΔrH', min: -150, max: 150, step: 10, def: -90, unit: ' kJ'
        },
        example: '<strong>Đề:</strong> Cho phản ứng CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(l). Biết ΔfH° (kJ/mol): CH₄ = −74.8; CO₂ = −393.5; H₂O(l) = −285.8. Tính ΔrH°.<br><strong>Giải:</strong> ΔrH° = [−393.5 + 2×(−285.8)] − [−74.8 + 2×0] = −965.1 + 74.8 = <strong>−890.3 kJ</strong> (Tỏa nhiệt mạnh).',
        quiz: {
          q: 'Phản ứng nung đá vôi CaCO₃(s) → CaO(s) + CO₂(g) có ΔrH°₂₉₈ = +178.3 kJ. Kết luận nào đúng?',
          opts: ['Phản ứng tỏa nhiệt, tự xảy ra ở nhiệt độ thường', 'Phản ứng thu nhiệt, cần cung cấp nhiệt liên tục', 'Năng lượng sản phẩm thấp hơn chất đầu', 'Nhiệt độ lò nung tự tăng lên mà không cần đốt than'],
          ans: 1,
          exp: 'Vì ΔrH° = +178.3 kJ > 0 nên phản ứng nung vôi là phản ứng thu nhiệt, cần cung cấp nhiệt liên tục.'
        }
      },
      {
        grade: '10', ch: 'Chương 6 • Tốc độ phản ứng',
        title: 'Bài 6: Tốc độ phản ứng & Chất xúc tác',
        summary: 'Tốc độ phản ứng đo mức độ nhanh hay chậm của phản ứng hóa học, chịu ảnh hưởng bởi 5 yếu tố chính: nồng độ, áp suất, nhiệt độ, diện tích bề mặt tiếp xúc và chất xúc tác.',
        lab: 'chem-kinetics',
        p1: [
          '<strong>Tốc độ trung bình (v̄):</strong> Là độ biến thiên nồng độ của chất tham gia hoặc sản phẩm trong một đơn vị thời gian.',
          '<strong>Định luật tác dụng khối lượng:</strong> Với phản ứng sơ cấp aA + bB → cC + dD, tốc độ tức thời tỉ lệ thuận với tích nồng độ các chất phản ứng: v = k·C_Aᵃ·C_Bᵇ.'
        ],
        p2: [
          '<strong>Thuyết va chạm hiệu quả:</strong> Phản ứng chỉ xảy ra khi các phân tử va chạm đúng hướng và có năng lượng đạt hoặc vượt ngưỡng năng lượng hoạt hóa Eₐ.',
          '<strong>Quy tắc Van’t Hoff:</strong> Khi tăng nhiệt độ lên thêm 10°C, tốc độ phản ứng thường tăng lên γ lần (γ ≈ 2 đến 4): v₂ / v₁ = γ^((T₂−T₁)/10).',
          '<strong>Vai trò chất xúc tác:</strong> Làm tăng tốc độ phản ứng bằng cách tạo con đường mới có năng lượng hoạt hóa Eₐ thấp hơn, và còn nguyên khối lượng sau phản ứng.'
        ],
        formulas: [
          { eq: 'v̄ = −(1/a)·(ΔC_A/Δt) = +(1/c)·(ΔC_C/Δt)', desc: 'Tốc độ trung bình phản ứng hóa học' },
          { eq: 'v = k · C_Aᵃ · C_Bᵇ', desc: 'Biểu thức định luật tác dụng khối lượng' },
          { eq: 'v₂ / v₁ = γ^((T₂ − T₁) / 10)', desc: 'Quy tắc nhiệt độ Van’t Hoff (γ = 2–4)' },
          { eq: '5 yếu tố: C, P, T, S_bề mặt, Xúc tác', desc: 'Ghi nhớ trọn bộ 5 yếu tố tăng tốc độ' }
        ],
        p4: [
          '<strong>Mẹo nhận diện yếu tố:</strong> Chẻ nhỏ củi / nghiền mịn đá vôi → <em>Diện tích bề mặt</em>; Nồi áp suất / tủ lạnh → <em>Nhiệt độ</em>; Men tiêu hóa / enzyme → <em>Xúc tác</em>; Thổi khí vào bếp than → <em>Nồng độ O₂</em>.',
          '<strong>Lỗi sai hay gặp:</strong> Tưởng rằng chất xúc tác làm tăng hiệu suất (lượng sản phẩm cuối cùng) — thực tế xúc tác chỉ giúp phản ứng <em>nhanh đạt kết quả hơn</em> chứ không làm dịch chuyển cân bằng.'
        ],
        p5: [
          'Bảo quản thực phẩm trong tủ lạnh (hạ nhiệt độ làm chậm tốc độ ôi thiu) và dùng nồi áp suất ninh xương nhanh chín.',
          'Bộ chuyển đổi xúc tác (Pt, Pd, Rh) trong ống xả ô tô giúp xử lí nhanh khí độc CO, NOₓ thành khí vô hại.'
        ],
        exp: {
          name: 'So sánh tốc độ phản ứng theo Quy tắc Van’t Hoff (γ = 2)',
          desc: 'Tăng nhiệt độ T của bình phải so với bình chuẩn 300 K (trái) để thấy tốc độ va chạm và bọt khí sinh ra tăng theo lũy thừa 2^(ΔT/10).',
          concl: 'Chỉ cần tăng thêm 30°C (từ 300 K lên 330 K), tốc độ phản ứng với γ = 2 đã tăng gấp 2³ = 8 lần!',
          paramLbl: 'Nhiệt độ T₂', min: 300, max: 360, step: 10, def: 330, unit: ' K'
        },
        example: '<strong>Đề:</strong> Một phản ứng có hệ số nhiệt độ Van’t Hoff γ = 2. Nếu tăng nhiệt độ từ 25°C lên 55°C thì tốc độ phản ứng tăng bao nhiêu lần?<br><strong>Giải:</strong> v₂ / v₁ = 2^((55 − 25)/10) = 2³ = <strong>8 lần</strong> (thời gian phản ứng giảm đi 8 lần).',
        quiz: {
          q: 'Yếu tố nào sau đây làm GIẢM năng lượng hoạt hóa (Eₐ) của phản ứng hóa học?',
          opts: ['Tăng nồng độ chất tham gia', 'Tăng áp suất chất khí', 'Thêm chất xúc tác thích hợp', 'Nghiền nhỏ chất rắn'],
          ans: 2,
          exp: 'Chỉ có chất xúc tác mới làm thay đổi cơ chế phản ứng theo con đường có năng lượng hoạt hóa Eₐ thấp hơn.'
        }
      },

      // ===================== HÓA 11 (6 BÀI) =====================
      {
        grade: '11', ch: 'Chương 1 • Cân bằng hóa học',
        title: 'Bài 7: Cân bằng hóa học & Nguyên lí Le Chatelier',
        summary: 'Phản ứng thuận nghịch đạt trạng thái cân bằng động khi tốc độ phản ứng thuận bằng tốc độ phản ứng nghịch (v_t = v_n ≠ 0) và nồng độ các chất không đổi theo thời gian.',
        lab: 'chem-kinetics',
        p1: [
          '<strong>Cân bằng động:</strong> Tại trạng thái cân bằng, phản ứng không dừng lại mà diễn ra theo hai chiều ngược nhau với cùng tốc độ.',
          '<strong>Hằng số cân bằng K_c:</strong> Chỉ phụ thuộc vào <strong>bản chất phản ứng và nhiệt độ T</strong> (không phụ thuộc nồng độ hay áp suất). Chất rắn không xuất hiện trong biểu thức K_c.'
        ],
        p2: [
          '<strong>Nguyên lí chuyển dịch cân bằng Le Chatelier:</strong> Một hệ đang ở trạng thái cân bằng khi chịu tác động từ bên ngoài (nồng độ, nhiệt độ, áp suất) sẽ chuyển dịch theo chiều làm <strong>giảm tác động đó</strong>.',
          '<strong>Ảnh hưởng từng yếu tố:</strong> Tăng T → dịch chuyển theo chiều <em>thu nhiệt</em> (ΔH > 0); Tăng P → dịch chuyển theo chiều <em>giảm số mol khí</em>; Thêm chất tham gia → dịch chuyển theo chiều thuận.',
          '<strong>Chất xúc tác:</strong> Làm tăng tốc độ cả chiều thuận và nghịch như nhau ⇒ <strong>không làm chuyển dịch cân bằng</strong>.'
        ],
        formulas: [
          { eq: 'K_c = ([C]^c · [D]^d) / ([A]^a · [B]^b)', desc: 'Hằng số cân bằng (chỉ gồm chất khí & dung dịch)' },
          { eq: 'v_thuận = v_nghịch > 0', desc: 'Điều kiện đạt trạng thái cân bằng động' },
          { eq: 'N₂O₄(không màu) ⇄ 2NO₂(nâu đỏ), ΔH > 0', desc: 'Hệ thí nghiệm kinh điển kiểm chứng Le Chatelier' },
          { eq: 'K_c chỉ phụ thuộc nhiệt độ T', desc: 'Không đổi khi thay đổi nồng độ, áp suất, xúc tác' }
        ],
        p4: [
          '<strong>Mẹo nhớ nhanh 3 chữ:</strong> "Tăng T → Thu; Tăng P → Ít khí; Xúc tác → Đứng yên".',
          '<strong>Lỗi sai hay gặp:</strong> Đưa nồng độ chất rắn (như CaCO₃(s), C(s)) vào biểu thức tính K_c, hoặc nghĩ rằng tăng áp suất làm thay đổi K_c.'
        ],
        p5: [
          'Tối ưu hóa nhiệt độ (400–450°C) và áp suất (200 atm) trong sản xuất công nghiệp Ammonia (NH₃) và Sulfuric acid (H₂SO₄).',
          'Cân bằng hòa tan CaCO₃/Ca(HCO₃)₂ giải thích sự hình thành thạch nhũ tuyệt đẹp trong các hang động núi đá vôi.'
        ],
        exp: {
          name: 'Dịch chuyển cân bằng N₂O₄ (không màu) ⇄ 2NO₂ (nâu đỏ)',
          desc: 'Thay đổi nhiệt độ bình kín từ 273 K (ngâm nước đá) đến 373 K (ngâm nước sôi). Quan sát màu khí trong bình chuyển từ vàng nhạt sang nâu đỏ đậm.',
          concl: 'Chiều thuận thu nhiệt (ΔH = +58 kJ > 0) nên khi tăng T, cân bằng chuyển dịch sang phải tạo nhiều khí NO₂ màu nâu đỏ.',
          paramLbl: 'Nhiệt độ T', min: 273, max: 373, step: 5, def: 318, unit: ' K'
        },
        example: '<strong>Đề:</strong> Cho cân bằng H₂(g) + I₂(g) ⇄ 2HI(g) ở 430°C. Tại cân bằng có [H₂] = [I₂] = 0.2 M và [HI] = 1.4 M. Tính K_c.<br><strong>Giải:</strong> K_c = [HI]² / ([H₂]·[I₂]) = 1.4² / (0.2 × 0.2) = 1.96 / 0.04 = <strong>49</strong>.',
        quiz: {
          q: 'Đối với cân bằng 2SO₂(g) + O₂(g) ⇄ 2SO₃(g) (ΔrH° < 0), tác động nào làm cân bằng chuyển dịch theo chiều NGHỊCH?',
          opts: ['Tăng áp suất chung của hệ', 'Tăng nhiệt độ của hệ', 'Tăng nồng độ khí O₂', 'Thêm xúc tác V₂O₅'],
          ans: 1,
          exp: 'Chiều thuận tỏa nhiệt (ΔH < 0) nên chiều nghịch thu nhiệt ⇒ tăng nhiệt độ làm cân bằng chuyển dịch sang chiều nghịch.'
        }
      },
      {
        grade: '11', ch: 'Chương 1 • Cân bằng hóa học',
        title: 'Bài 8: Thuyết Acid – Base & Chuẩn độ pH',
        summary: 'Theo thuyết Brønsted – Lowry, Acid là chất cho proton (H⁺) và Base là chất nhận proton (H⁺). Giá trị pH đánh giá độ acid – base của dung dịch nước.',
        lab: 'chem-titration',
        p1: [
          '<strong>Chất điện li mạnh & yếu:</strong> Điện li mạnh (HCl, HNO₃, H₂SO₄, NaOH, KOH, hầu hết muối) phân li hoàn toàn (→); điện li yếu (CH₃COOH, HF, NH₃) phân li một phần (⇄).',
          '<strong>Thuyết Brønsted – Lowry:</strong> Mở rộng khái niệm acid – base cho cả phân tử và ion (ví dụ: NH₄⁺ là acid, CO₃²⁻ là base, HCO₃⁻ và H₂O là chất lưỡng tính).'
        ],
        p2: [
          '<strong>Thang pH ở 25°C:</strong> Tích số ion của nước K_w = [H⁺]·[OH⁻] = 10⁻¹⁴. pH < 7 (môi trường acid), pH = 7 (trung tính), pH > 7 (môi trường base).',
          '<strong>Chuẩn độ Acid – Base:</strong> Dùng dung dịch đã biết chính xác nồng độ (như NaOH chuẩn trên buret) nhỏ từ từ vào dung dịch acid cần xác định nồng độ đến điểm tương đương (nhận biết qua chất chỉ thị như phenolphthalein).'
        ],
        formulas: [
          { eq: 'pH = −lg[H⁺] • pOH = −lg[OH⁻]', desc: 'Định nghĩa pH và pOH của dung dịch' },
          { eq: 'pH + pOH = 14 (ở 25°C)', desc: 'Hệ quả từ [H⁺]·[OH⁻] = 10⁻¹⁴' },
          { eq: 'Cₐ · Vₐ = C_b · V_b (đơn chức)', desc: 'Công thức tính nồng độ tại điểm tương đương' },
          { eq: 'CH₃COOH + H₂O ⇄ CH₃COO⁻ + H₃O⁺', desc: 'Cân bằng điện li acid yếu theo Brønsted–Lowry' }
        ],
        p4: [
          '<strong>Mẹo pha loãng dung dịch acid/base mạnh:</strong> Pha loãng dung dịch HCl 10 lần ⇒ pH tăng 1 đơn vị; pha loãng NaOH 10 lần ⇒ pH giảm 1 đơn vị (nhưng không bao giờ vượt qua mốc 7!).',
          '<strong>Lỗi sai hay gặp:</strong> Quên nhân hệ số 2 cho H₂SO₄ (2 H⁺) hoặc Ba(OH)₂ (2 OH⁻) khi tính [H⁺], [OH⁻] và chuẩn độ.'
        ],
        p5: [
          'pH máu người ổn định nghiêm ngặt trong khoảng 7.35–7.45 nhờ hệ đệm bicarbonate; dịch vị dạ dày có pH ≈ 1.5–2.5.',
          'Kiểm soát pH đất nông nghiệp (bón vôi CaO khử chua), nước nuôi tôm cá và xử lí nước thải công nghiệp.'
        ],
        exp: {
          name: 'Thang màu Chỉ thị vạn năng & Nồng độ ion [H⁺], [OH⁻]',
          desc: 'Trượt thanh pH từ 0 (Acid mạnh) đến 14 (Base mạnh) để quan sát sự đổi màu liên tục của dung dịch chỉ thị vạn năng và tỉ lệ logarit giữa [H⁺] và [OH⁻].',
          concl: 'Mỗi khi pH tăng 1 đơn vị, nồng độ [H⁺] giảm đi 10 lần đồng thời [OH⁻] tăng lên 10 lần.',
          paramLbl: 'Giá trị pH', min: 0, max: 14, step: 0.5, def: 3.0, unit: ''
        },
        example: '<strong>Đề:</strong> Chuẩn độ 25.0 mL dung dịch HCl chưa biết nồng độ cần dùng vừa đủ 30.0 mL dung dịch NaOH 0.10 M. Tính C_M của HCl và pH ban đầu của nó.<br><strong>Giải:</strong> C_HCl = (0.10 × 30.0) / 25.0 = <strong>0.12 M</strong>. Vì HCl điện li mạnh: [H⁺] = 0.12 M ⇒ <strong>pH = −lg(0.12) ≈ 0.92</strong>.',
        quiz: {
          q: 'Dung dịch Ba(OH)₂ có nồng độ 0.005 M ở 25°C có giá trị pH bằng bao nhiêu?',
          opts: ['pH = 2.0', 'pH = 11.7', 'pH = 12.0', 'pH = 12.3'],
          ans: 2,
          exp: 'Ba(OH)₂ → Ba²⁺ + 2OH⁻ ⇒ [OH⁻] = 2 × 0.005 = 0.01 = 10⁻² M ⇒ pOH = 2 ⇒ pH = 14 − 2 = 12.0.'
        }
      },
      {
        grade: '11', ch: 'Chương 2 • Nitrogen & Sulfur',
        title: 'Bài 9: Ammonia (NH₃) & Muối Ammonium',
        summary: 'Phân tử NH₃ có cấu tạo chóp tam giác phân cực mạnh, tan rất tốt trong nước, thể hiện tính base yếu và tính khử mạnh; được tổng hợp công nghiệp theo quy trình Haber – Bosch.',
        lab: 'chem-3d',
        p1: [
          '<strong>Cấu tạo NH₃:</strong> Nguyên tử N có 3 liên kết cộng hóa trị phân cực N−H và 1 cặp electron chưa liên kết ở đỉnh chóp (góc 107°).',
          '<strong>Tính chất vật lí:</strong> Khí không màu, mùi khai đặc trưng, nhẹ hơn không khí (M = 17), tan cực tốt trong nước tạo dung dịch kiềm yếu.'
        ],
        p2: [
          '<strong>Tính base yếu:</strong> Làm quỳ tím ẩm hóa xanh, phenolphthalein hóa hồng; tác dụng với acid tạo muối ammonium (khói trắng NH₄Cl) và kết tủa nhiều hydroxide kim loại (Al(OH)₃, Fe(OH)₃).',
          '<strong>Tính khử mạnh (N có số OXH −3 thấp nhất):</strong> Cháy trong O₂ (4NH₃ + 3O₂ → 2N₂ + 6H₂O), có xúc tác Pt ở 850°C tạo NO (sản xuất HNO₃).',
          '<strong>Muối ammonium (NH₄⁺):</strong> Dễ tan trong nước, tác dụng với kiềm giải phóng khí NH₃ mùi khai (dùng để nhận biết ion NH₄⁺) và kém bền với nhiệt.'
        ],
        formulas: [
          { eq: 'N₂ + 3H₂ ⇄ 2NH₃ (ΔH = −92 kJ, Fe, 450°C)', desc: 'Quy trình Haber–Bosch tổng hợp Ammonia' },
          { eq: 'NH₃ + H₂O ⇄ NH₄⁺ + OH⁻', desc: 'Cân bằng thể hiện tính base yếu của NH₃' },
          { eq: 'NH₄⁺ + OH⁻ → NH₃↑ + H₂O (t°)', desc: 'Phản ứng đặc trưng nhận biết muối ammonium' },
          { eq: '4NH₃ + 5O₂ → 4NO + 6H₂O (Pt, 850°C)', desc: 'Giai đoạn đầu sản xuất nitric acid HNO₃' }
        ],
        p4: [
          '<strong>Nhận biết ion NH₄⁺:</strong> Đun nhẹ với dung dịch NaOH, thấy khí mùi khai bay ra làm xanh giấy quỳ tím ẩm.',
          '<strong>Lưu ý thực tế nông nghiệp:</strong> Không bón phân đạm ammonium (NH₄NO₃, (NH₄)₂SO₄) cùng lúc với vôi tôi Ca(OH)₂ vì sẽ phản ứng làm mất đạm dưới dạng khí NH₃ bay hơi.'
        ],
        p5: [
          'Sản xuất phân đạm (urea, ammonium nitrate, ammonium sulfate) nuôi sống hơn một nửa dân số thế giới.',
          'Điều chế nitric acid (HNO₃), chất làm lạnh công nghiệp và nguyên liệu tổng hợp sợi tổng hợp.'
        ],
        exp: {
          name: 'Tổng hợp Ammonia (Haber–Bosch): Hiệu suất theo Áp suất P',
          desc: 'Kéo thanh áp suất từ 50 → 400 atm ở 450°C để xem cân bằng N₂ + 3H₂ ⇄ 2NH₃ (4 mol khí → 2 mol khí) dịch chuyển mạnh sang phải tạo nhiều phân tử NH₃.',
          concl: 'Áp suất càng cao, hiệu suất tổng hợp NH₃ càng lớn đúng theo nguyên lí Le Chatelier.',
          paramLbl: 'Áp suất P', min: 50, max: 400, step: 25, def: 200, unit: ' atm'
        },
        example: '<strong>Đề:</strong> Cho 2 mol N₂ và 6 mol H₂ vào bình kín thực hiện phản ứng tổng hợp NH₃ với hiệu suất H = 25%. Tính số mol NH₃ tạo thành.<br><strong>Giải:</strong> Tỉ lệ 2:6 vừa đủ (1:3). Theo PT: n_NH₃(lý thuyết) = 2×n_N₂ = 4 mol. Với H = 25% ⇒ <strong>n_NH₃ = 4 × 0.25 = 1.0 mol</strong>.',
        quiz: {
          q: 'Để nhận biết ion NH₄⁺ trong dung dịch muối phân đạm, người ta dùng thuốc thử nào sau đây?',
          opts: ['Dung dịch HCl', 'Dung dịch NaOH đun nhẹ + quỳ tím ẩm', 'Dung dịch BaCl₂', 'Dung dịch AgNO₃'],
          ans: 1,
          exp: 'NH₄⁺ + OH⁻ → NH₃↑ + H₂O. Khí NH₃ có mùi khai và làm giấy quỳ tím ẩm chuyển sang màu xanh.'
        }
      },
      {
        grade: '11', ch: 'Chương 2 • Nitrogen & Sulfur',
        title: 'Bài 10: Sulfur dioxide & Sulfuric acid',
        summary: 'SO₂ có số oxi hóa trung gian (+4) nên vừa có tính khử vừa có tính oxi hóa. H₂SO₄ loãng có tính acid mạnh, còn H₂SO₄ đặc nổi bật với tính oxi hóa rất mạnh và tính háo nước.',
        lab: 'chem-3d',
        p1: [
          '<strong>Sulfur dioxide (SO₂):</strong> Khí không màu, mùi hắc, độc, nặng hơn không khí; là acidic oxide (tan trong nước tạo H₂SO₃) và nguyên nhân chính gây mưa acid.',
          '<strong>Sulfuric acid (H₂SO₄):</strong> Chất lỏng sánh như dầu, không màu, không bay hơi, tan vô hạn trong nước và tỏa rất nhiều nhiệt.'
        ],
        p2: [
          '<strong>H₂SO₄ loãng (tính acid mạnh):</strong> Đổi màu quỳ tím thành đỏ; tác dụng kim loại đứng trước H giải phóng H₂ (Fe → muối Fe²⁺); tác dụng base, basic oxide, muối.',
          '<strong>H₂SO₄ đặc (oxi hóa mạnh & háo nước):</strong> Oxi hóa được hầu hết kim loại (kể cả Cu, Ag → giải phóng SO₂, đưa Fe lên Fe³⁺) và phi kim (C, S, P). Lưu ý: <strong>Al, Fe, Cr bị thụ động hóa</strong> trong H₂SO₄ đặc, nguội.',
          '<strong>Tính háo nước:</strong> H₂SO₄ đặc chiếm lấy nước của hợp chất hữu cơ carbohydrate (đường, giấy, vải) làm hóa đen (than hóa).'
        ],
        formulas: [
          { eq: '2SO₂ + O₂ ⇄ 2SO₃ (V₂O₅, 450°C)', desc: 'Giai đoạn tiếp xúc sản xuất H₂SO₄' },
          { eq: 'Cu + 2H₂SO₄(đặc) → CuSO₄ + SO₂↑ + 2H₂O', desc: 'H₂SO₄ đặc nóng oxi hóa kim loại sau H' },
          { eq: 'C₁₂H₂₂O₁₁ —(H₂SO₄ đ)→ 12C + 11H₂O', desc: 'Phản ứng than hóa đường do tính háo nước' },
          { eq: 'Ba²⁺ + SO₄²⁻ → BaSO₄↓ (trắng)', desc: 'Nhận biết ion sulfate (không tan trong acid)' }
        ],
        p4: [
          '<strong>Quy tắc an toàn sống còn khi pha loãng H₂SO₄ đặc:</strong> Luôn rót từ từ <strong>acid vào nước</strong> và khuấy nhẹ (TUYỆT ĐỐI không đổ nước vào acid đặc để tránh sôi bắn gây bỏng nặng!).',
          '<strong>Phân biệt nhanh:</strong> Fe + H₂SO₄ loãng → FeSO₄ + H₂↑; Fe + H₂SO₄ đặc nóng dư → Fe₂(SO₄)₃ + SO₂↑ + H₂O.'
        ],
        p5: [
          'H₂SO₄ được mệnh danh là "máu của ngành công nghiệp hóa chất": sản xuất phân bón (supephotphat), ắc quy chì, chất tẩy rửa, luyện kim.',
          'Biện pháp giảm phát thải SO₂: dùng nhiên liệu sạch, lắp tháp hấp thụ khí thải bằng sữa vôi Ca(OH)₂.'
        ],
        exp: {
          name: 'Thí nghiệm H₂SO₄ đặc than hóa đường mía (Tính háo nước)',
          desc: 'Trượt thanh thời gian phản ứng sau khi rót H₂SO₄ đặc vào cốc đường trắng C₁₂H₂₂O₁₁: đường chuyển vàng → đen kịt rồi cột than xốp dâng trào lên khỏi miệng cốc.',
          concl: 'H₂SO₄ đặc hút sạch H₂O biến đường thành than C, sau đó oxi hóa một phần C sinh khí CO₂, SO₂ đẩy cột than phồng lên.',
          paramLbl: 'Thời gian', min: 0, max: 100, step: 2, def: 60, unit: '%'
        },
        example: '<strong>Đề:</strong> Cho 9.6 g Cu tác dụng hoàn toàn với H₂SO₄ đặc nóng dư thu được V lít khí SO₂ (đkc). Tính V.<br><strong>Giải:</strong> n_Cu = 9.6 / 64 = 0.15 mol. Theo bảo toàn e: 2·n_Cu = 2·n_SO₂ ⇒ n_SO₂ = 0.15 mol ⇒ <strong>V = 0.15 × 24.79 = 3.72 L</strong>.',
        quiz: {
          q: 'Kim loại nào sau đây bị THỤ ĐỘNG HÓA trong dung dịch H₂SO₄ đặc, nguội?',
          opts: ['Cu và Ag', 'Zn và Mg', 'Al, Fe và Cr', 'Na và K'],
          ans: 2,
          exp: 'Al, Fe, Cr tạo lớp màng oxide bền bảo vệ trong H₂SO₄ đặc nguội (và HNO₃ đặc nguội) nên dùng bình sắt/nhôm đựng H₂SO₄ đặc.'
        }
      },
      {
        grade: '11', ch: 'Chương 3 • Hydrocarbon',
        title: 'Bài 11: Alkane, Alkene & Alkyne',
        summary: 'Hydrocarbon mạch hở chia thành hydrocarbon no (Alkane: chỉ có liên kết đơn C−C) và không no (Alkene: có 1 nối đôi C=C; Alkyne: có 1 nối ba C≡C).',
        lab: 'chem-3d',
        p1: [
          '<strong>Alkane (CₙH₂ₙ₊₂, n ≥ 1):</strong> Chỉ có liên kết đơn σ bền vững nên khá trơ ở điều kiện thường; ưu tiên phản ứng <em>thế halogen</em> (ánh sáng), cracking và đốt cháy.',
          '<strong>Alkene (CₙH₂ₙ, n ≥ 2) & Alkyne (CₙH₂ₙ₋₂, n ≥ 2):</strong> Chứa liên kết π kém bền nên dễ tham gia phản ứng <em>cộng</em> (H₂, Br₂, HX, H₂O), trùng hợp và oxi hóa làm mất màu dung dịch KMnO₄.'
        ],
        p2: [
          '<strong>Quy tắc cộng Markovnikov:</strong> Khi cộng HX (HBr, H₂O) vào alkene bất đối xứng, nguyên tử H ưu tiên cộng vào C mang <em>nhiều H hơn</em> (giàu càng giàu), phần X vào C bậc cao hơn.',
          '<strong>Phản ứng riêng của Alk-1-yne (nối ba đầu mạch):</strong> Nguyên tử H gắn với C≡CH linh động nên tác dụng với AgNO₃/NH₃ tạo kết tủa vàng nhạt (C₂Ag₂↓).'
        ],
        formulas: [
          { eq: 'CH₄ + Cl₂ —(as)→ CH₃Cl + HCl', desc: 'Phản ứng thế đặc trưng của Alkane' },
          { eq: 'C₂H₄ + Br₂ → C₂H₄Br₂ (mất màu da cam)', desc: 'Phản ứng cộng nhận biết Alkene / Alkyne' },
          { eq: 'HC≡CH + 2AgNO₃ + 2NH₃ → AgC≡CAg↓ + 2NH₄NO₃', desc: 'Kết tủa vàng nhạt nhận biết Alk-1-yne' },
          { eq: 'Đốt Alkane: n_H₂O > n_CO₂ (n_alk = n_H₂O − n_CO₂)', desc: 'Đốt Alkene: n_H₂O = n_CO₂' }
        ],
        p4: [
          '<strong>Sơ đồ nhận biết 3 khí CH₄, C₂H₄, C₂H₂:</strong> (1) Dẫn qua AgNO₃/NH₃ → kết tủa vàng là <strong>C₂H₂</strong>; (2) Dẫn qua nước Br₂ → mất màu là <strong>C₂H₄</strong>; (3) Không hiện tượng là <strong>CH₄</strong>.',
          '<strong>Điều kiện đồng phân hình học (cis–trans):</strong> Alkene dạng abC=Ccd phải có a ≠ b và c ≠ d (ví dụ: but-2-ene có cis/trans, còn propene thì không).'
        ],
        p5: [
          'Methane (khí thiên nhiên), propane/butane (khí gas LPG) và xăng dầu (C₅–C₁₂) là nguồn nhiên liệu thiết yếu.',
          'Ethylene kích thích trái cây chín nhanh và là monomer sản xuất nhựa PE; Acetylene dùng trong đèn xì hàn cắt kim loại (~3000°C).'
        ],
        exp: {
          name: 'Thí nghiệm phân biệt Alkane & Alkene bằng nước Bromine (Br₂)',
          desc: 'Sục từ từ dòng khí qua 2 ống nghiệm chứa dung dịch Br₂ màu da cam: Ống 1 (CH₄) giữ nguyên màu; Ống 2 (C₂H₄) nhạt dần rồi mất màu hoàn toàn do phản ứng cộng.',
          concl: 'Liên kết π trong C=C bị phá vỡ cộng 2 nguyên tử Br tạo 1,2-dibromoethane không màu.',
          paramLbl: 'Lượng khí sục', min: 0, max: 100, step: 2, def: 55, unit: '%'
        },
        example: '<strong>Đề:</strong> Dẫn 4.958 L hỗn hợp khí CH₄ và C₂H₄ (đkc) đi chậm qua bình đựng dung dịch Br₂ dư thấy khối lượng bình tăng thêm 2.8 g. Tính % thể tích C₂H₄.<br><strong>Giải:</strong> n_hh = 4.958 / 24.79 = 0.2 mol. Chỉ C₂H₄ bị giữ lại ⇒ m_C₂H₄ = 2.8 g ⇒ n_C₂H₄ = 2.8 / 28 = 0.1 mol ⇒ <strong>%V(C₂H₄) = (0.1/0.2)×100% = 50%</strong>.',
        quiz: {
          q: 'Chất nào sau đây vừa làm mất màu nước Br₂ vừa tạo kết tủa vàng nhạt với dung dịch AgNO₃/NH₃?',
          opts: ['Ethane (C₂H₆)', 'Ethylene (C₂H₄)', 'Acetylene (C₂H₂)', 'But-2-yne (CH₃−C≡C−CH₃)'],
          ans: 2,
          exp: 'Acetylene (HC≡CH) có liên kết ba ở đầu mạch nên vừa cộng Br₂ vừa thế Ag⁺ tạo kết tủa vàng Ag₂C₂.'
        }
      },
      {
        grade: '11', ch: 'Chương 4 • Dẫn xuất Hydrocarbon',
        title: 'Bài 12: Alcohol & Carboxylic acid',
        summary: 'Alcohol chứa nhóm hydroxyl (−OH) gắn vào nguyên tử carbon no; Carboxylic acid chứa nhóm carboxyl (−COOH). Cả hai đều tạo liên kết hydrogen mạnh làm tăng nhiệt độ sôi.',
        lab: 'chem-3d',
        p1: [
          '<strong>Alcohol no, đơn chức, mạch hở (CₙH₂ₙ₊₁OH):</strong> Gồm gốc hydrocarbon và nhóm −OH. Bậc của alcohol bằng bậc của nguyên tử carbon gắn trực tiếp với nhóm −OH.',
          '<strong>Carboxylic acid no, đơn chức (CₙH₂ₙ₊₁COOH):</strong> Có tính acid yếu (mạnh hơn H₂CO₃ nên đẩy được CO₂ khỏi muối carbonate).'
        ],
        p2: [
          '<strong>Tính chất hóa học Alcohol:</strong> Tác dụng kim loại kiềm (Na, K) giải phóng ½H₂; tách nước tạo alkene (170°C, H₂SO₄ đặc) hoặc ether (140°C); oxi hóa alcohol bậc I tạo aldehyde, bậc II tạo ketone; polyalcohol có các nhóm −OH liền kề (glycerol, ethylene glycol) hòa tan Cu(OH)₂ tạo phức xanh lam thẫm.',
          '<strong>Tính chất Carboxylic acid:</strong> Đầy đủ tính chất acid (đổi quỳ tím đỏ, tác dụng KL trước H, oxide base, base, muối CO₃²⁻) và phản ứng <strong>Ester hóa</strong> thuận nghịch với alcohol.'
        ],
        formulas: [
          { eq: '2R−OH + 2Na → 2R−ONa + H₂↑', desc: 'Tỉ lệ n_H₂ = ½ n_OH (dùng xác định số nhóm −OH)' },
          { eq: 'C₂H₅OH —(H₂SO₄ đ, 170°C)→ C₂H₄↑ + H₂O', desc: 'Tách nước nội phân tử theo quy tắc Zaitsev' },
          { eq: 'CH₃COOH + NaHCO₃ → CH₃COONa + CO₂↑ + H₂O', desc: 'Sủi bọt khí CO₂ nhận biết carboxylic acid' },
          { eq: 'RCOOH + R′OH ⇄ RCOOR′ + H₂O (H₂SO₄ đ, t°)', desc: 'Phản ứng Ester hóa thuận nghịch' }
        ],
        p4: [
          '<strong>So sánh nhiệt độ sôi (cùng M xấp xỉ):</strong> Carboxylic acid > Alcohol > Ester / Aldehyde > Alkane (do độ bền liên kết hydrogen: acid tạo dimer rất bền).',
          '<strong>Cẩn thận bẫy NaOH:</strong> Alcohol (như C₂H₅OH) <strong>không</strong> tác dụng với NaOH; chỉ có Phenol và Carboxylic acid mới phản ứng với NaOH!'
        ],
        p5: [
          'Ethanol dùng pha cồn y tế sát khuẩn 70°, sản xuất xăng sinh học E5/E10 và làm dung môi công nghiệp.',
          'Acetic acid (giấm ăn 2–5%), citric acid (chanh), lactic acid (sữa chua) ứng dụng rộng rãi trong thực phẩm và dược phẩm.'
        ],
        exp: {
          name: 'So sánh Nhiệt độ sôi & Cầu nối Hydrogen giữa các dãy đồng đẳng',
          desc: 'Điều chỉnh số nguyên tử Carbon (n = 1 → 5) để so sánh trực tiếp đường nhiệt độ sôi của Carboxylic acid, Alcohol và Alkane có cùng mạch carbon.',
          concl: 'Liên kết hydrogen liên phân tử khiến nhiệt độ sôi của Alcohol và đặc biệt là Carboxylic acid cao hơn hẳn Alkane hàng trăm °C.',
          paramLbl: 'Số Carbon n', min: 1, max: 5, step: 1, def: 2, unit: ' C'
        },
        example: '<strong>Đề:</strong> Cho 9.2 g ethanol (C₂H₅OH) tác dụng với Na dư. Tính thể tích khí H₂ thoát ra ở đkc (24.79 L/mol).<br><strong>Giải:</strong> n_C₂H₅OH = 9.2 / 46 = 0.2 mol. Theo PT: n_H₂ = ½·n_alcohol = 0.1 mol ⇒ <strong>V_H₂ = 0.1 × 24.79 = 2.479 L</strong>.',
        quiz: {
          q: 'Chất nào sau đây hòa tan được Cu(OH)₂ ở nhiệt độ thường tạo dung dịch màu xanh lam thẫm?',
          opts: ['Ethanol (C₂H₅OH)', 'Methanol (CH₃OH)', 'Glycerol (C₃H₅(OH)₃)', 'Propane-1,3-diol'],
          ans: 2,
          exp: 'Glycerol có 3 nhóm −OH gắn trên các nguyên tử carbon liền kề nên tạo phức đồng(II) màu xanh lam đặc trưng.'
        }
      },

      // ===================== HÓA 12 (6 BÀI) =====================
      {
        grade: '12', ch: 'Chương 1 • Ester – Lipid',
        title: 'Bài 13: Ester & Phản ứng Xà phòng hóa',
        summary: 'Khi thay nhóm −OH ở nhóm carboxyl của carboxylic acid bằng nhóm −OR′ ta thu được ester (RCOOR′). Chất béo (triglyceride) là triester của glycerol với các acid béo.',
        lab: 'chem-titration',
        p1: [
          '<strong>Ester no, đơn chức, mạch hở:</strong> Công thức chung CₙH₂ₙO₂ (n ≥ 2). Tên gọi = Tên gốc R′ + Tên gốc acid (đuôi -ate), ví dụ CH₃COOC₂H₅ là <em>ethyl acetate</em>.',
          '<strong>Tính chất vật lí:</strong> Không có liên kết hydrogen liên phân tử ⇒ nhiệt độ sôi thấp hơn acid và alcohol cùng M; ít tan trong nước (nổi thành lớp trên mặt nước) và thường có mùi thơm hoa quả.'
        ],
        p2: [
          '<strong>Thủy phân trong môi trường acid (H₂SO₄ loãng, t°):</strong> Là phản ứng <strong>thuận nghịch (⇄)</strong> tạo lại carboxylic acid và alcohol.',
          '<strong>Thủy phân trong môi trường kiềm (Xà phòng hóa):</strong> Là phản ứng <strong>một chiều (→)</strong> tạo muối carboxylate (xà phòng) và alcohol.',
          '<strong>Chất béo (Lipid):</strong> Gốc acid béo no (palmitic C₁₅H₃₁COOH, stearic C₁₇H₃₅COOH) → chất béo rắn (mỡ động vật); gốc không no (oleic C₁₇H₃₃COOH, linoleic) → chất béo lỏng (dầu thực vật).'
        ],
        formulas: [
          { eq: 'RCOOR′ + NaOH —(t°)→ RCOONa + R′OH', desc: 'Phản ứng xà phòng hóa (một chiều)' },
          { eq: '(RCOO)₃C₃H₅ + 3NaOH → 3RCOONa + C₃H₅(OH)₃', desc: 'Sản xuất xà phòng & glycerol từ chất béo' },
          { eq: 'm_ester + m_NaOH = m_muối + m_alcohol', desc: 'Bảo toàn khối lượng giải nhanh bài tập ester' },
          { eq: 'n_CₙH₂ₙO₂ → đốt cháy: n_CO₂ = n_H₂O', desc: 'Đặc trưng đốt cháy ester no đơn chức' }
        ],
        p4: [
          '<strong>2 Trường hợp đặc biệt của Ester hay ra thi:</strong> (1) Ester của phenol (RCOOC₆H₅) tác dụng với <strong>2 mol NaOH</strong> tạo 2 muối + H₂O; (2) Ester gốc vinyl (RCOOCH=CH₂) thủy phân tạo <strong>aldehyde</strong> (CH₃CHO).',
          '<strong>Mẹo tăng hiệu suất Ester hóa:</strong> Dùng H₂SO₄ đặc (vừa xúc tác vừa hút nước), lấy dư một chất đầu và chưng cất tách ester ra khỏi hỗn hợp.'
        ],
        p5: [
          'Làm hương liệu thực phẩm, mỹ phẩm (isoamyl acetate mùi chuối chín, benzyl acetate mùi hoa nhài) và dung môi sơn móng tay (ethyl acetate).',
          'Sản xuất xà phòng, chất giặt rửa tổng hợp và nhiên liệu sinh học biodiesel từ dầu thực vật.'
        ],
        exp: {
          name: 'Thí nghiệm Xà phòng hóa Ethyl acetate (CH₃COOC₂H₅ + NaOH)',
          desc: 'Ban đầu ethyl acetate nhẹ hơn nước nổi thành lớp riêng phía trên. Khi đun nóng với dung dịch NaOH (kéo thanh tiến độ), lớp ester mỏng dần rồi tan hết tạo dung dịch đồng nhất.',
          concl: 'Phản ứng xà phòng hóa xảy ra một chiều tạo muối CH₃COONa và ethanol đều tan hoàn toàn trong nước.',
          paramLbl: 'Tiến độ đun', min: 0, max: 100, step: 2, def: 35, unit: '%'
        },
        example: '<strong>Đề:</strong> Xà phòng hóa hoàn toàn 8.8 g ethyl acetate (CH₃COOC₂H₅, M = 88) bằng 200 mL dung dịch NaOH 1 M rồi cô cạn thu được m gam chất rắn khan. Tính m.<br><strong>Giải:</strong> n_ester = 0.1 mol; n_NaOH = 0.2 mol (dư 0.1 mol). Chất rắn gồm 0.1 mol CH₃COONa (8.2 g) và 0.1 mol NaOH dư (4.0 g) ⇒ <strong>m = 12.2 g</strong>.',
        quiz: {
          q: 'Ester nào sau đây có mùi thơm đặc trưng của chuối chín?',
          opts: ['Ethyl butyrate', 'Isoamyl acetate', 'Methyl salicylate', 'Benzyl acetate'],
          ans: 1,
          exp: 'Isoamyl acetate (CH₃COOCH₂CH₂CH(CH₃)₂) có mùi thơm của chuối chín; ethyl butyrate có mùi dứa.'
        }
      },
      {
        grade: '12', ch: 'Chương 2 • Carbohydrate',
        title: 'Bài 14: Glucose, Saccharose & Tinh bột',
        summary: 'Carbohydrate có công thức chung Cₙ(H₂O)ₘ, gồm 3 loại chính: Monosaccharide (glucose, fructose), Disaccharide (saccharose, maltose) và Polysaccharide (tinh bột, cellulose).',
        lab: 'chem-kinetics',
        p1: [
          '<strong>Glucose (C₆H₁₂O₆):</strong> Có 5 nhóm −OH liền kề và 1 nhóm aldehyde (−CHO) ở dạng mạch hở (tồn tại chủ yếu dạng mạch vòng α và β).',
          '<strong>Fructose (C₆H₁₂O₆):</strong> Đồng phân của glucose (chứa nhóm ketone C=O), có vị ngọt sắc (mật ong); trong môi trường kiềm chuyển hóa thành glucose nên vẫn tráng bạc được.',
          '<strong>Saccharose (C₁₂H₂₂O₁₁) & Tinh bột / Cellulose ((C₆H₁₀O₅)ₙ):</strong> Saccharose tạo bởi α-glucose và β-fructose (không có nhóm −CHO nên không tráng bạc); tinh bột gồm amylose + amylopectin.'
        ],
        p2: [
          '<strong>Tính chất polyalcohol:</strong> Glucose, fructose, saccharose hòa tan Cu(OH)₂ ở nhiệt độ thường tạo phức xanh lam thẫm.',
          '<strong>Tính chất nhóm −CHO (Tráng bạc):</strong> Glucose, fructose, maltose tác dụng thuốc thử Tollens [Ag(NH₃)₂]OH tạo kết tủa bạc sáng (tỉ lệ 1 : 2Ag) và làm mất màu nước Br₂ (riêng fructose không làm mất màu Br₂!).',
          '<strong>Phản ứng màu đặc trưng:</strong> Tinh bột gặp dung dịch I₂ tạo màu <strong>xanh tím</strong>; thủy phân hoàn toàn tinh bột/cellulose thu được glucose.'
        ],
        formulas: [
          { eq: 'C₆H₁₂O₆ + 2[Ag(NH₃)₂]OH → ... + 2Ag↓', desc: 'Phản ứng tráng gương (1 Glucose → 2 Ag)' },
          { eq: 'C₆H₁₂O₆ —(enzyme)→ 2C₂H₅OH + 2CO₂↑', desc: 'Lên men rượu (1 Glucose → 2 Ethanol)' },
          { eq: '(C₆H₁₀O₅)ₙ + nH₂O —(H⁺)→ nC₆H₁₂O₆', desc: 'Thủy phân hoàn toàn tinh bột / cellulose' },
          { eq: 'Hồ tinh bột + I₂ → Hợp chất xanh tím', desc: 'Nhận biết tinh bột (mất màu khi đun nóng)' }
        ],
        p4: [
          '<strong>Mẹo phân biệt Glucose và Fructose:</strong> Dùng <strong>nước Bromine (Br₂)</strong> — Glucose làm mất màu nước Br₂, còn Fructose thì KHÔNG (vì môi trường Br₂ không phải kiềm).',
          '<strong>Lưu ý khi giải bài lên men / thủy phân:</strong> Nhân hiệu suất H (%) khi tính xuôi (chất đầu → sản phẩm), chia H (%) khi tính ngược.'
        ],
        p5: [
          'Glucose cung cấp năng lượng trực tiếp cho tế bào (nồng độ đường huyết ~0.1%, pha dịch truyền tĩnh mạch) và dùng tráng gương, tráng ruột phích.',
          'Cellulose làm giấy, vải sợi bông, tơ visco và tơ cellulose acetate; tinh bột là nguồn lương thực chính.'
        ],
        exp: {
          name: 'Thí nghiệm Phản ứng Tráng bạc Glucose với thuốc thử Tollens',
          desc: 'Đun nhẹ ống nghiệm chứa Glucose + [Ag(NH₃)₂]OH (kéo thanh tiến độ): các ion Ag⁺ bị khử thành kim loại Ag bám mịn sáng bóng như gương lên thành ống nghiệm.',
          concl: 'Nhóm chức −CHO của glucose khử Ag⁺ trong phức bạc amoniac về Ag⁰ kết tủa sáng bóng.',
          paramLbl: 'Tiến độ đun', min: 0, max: 100, step: 2, def: 65, unit: '%'
        },
        example: '<strong>Đề:</strong> Cho 18.0 g glucose (M = 180) thực hiện phản ứng tráng bạc hoàn toàn với thuốc thử Tollens dư. Tính khối lượng Ag kết tủa.<br><strong>Giải:</strong> n_glucose = 18 / 180 = 0.1 mol ⇒ n_Ag = 2 × 0.1 = 0.2 mol ⇒ <strong>m_Ag = 0.2 × 108 = 21.6 g</strong>.',
        quiz: {
          q: 'Carbohydrate nào sau đây KHÔNG tham gia phản ứng tráng bạc với thuốc thử Tollens?',
          opts: ['Glucose', 'Fructose', 'Saccharose', 'Maltose'],
          ans: 2,
          exp: 'Phân tử saccharose không còn nhóm −OH hemiacetal để mở vòng tạo nhóm −CHO nên không tham gia phản ứng tráng bạc.'
        }
      },
      {
        grade: '12', ch: 'Chương 3 • Hợp chất chứa N',
        title: 'Bài 15: Amine, Amino acid & Peptide',
        summary: 'Amine là dẫn xuất của NH₃ mang tính base; Amino acid chứa đồng thời nhóm −NH₂ và −COOH nên có tính lưỡng tính và trùng ngưng tạo chuỗi peptide, protein.',
        lab: 'chem-titration',
        p1: [
          '<strong>Amine (R−NH₂):</strong> Bậc amine bằng số nguyên tử H trong NH₃ bị thay thế. Tính base: <strong>Alkylamine > NH₃ > Aniline (C₆H₅NH₂)</strong>.',
          '<strong>Amino acid (H₂N−R−COOH):</strong> Chất rắn kết tinh, tan tốt trong nước, tồn tại chủ yếu ở dạng <em>ion lưỡng cực</em> H₃N⁺−R−COO⁻ nên có nhiệt độ nóng chảy cao.',
          '<strong>Peptide & Protein:</strong> Hình thành từ các đơn vị α-amino acid liên kết với nhau qua nhóm peptide (−CO−NH−).'
        ],
        p2: [
          '<strong>Tính chất Aniline (C₆H₅NH₂):</strong> Tính base rất yếu (không làm đổi màu quỳ tím); tác dụng nước Br₂ tạo ngay <strong>kết tủa trắng</strong> 2,4,6-tribromoaniline.',
          '<strong>Đổi màu quỳ tím của Amino acid:</strong> Glycine, Alanine (1 NH₂, 1 COOH) không đổi màu quỳ; Lysine (2 NH₂, 1 COOH) hóa xanh; Glutamic acid (1 NH₂, 2 COOH) hóa đỏ.',
          '<strong>Phản ứng màu Biuret:</strong> Peptide từ <strong>tripeptide trở lên</strong> (có ≥ 2 liên kết peptide) và protein tác dụng Cu(OH)₂/OH⁻ tạo phức màu <strong>tím đặc trưng</strong>.'
        ],
        formulas: [
          { eq: 'C₆H₅NH₂ + 3Br₂ → C₆H₂Br₃NH₂↓ (trắng) + 3HBr', desc: 'Phản ứng đặc trưng nhận biết Aniline' },
          { eq: 'H₃N⁺−CH₂−COO⁻ (Ion lưỡng cực Glycine)', desc: 'Cấu tạo tồn tại của amino acid ở pH trung tính' },
          { eq: 'Tripeptide trở lên + Cu(OH)₂ → Phức màu TÍM', desc: 'Phản ứng màu Biuret (dipeptide không có!)' },
          { eq: 'Gly (75) • Ala (89) • Val (117) • Lys (146) • Glu (147)', desc: 'Phân tử khối 5 α-amino acid cốt lõi' }
        ],
        p4: [
          '<strong>Bẫy kinh điển cần tránh:</strong> <em>Dipeptide</em> (như Gly–Ala) chỉ có 1 liên kết peptide nên <strong>KHÔNG</strong> có phản ứng màu Biuret!',
          '<strong>Cách tính nhanh điện di amino acid:</strong> Ở pH < pI → mang điện dương (+) di chuyển về cực âm (Cathode); pH > pI → mang điện âm (−) di chuyển về cực dương (Anode).'
        ],
        p5: [
          'Protein cấu tạo nên cơ bắp, enzyme xúc tác sinh học, kháng thể miễn dịch và hemoglobin vận chuyển oxy.',
          'Muối monosodium glutamate (MSG) của glutamic acid là thành phần chính của bột ngọt (mì chính).'
        ],
        exp: {
          name: 'Tính lưỡng tính của Glycine (pI = 6.0) theo độ pH dung dịch',
          desc: 'Trượt pH từ 1 đến 13 để quan sát Glycine chuyển đổi giữa Cation (+1) trong môi trường acid, Ion lưỡng cực (0) tại điểm đẳng điện pI = 6 và Anion (−1) trong kiềm.',
          concl: 'Chính sự tồn tại hai nhóm chức −NH₂ và −COOH giúp amino acid đóng vai trò chất đệm pH và tách được bằng điện di.',
          paramLbl: 'Độ pH', min: 1, max: 13, step: 0.5, def: 6.0, unit: ''
        },
        example: '<strong>Đề:</strong> Cho 15.0 g Glycine (H₂NCH₂COOH, M = 75) tác dụng vừa đủ với dung dịch HCl. Tính khối lượng muối thu được.<br><strong>Giải:</strong> n_Gly = 15 / 75 = 0.2 mol. H₂NCH₂COOH + HCl → ClH₃NCH₂COOH (M = 111.5) ⇒ <strong>m_muối = 0.2 × 111.5 = 22.3 g</strong>.',
        quiz: {
          q: 'Chất nào sau đây KHÔNG tham gia phản ứng màu Biuret với Cu(OH)₂ trong môi trường kiềm?',
          opts: ['Lòng trắng trứng (Albumin)', 'Gly–Ala–Val', 'Gly–Ala', 'Ala–Gly–Gly–Val'],
          ans: 2,
          exp: 'Phản ứng màu Biuret yêu cầu phân tử có ít nhất 2 liên kết peptide (từ tripeptide trở lên); Gly–Ala là dipeptide chỉ có 1 liên kết peptide.'
        }
      },
      {
        grade: '12', ch: 'Chương 4 • Polymer',
        title: 'Bài 16: Đại cương Polymer & Vật liệu tổng hợp',
        summary: 'Polymer là những hợp chất có phân tử khối rất lớn do nhiều đơn vị nhỏ (mắt xích) liên kết với nhau tạo nên bằng phản ứng trùng hợp hoặc trùng ngưng.',
        lab: 'chem-3d',
        p1: [
          '<strong>Cấu trúc mạch polymer:</strong> Mạch không nhánh (PE, PVC, tinh bột amylose, nylon-6,6), mạch phân nhánh (amylopectin, glycogen), mạng không gian (cao su lưu hóa, nhựa bakelite).',
          '<strong>Điều kiện monomer tham gia:</strong> Trùng hợp cần có liên kết bội (C=C) hoặc vòng kém bền; Trùng ngưng cần có ít nhất 2 nhóm chức phản ứng được với nhau (kèm tách phân tử nhỏ như H₂O).'
        ],
        p2: [
          '<strong>4 nhóm vật liệu polymer chính:</strong> Chất dẻo (PE, PP, PVC, PS, PMMA thủy tinh hữu cơ), Tơ sợi (tơ tằm tự nhiên, tơ visco bán tổng hợp, tơ nylon-6,6 & nitron tổng hợp), Cao su (thiên nhiên polyisoprene, cao su buna), Keo dán.',
          '<strong>Tính chất chung:</strong> Hầu hết là chất rắn không bay hơi, không có nhiệt độ nóng chảy xác định (nóng chảy trong khoảng nhiệt độ rộng), cách điện, cách nhiệt tốt.'
        ],
        formulas: [
          { eq: 'nCH₂=CH₂ —(t°,p,xt)→ (−CH₂−CH₂−)ₙ (PE)', desc: 'Phản ứng trùng hợp tạo nhựa Polyethylene' },
          { eq: 'nCH₂=CHCl → (−CH₂−CHCl−)ₙ (PVC)', desc: 'Trùng hợp vinyl chloride tạo ống nhựa PVC' },
          { eq: 'Hệ số trùng hợp: n = M_polymer / M_mắt xích', desc: 'Tính số mắt xích trung bình của đại phân tử' },
          { eq: 'Nylon-6,6: H₂N(CH₂)₆NH₂ + HOOC(CH₂)₄COOH', desc: 'Phản ứng trùng ngưng tách H₂O tạo tơ polyamide' }
        ],
        p4: [
          '<strong>Mẹo phân biệt Trùng hợp vs Trùng ngưng:</strong> Trùng ngưng sinh ra các polymer có cầu nối <strong>−NH−CO−</strong> (Nylon-6,6, Nylon-6 từ acid) hoặc <strong>−COO−</strong> (Tơ lapsan PET) do có tách H₂O; còn lại PE, PP, PVC, PS, PMMA, cao su buna, tơ nitron đều là <strong>trùng hợp</strong>.',
          '<strong>Bẫy phân loại tơ:</strong> Tơ visco và tơ cellulose acetate là <strong>tơ bán tổng hợp (nhân tạo)</strong>, KHÔNG phải tơ tổng hợp!'
        ],
        p5: [
          'Ống nước PVC, màng bọc PE/PP, kính máy bay PMMA, lốp xe cao su lưu hóa và sợi tổng hợp thời trang.',
          'Thách thức rác thải nhựa: thực hiện 3R (Reduce – Reuse – Recycle) và phát triển nhựa sinh học phân hủy tự nhiên (PLA).'
        ],
        exp: {
          name: 'Mô phỏng Trùng hợp Ethylene tạo chuỗi Polyethylene (PE)',
          desc: 'Tăng hệ số trùng hợp n từ 2 → 14 để thấy các phân tử monomer CH₂=CH₂ mở nối đôi π nối đuôi nhau thành đại phân tử mạch dài (−CH₂−CH₂−)ₙ.',
          concl: 'Trong phản ứng trùng hợp, khối lượng polymer bằng đúng tổng khối lượng monomer tham gia (không tách phân tử nhỏ).',
          paramLbl: 'Số mắt xích n', min: 2, max: 14, step: 1, def: 6, unit: ''
        },
        example: '<strong>Đề:</strong> Một đoạn mạch nhựa PVC (−CH₂−CHCl−)ₙ có phân tử khối là 312 500 amu. Tính hệ số trùng hợp n của đoạn mạch này.<br><strong>Giải:</strong> M(mắt xích C₂H₃Cl) = 24 + 3 + 35.5 = 62.5 ⇒ <strong>n = 312 500 / 62.5 = 5 000 mắt xích</strong>.',
        quiz: {
          q: 'Polymer nào sau đây được điều chế bằng phản ứng TRÙNG NGƯNG?',
          opts: ['Poly(vinyl chloride) (PVC)', 'Polyethylene (PE)', 'Nylon-6,6', 'Polystyrene (PS)'],
          ans: 2,
          exp: 'Nylon-6,6 được điều chế bằng phản ứng trùng ngưng giữa hexamethylenediamine và adipic acid (có giải phóng H₂O).'
        }
      },
      {
        grade: '12', ch: 'Chương 5 • Pin & Điện phân',
        title: 'Bài 17: Thế điện cực chuẩn & Pin Galvani',
        summary: 'Pin điện hóa Galvani chuyển hóa trực tiếp năng lượng của phản ứng oxi hóa – khử tự diễn biến thành điện năng nhờ ghép hai cặp oxi hóa – khử có thế điện cực khác nhau.',
        lab: 'chem-electrochem',
        p1: [
          '<strong>Thế điện cực chuẩn E°(Mⁿ⁺/M):</strong> Đo ở 25°C, nồng độ ion 1 M so với điện cực hydrogen chuẩn (E°(2H⁺/H₂) = 0.00 V). E° càng nhỏ → kim loại có tính khử càng mạnh; E° càng lớn → ion kim loại có tính oxi hóa càng mạnh.',
          '<strong>Cấu tạo Pin Galvani:</strong> Gồm 2 bán pin (2 thanh kim loại nhúng trong dung dịch muối tương ứng), dây dẫn nối ngoài và <strong>cầu muối (KNO₃/KCl)</strong> để khép kín mạch ion và trung hòa điện tích.'
        ],
        p2: [
          '<strong>Quy tắc Anode & Cathode:</strong> Kim loại có E° nhỏ hơn (mạnh hơn) làm <strong>Anode (−)</strong> — xảy ra quá trình <em>oxi hóa</em> (bị mòn dần); Kim loại có E° lớn hơn làm <strong>Cathode (+)</strong> — xảy ra quá trình <em>khử</em> (kim loại bám dày lên).',
          '<strong>Chiều dòng electron:</strong> Luôn chạy ở mạch ngoài từ cực âm <strong>Anode (−) → Cathode (+)</strong>.',
          '<strong>Quy tắc Alpha (α):</strong> Chất oxi hóa mạnh hơn tác dụng với chất khử mạnh hơn tạo chất oxi hóa yếu hơn và chất khử yếu hơn (E°_pin > 0).'
        ],
        formulas: [
          { eq: 'E°_pin = E°_Cathode(+) − E°_Anode(−)', desc: 'Suất điện động chuẩn của pin Galvani (> 0)' },
          { eq: 'Anode (−): M → Mⁿ⁺ + ne (Oxi hóa)', desc: 'Mẹo: "An – Oxi" (Anode là nơi Oxi hóa)' },
          { eq: 'Cathode (+): Xᵐ⁺ + me → X (Khử)', desc: 'Ion kim loại nhận e bám lên cực dương' },
          { eq: 'ΔG° = −n · F · E°_pin (F = 96485 C/mol)', desc: 'E°_pin > 0 ⇔ ΔG° < 0 (tự diễn biến)' }
        ],
        p4: [
          '<strong>Mẹo nhớ vĩnh viễn:</strong> "<strong>An – Âm – Oxi</strong>" (trong Pin Galvani: Anode là cực Âm, xảy ra sự Oxi hóa, kim loại bị mòn).',
          '<strong>Lỗi sai hay gặp:</strong> Lấy E° cực lớn cộng với |E°| cực nhỏ sai dấu — hãy luôn dùng đúng phép trừ đại số <strong>E°_lớn − E°_nhỏ</strong> (ví dụ Zn–Cu: +0.34 − (−0.76) = +1.10 V).'
        ],
        p5: [
          'Pin kiềm, ắc quy chì khởi động ô tô, pin Lithium-ion trong điện thoại, laptop và xe điện.',
          'Pin nhiên liệu Hydrogen (H₂–O₂) tạo điện sạch cho tàu vũ trụ và giao thông xanh, sản phẩm phụ chỉ là nước tinh khiết.'
        ],
        exp: {
          name: 'Đo Suất điện động E°_pin khi thay đổi điện cực Anode ghép với Ag (+0.80 V)',
          desc: 'Trượt chọn kim loại làm Anode (−) lần lượt từ Mg (−2.37 V) → Zn (−0.76 V) → Fe (−0.44 V) → Pb (−0.13 V) → Cu (+0.34 V) ghép với Cathode Ag (+0.80 V).',
          concl: 'Khoảng cách thế điện cực càng xa trên dãy điện hóa thì suất điện động E°_pin thu được càng lớn.',
          paramLbl: 'Cực Anode', min: 1, max: 5, step: 1, def: 2, unit: ''
        },
        example: '<strong>Đề:</strong> Cho E°(Zn²⁺/Zn) = −0.76 V và E°(Ag⁺/Ag) = +0.80 V. Xác định cực âm, cực dương và tính E°_pin của pin Galvani Zn–Ag.<br><strong>Giải:</strong> Vì −0.76 < +0.80 nên <strong>Zn là Anode (−)</strong>, <strong>Ag là Cathode (+)</strong>. Suất điện động chuẩn: E°_pin = 0.80 − (−0.76) = <strong>1.56 V</strong>.',
        quiz: {
          q: 'Trong pin Galvani Fe – Cu (E°(Fe²⁺/Fe) = −0.44 V; E°(Cu²⁺/Cu) = +0.34 V), phát biểu nào ĐÚNG?',
          opts: ['Electron chạy từ cực Cu sang cực Fe', 'Suất điện động chuẩn của pin là 0.10 V', 'Thanh Fe bị mòn dần và thanh Cu tăng khối lượng', 'Tại cực Cu xảy ra quá trình oxi hóa Cu'],
          ans: 2,
          exp: 'Fe là Anode (−) bị oxi hóa (Fe → Fe²⁺ + 2e) nên mòn dần; Cu²⁺ bị khử bám lên Cathode Cu (+) nên thanh Cu tăng khối lượng; E°_pin = 0.34 − (−0.44) = 0.78 V.'
        }
      },
      {
        grade: '12', ch: 'Chương 6 • Đại cương kim loại',
        title: 'Bài 18: Tính chất kim loại & Ăn mòn điện hóa',
        summary: 'Kim loại có ánh kim, dẫn điện, dẫn nhiệt, tính dẻo nhờ mạng tinh thể chứa electron tự do; tính chất hóa học chung là tính khử và dễ bị ăn mòn điện hóa trong môi trường ẩm.',
        lab: 'chem-electrochem',
        p1: [
          '<strong>Liên kết kim loại:</strong> Hình thành bởi lực hút tĩnh điện giữa các ion dương kim loại ở nút mạng và biển electron tự do chuyển động hỗn loạn.',
          '<strong>Ăn mòn kim loại:</strong> Sự phá hủy kim loại hoặc hợp kim do tác dụng của môi trường; gồm ăn mòn hóa học (không phát sinh dòng điện) và <strong>ăn mòn điện hóa</strong> (tạo pin Galvani vi mô sinh dòng điện).'
        ],
        p2: [
          '<strong>3 Điều kiện ĐỦ để xảy ra Ăn mòn điện hóa:</strong> (1) Có ít nhất 2 điện cực khác bản chất (2 kim loại hoặc kim loại – phi kim như Fe–C trong gang thép); (2) Các điện cực tiếp xúc trực tiếp hoặc qua dây dẫn; (3) Cùng tiếp xúc dung dịch chất điện li (nước biển, không khí ẩm).',
          '<strong>Cơ chế phá hủy:</strong> Kim loại có tính khử mạnh hơn đóng vai trò cực âm (Anode) và bị ăn mòn nhanh chóng.',
          '<strong>Phương pháp chống ăn mòn:</strong> Phủ bề mặt (sơn, mạ kẽm/crom) và <strong>bảo vệ điện hóa</strong> (gắn kim loại hoạt động hơn như tấm Zn làm cực hy sinh vào vỏ tàu thép).'
        ],
        formulas: [
          { eq: 'M → Mⁿ⁺ + ne (Tính khử chung của kim loại)', desc: 'Nguyên tử kim loại chỉ có thể nhường electron' },
          { eq: 'Anode (−): Fe → Fe²⁺ + 2e (Gỉ sét vỏ tàu)', desc: 'Xảy ra khi thép tiếp xúc không khí ẩm / nước biển' },
          { eq: 'Gắn Zn lên Fe: Zn → Zn²⁺ + 2e (Zn mòn thay Fe)', desc: 'Phương pháp bảo vệ điện hóa (hy sinh cực âm)' },
          { eq: 'Dẫn điện tốt nhất: Ag > Cu > Au > Al > Fe', desc: 'Thứ tự độ dẫn điện các kim loại phổ biến' }
        ],
        p4: [
          '<strong>Mẹo nhận diện ăn mòn điện hóa cực nhanh:</strong> Hễ có hợp kim (gang, thép) trong không khí ẩm / nước muối, hoặc nhúng Zn vào H₂SO₄ có nhỏ vài giọt CuSO₄ (tạo cặp pin Zn–Cu) → chắc chắn là <strong>ăn mòn điện hóa</strong>!',
          '<strong>So sánh tôn mạ kẽm vs sắt tây (mạ thiếc Sn):</strong> Khi lớp mạ bị xước sâu tới lõi Fe, tôn mạ Zn vẫn bảo vệ được Fe (vì Zn mạnh hơn Fe nên Zn bị mòn trước), còn sắt tây mạ Sn sẽ làm lõi Fe gỉ nhanh hơn!'
        ],
        p5: [
          'Gắn các khối kẽm (Zn) hoặc magie (Mg) vào vỏ tàu biển bằng thép và chân giàn khoan dầu khí ngoài khơi.',
          'Tái chế kim loại (nhôm, thép, đồng) giúp tiết kiệm tới 95% năng lượng so với luyện kim từ quặng và bảo vệ môi trường.'
        ],
        exp: {
          name: 'Thí nghiệm Bảo vệ vỏ tàu thép (Fe) bằng tấm Kẽm hy sinh (Zn)',
          desc: 'Trượt thanh kích thước tấm kẽm gắn trên vỏ tàu thép ngâm trong nước biển: khi bằng 0 (không bảo vệ) vỏ thép Fe gỉ rỗ nặng; khi gắn tấm Zn, electron đổ từ Zn sang Fe giữ vỏ tàu nguyên vẹn!',
          concl: 'Vì E°(Zn²⁺/Zn) = −0.76 V < E°(Fe²⁺/Fe) = −0.44 V nên Zn đóng vai trò Anode hy sinh thay cho vỏ tàu thép.',
          paramLbl: 'Bảo vệ Zn', min: 0, max: 100, step: 10, def: 80, unit: '%'
        },
        example: '<strong>Đề:</strong> Để bảo vệ vỏ tàu biển làm bằng thép (chủ yếu là Fe), người ta thường gắn vào phần chìm dưới nước các tấm kim loại nào: Cu, Sn, Pb hay Zn? Giải thích.<br><strong>Giải:</strong> Chọn <strong>tấm Zn (Kẽm)</strong> vì Zn có tính khử mạnh hơn Fe ⇒ trong nước biển (chất điện li), Zn làm Anode bị ăn mòn thay còn vỏ thép Fe làm Cathode được bảo vệ.',
        quiz: {
          q: 'Nhúng một thanh kẽm nguyên chất vào dung dịch H₂SO₄ loãng, nếu nhỏ thêm vài giọt dung dịch CuSO₄ thì hiện tượng nào xảy ra?',
          opts: ['Phản ứng dừng lại ngay lập tức', 'Bọt khí H₂ thoát ra chậm hơn', 'Bọt khí H₂ thoát ra nhanh hơn hẳn do xảy ra ăn mòn điện hóa', 'Không có sự thay đổi nào về tốc độ'],
          ans: 2,
          exp: 'Zn đẩy Cu bám lên bề mặt tạo vô số pin điện hóa nhỏ Zn–Cu ⇒ xảy ra ăn mòn điện hóa nên tốc độ thoát khí H₂ tăng mạnh.'
        }
      }
    ];

    // Giữ bí danh CHEM_RAW để tương thích tuyệt đối với các hàm ngữ cảnh khác
    const CHEM_RAW = CHEM_DB.map(it => [it.grade, it.ch, it.title, it.summary, it.formulas.map(f => f.eq), it.lab, it.exp.name]);

    const chemState = {
      grade: 'all', idx: 0, viewed: new Set([0]), quizCorrect: new Set(),
      sliderVal: 11, t: 0, playing: true
    };

    function chemFilterGrade(g) {
      chemState.grade = g;
      ['all', '10', '11', '12'].forEach(k => {
        const b = document.getElementById('chem-f-' + k);
        if (b) b.className = k === g
          ? 'chem-grade-btn px-3 py-1.5 rounded-lg bg-teal-500/20 text-teal-300 border border-teal-500/50 font-bold transition'
          : 'chem-grade-btn px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 font-semibold transition';
      });
      chemRenderList();
    }

    function chemFilterSection(sec) {
      ['p1', 'p2', 'p3', 'p4', 'p5'].forEach(id => document.getElementById('chem-sec-' + id)?.classList.toggle('hidden', sec !== 'all' && sec !== id));
      ['all', 'p1', 'p2', 'p3', 'p4', 'p5'].forEach(k => {
        const b = document.getElementById('chem-st-' + k);
        if (b) b.className = k === sec
          ? 'chem-sec-btn px-2.5 py-1 rounded-lg bg-teal-500/20 text-teal-300 border border-teal-500/50 font-bold transition'
          : 'chem-sec-btn px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 border border-slate-700 font-medium transition';
      });
    }

    function chemRenderList() {
      const box = document.getElementById('chem-lesson-list'); if (!box) return;
      const q = navNormalizeVN(document.getElementById('chem-search')?.value || '');
      const list = CHEM_DB.map((it, idx) => ({ it, idx })).filter(({ it }) => {
        const matchGrade = chemState.grade === 'all' || it.grade === chemState.grade;
        const hay = navNormalizeVN(it.title + ' ' + it.ch + ' ' + it.summary + ' ' + it.formulas.map(f => f.eq + ' ' + f.desc).join(' '));
        return matchGrade && (!q || hay.includes(q));
      });
      if (!list.length) {
        box.innerHTML = '<div class="text-center py-8 text-xs text-slate-500">Không tìm thấy bài học Hóa học phù hợp.</div>';
        return;
      }
      box.innerHTML = list.map(({ it, idx }) => {
        const active = idx === chemState.idx;
        const viewed = chemState.viewed.has(idx);
        const mastered = chemState.quizCorrect.has(idx);
        const gCol = it.grade === '10' ? 'text-cyan-400' : it.grade === '11' ? 'text-emerald-400' : 'text-amber-400';
        return `<button onclick="chemSelectLesson(${idx})" class="w-full text-left p-2.5 rounded-xl border transition ${active ? 'bg-teal-500/20 border-teal-500/60 text-white shadow-sm' : 'bg-navy-900/70 border-slate-800 text-slate-300 hover:border-slate-600'}">
          <div class="flex items-center justify-between text-[10px] mb-0.5 gap-1">
            <span class="${gCol} font-bold shrink-0">Hóa ${it.grade}</span>
            <span class="text-slate-500 truncate">${it.ch}</span>
            ${mastered ? '<span class="text-emerald-400 font-bold shrink-0" title="Đã hoàn thành trắc nghiệm">★</span>' : (viewed ? '<span class="text-teal-400 shrink-0">✓</span>' : '')}
          </div>
          <div class="text-xs font-semibold line-clamp-1">${it.title}</div>
        </button>`;
      }).join('');
    }

    function chemAnswerQuiz(lessonIdx, optIdx) {
      const it = CHEM_DB[lessonIdx];
      if (!it || !it.quiz) return;
      const isRight = optIdx === it.quiz.ans;
      if (isRight) {
        chemState.quizCorrect.add(lessonIdx);
        const sc = document.getElementById('chem-quiz-score');
        if (sc) sc.textContent = `Đúng: ${chemState.quizCorrect.size}/18`;
        chemRenderList();
      }
      const fb = document.getElementById('chem-quiz-fb');
      if (fb) {
        fb.classList.remove('hidden');
        fb.className = isRight
          ? 'p-2.5 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-[11px] leading-relaxed'
          : 'p-2.5 rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-300 text-[11px] leading-relaxed';
        fb.innerHTML = `<strong>${isRight ? '✓ Chính xác!' : '✗ Chưa chính xác.'}</strong> ${it.quiz.exp}`;
      }
      document.querySelectorAll('.chem-q-opt').forEach((btn, i) => {
        if (i === it.quiz.ans) btn.classList.add('border-emerald-500', 'bg-emerald-500/15');
        else if (i === optIdx && !isRight) btn.classList.add('border-rose-500', 'bg-rose-500/15');
      });
      showToast(isRight ? 'Chính xác! Bạn đã nắm vững bài Hóa này!' : 'Chưa đúng, xem giải thích chi tiết bên dưới nhé!', isRight ? 'success' : 'error');
    }

    function chemStepLesson(delta) {
      const next = Math.max(0, Math.min(CHEM_DB.length - 1, chemState.idx + delta));
      chemSelectLesson(next);
    }

    function chemToggleDemoPlay() {
      chemState.playing = !chemState.playing;
      const b = document.getElementById('chem-demo-play-btn');
      if (b) b.textContent = chemState.playing ? '⏸ Dừng' : '▶ Chạy';
    }

    function chemResetDemo() {
      const it = CHEM_DB[chemState.idx];
      if (!it) return;
      chemState.t = 0;
      chemState.playing = true;
      const sl = document.getElementById('chem-demo-slider');
      if (sl) { sl.value = it.exp.def; chemUpdateDemoSlider(); }
      const b = document.getElementById('chem-demo-play-btn');
      if (b) b.textContent = '⏸ Dừng';
    }

    function chemSelectLesson(idx) {
      chemState.idx = Math.max(0, Math.min(CHEM_DB.length - 1, idx));
      chemState.viewed.add(chemState.idx);
      chemState.t = 0;
      chemState.playing = true;
      const playBtn = document.getElementById('chem-demo-play-btn');
      if (playBtn) playBtn.textContent = '⏸ Dừng';

      const it = CHEM_DB[chemState.idx];
      document.getElementById('chem-progress-badge').textContent = `Đã xem: ${chemState.viewed.size}/18`;
      const navChemProg = document.getElementById('nav-chem-prog');
      if (navChemProg) navChemProg.textContent = `${chemState.viewed.size}/18`;

      const gradeBadge = document.getElementById('chem-v-grade');
      gradeBadge.textContent = 'Hóa ' + it.grade;
      gradeBadge.className = it.grade === '10'
        ? 'px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
        : it.grade === '11'
          ? 'px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
          : 'px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40';

      document.getElementById('chem-v-chapter').textContent = it.ch;
      document.getElementById('chem-v-title').textContent = it.title;
      document.getElementById('chem-v-summary').textContent = it.summary;
      document.getElementById('chem-btn-full-lab').classList.toggle('hidden', !it.lab);

      document.getElementById('chem-v-p1').innerHTML = it.p1.map(s => `<li class="flex gap-1.5"><span class="text-teal-400">•</span><span>${s}</span></li>`).join('');
      document.getElementById('chem-v-p2').innerHTML = it.p2.map(s => `<li class="flex gap-1.5"><span class="text-cyan-400">•</span><span>${s}</span></li>`).join('');
      document.getElementById('chem-v-formulas').innerHTML = it.formulas.map(f => `
        <div class="p-2.5 rounded-xl bg-navy-900 border border-emerald-500/25 space-y-0.5">
          <div class="font-mono text-emerald-300 font-bold text-xs">${f.eq}</div>
          <div class="text-[11px] text-slate-400">${f.desc}</div>
        </div>
      `).join('');
      document.getElementById('chem-v-p4').innerHTML = it.p4.map(s => `<li class="flex gap-1.5"><span class="text-amber-400">•</span><span>${s}</span></li>`).join('');
      document.getElementById('chem-v-p5').innerHTML = it.p5.map(s => `<li class="flex gap-1.5"><span class="text-violet-400">•</span><span>${s}</span></li>`).join('');

      // Cấu hình thanh trượt & thí nghiệm riêng cho từng bài
      const sl = document.getElementById('chem-demo-slider');
      document.getElementById('chem-demo-param-lbl').textContent = it.exp.paramLbl + ':';
      if (sl) { sl.min = it.exp.min; sl.max = it.exp.max; sl.step = it.exp.step; sl.value = it.exp.def; }
      chemState.sliderVal = it.exp.def;
      chemUpdateDemoSlider();

      document.getElementById('chem-v-exp-name').textContent = it.exp.name;
      document.getElementById('chem-v-exp-desc').textContent = it.exp.desc;
      document.getElementById('chem-v-exp-concl').textContent = it.exp.concl;
      document.getElementById('chem-v-example').innerHTML = it.example;

      const letters = ['A', 'B', 'C', 'D'];
      document.getElementById('chem-v-quiz').innerHTML = `
        <div class="font-semibold text-white leading-snug">${it.quiz.q}</div>
        <div class="space-y-1.5">
          ${it.quiz.opts.map((op, i) => `
            <button onclick="chemAnswerQuiz(${chemState.idx}, ${i})" class="chem-q-opt w-full text-left p-2 rounded-xl bg-navy-900 hover:bg-teal-500/15 border border-slate-700 text-slate-200 transition flex items-start gap-2">
              <span class="font-mono font-bold text-teal-400 shrink-0">${letters[i]}.</span>
              <span>${op}</span>
            </button>
          `).join('')}
        </div>
        <div id="chem-quiz-fb" class="hidden"></div>
      `;

      const cnt = document.getElementById('chem-lesson-counter');
      if (cnt) cnt.textContent = `Bài ${chemState.idx + 1} / ${CHEM_DB.length}`;
      const prevBtn = document.getElementById('chem-btn-prev');
      const nextBtn = document.getElementById('chem-btn-next');
      if (prevBtn) prevBtn.disabled = chemState.idx === 0;
      if (nextBtn) nextBtn.disabled = chemState.idx === CHEM_DB.length - 1;

      chemRenderList();
      updateAITutorContextUI();
    }

    function chemUpdateDemoSlider() {
      const sl = document.getElementById('chem-demo-slider');
      const it = CHEM_DB[chemState.idx];
      if (!sl || !it) return;
      chemState.sliderVal = parseFloat(sl.value);
      const valEl = document.getElementById('chem-demo-param-val');
      if (!valEl) return;
      const v = chemState.sliderVal;
      if (chemState.idx === 1) {
        const syms = ['Li', 'Be', 'B', 'C', 'N', 'O', 'F'];
        valEl.textContent = syms[Math.round(v) - 1] || 'C';
      } else if (chemState.idx === 16) {
        const syms = ['Mg', 'Zn', 'Fe', 'Pb', 'Cu'];
        valEl.textContent = syms[Math.round(v) - 1] || 'Zn';
      } else {
        const dec = it.exp.step < 1 ? 1 : 0;
        valEl.textContent = v.toFixed(dec) + (it.exp.unit || '');
      }
    }

    function chemOpenFullLab() { const t = CHEM_DB[chemState.idx]?.lab; if (t) selectTab(t); }
    function chemAskAI() { toggleAITutor(true); askAITutor('simple'); }

    // 18 BÀI MÔ PHỎNG HÓA HỌC MINH HỌA RIÊNG BIỆT (SÁNG MINH HỌA SẮC NÉT)
    function stepChemCurrDemo(dt) {
      if (chemState.playing) chemState.t += dt;
      const c = setupCanvas('cv-chem-demo');
      if (!c) return;
      const { ctx, w, h } = c;
      const idx = chemState.idx, v = chemState.sliderVal, t = chemState.t;

      // Nền phòng thí nghiệm sáng + lưới nhẹ
      ctx.fillStyle = '#FAFDFE'; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#E6EFF9'; ctx.lineWidth = 1;
      ctx.beginPath();
      for (let gx = 24; gx < w; gx += 24) { ctx.moveTo(gx + 0.5, 0); ctx.lineTo(gx + 0.5, h); }
      for (let gy = 24; gy < h; gy += 24) { ctx.moveTo(0, gy + 0.5); ctx.lineTo(w, gy + 0.5); }
      ctx.stroke();

      const cx = w / 2, cy = h / 2;

      if (idx === 0) {
        // BÀI 1: Mô hình lớp vỏ Bohr Z = 1..20
        const Z = Math.round(v);
        const syms = ['','H','He','Li','Be','B','C','N','O','F','Ne','Na','Mg','Al','Si','P','S','Cl','Ar','K','Ca'];
        const shells = [];
        let rem = Z;
        const caps = [2, 8, 8, 2];
        for (let i = 0; i < caps.length && rem > 0; i++) {
          const take = Math.min(caps[i], rem); shells.push(take); rem -= take;
        }
        const ax = w * 0.42;
        ctx.fillStyle = '#2563EB'; ctx.beginPath(); ctx.arc(ax, cy, 18, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#FFFFFF'; ctx.font = 'bold 11px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText(`+${Z}`, ax, cy + 4);
        shells.forEach((cnt, si) => {
          const R = 32 + si * 21;
          ctx.strokeStyle = '#93C5FD'; ctx.lineWidth = 1.4;
          ctx.beginPath(); ctx.arc(ax, cy, R, 0, Math.PI * 2); ctx.stroke();
          for (let j = 0; j < cnt; j++) {
            const ang = (j / cnt) * Math.PI * 2 + t * (1.4 - si * 0.25) * (si % 2 ? -1 : 1);
            const ex = ax + Math.cos(ang) * R, ey = cy + Math.sin(ang) * R;
            ctx.fillStyle = si === shells.length - 1 ? '#0D9488' : '#F59E0B';
            ctx.beginPath(); ctx.arc(ex, ey, 4.2, 0, Math.PI * 2); ctx.fill();
          }
        });
        ctx.textAlign = 'left'; ctx.fillStyle = '#0F172A'; ctx.font = 'bold 13px "JetBrains Mono", monospace';
        ctx.fillText(`${syms[Z]} (Z = ${Z})`, w * 0.72, 48);
        ctx.font = '11px "JetBrains Mono", monospace'; ctx.fillStyle = '#0369A1';
        ctx.fillText(`Lớp e: ${shells.join(' / ')}`, w * 0.72, 72);
        const outer = shells[shells.length - 1];
        const kind = (Z === 2 || outer === 8) ? 'Khí hiếm (bền)' : (Z === 1 || outer >= 5) ? 'Phi kim' : (outer <= 3 && Z !== 5) ? 'Kim loại' : 'Bán kim / PK';
        ctx.fillStyle = '#059669';
        ctx.fillText(`Ngoài cùng: ${outer}e`, w * 0.72, 94);
        ctx.fillStyle = '#D97706';
        ctx.fillText(`⇒ ${kind}`, w * 0.72, 116);
      } else if (idx === 1) {
        // BÀI 2: Biến thiên Bán kính & Độ âm điện Chu kì 2 (Li -> F)
        const data = [
          { s: 'Li', r: 152, x: 0.98 }, { s: 'Be', r: 112, x: 1.57 }, { s: 'B', r: 85, x: 2.04 },
          { s: 'C', r: 77, x: 2.55 }, { s: 'N', r: 70, x: 3.04 }, { s: 'O', r: 66, x: 3.44 }, { s: 'F', r: 64, x: 3.98 }
        ];
        const sel = Math.round(v) - 1;
        const stepX = (w - 56) / 6;
        data.forEach((d, i) => {
          const px = 28 + i * stepX;
          const rad = (d.r / 152) * 26;
          const isSel = i === sel;
          // Quả cầu bán kính nguyên tử phía trên
          ctx.fillStyle = isSel ? '#2563EB' : '#93C5FD';
          ctx.beginPath(); ctx.arc(px, 68, rad, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = isSel ? '#FFFFFF' : '#1E3A8A'; ctx.font = 'bold 10px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
          ctx.fillText(d.s, px, 72);
          // Cột độ âm điện phía dưới
          const barH = (d.x / 4.2) * 86;
          ctx.fillStyle = isSel ? '#E11D48' : '#FDA4AF';
          ctx.fillRect(px - 11, h - 30 - barH, 22, barH);
          ctx.fillStyle = '#334155'; ctx.font = '9px "JetBrains Mono", monospace';
          ctx.fillText(d.x.toFixed(1), px, h - 34 - barH);
          ctx.fillText(`${d.r}pm`, px, h - 14);
        });
        ctx.fillStyle = '#0F172A'; ctx.font = 'bold 10px sans-serif'; ctx.textAlign = 'left';
        ctx.fillText('↑ Bán kính r giảm dần (trái → phải)', 14, 18);
        ctx.fillStyle = '#BE123C'; ctx.textAlign = 'right';
        ctx.fillText('Độ âm điện χ tăng dần ↗', w - 14, 18);
      } else if (idx === 2) {
        // BÀI 3: Phổ chuyển hóa liên kết theo hiệu độ âm điện Δχ
        const dx = v;
        const type = dx < 0.4 ? 'Cộng hóa trị KHÔNG CỰC' : dx < 1.7 ? 'Cộng hóa trị CÓ CỰC' : 'LIÊN KẾT ION (Chuyển hẳn e⁻)';
        const ax = w * 0.30, bx = w * 0.70;
        const shift = Math.min(1, dx / 2.2);
        // Đám mây electron
        ctx.fillStyle = dx >= 1.7 ? 'rgba(239, 68, 68, 0.22)' : 'rgba(37, 99, 235, 0.16)';
        if (dx < 1.7) {
          ctx.beginPath();
          ctx.ellipse(ax + (bx - ax) * (0.5 + shift * 0.28), cy, 62 + (1 - shift) * 24, 34 + shift * 14, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.beginPath(); ctx.arc(bx, cy, 48, 0, Math.PI * 2); ctx.fill();
        }
        // 2 Nguyên tử A & B
        ctx.fillStyle = '#2563EB'; ctx.beginPath(); ctx.arc(ax, cy, 22 - shift * 4, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#059669'; ctx.beginPath(); ctx.arc(bx, cy, 22 + shift * 8, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#FFFFFF'; ctx.font = 'bold 12px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText(dx >= 1.7 ? 'A⁺' : 'A', ax, cy + 4);
        ctx.fillText(dx >= 1.7 ? 'B⁻' : 'B', bx, cy + 4);
        // Cặp electron dùng chung dịch dần sang B
        const ex = ax + (bx - ax) * (0.5 + shift * 0.36);
        [-7, 7].forEach(dy => {
          ctx.fillStyle = '#F59E0B';
          ctx.beginPath(); ctx.arc(ex, cy + dy + Math.sin(t * 4) * 2, 4.5, 0, Math.PI * 2); ctx.fill();
        });
        ctx.fillStyle = '#0F172A'; ctx.font = 'bold 12px "JetBrains Mono", monospace';
        ctx.fillText(`Δχ = ${dx.toFixed(1)} ⇒ ${type}`, cx, 26);
        if (dx >= 0.4 && dx < 1.7) {
          ctx.fillStyle = '#1D4ED8'; ctx.fillText('δ+', ax, cy - 32);
          ctx.fillStyle = '#DC2626'; ctx.fillText('δ−', bx, cy - 32);
        }
      } else if (idx === 3) {
        // BÀI 4: Zn nhúng vào CuSO4 xanh lam
        const p = v / 100;
        const bx = cx - 72, by = 68, bw = 144, bh = h - 94;
        // Dung dịch CuSO4 nhạt màu xanh dần
        ctx.fillStyle = `rgba(14, 165, 233, ${0.55 * (1 - p * 0.78)})`;
        ctx.fillRect(bx + 3, by + 24, bw - 6, bh - 26);
        ctx.strokeStyle = '#64748B'; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx, by + bh); ctx.lineTo(bx + bw, by + bh); ctx.lineTo(bx + bw, by); ctx.stroke();
        // Thanh Zn ngập trong dung dịch + lớp Cu đỏ gạch bám dày dần
        const rw = Math.max(10, 22 - p * 6);
        ctx.fillStyle = '#94A3B8'; ctx.fillRect(cx - rw / 2, 26, rw, bh + 22);
        if (p > 0.05) {
          ctx.fillStyle = '#C2410C';
          ctx.fillRect(cx - rw / 2 - p * 7, by + 26, p * 7, bh - 34);
          ctx.fillRect(cx + rw / 2, by + 26, p * 7, bh - 34);
        }
        // Ion Zn2+ tách ra & Cu2+ tiến vào
        for (let i = 0; i < 6; i++) {
          const ang = (t * 1.4 + i) % 1;
          ctx.fillStyle = '#0284C7';
          ctx.beginPath(); ctx.arc(cx + (i % 2 ? 1 : -1) * (24 + (1 - ang) * 38), by + 40 + i * 16, 3.5, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = '#0F172A'; ctx.font = 'bold 11px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText(`Zn + Cu²⁺ → Zn²⁺ + Cu↓ (Phản ứng ${Math.round(v)}%)`, cx, 18);
      } else if (idx === 4) {
        // BÀI 5: Giản đồ Enthalpy ΔrH tỏa / thu nhiệt + Nhiệt kế
        const dH = v;
        const exo = dH < 0;
        const y1 = cy - (dH < 0 ? 34 : -34);
        const y2 = y1 + (dH / 150) * 68;
        const yPeak = Math.min(y1, y2) - 36;
        ctx.strokeStyle = exo ? '#DC2626' : '#2563EB'; ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.moveTo(32, y1); ctx.lineTo(96, y1);
        ctx.bezierCurveTo(132, y1, 146, yPeak, 165, yPeak);
        ctx.bezierCurveTo(186, yPeak, 200, y2, 232, y2);
        ctx.lineTo(w - 92, y2); ctx.stroke();
        // Mũi tên ΔrH
        ctx.strokeStyle = '#0F172A'; ctx.lineWidth = 1.6; ctx.setLineDash([3, 3]);
        ctx.beginPath(); ctx.moveTo(165, y1); ctx.lineTo(165, y2); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = exo ? '#DC2626' : '#2563EB'; ctx.font = 'bold 11px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText(`ΔrH = ${dH > 0 ? '+' : ''}${dH} kJ (${exo ? 'TỎA NHIỆT' : 'THU NHIỆT'})`, cx - 30, 22);
        ctx.fillStyle = '#334155'; ctx.font = '10px "JetBrains Mono", monospace';
        ctx.fillText('Chất đầu', 64, y1 - 8); ctx.fillText('Sản phẩm', w - 122, y2 - 8);
        // Nhiệt kế bên phải
        const tx = w - 44, ty = 34, th = h - 74;
        ctx.fillStyle = '#E2E8F0'; ctx.strokeStyle = '#64748B'; ctx.lineWidth = 1.6;
        ctx.fillRect(tx - 6, ty, 12, th); ctx.strokeRect(tx - 6, ty, 12, th);
        const level = Math.max(0.12, Math.min(0.95, 0.5 - (dH / 320)));
        ctx.fillStyle = exo ? '#EF4444' : '#3B82F6';
        ctx.fillRect(tx - 4, ty + th * (1 - level), 8, th * level);
        ctx.beginPath(); ctx.arc(tx, ty + th + 6, 11, 0, Math.PI * 2); ctx.fill();
      } else if (idx === 5) {
        // BÀI 6: So sánh 2 bình theo Van't Hoff (300K vs T2)
        const mul = Math.pow(2, (v - 300) / 10);
        const drawBox = (x0, bw, temp, mult, col, lbl) => {
          ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = col; ctx.lineWidth = 2;
          ctx.fillRect(x0, 36, bw, h - 62); ctx.strokeRect(x0, 36, bw, h - 62);
          ctx.fillStyle = col; ctx.font = 'bold 10px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
          ctx.fillText(lbl, x0 + bw / 2, 24);
          const sp = Math.min(4.5, Math.sqrt(mult));
          for (let i = 0; i < 12; i++) {
            const px = x0 + 14 + Math.abs(Math.sin(t * sp * (0.9 + i * 0.13) + i * 2.1)) * (bw - 28);
            const py = 50 + Math.abs(Math.cos(t * sp * (1.1 + i * 0.11) + i * 1.7)) * (h - 90);
            ctx.fillStyle = i % 2 ? col : '#F59E0B';
            ctx.beginPath(); ctx.arc(px, py, 4.5, 0, Math.PI * 2); ctx.fill();
          }
          ctx.fillStyle = '#0F172A'; ctx.fillText(`v = ${mult.toFixed(1)}× chuẩn`, x0 + bw / 2, h - 10);
        };
        const bw = w * 0.42;
        drawBox(16, bw, 300, 1.0, '#2563EB', 'Bình chuẩn (300 K)');
        drawBox(w - bw - 16, bw, v, mul, '#E11D48', `Bình nóng (${v} K)`);
      } else if (idx === 6) {
        // BÀI 7: Cân bằng N2O4 ⇄ 2NO2 theo nhiệt độ T
        const fracNO2 = Math.max(0.08, Math.min(0.95, (v - 265) / 115));
        const gx = w * 0.36, gy = cy + 6, gr = 64;
        ctx.fillStyle = `rgba(180, 62, 18, ${0.10 + fracNO2 * 0.72})`;
        ctx.beginPath(); ctx.arc(gx, gy, gr, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#64748B'; ctx.lineWidth = 2.5; ctx.stroke();
        // Phân tử NO2 (đơn nâu) & N2O4 (đôi xanh xám)
        const nTotal = 16, nNO2 = Math.round(nTotal * fracNO2);
        for (let i = 0; i < nTotal; i++) {
          const ang = t * (0.8 + (i % 4) * 0.25) + i * 1.9;
          const r = 12 + ((i * 19) % 44);
          const px = gx + Math.cos(ang) * r, py = gy + Math.sin(ang * 1.1) * r;
          if (i < nNO2) {
            ctx.fillStyle = '#9A3412'; ctx.beginPath(); ctx.arc(px, py, 4, 0, Math.PI * 2); ctx.fill();
          } else {
            ctx.fillStyle = '#94A3B8'; ctx.beginPath(); ctx.arc(px - 3, py, 4, 0, Math.PI * 2); ctx.arc(px + 3, py, 4, 0, Math.PI * 2); ctx.fill();
          }
        }
        // Thanh tỉ lệ bên phải
        const rx = w * 0.66;
        ctx.fillStyle = '#0F172A'; ctx.font = 'bold 11px "JetBrains Mono", monospace'; ctx.textAlign = 'left';
        ctx.fillText(`T = ${v} K (${v - 273}°C)`, rx, 56);
        ctx.fillStyle = '#9A3412'; ctx.fillText(`NO₂ (nâu): ${Math.round(fracNO2 * 100)}%`, rx, 84);
        ctx.fillStyle = '#E2E8F0'; ctx.fillRect(rx, 92, 110, 12);
        ctx.fillStyle = '#C2410C'; ctx.fillRect(rx, 92, 110 * fracNO2, 12);
        ctx.fillStyle = '#475569'; ctx.fillText(`N₂O₄: ${Math.round((1 - fracNO2) * 100)}%`, rx, 126);
        ctx.fillStyle = '#E2E8F0'; ctx.fillRect(rx, 134, 110, 12);
        ctx.fillStyle = '#64748B'; ctx.fillRect(rx, 134, 110 * (1 - fracNO2), 12);
      } else if (idx === 7) {
        // BÀI 8: Thang pH 0..14 & Giấy chỉ thị vạn năng
        const ph = v;
        const hue = ph < 7 ? (ph / 7) * 120 : 120 + ((ph - 7) / 7) * 155;
        const col = `hsl(${Math.round(hue)}, 78%, 46%)`;
        const bx = w * 0.24 - 46, by = 52, bw = 92, bh = h - 90;
        ctx.fillStyle = col; ctx.globalAlpha = 0.72; ctx.fillRect(bx + 3, by + 26, bw - 6, bh - 28); ctx.globalAlpha = 1;
        ctx.strokeStyle = '#475569'; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx, by + bh); ctx.lineTo(bx + bw, by + bh); ctx.lineTo(bx + bw, by); ctx.stroke();
        ctx.fillStyle = '#0F172A'; ctx.font = 'bold 14px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText(`pH = ${ph.toFixed(1)}`, bx + bw / 2, 34);
        // Thang màu & công thức bên phải
        const rx = w * 0.46, rw = w * 0.48;
        const grd = ctx.createLinearGradient(rx, 0, rx + rw, 0);
        grd.addColorStop(0, '#dc2626'); grd.addColorStop(0.25, '#eab308'); grd.addColorStop(0.5, '#22c55e'); grd.addColorStop(0.75, '#2563eb'); grd.addColorStop(1, '#7c3aed');
        ctx.fillStyle = grd; ctx.fillRect(rx, 54, rw, 22);
        const pinX = rx + (ph / 14) * rw;
        ctx.fillStyle = '#0F172A'; ctx.fillRect(pinX - 2, 48, 4, 34);
        ctx.textAlign = 'left'; ctx.font = 'bold 11px "JetBrains Mono", monospace';
        ctx.fillStyle = '#BE123C'; ctx.fillText(`[H⁺]  = 10^(-${ph.toFixed(1)}) M`, rx, 114);
        ctx.fillStyle = '#1D4ED8'; ctx.fillText(`[OH⁻] = 10^(-${(14 - ph).toFixed(1)}) M`, rx, 138);
        ctx.fillStyle = '#047857'; ctx.fillText(`Môi trường: ${ph < 6.8 ? 'ACID' : ph > 7.2 ? 'BASE (KIỀM)' : 'TRUNG TÍNH'}`, rx, 166);
      } else if (idx === 8) {
        // BÀI 9: Quy trình Haber NH3 theo áp suất P
        const eff = Math.min(82, 12 + (v / 400) * 62);
        // Đồ thị hiệu suất theo áp suất
        const px = 38, py = 28, pw = w - 60, ph = h - 60;
        ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px, py + ph); ctx.lineTo(px + pw, py + ph); ctx.stroke();
        ctx.strokeStyle = '#0D9488'; ctx.lineWidth = 2.6; ctx.beginPath();
        for (let p = 50; p <= 400; p += 10) {
          const e = Math.min(82, 12 + (p / 400) * 62);
          const x = px + ((p - 50) / 350) * pw, y = py + ph - (e / 100) * ph;
          p === 50 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.stroke();
        const curX = px + ((v - 50) / 350) * pw, curY = py + ph - (eff / 100) * ph;
        ctx.fillStyle = '#E11D48'; ctx.beginPath(); ctx.arc(curX, curY, 6, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#0F172A'; ctx.font = 'bold 11px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText(`P = ${v} atm ⇒ Hiệu suất NH₃ ≈ ${eff.toFixed(0)}% (450°C, Fe)`, cx, 18);
        ctx.fillStyle = '#64748B'; ctx.font = '9px "JetBrains Mono", monospace';
        ctx.fillText('50 atm', px + 10, h - 12); ctx.fillText('400 atm', px + pw - 14, h - 12);
      } else if (idx === 9) {
        // BÀI 10: H2SO4 đặc than hóa đường
        const p = v / 100;
        const bx = cx - 44, by = h - 102, bw = 88, bh = 80;
        // Cột than đen xốp dâng trào lên khỏi cốc
        const colH = 22 + p * 128;
        ctx.fillStyle = p < 0.2 ? '#FEF3C7' : '#1E293B';
        ctx.beginPath();
        ctx.roundRect ? ctx.roundRect(cx - 26 - p * 6, by + bh - colH, 52 + p * 12, colH, 10) : ctx.rect(cx - 26, by + bh - colH, 52, colH);
        ctx.fill();
        // Khói khí SO2, CO2 bốc lên
        if (p > 0.25) {
          for (let i = 0; i < 6; i++) {
            const sy = by + bh - colH - ((t * 30 + i * 16) % 52);
            const sx = cx + Math.sin(t * 2 + i) * 20;
            ctx.fillStyle = 'rgba(148, 163, 184, 0.45)';
            ctx.beginPath(); ctx.arc(sx, Math.max(18, sy), 6 + i, 0, Math.PI * 2); ctx.fill();
          }
        }
        ctx.strokeStyle = '#475569'; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx, by + bh); ctx.lineTo(bx + bw, by + bh); ctx.lineTo(bx + bw, by); ctx.stroke();
        ctx.fillStyle = '#0F172A'; ctx.font = 'bold 11px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText('C₁₂H₂₂O₁₁ + H₂SO₄(đặc) → Cột than đen + SO₂↑, CO₂↑', cx, 18);
      } else if (idx === 10) {
        // BÀI 11: 2 ống nghiệm nước Br2 (CH4 không đổi vs C2H4 mất màu)
        const p = v / 100;
        const drawTube = (tx, alpha, label, note) => {
          ctx.fillStyle = `rgba(234, 88, 12, ${alpha})`;
          ctx.beginPath(); ctx.roundRect ? ctx.roundRect(tx - 24, 68, 48, h - 108, [0, 0, 22, 22]) : ctx.rect(tx - 24, 68, 48, h - 108); ctx.fill();
          ctx.strokeStyle = '#475569'; ctx.lineWidth = 2.2;
          ctx.beginPath(); ctx.roundRect ? ctx.roundRect(tx - 25, 40, 50, h - 80, [0, 0, 24, 24]) : ctx.rect(tx - 25, 40, 50, h - 80); ctx.stroke();
          // Bọt khí sục lên
          if (p > 0.05) {
            for (let i = 0; i < 4; i++) {
              const by = h - 55 - ((t * 50 + i * 28) % (h - 125));
              ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.beginPath(); ctx.arc(tx + Math.sin(i + t * 4) * 8, by, 3.5, 0, Math.PI * 2); ctx.fill();
            }
          }
          ctx.fillStyle = '#0F172A'; ctx.font = 'bold 11px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
          ctx.fillText(label, tx, 28);
          ctx.fillStyle = '#475569'; ctx.font = '10px sans-serif';
          ctx.fillText(note, tx, h - 14);
        };
        drawTube(w * 0.30, 0.78, 'Ống 1: Sục CH₄', 'Không mất màu Br₂');
        drawTube(w * 0.70, Math.max(0.04, 0.78 * (1 - p)), 'Ống 2: Sục C₂H₄', p > 0.75 ? 'Đã mất màu hoàn toàn!' : `Nhạt màu ${Math.round(p * 100)}%`);
      } else if (idx === 11) {
        // BÀI 12: So sánh Nhiệt độ sôi Alkane vs Alcohol vs Carboxylic acid theo số C
        const n = Math.round(v);
        const bpAlk = [-162, -89, -42, -0.5, 36][n - 1];
        const bpAlc = [65, 78, 97, 118, 138][n - 1];
        const bpAcd = [101, 118, 141, 164, 186][n - 1];
        const bars = [
          { lbl: `Alkane (C${n})`, val: bpAlk, col: '#64748B' },
          { lbl: `Alcohol (C${n})`, val: bpAlc, col: '#0284C7' },
          { lbl: `Acid (C${n})`, val: bpAcd, col: '#E11D48' }
        ];
        const zeroY = h - 75;
        ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(26, zeroY); ctx.lineTo(w - 20, zeroY); ctx.stroke();
        ctx.fillStyle = '#64748B'; ctx.font = '9px "JetBrains Mono", monospace'; ctx.fillText('0°C', 6, zeroY + 3);
        bars.forEach((b, i) => {
          const bx = w * (0.24 + i * 0.26);
          const bh = (b.val / 210) * 120;
          ctx.fillStyle = b.col;
          if (bh >= 0) ctx.fillRect(bx - 24, zeroY - bh, 48, bh);
          else ctx.fillRect(bx - 24, zeroY, 48, Math.min(55, -bh));
          ctx.fillStyle = '#0F172A'; ctx.font = 'bold 10px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
          ctx.fillText(`${b.val}°C`, bx, bh >= 0 ? zeroY - bh - 6 : zeroY + Math.min(55, -bh) + 12);
          ctx.fillStyle = '#334155'; ctx.fillText(b.lbl, bx, 20);
        });
      } else if (idx === 12) {
        // BÀI 13: Xà phòng hóa tách lớp Ester nổi trên NaOH -> tan dần
        const p = v / 100;
        const bx = cx - 42, by = 40, bw = 84, bh = h - 76;
        // Lớp dung dịch NaOH phía dưới
        ctx.fillStyle = 'rgba(56, 189, 248, 0.30)';
        ctx.fillRect(bx + 2, by + 48, bw - 4, bh - 50);
        // Lớp Ester màu vàng nổi phía trên (mỏng dần về 0 khi đun)
        const estH = Math.max(0, 34 * (1 - p));
        if (estH > 1) {
          ctx.fillStyle = 'rgba(245, 158, 11, 0.72)';
          ctx.fillRect(bx + 2, by + 48 - estH, bw - 4, estH);
        }
        ctx.strokeStyle = '#475569'; ctx.lineWidth = 2.2;
        ctx.strokeRect(bx, by, bw, bh);
        // Ngọn lửa đun phía dưới
        ctx.fillStyle = '#F97316';
        ctx.beginPath(); ctx.arc(cx, h - 18, 9 + Math.sin(t * 10) * 2, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#0F172A'; ctx.font = 'bold 11px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText(p > 0.9 ? 'Dung dịch đồng nhất (Đã xà phòng hóa 100%)' : `Lớp Ester nổi còn ${Math.round((1 - p) * 100)}%`, cx, 22);
      } else if (idx === 13) {
        // BÀI 14: Tráng bạc Glucose với thuốc thử Tollens
        const p = v / 100;
        const tx = cx, ty = 34, tw = 64, th = h - 66;
        // Dung dịch trong ống nghiệm
        ctx.fillStyle = 'rgba(226, 232, 240, 0.55)';
        ctx.fillRect(tx - tw / 2 + 2, ty + 36, tw - 4, th - 38);
        // Lớp gương bạc Ag sáng lấp lánh phủ lên thành ống
        if (p > 0.05) {
          const gradAg = ctx.createLinearGradient(tx - tw / 2, ty, tx + tw / 2, ty);
          gradAg.addColorStop(0, `rgba(148, 163, 184, ${p * 0.95})`);
          gradAg.addColorStop(0.35, `rgba(248, 250, 252, ${p * 0.98})`);
          gradAg.addColorStop(0.65, `rgba(203, 213, 225, ${p * 0.95})`);
          gradAg.addColorStop(1, `rgba(100, 116, 139, ${p * 0.95})`);
          ctx.fillStyle = gradAg;
          const covH = (th - 38) * p;
          ctx.fillRect(tx - tw / 2 + 2, ty + th - covH - 2, tw - 4, covH);
        }
        ctx.strokeStyle = '#334155'; ctx.lineWidth = 2.4;
        ctx.strokeRect(tx - tw / 2, ty, tw, th);
        ctx.fillStyle = '#0F172A'; ctx.font = 'bold 11px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText(`Phản ứng tráng gương Ag: ${Math.round(p * 100)}% phủ bạc`, cx, 20);
      } else if (idx === 14) {
        // BÀI 15: Tính lưỡng tính Glycine theo pH (1..13)
        const ph = v;
        const form = ph < 4.5 ? 'CATION (+1): H₃N⁺−CH₂−COOH'
          : ph > 8.0 ? 'ANION (−1): H₂N−CH₂−COO⁻'
          : 'ION LƯỠNG CỰC (0): H₃N⁺−CH₂−COO⁻';
        const col = ph < 4.5 ? '#DC2626' : ph > 8.0 ? '#2563EB' : '#7C3AED';
        ctx.fillStyle = col; ctx.font = 'bold 12px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText(form, cx, 38);
        // Minh họa điện trường (Cực − trái, Cực + phải) & hướng di chuyển của Glycine
        ctx.fillStyle = '#1D4ED8'; ctx.fillRect(20, 68, 16, h - 104);
        ctx.fillStyle = '#DC2626'; ctx.fillRect(w - 36, 68, 16, h - 104);
        ctx.fillStyle = '#FFFFFF'; ctx.font = 'bold 12px monospace';
        ctx.fillText('−', 28, cy + 8); ctx.fillText('+', w - 28, cy + 8);
        const shiftX = ph < 4.5 ? -75 : ph > 8.0 ? 75 : 0;
        const curX = cx + shiftX * (0.65 + 0.35 * Math.sin(t * 2));
        ctx.fillStyle = col;
        ctx.beginPath(); ctx.arc(curX, cy + 8, 24, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#FFFFFF'; ctx.font = 'bold 11px "JetBrains Mono", monospace';
        ctx.fillText(ph < 4.5 ? 'Gly⁺' : ph > 8.0 ? 'Gly⁻' : 'Gly±', curX, cy + 12);
        ctx.fillStyle = '#475569'; ctx.font = '10px sans-serif';
        ctx.fillText(ph < 4.5 ? '← Di chuyển về cực Âm' : ph > 8.0 ? 'Di chuyển về cực Dương →' : 'Đứng yên tại điểm đẳng điện (pI ≈ 6.0)', cx, h - 16);
      } else if (idx === 15) {
        // BÀI 16: Chuỗi trùng hợp Polyethylene (n mắt xích)
        const n = Math.round(v);
        const startX = 26, endX = w - 26;
        const step = (endX - startX) / Math.max(2, n - 1);
        ctx.strokeStyle = '#0D9488'; ctx.lineWidth = 3.5; ctx.beginPath();
        for (let i = 0; i < n; i++) {
          const px = startX + i * step;
          const py = cy + (i % 2 === 0 ? -18 : 18) + Math.sin(t * 2 + i) * 3;
          i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
        }
        ctx.stroke();
        for (let i = 0; i < n; i++) {
          const px = startX + i * step;
          const py = cy + (i % 2 === 0 ? -18 : 18) + Math.sin(t * 2 + i) * 3;
          ctx.fillStyle = '#2563EB'; ctx.beginPath(); ctx.arc(px, py, 9, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#FFFFFF'; ctx.font = 'bold 7px monospace'; ctx.textAlign = 'center';
          ctx.fillText('CH₂', px, py + 2.5);
        }
        ctx.fillStyle = '#0F172A'; ctx.font = 'bold 11px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText(`Chuỗi Polyethylene: n = ${n} mắt xích ⇒ M = ${n * 28} amu`, cx, 24);
      } else if (idx === 16) {
        // BÀI 17: So sánh E°_pin khi đổi cực Anode ghép với Ag (+0.80V)
        const list = [
          { s: 'Mg', E: -2.37 }, { s: 'Zn', E: -0.76 }, { s: 'Fe', E: -0.44 }, { s: 'Pb', E: -0.13 }, { s: 'Cu', E: 0.34 }
        ];
        const an = list[Math.round(v) - 1] || list[1];
        const emf = 0.80 - an.E;
        // Hai cốc mini + Vôn kế trung tâm
        ctx.fillStyle = 'rgba(56, 189, 248, 0.25)'; ctx.fillRect(36, 108, 92, 92);
        ctx.fillStyle = 'rgba(226, 232, 240, 0.45)'; ctx.fillRect(w - 128, 108, 92, 92);
        ctx.strokeStyle = '#64748B'; ctx.lineWidth = 2;
        ctx.strokeRect(36, 108, 92, 92); ctx.strokeRect(w - 128, 108, 92, 92);
        ctx.fillStyle = '#64748B'; ctx.fillRect(72, 76, 20, 106);
        ctx.fillStyle = '#CBD5E1'; ctx.fillRect(w - 92, 76, 20, 106);
        ctx.strokeStyle = '#0D9488'; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.moveTo(82, 76); ctx.lineTo(82, 42); ctx.lineTo(w - 82, 42); ctx.lineTo(w - 82, 76); ctx.stroke();
        ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#059669'; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.arc(cx, 42, 26, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#059669'; ctx.font = 'bold 12px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText(`${emf.toFixed(2)}V`, cx, 46);
        ctx.fillStyle = '#0F172A'; ctx.font = 'bold 10px "JetBrains Mono", monospace';
        ctx.fillText(`${an.s} (${an.E}V)`, 82, h - 14);
        ctx.fillText('Ag (+0.80V)', w - 82, h - 14);
      } else {
        // BÀI 18: Bảo vệ vỏ tàu thép Fe bằng tấm kẽm hy sinh Zn
        const prot = v / 100;
        // Nước biển
        ctx.fillStyle = 'rgba(14, 165, 233, 0.22)'; ctx.fillRect(10, cy - 10, w - 20, h - cy);
        // Thân vỏ tàu thép Fe
        ctx.fillStyle = prot < 0.2 ? '#9A3412' : '#475569';
        ctx.beginPath();
        ctx.moveTo(46, cy - 42); ctx.lineTo(w - 46, cy - 42); ctx.lineTo(w - 76, cy + 44); ctx.lineTo(76, cy + 44); ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFFFFF'; ctx.font = 'bold 11px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText(prot < 0.2 ? 'Vỏ tàu thép Fe (ĐANG BỊ GỈ RỖ!)' : 'Vỏ tàu thép Fe (Được bảo vệ an toàn)', cx, cy - 12);
        // Tấm kẽm Zn gắn vào đáy tàu
        if (prot > 0) {
          const zw = 18 + prot * 56;
          ctx.fillStyle = '#38BDF8'; ctx.strokeStyle = '#0369A1'; ctx.lineWidth = 1.8;
          ctx.fillRect(cx - zw / 2, cy + 28, zw, 16); ctx.strokeRect(cx - zw / 2, cy + 28, zw, 16);
          ctx.fillStyle = '#0F172A'; ctx.font = 'bold 9px monospace';
          ctx.fillText('Tấm Zn (hy sinh)', cx, cy + 39);
          // Electron từ Zn bơm sang bảo vệ Fe
          for (let i = 0; i < 5; i++) {
            const prog = (t * 0.9 + i * 0.2) % 1;
            const ex = cx + (i % 2 ? 1 : -1) * (12 + prog * 70);
            const ey = cy + 26 - prog * 28;
            ctx.fillStyle = '#FACC15'; ctx.beginPath(); ctx.arc(ex, ey, 3.5, 0, Math.PI * 2); ctx.fill();
          }
        } else {
          // Chấm gỉ đỏ nâu Fe2O3·nH2O
          for (let i = 0; i < 8; i++) {
            ctx.fillStyle = '#DC2626';
            ctx.beginPath(); ctx.arc(90 + i * 32, cy + 22 + Math.sin(t * 2 + i) * 4, 4, 0, Math.PI * 2); ctx.fill();
          }
        }
        ctx.fillStyle = '#0F172A'; ctx.font = 'bold 11px "JetBrains Mono", monospace';
        ctx.fillText(prot > 0 ? 'Bảo vệ điện hóa: Zn → Zn²⁺ + 2e (bơm e⁻ giữ Fe nguyên vẹn)' : '⚠ Không gắn Zn: Fe → Fe²⁺ + 2e (ăn mòn điện hóa mạnh)', cx, 22);
      }

      ctx.restore();
    }

