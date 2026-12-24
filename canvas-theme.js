    // =========================================================================
    // ĐỒNG BỘ MÀU CANVAS MINH HỌA SÁNG (BẦU TRỜI, MÂY, BÃI CỎ & GIẤY ĐỒ THỊ)
    // Giữ nguyên 100% thuật toán vật lý & hóa học gốc bên trong
    // =========================================================================
    (function () {
      const DARK_OPTICS_IDS = new Set(['cv-yg', 'cv-yg-bench', 'cv-mc-opt', 'cv-mc-fringe', 'cv-pe']);
      const NATIVE_LIGHT_IDS = new Set(['cv-pd', 'cv-pd-graph', 'cv-ohm', 'cv-ohm-graph', 'cv-gas', 'cv-gas-pv', 'cv-far', 'cv-far-graph', 'cv-dec', 'cv-dec-graph', 'cv-res', 'cv-res-xt', 'cv-res-aw', 'cv-pe-iu', 'cv-pe-kf', 'cv-mc-graph', 'cv-lor', 'cv-lor-spec', 'cv-ct', 'cv-ct-graph', 'cv-ck', 'cv-ck-graph', 'cv-ce', 'cv-ce-graph', 'cv-chem-demo', 'cv-ch']);
      const SKY_STAGE_IDS = new Set(['cv-ff', 'cv-pj']);

      const LIGHT_COLOR_MAP = {
        '#e2e8f0': '#0F172A',
        '#cbd5e1': '#475569',
        '#94a3b8': '#475569',
        '#64748b': '#64748B',
        '#475569': '#64748B',
        '#334155': '#64748B',
        '#22d3ee': '#0284C7',
        '#38bdf8': '#2563EB',
        '#06b6d4': '#0284C7',
        '#2dd4bf': '#0D9488',
        '#10b981': '#059669',
        '#facc15': '#D97706',
        '#fde047': '#CA8A04',
        '#fde68a': '#EA580C',
        '#f59e0b': '#D97706',
        '#fb7185': '#E11D48',
        '#ef4444': '#DC2626',
        '#a78bfa': '#7C3AED',
        '#0f172a': '#E6F0FA',
        '#1e293b': '#CBD7E6',
        'rgba(51,65,85,0.4)': 'rgba(148,163,184,0.32)',
        'rgba(51,65,85,0.35)': 'rgba(148,163,184,0.30)',
        'rgba(148,163,184,0.45)': 'rgba(100,116,139,0.50)',
        'rgba(148,163,184,0.18)': 'rgba(100,116,139,0.35)',
        'rgba(148,163,184,0.22)': 'rgba(100,116,139,0.35)',
        'rgba(226,232,240,0.2)': 'rgba(148,163,184,0.22)',
        'rgba(56,189,248,0.35)': 'rgba(37,99,235,0.38)',
        'rgba(56,189,248,0.5)': 'rgba(37,99,235,0.52)',
        'rgba(34,211,238,0.45)': 'rgba(37,99,235,0.45)'
      };

      const proto = CanvasRenderingContext2D.prototype;
      const fillDesc = Object.getOwnPropertyDescriptor(proto, 'fillStyle');
      const strokeDesc = Object.getOwnPropertyDescriptor(proto, 'strokeStyle');
      const origFillRect = proto.fillRect;

      function isDarkMode() {
        return document.documentElement.classList.contains('vlab-dark');
      }
      function isDarkOptics(ctx) {
        return ctx.canvas && DARK_OPTICS_IDS.has(ctx.canvas.id);
      }
      function isNativeLight(ctx) {
        return ctx.canvas && NATIVE_LIGHT_IDS.has(ctx.canvas.id);
      }

      function drawCloud(ctx, cx, cy, scale) {
        ctx.beginPath();
        ctx.arc(cx, cy, 20 * scale, 0, Math.PI * 2);
        ctx.arc(cx + 18 * scale, cy - 5 * scale, 22 * scale, 0, Math.PI * 2);
        ctx.arc(cx + 38 * scale, cy + 2 * scale, 16 * scale, 0, Math.PI * 2);
        ctx.arc(cx - 16 * scale, cy + 4 * scale, 14 * scale, 0, Math.PI * 2);
        ctx.fill();
      }

      if (fillDesc && fillDesc.set) {
        Object.defineProperty(proto, 'fillStyle', {
          get() { return fillDesc.get.call(this); },
          set(val) {
            this.__rawFill = val;
            if (isNativeLight(this) || isDarkMode()) { fillDesc.set.call(this, val); return; }
            if (typeof val === 'string') {
              const low = val.trim().toLowerCase();
              if (isDarkOptics(this)) {
                fillDesc.set.call(this, low === '#060a14' ? '#162235' : val);
                return;
              }
              if (low === '#060a14') {
                fillDesc.set.call(this, '#0F172A');
                return;
              }
              if (this.canvas && this.canvas.id === 'cv-ff' && low === '#0f172a') {
                // Dải cỏ xanh tươi ở đáy tháp rơi tự do
                fillDesc.set.call(this, '#6CC05C');
                return;
              }
              if (LIGHT_COLOR_MAP[low]) {
                fillDesc.set.call(this, LIGHT_COLOR_MAP[low]);
                return;
              }
            }
            fillDesc.set.call(this, val);
          }
        });
      }

      if (strokeDesc && strokeDesc.set) {
        Object.defineProperty(proto, 'strokeStyle', {
          get() { return strokeDesc.get.call(this); },
          set(val) {
            if (typeof val === 'string' && !isDarkOptics(this) && !isNativeLight(this) && !isDarkMode()) {
              const low = val.trim().toLowerCase();
              if (LIGHT_COLOR_MAP[low]) {
                strokeDesc.set.call(this, LIGHT_COLOR_MAP[low]);
                return;
              }
            }
            strokeDesc.set.call(this, val);
          }
        });
      }

      proto.fillRect = function (x, y, w, h) {
        const raw = typeof this.__rawFill === 'string' ? this.__rawFill.trim().toLowerCase() : '';
        const cv = this.canvas;
        const rect = cv && cv.parentElement ? cv.parentElement.getBoundingClientRect() : null;
        const cw = rect ? rect.width : (cv ? cv.width : 0);
        const ch = rect ? rect.height : (cv ? cv.height : 0);
        const isFullBg = x === 0 && y === 0 && w >= cw - 4 && h >= ch - 4 && (raw === '#060a14' || (cv && cv.id === 'cv-ai' && raw === '#0f172a'));

        if (isFullBg && !isDarkOptics(this) && !isNativeLight(this) && !isDarkMode()) {
          const prevFill = fillDesc.get.call(this);
          const prevStroke = strokeDesc.get.call(this);
          const prevLW = this.lineWidth;

          if (cv && SKY_STAGE_IDS.has(cv.id)) {
            const sky = this.createLinearGradient(0, 0, 0, h);
            sky.addColorStop(0, '#CBE9FA');
            sky.addColorStop(0.68, '#EAF6FD');
            sky.addColorStop(0.92, '#FAF9EA');
            sky.addColorStop(1, '#F2F7EB');
            fillDesc.set.call(this, sky);
            origFillRect.call(this, x, y, w, h);

            fillDesc.set.call(this, 'rgba(255, 255, 255, 0.72)');
            drawCloud(this, w * 0.24, h * 0.18, 0.95);
            drawCloud(this, w * 0.78, h * 0.24, 0.85);
            drawCloud(this, w * 0.56, h * 0.13, 0.65);

            if (cv.id === 'cv-pj' || cv.id === 'cv-ch') {
              const grass = this.createLinearGradient(0, h - 28, 0, h);
              grass.addColorStop(0, '#85CC68');
              grass.addColorStop(1, '#5CAE4E');
              fillDesc.set.call(this, grass);
              origFillRect.call(this, 0, h - 28, w, 28);
            }
          } else {
            fillDesc.set.call(this, '#FAFDFE');
            origFillRect.call(this, x, y, w, h);

            strokeDesc.set.call(this, '#E7EFF8');
            this.lineWidth = 1;
            this.beginPath();
            for (let gx = 24; gx < w; gx += 24) { this.moveTo(gx + 0.5, 0); this.lineTo(gx + 0.5, h); }
            for (let gy = 24; gy < h; gy += 24) { this.moveTo(0, gy + 0.5); this.lineTo(w, gy + 0.5); }
            this.stroke();
          }

          fillDesc.set.call(this, prevFill);
          strokeDesc.set.call(this, prevStroke);
          this.lineWidth = prevLW;
          return;
        }
        return origFillRect.call(this, x, y, w, h);
      };
    })();
  
