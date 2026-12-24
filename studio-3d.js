    // =========================================================================
    // 20. PHÒNG PHÂN TỬ (20) & NGUYÊN TỬ HÓA HỌC 3D (118 NGUYÊN TỐ – THREE.JS PRO)
    // =========================================================================
    const MOL3D_DATA = {
      H2O: {
        cat: 'inorg', label: 'H<sub>2</sub>O', sub: 'Nước (104.5°)', formula: 'H₂O', M: '18.02', hyb: 'sp³', polar: 'Phân cực mạnh',
        geom: 'Hình chữ V (Gấp khúc) • Góc 104.5°',
        info: '<strong>Nước (H₂O):</strong> Nguyên tử O lai hóa sp³ với 2 cặp electron chưa liên kết đẩy 2 liên kết O−H khép lại góc 104.5°. Phân tử phân cực mạnh, tạo mạng lưới liên kết hydrogen bền vững.',
        atoms: [['O', 0, 0, 0], ['H', 0.96, -0.58, 0], ['H', -0.96, -0.58, 0]],
        bonds: [[0, 1, 1], [0, 2, 1]],
        lps: [[0, 0, 0, 0, 0.72, 0.72], [0, 0, 0, 0, 0.72, -0.72]]
      },
      CH4: {
        cat: 'org', label: 'CH<sub>4</sub>', sub: 'Methane (109.5°)', formula: 'CH₄', M: '16.04', hyb: 'sp³', polar: 'Không phân cực',
        geom: 'Tứ diện đều • Góc 109.5°',
        info: '<strong>Methane (CH₄):</strong> Nguyên tử C trung tâm lai hóa sp³, 4 nguyên tử H nằm ở 4 đỉnh tứ diện đều. Phân tử đối xứng hoàn toàn nên momen lưỡng cực bằng 0.',
        atoms: [['C', 0, 0, 0], ['H', 1, 1, 1], ['H', -1, -1, 1], ['H', -1, 1, -1], ['H', 1, -1, -1]],
        bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]]
      },
      CO2: {
        cat: 'inorg', label: 'CO<sub>2</sub>', sub: 'Đường thẳng 180°', formula: 'CO₂', M: '44.01', hyb: 'sp', polar: 'Không phân cực',
        geom: 'Đường thẳng • Liên kết đôi C=O (180°)',
        info: '<strong>Carbon dioxide (CO₂):</strong> Nguyên tử C lai hóa sp tạo hai liên kết đôi C=O (2σ + 2π) đối xứng hai bên (180°). Dù từng liên kết C=O có cực nhưng tổng momen lưỡng cực toàn phân tử bằng 0.',
        atoms: [['C', 0, 0, 0], ['O', -1.5, 0, 0], ['O', 1.5, 0, 0]],
        bonds: [[0, 1, 2], [0, 2, 2]]
      },
      NH3: {
        cat: 'inorg', label: 'NH<sub>3</sub>', sub: 'Ammonia (107°)', formula: 'NH₃', M: '17.03', hyb: 'sp³', polar: 'Phân cực',
        geom: 'Chóp tam giác • Góc 107°',
        info: '<strong>Ammonia (NH₃):</strong> Nguyên tử N có 1 cặp electron tự do ở đỉnh chóp đẩy 3 liên kết N−H xuống góc 107°, giúp NH₃ thể hiện tính base yếu (nhận H⁺) và tan cực tốt trong nước.',
        atoms: [['N', 0, 0.42, 0], ['H', 1.1, -0.35, 0], ['H', -0.55, -0.35, 0.95], ['H', -0.55, -0.35, -0.95]],
        bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1]],
        lps: [[0, 0.42, 0, 0, 1, 0]]
      },
      HCl: {
        cat: 'acid', label: 'HCl', sub: 'Acid mạnh (Cl)', formula: 'HCl', M: '36.46', hyb: 'sp³', polar: 'Phân cực mạnh',
        geom: 'Đường thẳng • Liên kết CHT có cực',
        info: '<strong>Hydrogen chloride (HCl):</strong> Hiệu độ âm điện Δχ = 3.16 − 2.20 = 0.96 nên cặp electron chung lệch mạnh về phía Cl, tan nhanh trong nước tạo acid mạnh HCl.',
        atoms: [['H', -0.95, 0, 0], ['Cl', 0.65, 0, 0]],
        bonds: [[0, 1, 1]]
      },
      NaCl: {
        cat: 'acid', label: 'NaCl', sub: 'Tinh thể ion 3D', formula: 'NaCl (Mạng tinh thể)', M: '58.44', hyb: 'Ion', polar: 'Liên kết Ion',
        geom: 'Lập phương tâm diện • Lực hút tĩnh điện',
        info: '<strong>Muối ăn (NaCl):</strong> Gồm các cation Na⁺ (tím) và anion Cl⁻ (xanh lục) xếp xen kẽ đều đặn thành mạng tinh thể lập phương bền vững, nhiệt độ nóng chảy cao (801°C).',
        atoms: [
          ['Na', -0.9, -0.9, -0.9], ['Cl', 0.9, -0.9, -0.9], ['Cl', -0.9, 0.9, -0.9], ['Na', 0.9, 0.9, -0.9],
          ['Cl', -0.9, -0.9, 0.9], ['Na', 0.9, -0.9, 0.9], ['Na', -0.9, 0.9, 0.9], ['Cl', 0.9, 0.9, 0.9]
        ],
        bonds: [[0,1,1],[0,2,1],[1,3,1],[2,3,1],[4,5,1],[4,6,1],[5,7,1],[6,7,1],[0,4,1],[1,5,1],[2,6,1],[3,7,1]]
      },
      SO2: {
        cat: 'inorg', label: 'SO<sub>2</sub>', sub: 'Sulfur dioxide', formula: 'SO₂', M: '64.06', hyb: 'sp²', polar: 'Phân cực',
        geom: 'Hình chữ V • Góc 119°',
        info: '<strong>Sulfur dioxide (SO₂):</strong> Nguyên tử S (+4) lai hóa sp² có 1 cặp electron chưa liên kết nên phân tử gấp khúc 119°. Là khí gây mưa acid và nguyên liệu sản xuất H₂SO₄.',
        atoms: [['S', 0, 0.35, 0], ['O', -1.35, -0.45, 0], ['O', 1.35, -0.45, 0]],
        bonds: [[0, 1, 2], [0, 2, 2]],
        lps: [[0, 0.35, 0, 0, 1, 0]]
      },
      O3: {
        cat: 'inorg', label: 'O<sub>3</sub>', sub: 'Ozone (117°)', formula: 'O₃', M: '48.00', hyb: 'sp²', polar: 'Phân cực nhẹ',
        geom: 'Hình chữ V • Góc 116.8°',
        info: '<strong>Ozone (O₃):</strong> Dạng thù hình của oxygen với 1 liên kết cho–nhận giải tỏa đều trên 2 liên kết O−O. Tầng ozone trên cao hấp thụ tia cực tím UV bảo vệ sự sống Trái Đất.',
        atoms: [['O', 0, 0.42, 0], ['O', -1.28, -0.35, 0], ['O', 1.28, -0.35, 0]],
        bonds: [[0, 1, 2], [0, 2, 1]],
        lps: [[0, 0.42, 0, 0, 1, 0]]
      },
      H2SO4: {
        cat: 'acid', label: 'H<sub>2</sub>SO<sub>4</sub>', sub: 'Acid sulfuric', formula: 'H₂SO₄', M: '98.08', hyb: 'sp³', polar: 'Phân cực mạnh',
        geom: 'Tứ diện quanh tâm S (+6)',
        info: '<strong>Sulfuric acid (H₂SO₄):</strong> Nguyên tử S trung tâm liên kết với 2 nguyên tử O (=O) và 2 nhóm −OH. Là hóa chất cơ bản hàng đầu trong công nghiệp hóa chất.',
        atoms: [['S', 0, 0, 0], ['O', 0, 1.25, 0.85], ['O', 0, -1.25, 0.85], ['O', -1.25, 0, -0.85], ['O', 1.25, 0, -0.85], ['H', -1.95, 0.55, -1.05], ['H', 1.95, -0.55, -1.05]],
        bonds: [[0, 1, 2], [0, 2, 2], [0, 3, 1], [0, 4, 1], [3, 5, 1], [4, 6, 1]]
      },
      HNO3: {
        cat: 'acid', label: 'HNO<sub>3</sub>', sub: 'Acid nitric', formula: 'HNO₃', M: '63.01', hyb: 'sp²', polar: 'Phân cực mạnh',
        geom: 'Tam giác phẳng quanh tâm N (+5)',
        info: '<strong>Nitric acid (HNO₃):</strong> Nguyên tử N (+5) lai hóa sp² nằm giữa 3 nguyên tử O trên cùng một mặt phẳng. Là acid mạnh đồng thời có tính oxi hóa rất mạnh.',
        atoms: [['N', 0, 0, 0], ['O', -1.25, 0.72, 0], ['O', 1.25, 0.72, 0], ['O', 0, -1.35, 0], ['H', 0.82, -1.78, 0]],
        bonds: [[0, 1, 2], [0, 2, 1], [0, 3, 1], [3, 4, 1]]
      },
      H3PO4: {
        cat: 'acid', label: 'H<sub>3</sub>PO<sub>4</sub>', sub: 'Acid phosphoric', formula: 'H₃PO₄', M: '98.00', hyb: 'sp³', polar: 'Phân cực',
        geom: 'Tứ diện quanh tâm P (+5)',
        info: '<strong>Phosphoric acid (H₃PO₄):</strong> Nguyên tử P (cam) ở trung tâm gắn với 1 nguyên tử O (=O) và 3 nhóm −OH. Là acid 3 nấc trung bình, dùng sản xuất phân lân supephotphat.',
        atoms: [['P', 0, 0, 0], ['O', 0, 1.45, 0], ['O', 1.3, -0.55, 0], ['O', -0.65, -0.55, 1.12], ['O', -0.65, -0.55, -1.12], ['H', 1.95, -0.1, 0.3], ['H', -1.0, -0.1, 1.8], ['H', -1.0, -0.1, -1.8]],
        bonds: [[0, 1, 2], [0, 2, 1], [0, 3, 1], [0, 4, 1], [2, 5, 1], [3, 6, 1], [4, 7, 1]]
      },
      SF6: {
        cat: 'inorg', label: 'SF<sub>6</sub>', sub: 'Bát diện (90°)', formula: 'SF₆', M: '146.06', hyb: 'sp³d²', polar: 'Không phân cực',
        geom: 'Bát diện đều • Góc 90°',
        info: '<strong>Sulfur hexafluoride (SF₆):</strong> 6 nguyên tử F (xanh lá nhạt) nằm đối xứng tại 6 đỉnh bát diện đều quanh S. Là khí cách điện siêu bền trong máy cắt cao thế.',
        atoms: [['S', 0, 0, 0], ['F', 1.5, 0, 0], ['F', -1.5, 0, 0], ['F', 0, 1.5, 0], ['F', 0, -1.5, 0], ['F', 0, 0, 1.5], ['F', 0, 0, -1.5]],
        bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1], [0, 5, 1], [0, 6, 1]]
      },
      PCl5: {
        cat: 'inorg', label: 'PCl<sub>5</sub>', sub: 'Lưỡng tháp (P, Cl)', formula: 'PCl₅', M: '208.24', hyb: 'sp³d', polar: 'Không phân cực',
        geom: 'Lưỡng tháp tam giác • 90° & 120°',
        info: '<strong>Phosphorus pentachloride (PCl₅):</strong> Ví dụ mở rộng quy tắc Octet điển hình (10e quanh P) với 3 nguyên tử Cl xích đạo (góc 120°) và 2 nguyên tử Cl trục (góc 180°).',
        atoms: [['P', 0, 0, 0], ['Cl', 0, 1.65, 0], ['Cl', 0, -1.65, 0], ['Cl', 1.55, 0, 0], ['Cl', -0.78, 0, 1.34], ['Cl', -0.78, 0, -1.34]],
        bonds: [[0,1,1],[0,2,1],[0,3,1],[0,4,1],[0,5,1]]
      },
      CCl4: {
        cat: 'org', label: 'CCl<sub>4</sub>', sub: 'Tứ diện (Cl)', formula: 'CCl₄', M: '153.82', hyb: 'sp³', polar: 'Không phân cực',
        geom: 'Tứ diện đều • Góc 109.5°',
        info: '<strong>Carbon tetrachloride (CCl₄):</strong> 4 nguyên tử Cl nằm đối xứng tại 4 đỉnh tứ diện đều quanh C ⇒ dù liên kết C−Cl phân cực nhưng phân tử CCl₄ hoàn toàn không phân cực.',
        atoms: [['C', 0, 0, 0], ['Cl', 1.15, 1.15, 1.15], ['Cl', -1.15, -1.15, 1.15], ['Cl', -1.15, 1.15, -1.15], ['Cl', 1.15, -1.15, -1.15]],
        bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]]
      },
      C2H4: {
        cat: 'org', label: 'C<sub>2</sub>H<sub>4</sub>', sub: 'Ethylene (C=C)', formula: 'C₂H₄', M: '28.05', hyb: 'sp²', polar: 'Không phân cực',
        geom: 'Phẳng • Liên kết đôi C=C (120°)',
        info: '<strong>Ethylene (C₂H₄):</strong> 2 nguyên tử C lai hóa sp² nối với nhau bằng 1 liên kết σ và 1 liên kết π. Dễ tham gia phản ứng cộng Br₂ và trùng hợp tạo nhựa PE.',
        atoms: [['C', -0.7, 0, 0], ['C', 0.7, 0, 0], ['H', -1.35, 0.95, 0], ['H', -1.35, -0.95, 0], ['H', 1.35, 0.95, 0], ['H', 1.35, -0.95, 0]],
        bonds: [[0, 1, 2], [0, 2, 1], [0, 3, 1], [1, 4, 1], [1, 5, 1]]
      },
      C2H2: {
        cat: 'org', label: 'C<sub>2</sub>H<sub>2</sub>', sub: 'Acetylene (C≡C)', formula: 'C₂H₂', M: '26.04', hyb: 'sp', polar: 'Không phân cực',
        geom: 'Đường thẳng • Liên kết ba C≡C (180°)',
        info: '<strong>Acetylene (C₂H₂):</strong> 4 nguyên tử nằm thẳng hàng 180° với liên kết ba C≡C (1σ + 2π). Cháy tỏa nhiệt rất lớn (~3000°C), dùng trong đèn xì hàn cắt kim loại.',
        atoms: [['C', -0.62, 0, 0], ['C', 0.62, 0, 0], ['H', -1.7, 0, 0], ['H', 1.7, 0, 0]],
        bonds: [[0, 1, 3], [0, 2, 1], [1, 3, 1]]
      },
      HCHO: {
        cat: 'org', label: 'HCHO', sub: 'Methanal (−CHO)', formula: 'HCHO', M: '30.03', hyb: 'sp²', polar: 'Phân cực',
        geom: 'Tam giác phẳng • Nhóm carbonyl C=O',
        info: '<strong>Methanal / Formaldehyde (HCHO):</strong> Aldehyde đơn giản nhất với nguyên tử C lai hóa sp² phẳng 120°; có tới 2 nguyên tử H gắn vào nhóm C=O nên tráng bạc theo tỉ lệ 1 HCHO → 4 Ag!',
        atoms: [['C', 0, -0.25, 0], ['O', 0, 1.1, 0], ['H', -1.02, -0.88, 0], ['H', 1.02, -0.88, 0]],
        bonds: [[0, 1, 2], [0, 2, 1], [0, 3, 1]]
      },
      C2H5OH: {
        cat: 'org', label: 'C<sub>2</sub>H<sub>5</sub>OH', sub: 'Ethanol (−OH)', formula: 'C₂H₅OH', M: '46.07', hyb: 'sp³', polar: 'Phân cực',
        geom: 'Mạch gấp khúc có nhóm −OH',
        info: '<strong>Ethanol (C₂H₅OH):</strong> Nhóm hydroxyl (−OH) phân cực tạo liên kết hydrogen bền vững với nước, giúp ethanol tan vô hạn trong nước và sôi ở 78.3°C.',
        atoms: [['C', -1.1, 0, 0], ['C', 0.3, 0.45, 0], ['O', 1.4, -0.35, 0], ['H', 2.1, 0.1, 0], ['H', -1.6, 0.9, 0], ['H', -1.6, -0.5, 0.8], ['H', -1.6, -0.5, -0.8]],
        bonds: [[0, 1, 1], [1, 2, 1], [2, 3, 1], [0, 4, 1], [0, 5, 1], [0, 6, 1]]
      },
      CH3COOH: {
        cat: 'acid', label: 'CH<sub>3</sub>COOH', sub: 'Acid acetic', formula: 'CH₃COOH', M: '60.05', hyb: 'sp³/sp²', polar: 'Phân cực mạnh',
        geom: 'Nhóm −COOH phẳng gắn −CH₃ tứ diện',
        info: '<strong>Acetic acid (CH₃COOH):</strong> Thành phần chính của giấm ăn (2–5%). Nhóm carboxyl (−COOH) kết hợp C=O và −OH giúp phân tử tạo liên kết hydrogen dimer rất bền (t_s = 118°C).',
        atoms: [['C', -1.2, 0, 0], ['C', 0.25, 0.15, 0], ['O', 0.85, 1.32, 0], ['O', 0.98, -0.98, 0], ['H', 1.92, -0.78, 0], ['H', -1.65, 0.95, 0], ['H', -1.62, -0.52, 0.82], ['H', -1.62, -0.52, -0.82]],
        bonds: [[0,1,1],[1,2,2],[1,3,1],[3,4,1],[0,5,1],[0,6,1],[0,7,1]]
      },
      C6H6: {
        cat: 'org', label: 'C<sub>6</sub>H<sub>6</sub>', sub: 'Vòng Benzene', formula: 'C₆H₆', M: '78.11', hyb: 'sp²', polar: 'Không phân cực',
        geom: 'Lục giác đều phẳng • Góc 120°',
        info: '<strong>Benzene (C₆H₆):</strong> 6 nguyên tử C lai hóa sp² nằm trong cùng một mặt phẳng tạo hệ vòng thơm liên hợp π siêu bền (dễ thế hơn cộng).',
        atoms: [0, 1, 2, 3, 4, 5].flatMap(i => {
          const a = i * Math.PI / 3;
          return [['C', Math.cos(a) * 1.4, Math.sin(a) * 1.4, 0], ['H', Math.cos(a) * 2.35, Math.sin(a) * 2.35, 0]];
        }),
        bonds: [[0, 2, 2], [2, 4, 1], [4, 6, 2], [6, 8, 1], [8, 10, 2], [10, 0, 1], [0, 1, 1], [2, 3, 1], [4, 5, 1], [6, 7, 1], [8, 9, 1], [10, 11, 1]]
      },
      H2: {"cat": "inorg", "label": "H<sub>2</sub>", "sub": "Hydrogen (H−H)", "formula": "H₂", "M": "2.02", "hyb": "1s", "polar": "Không phân cực", "geom": "Đường thẳng • Liên kết đơn σ", "info": "<strong>Hydrogen (H₂):</strong> Phân tử nhẹ nhất vũ trụ, gồm 2 nguyên tử H góp chung 1 cặp electron (liên kết σ). Là nguồn nhiên liệu xanh cháy tỏa nhiệt lớn chỉ sinh ra nước.", "atoms": [["H", -0.55, 0, 0], ["H", 0.55, 0, 0]], "bonds": [[0, 1, 1]]},
      O2: {"cat": "inorg", "label": "O<sub>2</sub>", "sub": "Oxygen (O=O)", "formula": "O₂", "M": "32.00", "hyb": "sp²", "polar": "Không phân cực", "geom": "Đường thẳng • Liên kết đôi O=O", "info": "<strong>Oxygen (O₂):</strong> Chiếm ~21% thể tích khí quyển, hai nguyên tử O liên kết đôi (1σ + 1π), duy trì sự hô hấp của sinh vật và sự cháy.", "atoms": [["O", -0.72, 0, 0], ["O", 0.72, 0, 0]], "bonds": [[0, 1, 2]]},
      N2: {"cat": "inorg", "label": "N<sub>2</sub>", "sub": "Nitrogen (N≡N)", "formula": "N₂", "M": "28.01", "hyb": "sp", "polar": "Không phân cực", "geom": "Đường thẳng • Liên kết ba siêu bền", "info": "<strong>Nitrogen (N₂):</strong> Chiếm ~78% không khí. Liên kết ba N≡N có năng lượng rất lớn (945 kJ/mol) nên N₂ rất trơ ở nhiệt độ thường.", "atoms": [["N", -0.68, 0, 0], ["N", 0.68, 0, 0]], "bonds": [[0, 1, 3]]},
      Cl2: {"cat": "inorg", "label": "Cl<sub>2</sub>", "sub": "Chlorine (Cl−Cl)", "formula": "Cl₂", "M": "70.90", "hyb": "sp³", "polar": "Không phân cực", "geom": "Đường thẳng • Liên kết đơn CHT", "info": "<strong>Chlorine (Cl₂):</strong> Khí màu vàng lục, mùi xốc, tính oxi hóa mạnh, dùng khử trùng nước sinh hoạt, tẩy trắng và tổng hợp nhựa PVC.", "atoms": [["Cl", -0.98, 0, 0], ["Cl", 0.98, 0, 0]], "bonds": [[0, 1, 1]]},
      CO: {"cat": "inorg", "label": "CO", "sub": "Carbon monoxide", "formula": "CO", "M": "28.01", "hyb": "sp", "polar": "Phân cực nhẹ", "geom": "Đường thẳng • Liên kết ba C≡O", "info": "<strong>Carbon monoxide (CO):</strong> Có 1 liên kết cho–nhận từ O sang C tạo liên kết ba bền. Là khí không màu, rất độc (gắn chặt hemoglobin), có tính khử mạnh trong luyện kim.", "atoms": [["C", -0.68, 0, 0], ["O", 0.68, 0, 0]], "bonds": [[0, 1, 3]]},
      H2S: {"cat": "inorg", "label": "H<sub>2</sub>S", "sub": "Khí trứng thối", "formula": "H₂S", "M": "34.08", "hyb": "sp³", "polar": "Phân cực", "geom": "Hình chữ V • Góc 92.1°", "info": "<strong>Hydrogen sulfide (H₂S):</strong> Khí không màu, mùi trứng thối, độc và có tính khử mạnh. Không tạo liên kết hydrogen nên là chất khí ở điều kiện thường (khác với H₂O).", "atoms": [["S", 0, 0.25, 0], ["H", 0.98, -0.7, 0], ["H", -0.98, -0.7, 0]], "bonds": [[0, 1, 1], [0, 2, 1]], "lps": [[0, 0.25, 0, 0, 0.72, 0.72], [0, 0.25, 0, 0, 0.72, -0.72]]},
      H2O2: {"cat": "inorg", "label": "H<sub>2</sub>O<sub>2</sub>", "sub": "Oxy già (Peroxide)", "formula": "H₂O₂", "M": "34.01", "hyb": "sp³", "polar": "Phân cực mạnh", "geom": "Dạng quyển sách mở • Góc nhị diện 111°", "info": "<strong>Hydrogen peroxide (H₂O₂):</strong> Chứa cầu nối peroxide −O−O− (O có số oxi hóa −1) kém bền, dễ phân hủy thành H₂O và O₂. Dùng làm nước oxy già sát khuẩn vết thương.", "atoms": [["O", -0.74, 0, 0], ["O", 0.74, 0, 0], ["H", -1.08, 0.88, 0.28], ["H", 1.08, -0.42, 0.82]], "bonds": [[0, 1, 1], [0, 2, 1], [1, 3, 1]]},
      SO3: {"cat": "inorg", "label": "SO<sub>3</sub>", "sub": "Sulfur trioxide", "formula": "SO₃", "M": "80.06", "hyb": "sp²", "polar": "Không phân cực", "geom": "Tam giác đều phẳng • Góc 120°", "info": "<strong>Sulfur trioxide (SO₃):</strong> Nguyên tử S (+6) nằm ở tâm tam giác đều phẳng với 3 nguyên tử O đối xứng 120°. Tan mãnh liệt trong nước và H₂SO₄ đặc tạo oleum.", "atoms": [["S", 0, 0, 0], ["O", 0, 1.42, 0], ["O", 1.23, -0.71, 0], ["O", -1.23, -0.71, 0]], "bonds": [[0, 1, 2], [0, 2, 2], [0, 3, 2]]},
      NO2: {"cat": "inorg", "label": "NO<sub>2</sub>", "sub": "Khí nâu đỏ (134°)", "formula": "NO₂", "M": "46.01", "hyb": "sp²", "polar": "Phân cực", "geom": "Hình chữ V • Góc 134.3° (1e độc thân)", "info": "<strong>Nitrogen dioxide (NO₂):</strong> Khí màu nâu đỏ, độc; có 1 electron độc thân trên nguyên tử N nên góc liên kết mở rộng tới 134° và dễ đime hóa thành N₂O₄ không màu.", "atoms": [["N", 0, 0.28, 0], ["O", -1.16, -0.22, 0], ["O", 1.16, -0.22, 0]], "bonds": [[0, 1, 2], [0, 2, 1]], "lps": [[0, 0.28, 0, 0, 1, 0]]},
      BF3: {"cat": "inorg", "label": "BF<sub>3</sub>", "sub": "Tam giác phẳng", "formula": "BF₃", "M": "67.81", "hyb": "sp²", "polar": "Không phân cực", "geom": "Tam giác đều phẳng • Góc 120°", "info": "<strong>Boron trifluoride (BF₃):</strong> Ví dụ kinh điển của phân tử thiếu Octet (chỉ có 6e quanh tâm B). Là một Lewis acid mạnh dễ nhận cặp electron tự do từ NH₃ hoặc F⁻.", "atoms": [["B", 0, 0, 0], ["F", 0, 1.35, 0], ["F", 1.17, -0.68, 0], ["F", -1.17, -0.68, 0]], "bonds": [[0, 1, 1], [0, 2, 1], [0, 3, 1]]},
      XeF4: {"cat": "inorg", "label": "XeF<sub>4</sub>", "sub": "Vuông phẳng (90°)", "formula": "XeF₄", "M": "207.28", "hyb": "sp³d²", "polar": "Không phân cực", "geom": "Vuông phẳng • Góc 90° (2 cặp e tự do)", "info": "<strong>Xenon tetrafluoride (XeF₄):</strong> Một trong những hợp chất đầu tiên của khí hiếm! 2 cặp electron tự do nằm đối diện nhau trên trục thẳng đứng ép 4 nguyên tử F nằm đúng trên mặt phẳng vuông.", "atoms": [["Xe", 0, 0, 0], ["F", 1.55, 0, 0], ["F", -1.55, 0, 0], ["F", 0, 0, 1.55], ["F", 0, 0, -1.55]], "bonds": [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]], "lps": [[0, 0, 0, 0, 1, 0], [0, 0, 0, 0, -1, 0]]},
      NH4p: {"cat": "acid", "label": "NH<sub>4</sub><sup>+</sup>", "sub": "Ion Ammonium", "formula": "NH₄⁺", "M": "18.04", "hyb": "sp³", "polar": "Ion (+1)", "geom": "Tứ diện đều • Góc 109.5°", "info": "<strong>Ion Ammonium (NH₄⁺):</strong> Hình thành khi NH₃ dùng cặp electron tự do tạo liên kết cho–nhận với proton H⁺. Cả 4 liên kết N−H hoàn toàn tương đương nhau trong tứ diện đều.", "atoms": [["N", 0, 0, 0], ["H", 0.92, 0.92, 0.92], ["H", -0.92, -0.92, 0.92], ["H", -0.92, 0.92, -0.92], ["H", 0.92, -0.92, -0.92]], "bonds": [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]]},
      SO4_2m: {"cat": "acid", "label": "SO<sub>4</sub><sup>2−</sup>", "sub": "Ion Sulfate", "formula": "SO₄²⁻", "M": "96.06", "hyb": "sp³", "polar": "Ion (−2)", "geom": "Tứ diện đều • Góc 109.5°", "info": "<strong>Ion Sulfate (SO₄²⁻):</strong> Có cấu trúc tứ diện đều bền vững với 4 liên kết S−O giải tỏa điện tích đều nhau. Tạo kết tủa trắng BaSO₄ không tan trong acid mạnh.", "atoms": [["S", 0, 0, 0], ["O", 1.0, 1.0, 1.0], ["O", -1.0, -1.0, 1.0], ["O", -1.0, 1.0, -1.0], ["O", 1.0, -1.0, -1.0]], "bonds": [[0, 1, 2], [0, 2, 2], [0, 3, 1], [0, 4, 1]]},
      CO3_2m: {"cat": "acid", "label": "CO<sub>3</sub><sup>2−</sup>", "sub": "Ion Carbonate", "formula": "CO₃²⁻", "M": "60.01", "hyb": "sp²", "polar": "Ion (−2)", "geom": "Tam giác đều phẳng • Góc 120°", "info": "<strong>Ion Carbonate (CO₃²⁻):</strong> Thành phần của đá vôi CaCO₃ và soda Na₂CO₃. Có tính base yếu theo Brønsted–Lowry và sủi bọt khí CO₂ mạnh khi gặp dung dịch acid.", "atoms": [["C", 0, 0, 0], ["O", 0, 1.32, 0], ["O", 1.14, -0.66, 0], ["O", -1.14, -0.66, 0]], "bonds": [[0, 1, 2], [0, 2, 1], [0, 3, 1]]},
      NaOH: {"cat": "acid", "label": "NaOH", "sub": "Xút ăn da (Base)", "formula": "NaOH", "M": "40.00", "hyb": "Ion/sp³", "polar": "Liên kết Ion + CHT", "geom": "Ion Na⁺ hút nhóm OH⁻ phân cực", "info": "<strong>Sodium hydroxide (NaOH):</strong> Base mạnh tan rất tốt trong nước, tỏa nhiều nhiệt. Gồm liên kết ion giữa Na⁺ và nhóm OH⁻, còn trong nhóm OH⁻ là liên kết cộng hóa trị có cực.", "atoms": [["Na", -1.35, 0, 0], ["O", 0.55, 0, 0], ["H", 1.5, 0.25, 0]], "bonds": [[0, 1, 1], [1, 2, 1]]},
      HCOOH: {"cat": "acid", "label": "HCOOH", "sub": "Formic acid (Kiến)", "formula": "HCOOH", "M": "46.03", "hyb": "sp²", "polar": "Phân cực mạnh", "geom": "Phẳng • Chứa cả −COOH & −CHO", "info": "<strong>Formic acid (HCOOH):</strong> Carboxylic acid đơn giản nhất (có trong nọc kiến). Do có cấu trúc đầu H−C(=O)− giống aldehyde nên HCOOH là acid duy nhất tham gia được phản ứng tráng bạc!", "atoms": [["C", 0, 0, 0], ["O", 0.48, 1.24, 0], ["O", 0.92, -1.02, 0], ["H", 1.84, -0.72, 0], ["H", -1.1, -0.05, 0]], "bonds": [[0, 1, 2], [0, 2, 1], [2, 3, 1], [0, 4, 1]]},
      C2H6: {"cat": "org", "label": "C<sub>2</sub>H<sub>6</sub>", "sub": "Ethane (Alkane)", "formula": "C₂H₆", "M": "30.07", "hyb": "sp³", "polar": "Không phân cực", "geom": "Hai tứ diện nối đơn C−C (109.5°)", "info": "<strong>Ethane (C₂H₆):</strong> Alkane đồng đẳng kế tiếp của methane. Các nhóm −CH₃ quay tự do quanh trục liên kết đơn σ C−C, cấu dạng xen kẽ bền nhất.", "atoms": [["C", -0.76, 0, 0], ["C", 0.76, 0, 0], ["H", -1.15, 0.98, 0], ["H", -1.15, -0.49, 0.85], ["H", -1.15, -0.49, -0.85], ["H", 1.15, -0.98, 0], ["H", 1.15, 0.49, 0.85], ["H", 1.15, 0.49, -0.85]], "bonds": [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1], [1, 5, 1], [1, 6, 1], [1, 7, 1]]},
      C3H8: {"cat": "org", "label": "C<sub>3</sub>H<sub>8</sub>", "sub": "Propane (Gas LPG)", "formula": "C₃H₈", "M": "44.10", "hyb": "sp³", "polar": "Không phân cực", "geom": "Mạch ziczac C−C−C • Góc 112°", "info": "<strong>Propane (C₃H₈):</strong> Thành phần chính của khí dầu mỏ hóa lỏng (gas đun nấu LPG). Ba nguyên tử C tạo mạch gấp khúc ziczac đặc trưng của chuỗi alkane.", "atoms": [["C", -1.26, -0.42, 0], ["C", 0, 0.44, 0], ["C", 1.26, -0.42, 0], ["H", 0, 1.08, 0.86], ["H", 0, 1.08, -0.86], ["H", -2.14, 0.22, 0], ["H", -1.28, -1.04, 0.86], ["H", -1.28, -1.04, -0.86], ["H", 2.14, 0.22, 0], ["H", 1.28, -1.04, 0.86], ["H", 1.28, -1.04, -0.86]], "bonds": [[0, 1, 1], [1, 2, 1], [1, 3, 1], [1, 4, 1], [0, 5, 1], [0, 6, 1], [0, 7, 1], [2, 8, 1], [2, 9, 1], [2, 10, 1]]},
      Acetone: {"cat": "org", "label": "(CH<sub>3</sub>)<sub>2</sub>CO", "sub": "Acetone (Ketone)", "formula": "CH₃COCH₃", "M": "58.08", "hyb": "sp²/sp³", "polar": "Phân cực", "geom": "Nhóm C=O phẳng giữa 2 nhóm −CH₃", "info": "<strong>Acetone / Propanone (CH₃COCH₃):</strong> Ketone đơn giản và phổ biến nhất, dung môi hữu cơ cực tốt hòa tan sơn móng tay, nhựa; không tham gia phản ứng tráng bạc.", "atoms": [["C", 0, 0.15, 0], ["O", 0, 1.45, 0], ["C", -1.28, -0.62, 0], ["C", 1.28, -0.62, 0], ["H", -2.12, 0.05, 0], ["H", -1.32, -1.24, 0.86], ["H", -1.32, -1.24, -0.86], ["H", 2.12, 0.05, 0], ["H", 1.32, -1.24, 0.86], ["H", 1.32, -1.24, -0.86]], "bonds": [[0, 1, 2], [0, 2, 1], [0, 3, 1], [2, 4, 1], [2, 5, 1], [2, 6, 1], [3, 7, 1], [3, 8, 1], [3, 9, 1]]},
      EthylAcetate: {"cat": "org", "label": "CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub>", "sub": "Ester mùi hoa quả", "formula": "CH₃COOC₂H₅", "M": "88.11", "hyb": "sp²/sp³", "polar": "Phân cực nhẹ", "geom": "Nhóm chức Ester −COO− phẳng", "info": "<strong>Ethyl acetate (CH₃COOC₂H₅):</strong> Ester tiêu biểu của Hóa học 12 có mùi thơm dễ chịu, nhẹ hơn nước và ít tan trong nước; thủy phân trong NaOH tạo xà phòng hóa hoàn toàn.", "atoms": [["C", -2.25, -0.25, 0], ["C", -0.85, 0.25, 0], ["O", -0.58, 1.5, 0], ["O", 0.15, -0.68, 0], ["C", 1.52, -0.22, 0], ["C", 2.48, -1.35, 0], ["H", -2.98, 0.52, 0], ["H", -2.42, -0.85, 0.85], ["H", -2.42, -0.85, -0.85], ["H", 1.65, 0.4, 0.86], ["H", 1.65, 0.4, -0.86], ["H", 3.48, -0.98, 0], ["H", 2.38, -1.96, 0.85], ["H", 2.38, -1.96, -0.85]], "bonds": [[0, 1, 1], [1, 2, 2], [1, 3, 1], [3, 4, 1], [4, 5, 1], [0, 6, 1], [0, 7, 1], [0, 8, 1], [4, 9, 1], [4, 10, 1], [5, 11, 1], [5, 12, 1], [5, 13, 1]]},
      Phenol: {"cat": "org", "label": "C<sub>6</sub>H<sub>5</sub>OH", "sub": "Phenol (Vòng thơm)", "formula": "C₆H₅OH", "M": "94.11", "hyb": "sp²", "polar": "Phân cực", "geom": "Nhóm −OH gắn trực tiếp vòng Benzene", "info": "<strong>Phenol (C₆H₅OH):</strong> Ảnh hưởng qua lại giữa vòng benzene và nhóm −OH giúp phenol có tính acid yếu (tác dụng với NaOH) và tạo ngay kết tủa trắng 2,4,6-tribromophenol với nước Br₂.", "atoms": [["C", 1.38, 0.0, 0], ["O", 2.68, 0, 0], ["C", 0.69, 1.2, 0], ["H", 1.16, 2.01, 0], ["C", -0.69, 1.2, 0], ["H", -1.16, 2.01, 0], ["C", -1.38, 0.0, 0], ["H", -2.32, 0.0, 0], ["C", -0.69, -1.2, 0], ["H", -1.16, -2.01, 0], ["C", 0.69, -1.2, 0], ["H", 1.16, -2.01, 0], ["H", 3.25, 0.78, 0]], "bonds": [[0, 2, 2], [2, 4, 1], [4, 6, 2], [6, 8, 1], [8, 10, 2], [10, 0, 1], [0, 1, 1], [2, 3, 1], [4, 5, 1], [6, 7, 1], [8, 9, 1], [10, 11, 1], [1, 12, 1]]},
      Aniline: {"cat": "org", "label": "C<sub>6</sub>H<sub>5</sub>NH<sub>2</sub>", "sub": "Aniline (Amine thơm)", "formula": "C₆H₅NH₂", "M": "93.13", "hyb": "sp²/sp³", "polar": "Phân cực", "geom": "Nhóm −NH₂ gắn trực tiếp vòng Benzene", "info": "<strong>Aniline (C₆H₅NH₂):</strong> Amine thơm quan trọng để sản xuất thuốc nhuộm và dược phẩm. Tính base rất yếu (không làm đổi màu quỳ tím), tạo kết tủa trắng với nước Br₂.", "atoms": [["C", 1.38, 0.0, 0], ["N", 2.72, 0, 0], ["C", 0.69, 1.2, 0], ["H", 1.16, 2.01, 0], ["C", -0.69, 1.2, 0], ["H", -1.16, 2.01, 0], ["C", -1.38, 0.0, 0], ["H", -2.32, 0.0, 0], ["C", -0.69, -1.2, 0], ["H", -1.16, -2.01, 0], ["C", 0.69, -1.2, 0], ["H", 1.16, -2.01, 0], ["H", 3.28, 0.68, 0.45], ["H", 3.28, -0.68, 0.45]], "bonds": [[0, 2, 2], [2, 4, 1], [4, 6, 2], [6, 8, 1], [8, 10, 2], [10, 0, 1], [0, 1, 1], [2, 3, 1], [4, 5, 1], [6, 7, 1], [8, 9, 1], [10, 11, 1], [1, 12, 1], [1, 13, 1]]},
      Glycine: {"cat": "bio", "label": "Glycine", "sub": "Amino acid (M=75)", "formula": "H₂N−CH₂−COOH", "M": "75.07", "hyb": "sp³/sp²", "polar": "Lưỡng tính", "geom": "Nhóm −NH₂ (base) & −COOH (acid)", "info": "<strong>Glycine (α-aminoacetic acid):</strong> Amino acid đơn giản nhất cấu tạo nên protein. Chứa đồng thời nhóm amino (−NH₂) và carboxyl (−COOH) nên có tính lưỡng tính và tồn tại dạng ion lưỡng cực.", "atoms": [["N", -1.85, -0.35, 0], ["C", -0.58, 0.35, 0], ["C", 0.65, -0.48, 0], ["O", 0.65, -1.72, 0], ["O", 1.78, 0.25, 0], ["H", 2.52, -0.32, 0], ["H", -2.55, 0.28, 0.45], ["H", -1.85, -1.15, 0.62], ["H", -0.55, 0.98, 0.86], ["H", -0.55, 0.98, -0.86]], "bonds": [[0, 1, 1], [1, 2, 1], [2, 3, 2], [2, 4, 1], [4, 5, 1], [0, 6, 1], [0, 7, 1], [1, 8, 1], [1, 9, 1]]},
      Glucose: {"cat": "bio", "label": "C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>", "sub": "Vòng Glucose 6 cạnh", "formula": "α-D-Glucose", "M": "180.16", "hyb": "sp³", "polar": "Phân cực mạnh", "geom": "Vòng pyranose 6 cạnh dạng ghế", "info": "<strong>Glucose (C₆H₁₂O₆):</strong> Đường đơn cung cấp năng lượng trực tiếp cho tế bào. Trong dung dịch tồn tại chủ yếu ở dạng mạch vòng 6 cạnh bền vững (pyranose) với 5 nhóm −OH giúp tan cực tốt trong nước.", "atoms": [["C", 1.38, -0.18, 0.28], ["C", 0.68, -0.22, -1.08], ["C", -0.78, 0.18, -0.98], ["C", -1.42, -0.22, 0.35], ["C", -0.62, 0.22, 1.56], ["O", 0.76, -0.14, 1.48], ["O", 2.68, -0.68, 0.22], ["O", 1.32, 0.62, -2.02], ["O", -1.46, -0.35, -2.1], ["O", -2.76, 0.22, 0.42], ["C", -1.18, -0.22, 2.88], ["O", -0.42, 0.28, 3.96]], "bonds": [[0, 1, 1], [1, 2, 1], [2, 3, 1], [3, 4, 1], [4, 5, 1], [5, 0, 1], [0, 6, 1], [1, 7, 1], [2, 8, 1], [3, 9, 1], [4, 10, 1], [10, 11, 1]]},
      Diamond: {"cat": "bio", "label": "Kim cương", "sub": "Tinh thể C tứ diện", "formula": "Kim cương (Cₙ)", "M": "12.01×n", "hyb": "sp³", "polar": "Tinh thể CHT", "geom": "Mạng không gian tứ diện đều 109.5°", "info": "<strong>Kim cương (Thù hình của Carbon):</strong> Mỗi nguyên tử C lai hóa sp³ liên kết cộng hóa trị bền chặt với 4 nguyên tử C xung quanh tạo mạng không gian tứ diện đều, khiến kim cương đạt độ cứng 10 Mohs.", "atoms": [["C", 0, 0, 0], ["C", 0.85, 0.85, 0.85], ["C", 1.7, 1.7, 0.0], ["C", 1.7, 0.0, 1.7], ["C", 0.0, 1.7, 1.7], ["C", -0.85, -0.85, 0.85], ["C", -1.7, -1.7, 0.0], ["C", 0.0, -1.7, 1.7], ["C", -1.7, 0.0, 1.7], ["C", -0.85, 0.85, -0.85], ["C", -1.7, 0.0, -1.7], ["C", 0.0, 1.7, -1.7], ["C", -1.7, 1.7, 0.0], ["C", 0.85, -0.85, -0.85], ["C", 0.0, -1.7, -1.7], ["C", 1.7, 0.0, -1.7], ["C", 1.7, -1.7, 0.0]], "bonds": [[0, 1, 1], [1, 2, 1], [1, 3, 1], [1, 4, 1], [0, 5, 1], [5, 6, 1], [5, 7, 1], [5, 8, 1], [0, 9, 1], [9, 10, 1], [9, 11, 1], [9, 12, 1], [0, 13, 1], [13, 14, 1], [13, 15, 1], [13, 16, 1]]}
    };

    // Đầy đủ 118 Nguyên tố Bảng Tuần Hoàn (Z = 1..118) với cấu hình e chuẩn (gồm ngoại lệ Cr, Cu, Pd, Ag, Au, U...)
    const ATOM3D_PACK = [[1,"H","Hydrogen",1.008,"nonmetal",2.2,"Khí",1,1,[1],"1s¹",2450411,"Phi kim","Nguyên tố nhẹ nhất và phổ biến nhất vũ trụ (1 proton, 1 electron lớp K), là nguồn nhiên liệu xanh của tương lai."],[2,"He","Helium",4.003,"noble",null,"Khí",1,18,[2],"1s²",561586,"Khí hiếm","Khí hiếm siêu nhẹ có lớp vỏ K bão hòa 2e, không cháy nổ, dùng làm lạnh nam châm siêu dẫn và bơm khinh khí cầu."],[3,"Li","Lithium",6.94,"alkali",0.98,"Rắn",2,1,[2,1],"[He] 2s¹",8141549,"Kim loại kiềm","Kim loại nhẹ nhất bảng tuần hoàn, là vật liệu cốt lõi chế tạo pin Lithium-ion cho điện thoại, laptop và xe điện."],[4,"Be","Beryllium",9.012,"alkaline",1.57,"Rắn",2,2,[2,2],"[He] 2s²",889992,"Kiềm thổ","Beryllium (Be, Z = 4) thuộc Chu kì 2, nhóm 2. Kim loại kiềm thổ nhóm IIA có 2e lớp ngoài cùng, dễ nhường 2e tạo cation M²⁺."],[5,"B","Boron",10.81,"metalloid",2.04,"Rắn",2,13,[2,3],"[He] 2s² 2p¹",14251782,"Á kim (Bán kim)","Boron (B, Z = 5) thuộc Chu kì 2, nhóm 13. Nguyên tố á kim mang tính chất trung gian giữa kim loại và phi kim, ứng dụng mạnh trong ngành bán dẫn."],[6,"C","Carbon",12.011,"nonmetal",2.55,"Rắn",2,14,[2,4],"[He] 2s² 2p²",2450411,"Phi kim","Nền tảng của toàn bộ Hóa học hữu cơ và sự sống; tồn tại các dạng thù hình kim cương, than chì, graphene và fullerene."],[7,"N","Nitrogen",14.007,"nonmetal",3.04,"Khí",2,15,[2,5],"[He] 2s² 2p³",2450411,"Phi kim","Chiếm ~78% khí quyển Trái Đất; phân tử N₂ có liên kết ba bền vững, là thành phần thiết yếu của protein và phân đạm."],[8,"O","Oxygen",15.999,"nonmetal",3.44,"Khí",2,16,[2,6],"[He] 2s² 2p⁴",2450411,"Phi kim","Chiếm ~21% khí quyển, độ âm điện cao (3.44), duy trì sự hô hấp của sinh vật và quá trình đốt cháy nhiên liệu."],[9,"F","Fluorine",18.998,"halogen",3.98,"Khí",2,17,[2,7],"[He] 2s² 2p⁵",366185,"Halogen (VIIA)","Phi kim mạnh nhất bảng tuần hoàn (χ = 3.98), chỉ có số oxi hóa −1 trong mọi hợp chất; dùng chế tạo nhựa chịu nhiệt Teflon."],[10,"Ne","Neon",20.18,"noble",null,"Khí",2,18,[2,8],"[He] 2s² 2p⁶",561586,"Khí hiếm","Khí hiếm phát ánh sáng đỏ cam rực rỡ khi phóng điện trong ống đèn neon quảng cáo và laser He–Ne (632.8 nm)."],[11,"Na","Sodium (Natri)",22.99,"alkali",0.93,"Rắn",3,1,[2,8,1],"[Ne] 3s¹",8141549,"Kim loại kiềm","Kim loại kiềm mềm, dễ nhường 1e thành Na⁺, phản ứng mãnh liệt với nước giải phóng H₂ và là thành phần của muối ăn NaCl."],[12,"Mg","Magnesium",24.305,"alkaline",1.31,"Rắn",3,2,[2,8,2],"[Ne] 3s²",889992,"Kiềm thổ","Kim loại nhẹ cháy với ngọn lửa trắng chói, là nguyên tử trung tâm trong phân tử diệp lục (chlorophyll) ở thực vật."],[13,"Al","Aluminium (Nhôm)",26.982,"post",1.61,"Rắn",3,13,[2,8,3],"[Ne] 3s² 3p¹",6583435,"KL sau chuyển tiếp","Kim loại phổ biến nhất vỏ Trái Đất, có lớp màng oxide Al₂O₃ bền bảo vệ, dùng chế tạo vỏ máy bay và dây tải điện."],[14,"Si","Silicon",28.085,"metalloid",1.9,"Rắn",3,14,[2,8,4],"[Ne] 3s² 3p²",14251782,"Á kim (Bán kim)","Nguyên tố phổ biến thứ hai vỏ Trái Đất (cát SiO₂) và là vật liệu bán dẫn nền tảng của mọi vi xử lí, chip máy tính."],[15,"P","Phosphorus",30.974,"nonmetal",2.19,"Rắn",3,15,[2,8,5],"[Ne] 3s² 3p³",2450411,"Phi kim","Tồn tại dạng P trắng (dễ tự bốc cháy) và P đỏ (vỏ bao diêm); thành phần cốt yếu của DNA, ATP, xương và phân lân."],[16,"S","Sulfur (Lưu huỳnh)",32.06,"nonmetal",2.58,"Rắn",3,16,[2,8,6],"[Ne] 3s² 3p⁴",2450411,"Phi kim","Phi kim màu vàng có nhiều số oxi hóa (−2, 0, +4, +6), dùng sản xuất sulfuric acid H₂SO₄ và lưu hóa cao su."],[17,"Cl","Chlorine",35.45,"halogen",3.16,"Khí",3,17,[2,8,7],"[Ne] 3s² 3p⁵",366185,"Halogen (VIIA)","Khí halogen màu vàng lục có tính oxi hóa mạnh, dùng khử trùng nước sinh hoạt, tẩy trắng và sản xuất ống nhựa PVC."],[18,"Ar","Argon",39.948,"noble",null,"Khí",3,18,[2,8,8],"[Ne] 3s² 3p⁶",561586,"Khí hiếm","Khí hiếm chiếm ~0.93% không khí, dùng bơm vào bóng đèn sợi đốt và hàn hồ quang bảo vệ kim loại khỏi bị oxi hóa."],[19,"K","Potassium (Kali)",39.098,"alkali",0.82,"Rắn",4,1,[2,8,8,1],"[Ar] 4s¹",8141549,"Kim loại kiềm","Kim loại kiềm hoạt động mạnh hơn Na, cháy cho ngọn lửa màu tím hoa cà đặc trưng, rất quan trọng với tế bào thần kinh và cây trồng."],[20,"Ca","Calcium",40.078,"alkaline",1.0,"Rắn",4,2,[2,8,8,2],"[Ar] 4s²",889992,"Kiềm thổ","Thành phần chính của xương, răng, vỏ sò và đá vôi CaCO₃; ion Ca²⁺ đóng vai trò thiết yếu trong co cơ và đông máu."],[21,"Sc","Scandium",44.956,"transition",1.36,"Rắn",4,3,[2,8,9,2],"[Ar] 3d¹ 4s²",14753096,"KL chuyển tiếp","Scandium (Sc, Z = 21) thuộc Chu kì 4, nhóm 3. Kim loại chuyển tiếp phân nhóm B có phân lớp d đang điền dở, tạo nhiều mức oxi hóa và phức chất có màu."],[22,"Ti","Titanium",47.867,"transition",1.54,"Rắn",4,4,[2,8,10,2],"[Ar] 3d² 4s²",14753096,"KL chuyển tiếp","Titanium (Ti, Z = 22) thuộc Chu kì 4, nhóm 4. Kim loại chuyển tiếp phân nhóm B có phân lớp d đang điền dở, tạo nhiều mức oxi hóa và phức chất có màu."],[23,"V","Vanadium",50.942,"transition",1.63,"Rắn",4,5,[2,8,11,2],"[Ar] 3d³ 4s²",14753096,"KL chuyển tiếp","Vanadium (V, Z = 23) thuộc Chu kì 4, nhóm 5. Kim loại chuyển tiếp phân nhóm B có phân lớp d đang điền dở, tạo nhiều mức oxi hóa và phức chất có màu."],[24,"Cr","Chromium",51.996,"transition",1.66,"Rắn",4,6,[2,8,13,1],"[Ar] 3d⁵ 4s¹",14753096,"KL chuyển tiếp","Kim loại cứng nhất trong các kim loại nguyên chất, có cấu hình bán bão hòa đặc biệt 3d⁵4s¹, dùng mạ chống gỉ và chế tạo thép không gỉ."],[25,"Mn","Manganese",54.938,"transition",1.55,"Rắn",4,7,[2,8,13,2],"[Ar] 3d⁵ 4s²",14753096,"KL chuyển tiếp","Manganese (Mn, Z = 25) thuộc Chu kì 4, nhóm 7. Kim loại chuyển tiếp phân nhóm B có phân lớp d đang điền dở, tạo nhiều mức oxi hóa và phức chất có màu."],[26,"Fe","Iron (Sắt)",55.845,"transition",1.83,"Rắn",4,8,[2,8,14,2],"[Ar] 3d⁶ 4s²",14753096,"KL chuyển tiếp","Kim loại chuyển tiếp quan trọng nhất trong công nghiệp luyện kim (gang, thép) và vận chuyển oxy trong hồng cầu (hemoglobin)."],[27,"Co","Cobalt",58.933,"transition",1.88,"Rắn",4,9,[2,8,15,2],"[Ar] 3d⁷ 4s²",14753096,"KL chuyển tiếp","Cobalt (Co, Z = 27) thuộc Chu kì 4, nhóm 9. Kim loại chuyển tiếp phân nhóm B có phân lớp d đang điền dở, tạo nhiều mức oxi hóa và phức chất có màu."],[28,"Ni","Nickel",58.693,"transition",1.91,"Rắn",4,10,[2,8,16,2],"[Ar] 3d⁸ 4s²",14753096,"KL chuyển tiếp","Nickel (Ni, Z = 28) thuộc Chu kì 4, nhóm 10. Kim loại chuyển tiếp phân nhóm B có phân lớp d đang điền dở, tạo nhiều mức oxi hóa và phức chất có màu."],[29,"Cu","Copper (Đồng)",63.546,"transition",1.9,"Rắn",4,11,[2,8,18,1],"[Ar] 3d¹⁰ 4s¹",14753096,"KL chuyển tiếp","Kim loại màu đỏ dẫn điện, dẫn nhiệt xuất sắc (chỉ sau Ag), có cấu hình bão hòa đặc biệt 3d¹⁰4s¹."],[30,"Zn","Zinc (Kẽm)",65.38,"transition",1.65,"Rắn",4,12,[2,8,18,2],"[Ar] 3d¹⁰ 4s²",14753096,"KL chuyển tiếp","Kim loại lưỡng tính nhẹ, dùng mạ tôn chống gỉ, gắn làm cực âm hy sinh bảo vệ vỏ tàu biển thép và làm vỏ pin kiềm."],[31,"Ga","Gallium",69.723,"post",1.81,"Rắn",4,13,[2,8,18,3],"[Ar] 3d¹⁰ 4s² 4p¹",6583435,"KL sau chuyển tiếp","Gallium (Ga, Z = 31) thuộc Chu kì 4, nhóm 13. Kim loại yếu phân nhóm chính (p-block), có ánh kim và nhiệt độ nóng chảy thấp hơn kim loại chuyển tiếp."],[32,"Ge","Germanium",72.63,"metalloid",2.01,"Rắn",4,14,[2,8,18,4],"[Ar] 3d¹⁰ 4s² 4p²",14251782,"Á kim (Bán kim)","Germanium (Ge, Z = 32) thuộc Chu kì 4, nhóm 14. Nguyên tố á kim mang tính chất trung gian giữa kim loại và phi kim, ứng dụng mạnh trong ngành bán dẫn."],[33,"As","Arsenic",74.922,"metalloid",2.18,"Rắn",4,15,[2,8,18,5],"[Ar] 3d¹⁰ 4s² 4p³",14251782,"Á kim (Bán kim)","Arsenic (As, Z = 33) thuộc Chu kì 4, nhóm 15. Nguyên tố á kim mang tính chất trung gian giữa kim loại và phi kim, ứng dụng mạnh trong ngành bán dẫn."],[34,"Se","Selenium",78.971,"nonmetal",2.55,"Rắn",4,16,[2,8,18,6],"[Ar] 3d¹⁰ 4s² 4p⁴",2450411,"Phi kim","Selenium (Se, Z = 34) thuộc Chu kì 4, nhóm 16. Phi kim có xu hướng nhận hoặc góp chung electron khi tạo liên kết hóa học."],[35,"Br","Bromine",79.904,"halogen",2.96,"Lỏng",4,17,[2,8,18,7],"[Ar] 3d¹⁰ 4s² 4p⁵",366185,"Halogen (VIIA)","Phi kim duy nhất tồn tại ở thể lỏng màu nâu đỏ ở điều kiện thường; nước Br₂ là thuốc thử đặc trưng nhận biết liên kết bội."],[36,"Kr","Krypton",83.798,"noble",3.0,"Khí",4,18,[2,8,18,8],"[Ar] 3d¹⁰ 4s² 4p⁶",561586,"Khí hiếm","Krypton (Kr, Z = 36) thuộc Chu kì 4, nhóm 18. Khí hiếm có lớp vỏ electron ngoài cùng bão hòa (8e hoặc 2e ở He), rất bền và trơ về mặt hóa học."],[37,"Rb","Rubidium",85.468,"alkali",0.82,"Rắn",5,1,[2,8,18,8,1],"[Kr] 5s¹",8141549,"Kim loại kiềm","Rubidium (Rb, Z = 37) thuộc Chu kì 5, nhóm 1. Kim loại kiềm nhóm IA có 1e lớp ngoài cùng, tính khử rất mạnh và phản ứng mãnh liệt với nước."],[38,"Sr","Strontium",87.62,"alkaline",0.95,"Rắn",5,2,[2,8,18,8,2],"[Kr] 5s²",889992,"Kiềm thổ","Strontium (Sr, Z = 38) thuộc Chu kì 5, nhóm 2. Kim loại kiềm thổ nhóm IIA có 2e lớp ngoài cùng, dễ nhường 2e tạo cation M²⁺."],[39,"Y","Yttrium",88.906,"transition",1.22,"Rắn",5,3,[2,8,18,9,2],"[Kr] 4d¹ 5s²",14753096,"KL chuyển tiếp","Yttrium (Y, Z = 39) thuộc Chu kì 5, nhóm 3. Kim loại chuyển tiếp phân nhóm B có phân lớp d đang điền dở, tạo nhiều mức oxi hóa và phức chất có màu."],[40,"Zr","Zirconium",91.224,"transition",1.33,"Rắn",5,4,[2,8,18,10,2],"[Kr] 4d² 5s²",14753096,"KL chuyển tiếp","Zirconium (Zr, Z = 40) thuộc Chu kì 5, nhóm 4. Kim loại chuyển tiếp phân nhóm B có phân lớp d đang điền dở, tạo nhiều mức oxi hóa và phức chất có màu."],[41,"Nb","Niobium",92.906,"transition",1.6,"Rắn",5,5,[2,8,18,12,1],"[Kr] 4d⁴ 5s¹",14753096,"KL chuyển tiếp","Niobium (Nb, Z = 41) thuộc Chu kì 5, nhóm 5. Kim loại chuyển tiếp phân nhóm B có phân lớp d đang điền dở, tạo nhiều mức oxi hóa và phức chất có màu."],[42,"Mo","Molybdenum",95.95,"transition",2.16,"Rắn",5,6,[2,8,18,13,1],"[Kr] 4d⁵ 5s¹",14753096,"KL chuyển tiếp","Molybdenum (Mo, Z = 42) thuộc Chu kì 5, nhóm 6. Kim loại chuyển tiếp phân nhóm B có phân lớp d đang điền dở, tạo nhiều mức oxi hóa và phức chất có màu."],[43,"Tc","Technetium",98.0,"transition",1.9,"Rắn",5,7,[2,8,18,13,2],"[Kr] 4d⁵ 5s²",14753096,"KL chuyển tiếp","Technetium (Tc, Z = 43) thuộc Chu kì 5, nhóm 7. Kim loại chuyển tiếp phân nhóm B có phân lớp d đang điền dở, tạo nhiều mức oxi hóa và phức chất có màu."],[44,"Ru","Ruthenium",101.07,"transition",2.2,"Rắn",5,8,[2,8,18,15,1],"[Kr] 4d⁷ 5s¹",14753096,"KL chuyển tiếp","Ruthenium (Ru, Z = 44) thuộc Chu kì 5, nhóm 8. Kim loại chuyển tiếp phân nhóm B có phân lớp d đang điền dở, tạo nhiều mức oxi hóa và phức chất có màu."],[45,"Rh","Rhodium",102.91,"transition",2.28,"Rắn",5,9,[2,8,18,16,1],"[Kr] 4d⁸ 5s¹",14753096,"KL chuyển tiếp","Rhodium (Rh, Z = 45) thuộc Chu kì 5, nhóm 9. Kim loại chuyển tiếp phân nhóm B có phân lớp d đang điền dở, tạo nhiều mức oxi hóa và phức chất có màu."],[46,"Pd","Palladium",106.42,"transition",2.2,"Rắn",5,10,[2,8,18,18],"[Kr] 4d¹⁰",14753096,"KL chuyển tiếp","Palladium (Pd, Z = 46) thuộc Chu kì 5, nhóm 10. Kim loại chuyển tiếp phân nhóm B có phân lớp d đang điền dở, tạo nhiều mức oxi hóa và phức chất có màu."],[47,"Ag","Silver (Bạc)",107.87,"transition",1.93,"Rắn",5,11,[2,8,18,18,1],"[Kr] 4d¹⁰ 5s¹",14753096,"KL chuyển tiếp","Kim loại dẫn điện và dẫn nhiệt tốt nhất bảng tuần hoàn; muối AgNO₃ dùng nhận biết ion halide và phản ứng tráng gương."],[48,"Cd","Cadmium",112.41,"transition",1.69,"Rắn",5,12,[2,8,18,18,2],"[Kr] 4d¹⁰ 5s²",14753096,"KL chuyển tiếp","Cadmium (Cd, Z = 48) thuộc Chu kì 5, nhóm 12. Kim loại chuyển tiếp phân nhóm B có phân lớp d đang điền dở, tạo nhiều mức oxi hóa và phức chất có màu."],[49,"In","Indium",114.82,"post",1.78,"Rắn",5,13,[2,8,18,18,3],"[Kr] 4d¹⁰ 5s² 5p¹",6583435,"KL sau chuyển tiếp","Indium (In, Z = 49) thuộc Chu kì 5, nhóm 13. Kim loại yếu phân nhóm chính (p-block), có ánh kim và nhiệt độ nóng chảy thấp hơn kim loại chuyển tiếp."],[50,"Sn","Tin (Thiếc)",118.71,"post",1.96,"Rắn",5,14,[2,8,18,18,4],"[Kr] 4d¹⁰ 5s² 5p²",6583435,"KL sau chuyển tiếp","Tin (Thiếc) (Sn, Z = 50) thuộc Chu kì 5, nhóm 14. Kim loại yếu phân nhóm chính (p-block), có ánh kim và nhiệt độ nóng chảy thấp hơn kim loại chuyển tiếp."],[51,"Sb","Antimony",121.76,"metalloid",2.05,"Rắn",5,15,[2,8,18,18,5],"[Kr] 4d¹⁰ 5s² 5p³",14251782,"Á kim (Bán kim)","Antimony (Sb, Z = 51) thuộc Chu kì 5, nhóm 15. Nguyên tố á kim mang tính chất trung gian giữa kim loại và phi kim, ứng dụng mạnh trong ngành bán dẫn."],[52,"Te","Tellurium",127.6,"metalloid",2.1,"Rắn",5,16,[2,8,18,18,6],"[Kr] 4d¹⁰ 5s² 5p⁴",14251782,"Á kim (Bán kim)","Tellurium (Te, Z = 52) thuộc Chu kì 5, nhóm 16. Nguyên tố á kim mang tính chất trung gian giữa kim loại và phi kim, ứng dụng mạnh trong ngành bán dẫn."],[53,"I","Iodine",126.9,"halogen",2.66,"Rắn",5,17,[2,8,18,18,7],"[Kr] 4d¹⁰ 5s² 5p⁵",366185,"Halogen (VIIA)","Tinh thể màu đen tím dễ thăng hoa thành hơi tím; dung dịch I₂ gặp hồ tinh bột tạo phức màu xanh tím đặc trưng."],[54,"Xe","Xenon",131.29,"noble",2.6,"Khí",5,18,[2,8,18,18,8],"[Kr] 4d¹⁰ 5s² 5p⁶",561586,"Khí hiếm","Xenon (Xe, Z = 54) thuộc Chu kì 5, nhóm 18. Khí hiếm có lớp vỏ electron ngoài cùng bão hòa (8e hoặc 2e ở He), rất bền và trơ về mặt hóa học."],[55,"Cs","Caesium",132.91,"alkali",0.79,"Rắn",6,1,[2,8,18,18,8,1],"[Xe] 6s¹",8141549,"Kim loại kiềm","Caesium (Cs, Z = 55) thuộc Chu kì 6, nhóm 1. Kim loại kiềm nhóm IA có 1e lớp ngoài cùng, tính khử rất mạnh và phản ứng mãnh liệt với nước."],[56,"Ba","Barium",137.33,"alkaline",0.89,"Rắn",6,2,[2,8,18,18,8,2],"[Xe] 6s²",889992,"Kiềm thổ","Barium (Ba, Z = 56) thuộc Chu kì 6, nhóm 2. Kim loại kiềm thổ nhóm IIA có 2e lớp ngoài cùng, dễ nhường 2e tạo cation M²⁺."],[57,"La","Lanthanum",138.91,"lanthanide",1.1,"Rắn",6,3,[2,8,18,18,9,2],"[Xe] 5d¹ 6s²",9647082,"Họ Lanthanide","Lanthanum (La, Z = 57) thuộc Chu kì 6, nhóm 3. Nguyên tố đất hiếm (f-block chu kì 6), dùng chế tạo nam châm siêu mạnh, laser và màn hình phát quang."],[58,"Ce","Cerium",140.12,"lanthanide",1.12,"Rắn",6,3,[2,8,18,19,9,2],"[Xe] 4f¹ 5d¹ 6s²",9647082,"Họ Lanthanide","Cerium (Ce, Z = 58) thuộc Chu kì 6, nhóm 3. Nguyên tố đất hiếm (f-block chu kì 6), dùng chế tạo nam châm siêu mạnh, laser và màn hình phát quang."],[59,"Pr","Praseodymium",140.91,"lanthanide",1.13,"Rắn",6,3,[2,8,18,21,8,2],"[Xe] 4f³ 6s²",9647082,"Họ Lanthanide","Praseodymium (Pr, Z = 59) thuộc Chu kì 6, nhóm 3. Nguyên tố đất hiếm (f-block chu kì 6), dùng chế tạo nam châm siêu mạnh, laser và màn hình phát quang."],[60,"Nd","Neodymium",144.24,"lanthanide",1.14,"Rắn",6,3,[2,8,18,22,8,2],"[Xe] 4f⁴ 6s²",9647082,"Họ Lanthanide","Neodymium (Nd, Z = 60) thuộc Chu kì 6, nhóm 3. Nguyên tố đất hiếm (f-block chu kì 6), dùng chế tạo nam châm siêu mạnh, laser và màn hình phát quang."],[61,"Pm","Promethium",145.0,"lanthanide",1.13,"Rắn",6,3,[2,8,18,23,8,2],"[Xe] 4f⁵ 6s²",9647082,"Họ Lanthanide","Promethium (Pm, Z = 61) thuộc Chu kì 6, nhóm 3. Nguyên tố đất hiếm (f-block chu kì 6), dùng chế tạo nam châm siêu mạnh, laser và màn hình phát quang."],[62,"Sm","Samarium",150.36,"lanthanide",1.17,"Rắn",6,3,[2,8,18,24,8,2],"[Xe] 4f⁶ 6s²",9647082,"Họ Lanthanide","Samarium (Sm, Z = 62) thuộc Chu kì 6, nhóm 3. Nguyên tố đất hiếm (f-block chu kì 6), dùng chế tạo nam châm siêu mạnh, laser và màn hình phát quang."],[63,"Eu","Europium",151.96,"lanthanide",1.2,"Rắn",6,3,[2,8,18,25,8,2],"[Xe] 4f⁷ 6s²",9647082,"Họ Lanthanide","Europium (Eu, Z = 63) thuộc Chu kì 6, nhóm 3. Nguyên tố đất hiếm (f-block chu kì 6), dùng chế tạo nam châm siêu mạnh, laser và màn hình phát quang."],[64,"Gd","Gadolinium",157.25,"lanthanide",1.2,"Rắn",6,3,[2,8,18,25,9,2],"[Xe] 4f⁷ 5d¹ 6s²",9647082,"Họ Lanthanide","Gadolinium (Gd, Z = 64) thuộc Chu kì 6, nhóm 3. Nguyên tố đất hiếm (f-block chu kì 6), dùng chế tạo nam châm siêu mạnh, laser và màn hình phát quang."],[65,"Tb","Terbium",158.93,"lanthanide",1.2,"Rắn",6,3,[2,8,18,27,8,2],"[Xe] 4f⁹ 6s²",9647082,"Họ Lanthanide","Terbium (Tb, Z = 65) thuộc Chu kì 6, nhóm 3. Nguyên tố đất hiếm (f-block chu kì 6), dùng chế tạo nam châm siêu mạnh, laser và màn hình phát quang."],[66,"Dy","Dysprosium",162.5,"lanthanide",1.22,"Rắn",6,3,[2,8,18,28,8,2],"[Xe] 4f¹⁰ 6s²",9647082,"Họ Lanthanide","Dysprosium (Dy, Z = 66) thuộc Chu kì 6, nhóm 3. Nguyên tố đất hiếm (f-block chu kì 6), dùng chế tạo nam châm siêu mạnh, laser và màn hình phát quang."],[67,"Ho","Holmium",164.93,"lanthanide",1.23,"Rắn",6,3,[2,8,18,29,8,2],"[Xe] 4f¹¹ 6s²",9647082,"Họ Lanthanide","Holmium (Ho, Z = 67) thuộc Chu kì 6, nhóm 3. Nguyên tố đất hiếm (f-block chu kì 6), dùng chế tạo nam châm siêu mạnh, laser và màn hình phát quang."],[68,"Er","Erbium",167.26,"lanthanide",1.24,"Rắn",6,3,[2,8,18,30,8,2],"[Xe] 4f¹² 6s²",9647082,"Họ Lanthanide","Erbium (Er, Z = 68) thuộc Chu kì 6, nhóm 3. Nguyên tố đất hiếm (f-block chu kì 6), dùng chế tạo nam châm siêu mạnh, laser và màn hình phát quang."],[69,"Tm","Thulium",168.93,"lanthanide",1.25,"Rắn",6,3,[2,8,18,31,8,2],"[Xe] 4f¹³ 6s²",9647082,"Họ Lanthanide","Thulium (Tm, Z = 69) thuộc Chu kì 6, nhóm 3. Nguyên tố đất hiếm (f-block chu kì 6), dùng chế tạo nam châm siêu mạnh, laser và màn hình phát quang."],[70,"Yb","Ytterbium",173.05,"lanthanide",1.1,"Rắn",6,3,[2,8,18,32,8,2],"[Xe] 4f¹⁴ 6s²",9647082,"Họ Lanthanide","Ytterbium (Yb, Z = 70) thuộc Chu kì 6, nhóm 3. Nguyên tố đất hiếm (f-block chu kì 6), dùng chế tạo nam châm siêu mạnh, laser và màn hình phát quang."],[71,"Lu","Lutetium",174.97,"lanthanide",1.27,"Rắn",6,3,[2,8,18,32,9,2],"[Xe] 4f¹⁴ 5d¹ 6s²",9647082,"Họ Lanthanide","Lutetium (Lu, Z = 71) thuộc Chu kì 6, nhóm 3. Nguyên tố đất hiếm (f-block chu kì 6), dùng chế tạo nam châm siêu mạnh, laser và màn hình phát quang."],[72,"Hf","Hafnium",178.49,"transition",1.3,"Rắn",6,4,[2,8,18,32,10,2],"[Xe] 4f¹⁴ 5d² 6s²",14753096,"KL chuyển tiếp","Hafnium (Hf, Z = 72) thuộc Chu kì 6, nhóm 4. Kim loại chuyển tiếp phân nhóm B có phân lớp d đang điền dở, tạo nhiều mức oxi hóa và phức chất có màu."],[73,"Ta","Tantalum",180.95,"transition",1.5,"Rắn",6,5,[2,8,18,32,11,2],"[Xe] 4f¹⁴ 5d³ 6s²",14753096,"KL chuyển tiếp","Tantalum (Ta, Z = 73) thuộc Chu kì 6, nhóm 5. Kim loại chuyển tiếp phân nhóm B có phân lớp d đang điền dở, tạo nhiều mức oxi hóa và phức chất có màu."],[74,"W","Tungsten (Vonfram)",183.84,"transition",2.36,"Rắn",6,6,[2,8,18,32,12,2],"[Xe] 4f¹⁴ 5d⁴ 6s²",14753096,"KL chuyển tiếp","Kim loại có nhiệt độ nóng chảy cao nhất bảng tuần hoàn (3422°C), dùng làm dây tóc bóng đèn và hợp kim siêu cứng."],[75,"Re","Rhenium",186.21,"transition",1.9,"Rắn",6,7,[2,8,18,32,13,2],"[Xe] 4f¹⁴ 5d⁵ 6s²",14753096,"KL chuyển tiếp","Rhenium (Re, Z = 75) thuộc Chu kì 6, nhóm 7. Kim loại chuyển tiếp phân nhóm B có phân lớp d đang điền dở, tạo nhiều mức oxi hóa và phức chất có màu."],[76,"Os","Osmium",190.23,"transition",2.2,"Rắn",6,8,[2,8,18,32,14,2],"[Xe] 4f¹⁴ 5d⁶ 6s²",14753096,"KL chuyển tiếp","Osmium (Os, Z = 76) thuộc Chu kì 6, nhóm 8. Kim loại chuyển tiếp phân nhóm B có phân lớp d đang điền dở, tạo nhiều mức oxi hóa và phức chất có màu."],[77,"Ir","Iridium",192.22,"transition",2.2,"Rắn",6,9,[2,8,18,32,15,2],"[Xe] 4f¹⁴ 5d⁷ 6s²",14753096,"KL chuyển tiếp","Iridium (Ir, Z = 77) thuộc Chu kì 6, nhóm 9. Kim loại chuyển tiếp phân nhóm B có phân lớp d đang điền dở, tạo nhiều mức oxi hóa và phức chất có màu."],[78,"Pt","Platinum (Bạch kim)",195.08,"transition",2.28,"Rắn",6,10,[2,8,18,32,17,1],"[Xe] 4f¹⁴ 5d⁹ 6s¹",14753096,"KL chuyển tiếp","Kim loại quý hiếm có hoạt tính xúc tác tuyệt vời trong bộ chuyển đổi khí thải ô tô và pin nhiên liệu hydrogen."],[79,"Au","Gold (Vàng)",196.97,"transition",2.54,"Rắn",6,11,[2,8,18,32,18,1],"[Xe] 4f¹⁴ 5d¹⁰ 6s¹",14753096,"KL chuyển tiếp","Kim loại quý siêu dẻo, cực bền với không khí và hầu hết acid (chỉ tan trong nước cường toan), ứng dụng trong trang sức và vi mạch."],[80,"Hg","Mercury (Thủy ngân)",200.59,"transition",2.0,"Lỏng",6,12,[2,8,18,32,18,2],"[Xe] 4f¹⁴ 5d¹⁰ 6s²",14753096,"KL chuyển tiếp","Kim loại duy nhất tồn tại ở thể lỏng ở nhiệt độ phòng (−38.8°C), dùng trong nhiệt kế, đèn hơi thủy ngân và chuẩn đo áp suất."],[81,"Tl","Thallium",204.38,"post",1.62,"Rắn",6,13,[2,8,18,32,18,3],"[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p¹",6583435,"KL sau chuyển tiếp","Thallium (Tl, Z = 81) thuộc Chu kì 6, nhóm 13. Kim loại yếu phân nhóm chính (p-block), có ánh kim và nhiệt độ nóng chảy thấp hơn kim loại chuyển tiếp."],[82,"Pb","Lead (Chì)",207.2,"post",2.33,"Rắn",6,14,[2,8,18,32,18,4],"[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p²",6583435,"KL sau chuyển tiếp","Kim loại nặng, mềm, cản tia X và tia phóng xạ gamma rất tốt; dùng chế tạo bản cực ắc quy chì và tấm chắn bức xạ."],[83,"Bi","Bismuth",208.98,"post",2.02,"Rắn",6,15,[2,8,18,32,18,5],"[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p³",6583435,"KL sau chuyển tiếp","Bismuth (Bi, Z = 83) thuộc Chu kì 6, nhóm 15. Kim loại yếu phân nhóm chính (p-block), có ánh kim và nhiệt độ nóng chảy thấp hơn kim loại chuyển tiếp."],[84,"Po","Polonium",209.0,"metalloid",2.0,"Rắn",6,16,[2,8,18,32,18,6],"[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁴",14251782,"Á kim (Bán kim)","Polonium (Po, Z = 84) thuộc Chu kì 6, nhóm 16. Nguyên tố á kim mang tính chất trung gian giữa kim loại và phi kim, ứng dụng mạnh trong ngành bán dẫn."],[85,"At","Astatine",210.0,"halogen",2.2,"Rắn",6,17,[2,8,18,32,18,7],"[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁵",366185,"Halogen (VIIA)","Astatine (At, Z = 85) thuộc Chu kì 6, nhóm 17. Nhóm Halogen có 7e lớp ngoài cùng, tính oxi hóa mạnh, dễ nhận 1e tạo anion X⁻."],[86,"Rn","Radon",222.0,"noble",null,"Khí",6,18,[2,8,18,32,18,8],"[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁶",561586,"Khí hiếm","Radon (Rn, Z = 86) thuộc Chu kì 6, nhóm 18. Khí hiếm có lớp vỏ electron ngoài cùng bão hòa (8e hoặc 2e ở He), rất bền và trơ về mặt hóa học."],[87,"Fr","Francium",223.0,"alkali",0.7,"Rắn",7,1,[2,8,18,32,18,8,1],"[Rn] 7s¹",8141549,"Kim loại kiềm","Francium (Fr, Z = 87) thuộc Chu kì 7, nhóm 1. Kim loại kiềm nhóm IA có 1e lớp ngoài cùng, tính khử rất mạnh và phản ứng mãnh liệt với nước."],[88,"Ra","Radium",226.0,"alkaline",0.9,"Rắn",7,2,[2,8,18,32,18,8,2],"[Rn] 7s²",889992,"Kiềm thổ","Radium (Ra, Z = 88) thuộc Chu kì 7, nhóm 2. Kim loại kiềm thổ nhóm IIA có 2e lớp ngoài cùng, dễ nhường 2e tạo cation M²⁺."],[89,"Ac","Actinium",227.0,"actinide",1.1,"Rắn",7,3,[2,8,18,32,18,9,2],"[Rn] 6d¹ 7s²",12456508,"Họ Actinide","Actinium (Ac, Z = 89) thuộc Chu kì 7, nhóm 3. Các nguyên tố phóng xạ họ Actinide (f-block chu kì 7), nhiều đồng vị ứng dụng trong năng lượng hạt nhân."],[90,"Th","Thorium",232.04,"actinide",1.3,"Rắn",7,3,[2,8,18,32,18,10,2],"[Rn] 6d² 7s²",12456508,"Họ Actinide","Thorium (Th, Z = 90) thuộc Chu kì 7, nhóm 3. Các nguyên tố phóng xạ họ Actinide (f-block chu kì 7), nhiều đồng vị ứng dụng trong năng lượng hạt nhân."],[91,"Pa","Protactinium",231.04,"actinide",1.5,"Rắn",7,3,[2,8,18,32,20,9,2],"[Rn] 5f² 6d¹ 7s²",12456508,"Họ Actinide","Protactinium (Pa, Z = 91) thuộc Chu kì 7, nhóm 3. Các nguyên tố phóng xạ họ Actinide (f-block chu kì 7), nhiều đồng vị ứng dụng trong năng lượng hạt nhân."],[92,"U","Uranium",238.03,"actinide",1.38,"Rắn",7,3,[2,8,18,32,21,9,2],"[Rn] 5f³ 6d¹ 7s²",12456508,"Họ Actinide","Nguyên tố phóng xạ tự nhiên nặng nhất phổ biến; đồng vị ²³⁵U là nhiên liệu phân hạch chính trong nhà máy điện hạt nhân."],[93,"Np","Neptunium",237.0,"actinide",1.36,"Rắn",7,3,[2,8,18,32,22,9,2],"[Rn] 5f⁴ 6d¹ 7s²",12456508,"Họ Actinide","Neptunium (Np, Z = 93) thuộc Chu kì 7, nhóm 3. Các nguyên tố phóng xạ họ Actinide (f-block chu kì 7), nhiều đồng vị ứng dụng trong năng lượng hạt nhân."],[94,"Pu","Plutonium",244.0,"actinide",1.28,"Rắn",7,3,[2,8,18,32,24,8,2],"[Rn] 5f⁶ 7s²",12456508,"Họ Actinide","Plutonium (Pu, Z = 94) thuộc Chu kì 7, nhóm 3. Các nguyên tố phóng xạ họ Actinide (f-block chu kì 7), nhiều đồng vị ứng dụng trong năng lượng hạt nhân."],[95,"Am","Americium",243.0,"actinide",1.3,"Rắn",7,3,[2,8,18,32,25,8,2],"[Rn] 5f⁷ 7s²",12456508,"Họ Actinide","Americium (Am, Z = 95) thuộc Chu kì 7, nhóm 3. Các nguyên tố phóng xạ họ Actinide (f-block chu kì 7), nhiều đồng vị ứng dụng trong năng lượng hạt nhân."],[96,"Cm","Curium",247.0,"actinide",1.3,"Rắn",7,3,[2,8,18,32,25,9,2],"[Rn] 5f⁷ 6d¹ 7s²",12456508,"Họ Actinide","Curium (Cm, Z = 96) thuộc Chu kì 7, nhóm 3. Các nguyên tố phóng xạ họ Actinide (f-block chu kì 7), nhiều đồng vị ứng dụng trong năng lượng hạt nhân."],[97,"Bk","Berkelium",247.0,"actinide",1.3,"Rắn",7,3,[2,8,18,32,27,8,2],"[Rn] 5f⁹ 7s²",12456508,"Họ Actinide","Berkelium (Bk, Z = 97) thuộc Chu kì 7, nhóm 3. Các nguyên tố phóng xạ họ Actinide (f-block chu kì 7), nhiều đồng vị ứng dụng trong năng lượng hạt nhân."],[98,"Cf","Californium",251.0,"actinide",1.3,"Rắn",7,3,[2,8,18,32,28,8,2],"[Rn] 5f¹⁰ 7s²",12456508,"Họ Actinide","Californium (Cf, Z = 98) thuộc Chu kì 7, nhóm 3. Các nguyên tố phóng xạ họ Actinide (f-block chu kì 7), nhiều đồng vị ứng dụng trong năng lượng hạt nhân."],[99,"Es","Einsteinium",252.0,"actinide",1.3,"Rắn",7,3,[2,8,18,32,29,8,2],"[Rn] 5f¹¹ 7s²",12456508,"Họ Actinide","Einsteinium (Es, Z = 99) thuộc Chu kì 7, nhóm 3. Các nguyên tố phóng xạ họ Actinide (f-block chu kì 7), nhiều đồng vị ứng dụng trong năng lượng hạt nhân."],[100,"Fm","Fermium",257.0,"actinide",1.3,"Rắn",7,3,[2,8,18,32,30,8,2],"[Rn] 5f¹² 7s²",12456508,"Họ Actinide","Fermium (Fm, Z = 100) thuộc Chu kì 7, nhóm 3. Các nguyên tố phóng xạ họ Actinide (f-block chu kì 7), nhiều đồng vị ứng dụng trong năng lượng hạt nhân."],[101,"Md","Mendelevium",258.0,"actinide",1.3,"Rắn",7,3,[2,8,18,32,31,8,2],"[Rn] 5f¹³ 7s²",12456508,"Họ Actinide","Mendelevium (Md, Z = 101) thuộc Chu kì 7, nhóm 3. Các nguyên tố phóng xạ họ Actinide (f-block chu kì 7), nhiều đồng vị ứng dụng trong năng lượng hạt nhân."],[102,"No","Nobelium",259.0,"actinide",1.3,"Rắn",7,3,[2,8,18,32,32,8,2],"[Rn] 5f¹⁴ 7s²",12456508,"Họ Actinide","Nobelium (No, Z = 102) thuộc Chu kì 7, nhóm 3. Các nguyên tố phóng xạ họ Actinide (f-block chu kì 7), nhiều đồng vị ứng dụng trong năng lượng hạt nhân."],[103,"Lr","Lawrencium",266.0,"actinide",1.3,"Rắn",7,3,[2,8,18,32,32,8,3],"[Rn] 5f¹⁴ 7s² 7p¹",12456508,"Họ Actinide","Lawrencium (Lr, Z = 103) thuộc Chu kì 7, nhóm 3. Các nguyên tố phóng xạ họ Actinide (f-block chu kì 7), nhiều đồng vị ứng dụng trong năng lượng hạt nhân."],[104,"Rf","Rutherfordium",267.0,"transition",null,"Rắn",7,4,[2,8,18,32,32,10,2],"[Rn] 5f¹⁴ 6d² 7s²",14753096,"KL chuyển tiếp","Rutherfordium (Rf, Z = 104) thuộc Chu kì 7, nhóm 4. Kim loại chuyển tiếp phân nhóm B có phân lớp d đang điền dở, tạo nhiều mức oxi hóa và phức chất có màu."],[105,"Db","Dubnium",268.0,"transition",null,"Rắn",7,5,[2,8,18,32,32,11,2],"[Rn] 5f¹⁴ 6d³ 7s²",14753096,"KL chuyển tiếp","Dubnium (Db, Z = 105) thuộc Chu kì 7, nhóm 5. Kim loại chuyển tiếp phân nhóm B có phân lớp d đang điền dở, tạo nhiều mức oxi hóa và phức chất có màu."],[106,"Sg","Seaborgium",269.0,"transition",null,"Rắn",7,6,[2,8,18,32,32,12,2],"[Rn] 5f¹⁴ 6d⁴ 7s²",14753096,"KL chuyển tiếp","Seaborgium (Sg, Z = 106) thuộc Chu kì 7, nhóm 6. Kim loại chuyển tiếp phân nhóm B có phân lớp d đang điền dở, tạo nhiều mức oxi hóa và phức chất có màu."],[107,"Bh","Bohrium",270.0,"transition",null,"Rắn",7,7,[2,8,18,32,32,13,2],"[Rn] 5f¹⁴ 6d⁵ 7s²",14753096,"KL chuyển tiếp","Bohrium (Bh, Z = 107) thuộc Chu kì 7, nhóm 7. Kim loại chuyển tiếp phân nhóm B có phân lớp d đang điền dở, tạo nhiều mức oxi hóa và phức chất có màu."],[108,"Hs","Hassium",277.0,"transition",null,"Rắn",7,8,[2,8,18,32,32,14,2],"[Rn] 5f¹⁴ 6d⁶ 7s²",14753096,"KL chuyển tiếp","Hassium (Hs, Z = 108) thuộc Chu kì 7, nhóm 8. Kim loại chuyển tiếp phân nhóm B có phân lớp d đang điền dở, tạo nhiều mức oxi hóa và phức chất có màu."],[109,"Mt","Meitnerium",278.0,"transition",null,"Rắn",7,9,[2,8,18,32,32,15,2],"[Rn] 5f¹⁴ 6d⁷ 7s²",14753096,"KL chuyển tiếp","Meitnerium (Mt, Z = 109) thuộc Chu kì 7, nhóm 9. Kim loại chuyển tiếp phân nhóm B có phân lớp d đang điền dở, tạo nhiều mức oxi hóa và phức chất có màu."],[110,"Ds","Darmstadtium",281.0,"transition",null,"Rắn",7,10,[2,8,18,32,32,16,2],"[Rn] 5f¹⁴ 6d⁸ 7s²",14753096,"KL chuyển tiếp","Darmstadtium (Ds, Z = 110) thuộc Chu kì 7, nhóm 10. Kim loại chuyển tiếp phân nhóm B có phân lớp d đang điền dở, tạo nhiều mức oxi hóa và phức chất có màu."],[111,"Rg","Roentgenium",282.0,"transition",null,"Rắn",7,11,[2,8,18,32,32,17,2],"[Rn] 5f¹⁴ 6d⁹ 7s²",14753096,"KL chuyển tiếp","Roentgenium (Rg, Z = 111) thuộc Chu kì 7, nhóm 11. Kim loại chuyển tiếp phân nhóm B có phân lớp d đang điền dở, tạo nhiều mức oxi hóa và phức chất có màu."],[112,"Cn","Copernicium",285.0,"transition",null,"Rắn",7,12,[2,8,18,32,32,18,2],"[Rn] 5f¹⁴ 6d¹⁰ 7s²",14753096,"KL chuyển tiếp","Copernicium (Cn, Z = 112) thuộc Chu kì 7, nhóm 12. Kim loại chuyển tiếp phân nhóm B có phân lớp d đang điền dở, tạo nhiều mức oxi hóa và phức chất có màu."],[113,"Nh","Nihonium",286.0,"post",null,"Rắn",7,13,[2,8,18,32,32,18,3],"[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p¹",6583435,"KL sau chuyển tiếp","Nihonium (Nh, Z = 113) thuộc Chu kì 7, nhóm 13. Kim loại yếu phân nhóm chính (p-block), có ánh kim và nhiệt độ nóng chảy thấp hơn kim loại chuyển tiếp."],[114,"Fl","Flerovium",289.0,"post",null,"Rắn",7,14,[2,8,18,32,32,18,4],"[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p²",6583435,"KL sau chuyển tiếp","Flerovium (Fl, Z = 114) thuộc Chu kì 7, nhóm 14. Kim loại yếu phân nhóm chính (p-block), có ánh kim và nhiệt độ nóng chảy thấp hơn kim loại chuyển tiếp."],[115,"Mc","Moscovium",290.0,"post",null,"Rắn",7,15,[2,8,18,32,32,18,5],"[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p³",6583435,"KL sau chuyển tiếp","Moscovium (Mc, Z = 115) thuộc Chu kì 7, nhóm 15. Kim loại yếu phân nhóm chính (p-block), có ánh kim và nhiệt độ nóng chảy thấp hơn kim loại chuyển tiếp."],[116,"Lv","Livermorium",293.0,"post",null,"Rắn",7,16,[2,8,18,32,32,18,6],"[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁴",6583435,"KL sau chuyển tiếp","Livermorium (Lv, Z = 116) thuộc Chu kì 7, nhóm 16. Kim loại yếu phân nhóm chính (p-block), có ánh kim và nhiệt độ nóng chảy thấp hơn kim loại chuyển tiếp."],[117,"Ts","Tennessine",294.0,"halogen",null,"Rắn",7,17,[2,8,18,32,32,18,7],"[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁵",366185,"Halogen (VIIA)","Tennessine (Ts, Z = 117) thuộc Chu kì 7, nhóm 17. Nhóm Halogen có 7e lớp ngoài cùng, tính oxi hóa mạnh, dễ nhận 1e tạo anion X⁻."],[118,"Og","Oganesson",294.0,"noble",null,"Khí",7,18,[2,8,18,32,32,18,8],"[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁶",561586,"Khí hiếm","Oganesson (Og, Z = 118) thuộc Chu kì 7, nhóm 18. Khí hiếm có lớp vỏ electron ngoài cùng bão hòa (8e hoặc 2e ở He), rất bền và trơ về mặt hóa học."]];
    const ATOM3D_DATA = {};
    const ATOM3D_BY_Z = [];
    ATOM3D_PACK.forEach(([Z, sym, name, mass, cat, en, state, per, grp, shells, config, col, catLbl, info]) => {
      const obj = { Z, sym, name, mass: String(mass), cat, en, state, per, grp, shells, config, col, group: `Chu kì ${per} • Nhóm ${grp} • ${catLbl}`, catLbl, info };
      ATOM3D_DATA[sym] = obj;
      ATOM3D_BY_Z[Z] = sym;
    });

    const ION_PRESETS_3D = [
      { id: 'Hp',   sym: 'H',  q: 1,  dN: 0, label: 'H⁺',   sub: 'Proton tự do' },
      { id: 'H2i',  sym: 'H',  q: 0,  dN: 1, label: '²H',   sub: 'Deuterium (D)' },
      { id: 'H3i',  sym: 'H',  q: 0,  dN: 2, label: '³H',   sub: 'Tritium (T)' },
      { id: 'C14',  sym: 'C',  q: 0,  dN: 2, label: '¹⁴C',  sub: 'Định tuổi cổ vật' },
      { id: 'N3m',  sym: 'N',  q: -3, dN: 0, label: 'N³⁻',  sub: 'Nitride (Octet)' },
      { id: 'O2m',  sym: 'O',  q: -2, dN: 0, label: 'O²⁻',  sub: 'Oxide (Octet)' },
      { id: 'Fm',   sym: 'F',  q: -1, dN: 0, label: 'F⁻',   sub: 'Fluoride (Octet)' },
      { id: 'Nap',  sym: 'Na', q: 1,  dN: 0, label: 'Na⁺',  sub: 'Cation kiềm [Ne]' },
      { id: 'Mg2p', sym: 'Mg', q: 2,  dN: 0, label: 'Mg²⁺', sub: 'Kiềm thổ [Ne]' },
      { id: 'Al3p', sym: 'Al', q: 3,  dN: 0, label: 'Al³⁺', sub: 'Nhôm [Ne]' },
      { id: 'S2m',  sym: 'S',  q: -2, dN: 0, label: 'S²⁻',  sub: 'Sulfide [Ar]' },
      { id: 'Clm',  sym: 'Cl', q: -1, dN: 0, label: 'Cl⁻',  sub: 'Chloride [Ar]' },
      { id: 'Kp',   sym: 'K',  q: 1,  dN: 0, label: 'K⁺',   sub: 'Kali [Ar]' },
      { id: 'Ca2p', sym: 'Ca', q: 2,  dN: 0, label: 'Ca²⁺', sub: 'Canxi [Ar]' },
      { id: 'Fe2p', sym: 'Fe', q: 2,  dN: 0, label: 'Fe²⁺', sub: 'Sắt(II) lục nhạt' },
      { id: 'Fe3p', sym: 'Fe', q: 3,  dN: 0, label: 'Fe³⁺', sub: 'Sắt(III) bán bão hòa' },
      { id: 'Cu2p', sym: 'Cu', q: 2,  dN: 0, label: 'Cu²⁺', sub: 'Đồng(II) xanh lam' },
      { id: 'U235', sym: 'U',  q: 0,  dN: -3,label: '²³⁵U', sub: 'Nhiên liệu hạt nhân' }
    ];

    const mol3d = {
      inited: false, scene: null, camera: null, renderer: null, group: null,
      mode: 'mol', key: 'H2O', atomKey: 'C',
      charge: 0, dNeutron: 0,
      style: 'ball', orbitLayout: '3d', catFilter: 'all',
      atomElectrons: [], drag: false, px: 0, py: 0, zoomZ: 6.8
    };

    function mol3dCalcShellsForE(baseShells, Z, charge) {
      const eTarget = Math.max(0, Math.min(118, Z - charge));
      if (charge === 0) return [...baseShells];
      if (eTarget === 0) return [];
      // Với điện tích dương (nhường e): bóc dần từ lớp ngoài cùng vào trong (chuẩn cơ chế mất e hóa trị)
      if (charge > 0) {
        const sh = [...baseShells];
        let toRemove = charge;
        for (let i = sh.length - 1; i >= 0 && toRemove > 0; i--) {
          const take = Math.min(sh[i], toRemove);
          sh[i] -= take;
          toRemove -= take;
        }
        while (sh.length > 0 && sh[sh.length - 1] === 0) sh.pop();
        return sh;
      }
      // Với điện tích âm (nhận e): điền thêm electron theo thứ tự Aufbau của nguyên tử có eTarget electron
      const refSym = ATOM3D_BY_Z[eTarget];
      return refSym && ATOM3D_DATA[refSym] ? [...ATOM3D_DATA[refSym].shells] : [...baseShells];
    }

    function mol3dAdjustCharge(dq) {
      const a = ATOM3D_DATA[mol3d.atomKey];
      if (!a) return;
      const next = Math.max(-4, Math.min(Math.min(7, a.Z), mol3d.charge + dq));
      mol3d.charge = next;
      loadAtom3D(mol3d.atomKey, true);
    }

    function mol3dAdjustNeutron(dn) {
      mol3d.dNeutron = Math.max(-6, Math.min(6, mol3d.dNeutron + dn));
      loadAtom3D(mol3d.atomKey, true);
    }

    function mol3dResetIon() {
      mol3d.charge = 0; mol3d.dNeutron = 0;
      loadAtom3D(mol3d.atomKey, true);
    }

    function loadIonPreset3D(id) {
      const p = ION_PRESETS_3D.find(x => x.id === id);
      if (!p) return;
      mol3d.charge = p.q;
      mol3d.dNeutron = p.dN;
      loadAtom3D(p.sym, true);
    }

    function mol3dMakeLabelSprite(text, bgColor = 'rgba(15,23,42,0.82)') {
      const cv = document.createElement('canvas');
      cv.width = 128; cv.height = 64;
      const ctx = cv.getContext('2d');
      ctx.fillStyle = bgColor;
      ctx.beginPath();
      ctx.roundRect ? ctx.roundRect(14, 10, 100, 44, 14) : ctx.rect(14, 10, 100, 44);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.65)'; ctx.lineWidth = 3; ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 28px "JetBrains Mono", monospace';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(text, 64, 33);
      const tex = new THREE.CanvasTexture(cv);
      const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
      const sp = new THREE.Sprite(mat);
      sp.scale.set(0.68, 0.34, 1);
      return sp;
    }

    function initMol3D() {
      if (mol3d.inited || typeof THREE === 'undefined') return;
      const wrap = document.getElementById('mol3d-wrap');
      if (!wrap) return;
      mol3d.inited = true;
      mol3d.scene = new THREE.Scene();
      mol3d.camera = new THREE.PerspectiveCamera(44, wrap.clientWidth / Math.max(1, wrap.clientHeight), 0.1, 100);
      mol3d.camera.position.set(0, 0, mol3d.zoomZ);
      mol3d.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
      mol3d.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      mol3d.renderer.setSize(wrap.clientWidth, wrap.clientHeight);
      wrap.appendChild(mol3d.renderer.domElement);

      // Hệ chiếu sáng Studio 3 điểm sáng mịn
      mol3d.scene.add(new THREE.AmbientLight(0xffffff, 0.65));
      mol3d.scene.add(new THREE.HemisphereLight(0xf0f9ff, 0x94a3b8, 0.55));
      const dl1 = new THREE.DirectionalLight(0xffffff, 0.9); dl1.position.set(6, 7, 8); mol3d.scene.add(dl1);
      const dl2 = new THREE.DirectionalLight(0xbae6fd, 0.45); dl2.position.set(-6, -4, -5); mol3d.scene.add(dl2);

      mol3d.group = new THREE.Group();
      mol3d.scene.add(mol3d.group);

      const start = (x, y) => { mol3d.drag = true; mol3d.px = x; mol3d.py = y; };
      const move = (x, y) => {
        if (!mol3d.drag) return;
        mol3d.group.rotation.y += (x - mol3d.px) * 0.01;
        mol3d.group.rotation.x += (y - mol3d.py) * 0.01;
        mol3d.px = x; mol3d.py = y;
      };
      wrap.addEventListener('mousedown', e => start(e.clientX, e.clientY));
      window.addEventListener('mousemove', e => move(e.clientX, e.clientY));
      window.addEventListener('mouseup', () => { mol3d.drag = false; });
      let mol3dPinchDist = 0;
      wrap.addEventListener('touchstart', e => {
        if (e.cancelable) e.preventDefault();
        if (e.touches.length === 2) {
          mol3d.drag = false;
          mol3dPinchDist = Math.hypot(
            e.touches[0].clientX - e.touches[1].clientX,
            e.touches[0].clientY - e.touches[1].clientY
          );
        } else if (e.touches[0]) {
          mol3dPinchDist = 0;
          start(e.touches[0].clientX, e.touches[0].clientY);
        }
      }, { passive: false });
      window.addEventListener('touchmove', e => {
        if (e.touches.length === 2 && mol3dPinchDist > 0) {
          if (e.cancelable) e.preventDefault();
          const d = Math.hypot(
            e.touches[0].clientX - e.touches[1].clientX,
            e.touches[0].clientY - e.touches[1].clientY
          );
          const delta = (mol3dPinchDist - d) * 0.025;
          mol3dPinchDist = d;
          mol3dZoom(delta);
        } else if (mol3d.drag && e.touches[0]) {
          if (e.cancelable) e.preventDefault();
          move(e.touches[0].clientX, e.touches[0].clientY);
        }
      }, { passive: false });
      const endMolTouch = e => {
        if (!e.touches || e.touches.length < 2) mol3dPinchDist = 0;
        if (!e.touches || e.touches.length === 0) mol3d.drag = false;
      };
      window.addEventListener('touchend', endMolTouch);
      window.addEventListener('touchcancel', endMolTouch);
      wrap.addEventListener('wheel', e => {
        e.preventDefault();
        mol3dZoom(e.deltaY > 0 ? 0.55 : -0.55);
      }, { passive: false });

      mol3dSetMode('mol');
    }

    function mol3dZoom(delta) {
      mol3d.zoomZ = Math.max(3.2, Math.min(16.0, mol3d.zoomZ + delta));
      if (mol3d.camera) mol3d.camera.position.z = mol3d.zoomZ;
    }

    function mol3dSnapshot() {
      if (!mol3d.renderer) return;
      mol3d.renderer.render(mol3d.scene, mol3d.camera);
      const a = document.createElement('a');
      a.href = mol3d.renderer.domElement.toDataURL('image/png');
      a.download = `VLab3D_${mol3d.mode === 'mol' ? mol3d.key : mol3d.atomKey}.png`;
      a.click();
      showToast('Đã lưu ảnh chụp mô hình 3D (.png)!', 'success');
    }

    function mol3dAskAI() {
      toggleAITutor(true);
      askAITutor('simple');
    }

    function mol3dSetStyle(st) {
      mol3d.style = st;
      ['ball', 'space', 'wire'].forEach(k => {
        const b = document.getElementById('m3d-st-' + k);
        if (!b) return;
        b.className = k === st
          ? 'm3d-st-btn px-2 py-1 rounded-lg bg-fuchsia-500/20 text-fuchsia-300 border border-fuchsia-500/50 font-bold'
          : 'm3d-st-btn px-2 py-1 rounded-lg bg-slate-800 text-slate-300 border border-slate-700 font-semibold';
      });
      if (mol3d.mode === 'mol') loadMolecule3D(mol3d.key);
    }

    function mol3dSetOrbitLayout(lay) {
      mol3d.orbitLayout = lay;
      const b3 = document.getElementById('m3d-orb-3d'), b2 = document.getElementById('m3d-orb-2d');
      if (b3) b3.className = lay === '3d' ? 'px-2 py-1 rounded-lg bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 font-bold' : 'px-2 py-1 rounded-lg bg-slate-800 text-slate-300 border border-slate-700 font-semibold';
      if (b2) b2.className = lay === '2d' ? 'px-2 py-1 rounded-lg bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 font-bold' : 'px-2 py-1 rounded-lg bg-slate-800 text-slate-300 border border-slate-700 font-semibold';
      if (mol3d.mode === 'atom') loadAtom3D(mol3d.atomKey);
    }

    function mol3dRebuildCurrent() {
      if (mol3d.mode === 'mol') loadMolecule3D(mol3d.key);
      else loadAtom3D(mol3d.atomKey, true);
    }

    function mol3dStepZ(delta) {
      const curA = ATOM3D_DATA[mol3d.atomKey];
      const nextZ = Math.max(1, Math.min(118, (curA ? curA.Z : 6) + delta));
      const sym = ATOM3D_BY_Z[nextZ];
      if (sym) loadAtom3D(sym);
    }

    function mol3dSetCat(cat) {
      mol3d.catFilter = cat;
      renderMol3DCatBar();
      renderMol3DSelector();
    }

    function renderMol3DCatBar() {
      const bar = document.getElementById('mol3d-cat-bar');
      if (!bar) return;
      const cats = mol3d.mode === 'mol'
        ? [['all', 'Tất cả (45)'], ['inorg', 'Vô cơ'], ['org', 'Hữu cơ'], ['acid', 'Acid & Ion'], ['bio', 'Sinh học / Tinh thể']]
        : [['all', 'Tất cả 118'], ['ions', '⚡ 18 Ion & Đồng vị'], ['nonmetal', 'Phi kim'], ['noble', 'Khí hiếm'], ['alkali_grp', 'Kiềm/KT'], ['halogen', 'Halogen'], ['transition', 'Chuyển tiếp'], ['fblock', 'Đất hiếm/PX']];
      bar.innerHTML = cats.map(([k, lbl]) => {
        const act = k === mol3d.catFilter;
        const cls = act
          ? (mol3d.mode === 'mol' ? 'px-2 py-1 rounded-lg bg-fuchsia-500/20 text-fuchsia-300 border border-fuchsia-500/50 font-bold' : 'px-2 py-1 rounded-lg bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 font-bold')
          : 'px-2 py-1 rounded-lg bg-slate-800 text-slate-300 border border-slate-700 font-medium';
        return `<button onclick="mol3dSetCat('${k}')" class="${cls} transition">${lbl}</button>`;
      }).join('');
    }

    function mol3dSetMode(mode) {
      mol3d.mode = mode;
      mol3d.catFilter = 'all';
      const sInp = document.getElementById('mol3d-search');
      if (sInp) sInp.value = '';

      const bMol = document.getElementById('m3d-tab-mol');
      const bAtom = document.getElementById('m3d-tab-atom');
      if (bMol) bMol.className = mode === 'mol'
        ? 'py-2 rounded-lg bg-fuchsia-500/20 border border-fuchsia-500/50 text-fuchsia-200 font-bold transition'
        : 'py-2 rounded-lg text-slate-300 hover:text-white border border-transparent font-semibold transition';
      if (bAtom) bAtom.className = mode === 'atom'
        ? 'py-2 rounded-lg bg-cyan-500/20 border border-cyan-500/50 text-cyan-200 font-bold transition'
        : 'py-2 rounded-lg text-slate-300 hover:text-white border border-transparent font-semibold transition';

      document.getElementById('mol3d-mol-tools')?.classList.toggle('hidden', mode !== 'mol');
      document.getElementById('mol3d-atom-tools')?.classList.toggle('hidden', mode !== 'atom');
      document.getElementById('mol3d-legend')?.classList.toggle('hidden', mode !== 'mol');
      document.getElementById('mol3d-atom-legend')?.classList.toggle('hidden', mode !== 'atom');
      document.getElementById('mol3d-z-stepper')?.classList.toggle('hidden', mode !== 'atom');

      renderMol3DCatBar();
      renderMol3DSelector();
      if (mode === 'mol') { mol3d.zoomZ = 6.6; if (mol3d.camera) mol3d.camera.position.z = mol3d.zoomZ; loadMolecule3D(mol3d.key); }
      else { loadAtom3D(mol3d.atomKey); }
    }

    function renderMol3DSelector() {
      const grid = document.getElementById('mol3d-selector-grid');
      if (!grid) return;
      const q = navNormalizeVN(document.getElementById('mol3d-search')?.value || '').trim();

      if (mol3d.mode === 'mol') {
        grid.className = 'grid grid-cols-2 gap-1.5 max-h-[245px] overflow-y-auto pr-1';
        const items = Object.entries(MOL3D_DATA).filter(([k, d]) => {
          const matchCat = mol3d.catFilter === 'all' || d.cat === mol3d.catFilter;
          const hay = navNormalizeVN(`${k} ${d.formula} ${d.sub} ${d.geom}`);
          return matchCat && (!q || hay.includes(q));
        });
        if (!items.length) {
          grid.innerHTML = '<div class="col-span-2 text-center py-6 text-slate-500">Không tìm thấy phân tử phù hợp.</div>';
          return;
        }
        grid.innerHTML = items.map(([k, d]) => {
          const active = k === mol3d.key;
          return `<button onclick="loadMolecule3D('${k}')" class="p-2 rounded-xl border text-left transition ${active ? 'bg-fuchsia-500/20 border-fuchsia-500/50 text-fuchsia-200 font-bold' : 'bg-slate-800/90 border-slate-700 text-slate-200 hover:border-fuchsia-500/40'}">
            <div class="flex items-center justify-between gap-1">
              <span class="font-mono text-xs">${d.label}</span>
              <span class="font-mono text-[9px] text-slate-400">M=${d.M}</span>
            </div>
            <div class="text-[10px] text-slate-400 truncate">${d.sub}</div>
          </button>`;
        }).join('');
      } else if (mol3d.catFilter === 'ions') {
        grid.className = 'grid grid-cols-3 gap-1.5 max-h-[245px] overflow-y-auto pr-1';
        const items = ION_PRESETS_3D.filter(p => {
          const hay = navNormalizeVN(`${p.label} ${p.sym} ${p.sub}`);
          return !q || hay.includes(q);
        });
        if (!items.length) {
          grid.innerHTML = '<div class="col-span-3 text-center py-6 text-slate-500">Không tìm thấy ion / đồng vị phù hợp.</div>';
          return;
        }
        grid.innerHTML = items.map(p => {
          const active = p.sym === mol3d.atomKey && p.q === mol3d.charge && p.dN === mol3d.dNeutron;
          return `<button onclick="loadIonPreset3D('${p.id}')" class="p-1.5 rounded-xl border text-center transition ${active ? 'bg-amber-500/20 border-amber-500/60 text-amber-300 font-bold' : 'bg-slate-800/90 border-slate-700 text-slate-200 hover:border-amber-500/40'}">
            <div class="font-mono text-sm font-extrabold">${p.label}</div>
            <div class="text-[9px] text-slate-400 truncate">${p.sub}</div>
          </button>`;
        }).join('');
      } else {
        grid.className = 'grid grid-cols-4 gap-1.5 max-h-[245px] overflow-y-auto pr-1';
        const items = Object.values(ATOM3D_DATA).filter(a => {
          let matchCat = true;
          if (mol3d.catFilter === 'alkali_grp') matchCat = a.cat === 'alkali' || a.cat === 'alkaline';
          else if (mol3d.catFilter === 'fblock') matchCat = a.cat === 'lanthanide' || a.cat === 'actinide';
          else if (mol3d.catFilter !== 'all') matchCat = a.cat === mol3d.catFilter;
          const hay = navNormalizeVN(`${a.Z} ${a.sym} ${a.name} ${a.catLbl}`);
          return matchCat && (!q || hay.includes(q));
        });
        if (!items.length) {
          grid.innerHTML = '<div class="col-span-4 text-center py-6 text-slate-500">Không tìm thấy nguyên tố phù hợp.</div>';
          return;
        }
        grid.innerHTML = items.map(a => {
          const active = a.sym === mol3d.atomKey;
          return `<button onclick="loadAtom3D('${a.sym}')" class="p-1.5 rounded-xl border text-center transition ${active ? 'bg-cyan-500/20 border-cyan-500/60 text-cyan-200 font-bold' : 'bg-slate-800/90 border-slate-700 text-slate-200 hover:border-cyan-500/40'}">
            <div class="text-[9px] font-mono text-slate-400 leading-none">${a.Z}</div>
            <div class="font-mono text-sm font-extrabold mt-0.5">${a.sym}</div>
            <div class="text-[9px] text-slate-400 truncate">${a.name.split(' ')[0]}</div>
          </button>`;
        }).join('');
      }
    }

    function clearMol3DGroup() {
      mol3d.atomElectrons = [];
      if (!mol3d.group) return;
      while (mol3d.group.children.length) mol3d.group.remove(mol3d.group.children[0]);
      mol3d.group.rotation.set(0.22, 0.32, 0);
    }

    function loadMolecule3D(key) {
      mol3d.key = key;
      const d = MOL3D_DATA[key];
      if (!d) return;
      document.getElementById('mol3d-hud-formula').textContent = d.formula;
      document.getElementById('mol3d-hud-geom').textContent = d.geom;
      document.getElementById('mol3d-info-card').innerHTML = `
        <div class="grid grid-cols-2 gap-1.5 font-mono text-[10px] mb-1.5">
          <div class="p-1.5 rounded-lg bg-navy-900 border border-slate-800">Khối lượng M: <strong class="text-cyan-400">${d.M}</strong></div>
          <div class="p-1.5 rounded-lg bg-navy-900 border border-slate-800">Lai hóa: <strong class="text-violet-400">${d.hyb}</strong></div>
          <div class="p-1.5 rounded-lg bg-navy-900 border border-slate-800 col-span-2">Tính phân cực: <strong class="text-emerald-400">${d.polar}</strong></div>
        </div>
        <p>${d.info}</p>
      `;
      renderMol3DSelector();

      if (!mol3d.inited) return;
      clearMol3DGroup();
      const colors = { H: 0xf1f5f9, C: 0x475569, O: 0xef4444, N: 0x2563eb, S: 0xeab308, Cl: 0x10b981, P: 0xf97316, F: 0x84cc16, Na: 0x8b5cf6, B: 0xf472b6, Xe: 0x06b6d4, K: 0xa855f7, Ca: 0x3b82f6 };
      const baseR  = { H: 0.28,     C: 0.42,     O: 0.40,     N: 0.40,     S: 0.50,     Cl: 0.48,     P: 0.48,     F: 0.36,     Na: 0.48,     B: 0.40,     Xe: 0.54,     K: 0.52,     Ca: 0.50 };
      const rScale = mol3d.style === 'space' ? 2.15 : mol3d.style === 'wire' ? 0.42 : 1.0;
      const showLabels = !!document.getElementById('mol3d-labels')?.checked;
      const showLP = !!document.getElementById('mol3d-lp')?.checked;

      d.atoms.forEach(([el, x, y, z]) => {
        const rad = (baseR[el] || 0.36) * rScale;
        const mesh = new THREE.Mesh(
          new THREE.SphereGeometry(rad, 28, 28),
          new THREE.MeshPhongMaterial({ color: colors[el] || 0x22d3ee, shininess: 95, specular: 0x334155 })
        );
        mesh.position.set(x, y, z);
        mol3d.group.add(mesh);

        if (showLabels && mol3d.style !== 'space') {
          const sp = mol3dMakeLabelSprite(el);
          sp.position.set(x, y + rad + 0.22, z);
          mol3d.group.add(sp);
        }
      });

      if (mol3d.style !== 'space') {
        const bRad = mol3d.style === 'wire' ? 0.055 : 0.075;
        d.bonds.forEach(([i, j, order = 1]) => {
          const p1 = new THREE.Vector3(...d.atoms[i].slice(1));
          const p2 = new THREE.Vector3(...d.atoms[j].slice(1));
          const dir = new THREE.Vector3().subVectors(p2, p1);
          const len = dir.length();
          const norm = dir.clone().normalize();
          const perp = new THREE.Vector3(0, 0, 1);
          if (Math.abs(norm.z) > 0.9) perp.set(0, 1, 0);
          perp.cross(norm).normalize();

          const offsets = order === 1 ? [0] : order === 2 ? [-0.09, 0.09] : [-0.13, 0, 0.13];
          offsets.forEach(off => {
            const cyl = new THREE.Mesh(
              new THREE.CylinderGeometry(order > 1 ? bRad * 0.78 : bRad, order > 1 ? bRad * 0.78 : bRad, len, 14),
              new THREE.MeshPhongMaterial({ color: 0x64748b, shininess: 40 })
            );
            cyl.position.copy(p1).add(p2).multiplyScalar(0.5).addScaledVector(perp, off);
            cyl.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), norm);
            mol3d.group.add(cyl);
          });
        });
      }

      // Vẽ đám mây cặp electron chưa liên kết (Lone pairs) trực quan theo VSEPR
      if (showLP && mol3d.style === 'ball' && d.lps) {
        d.lps.forEach(([ox, oy, oz, dx, dy, dz]) => {
          const dir = new THREE.Vector3(dx, dy, dz).normalize();
          const lobe = new THREE.Mesh(
            new THREE.SphereGeometry(0.42, 20, 20),
            new THREE.MeshPhongMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.30, shininess: 60 })
          );
          lobe.scale.set(0.68, 1.28, 0.68);
          lobe.position.set(ox, oy, oz).addScaledVector(dir, 0.72);
          lobe.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
          mol3d.group.add(lobe);

          // 2 chấm electron bên trong đám mây cặp tự do
          const perp = new THREE.Vector3(1, 0, 0);
          if (Math.abs(dir.x) > 0.9) perp.set(0, 0, 1);
          perp.cross(dir).normalize();
          [-0.14, 0.14].forEach(s => {
            const eDot = new THREE.Mesh(
              new THREE.SphereGeometry(0.08, 12, 12),
              new THREE.MeshPhongMaterial({ color: 0xd97706, emissive: 0xf59e0b, emissiveIntensity: 0.35 })
            );
            eDot.position.set(ox, oy, oz).addScaledVector(dir, 0.85).addScaledVector(perp, s);
            mol3d.group.add(eDot);
          });
        });
      }
      updateAITutorContextUI();
    }

    function loadAtom3D(sym, keepIon = false) {
      if (!keepIon && sym !== mol3d.atomKey) { mol3d.charge = 0; mol3d.dNeutron = 0; }
      mol3d.atomKey = sym;
      const a = ATOM3D_DATA[sym];
      if (!a) return;

      const q = mol3d.charge;
      const eTotal = Math.max(0, a.Z - q);
      const baseN = Math.max(0, Math.round(parseFloat(a.mass)) - a.Z);
      const nCount = Math.max(0, baseN + mol3d.dNeutron);
      const massA = a.Z + nCount;
      const shells = mol3dCalcShellsForE(a.shells, a.Z, q);

      const qSup = q === 0 ? '' : (Math.abs(q) === 1 ? (q > 0 ? '⁺' : '⁻') : (String(Math.abs(q)).replace(/[0-9]/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]) + (q > 0 ? '⁺' : '⁻')));
      const aSup = mol3d.dNeutron !== 0 ? String(massA).replace(/[0-9]/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]) : '';
      const ionLabel = `${aSup}${sym}${qSup}`;
      const stateTag = q > 0 ? `Cation (+${q})` : q < 0 ? `Anion (${q})` : (mol3d.dNeutron !== 0 ? `Đồng vị A=${massA}` : a.state);

      document.getElementById('mol3d-hud-formula').textContent = `${ionLabel} (Z = ${a.Z}) • ${a.name}`;
      document.getElementById('mol3d-hud-geom').textContent = q === 0 ? `${a.group} • ${a.config}` : `Ion ${ionLabel} • ${a.Z}p, ${nCount}n, ${eTotal}e`;
      const zCur = document.getElementById('mol3d-z-cur');
      if (zCur) zCur.textContent = `Z = ${a.Z} (${ionLabel})`;

      const shellNames = ['K', 'L', 'M', 'N', 'O', 'P', 'Q'];
      const shellBadges = shells.length ? shells.map((n, i) => `${shellNames[i]}:${n}`).join(' • ') : 'Không còn electron (Hạt nhân trần)';
      const outerE = shells.length ? shells[shells.length - 1] : 0;
      document.getElementById('mol3d-info-card').innerHTML = `
        <div class="grid grid-cols-2 gap-1.5 font-mono text-[10px] mb-1.5">
          <div class="p-1.5 rounded-lg bg-navy-900 border border-slate-800">Hạt: <strong class="text-emerald-400">${a.Z}p • ${nCount}n • ${eTotal}e</strong></div>
          <div class="p-1.5 rounded-lg bg-navy-900 border border-slate-800">Độ âm điện χ: <strong class="text-rose-400">${a.en !== null ? a.en.toFixed(2) : '--'}</strong></div>
          <div class="p-1.5 rounded-lg bg-navy-900 border border-slate-800">Số khối / TT: <strong class="text-amber-400">A=${massA} • ${stateTag}</strong></div>
          <div class="p-1.5 rounded-lg bg-navy-900 border border-slate-800">e⁻ ngoài cùng: <strong class="text-cyan-400">${outerE}e${(outerE === 8 || (shells.length === 1 && outerE === 2)) ? ' (Bền Octet)' : ''}</strong></div>
          <div class="p-1.5 rounded-lg bg-navy-900 border border-slate-800 col-span-2">Lớp vỏ (${shells.length} lớp): <strong class="text-violet-400">${shellBadges}</strong></div>
        </div>
        <p>${a.info}</p>
      `;
      renderMol3DSelector();

      if (!mol3d.inited) return;
      clearMol3DGroup();

      // Tự căn khoảng cách camera vừa khít số lớp vỏ (0 lớp → 7 lớp)
      const nShells = shells.length;
      mol3d.zoomZ = Math.max(4.8, 3.8 + nShells * 1.45);
      if (mol3d.camera) mol3d.camera.position.z = mol3d.zoomZ;

      // Hạt nhân 3D gồm cụm Proton đỏ + Neutron xám (phản ánh số p & n thực khi đổi đồng vị)
      const nucGroup = new THREE.Group();
      const visTotal = Math.min(26, Math.max(1, a.Z + nCount));
      const visP = Math.max(1, Math.round(visTotal * (a.Z / Math.max(1, a.Z + nCount))));
      if (visTotal === 1) {
        nucGroup.add(new THREE.Mesh(
          new THREE.SphereGeometry(0.32, 24, 24),
          new THREE.MeshPhongMaterial({ color: 0xe11d48, shininess: 90 })
        ));
      } else {
        const golden = Math.PI * (3 - Math.sqrt(5));
        for (let k = 0; k < visTotal; k++) {
          const y = 1 - (k / (visTotal - 1)) * 2;
          const rad = Math.sqrt(Math.max(0, 1 - y * y));
          const theta = golden * k;
          const rr = 0.24 * Math.pow(visTotal / 12, 0.28);
          const isP = ((k * visP) % visTotal) < visP;
          const m = new THREE.Mesh(
            new THREE.SphereGeometry(0.16, 14, 14),
            new THREE.MeshPhongMaterial({ color: isP ? 0xe11d48 : 0x64748b, shininess: 80 })
          );
          m.position.set(Math.cos(theta) * rad * rr, y * rr, Math.sin(theta) * rad * rr);
          nucGroup.add(m);
        }
      }
      mol3d.group.add(nucGroup);

      if (document.getElementById('mol3d-labels')?.checked) {
        const sp = mol3dMakeLabelSprite(ionLabel, q > 0 ? 'rgba(225,29,72,0.88)' : q < 0 ? 'rgba(2,132,199,0.88)' : 'rgba(15,23,42,0.85)');
        sp.position.set(0, 0.64, 0);
        sp.scale.set(0.68, 0.34, 1);
        mol3d.group.add(sp);
      }

      const showRings = !!document.getElementById('mol3d-rings')?.checked;
      const is2D = mol3d.orbitLayout === '2d';
      if (is2D) mol3d.group.rotation.set(0, 0, 0);

      shells.forEach((count, sIdx) => {
        const radius = 0.92 + sIdx * 0.50;
        const tiltX = is2D ? 0 : sIdx * 0.38;
        const tiltY = is2D ? 0 : sIdx * 0.30;

        if (showRings) {
          const ring = new THREE.Mesh(
            new THREE.TorusGeometry(radius, 0.015, 10, 72),
            new THREE.MeshBasicMaterial({ color: sIdx === nShells - 1 ? 0x0284c7 : 0x64748b, transparent: true, opacity: sIdx === nShells - 1 ? 0.52 : 0.28 })
          );
          ring.rotation.set(tiltX, tiltY, 0);
          mol3d.group.add(ring);
        }

        const pivot = new THREE.Group();
        pivot.rotation.set(tiltX, tiltY, 0);
        mol3d.group.add(pivot);

        const isOuter = sIdx === nShells - 1;
        for (let i = 0; i < count; i++) {
          const angle = (i / count) * Math.PI * 2;
          const eMesh = new THREE.Mesh(
            new THREE.SphereGeometry(isOuter ? 0.115 : 0.088, 12, 12),
            new THREE.MeshPhongMaterial({ color: isOuter ? 0x06b6d4 : 0xf59e0b, emissive: isOuter ? 0x0284c7 : 0xd97706, emissiveIntensity: 0.25, shininess: 90 })
          );
          eMesh.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 0);
          pivot.add(eMesh);
        }
        mol3d.atomElectrons.push({ pivot, speed: (1.55 - sIdx * 0.16) * (sIdx % 2 === 0 ? 1 : -1) });
      });
      updateAITutorContextUI();
    }

    function mol3dResetCam() {
      if (mol3d.group) mol3d.group.rotation.set(mol3d.mode === 'atom' && mol3d.orbitLayout === '2d' ? 0 : 0.22, mol3d.mode === 'atom' && mol3d.orbitLayout === '2d' ? 0 : 0.32, 0);
      if (mol3d.camera) mol3d.camera.position.z = mol3d.mode === 'mol' ? 6.6 : Math.max(5.5, 3.8 + (ATOM3D_DATA[mol3d.atomKey]?.shells.length || 2) * 1.45);
    }
    function resizeMol3D() {
      const wrap = document.getElementById('mol3d-wrap');
      if (!wrap || !mol3d.renderer || !mol3d.camera) return;
      mol3d.camera.aspect = wrap.clientWidth / Math.max(1, wrap.clientHeight);
      mol3d.camera.updateProjectionMatrix();
      mol3d.renderer.setSize(wrap.clientWidth, wrap.clientHeight);
    }
    function stepMol3D(dt) {
      if (!mol3d.inited) return;
      if (!mol3d.drag && document.getElementById('mol3d-spin')?.checked) {
        if (!(mol3d.mode === 'atom' && mol3d.orbitLayout === '2d')) mol3d.group.rotation.y += dt * 0.42;
      }
      if (mol3d.mode === 'atom') {
        mol3d.atomElectrons.forEach(s => { s.pivot.rotation.z += dt * s.speed; });
      }
      mol3d.renderer.render(mol3d.scene, mol3d.camera);
    }

