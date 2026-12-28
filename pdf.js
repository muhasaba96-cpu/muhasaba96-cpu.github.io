// تصدير PDF بمقاس A4 ثابت، مستقل عن مقاس شاشة الموبايل
async function exportPDF() {
    await Promise.all([500, 700, 900].map(w => document.fonts.load(`${w} 24px Tajawal`, 'محاسبة 123')));
    const W = 1240, H = 1754, M = 48, NAME = 500, DAY = (W - 2 * M - NAME) / 7;
    const pdf = new jspdf.jsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait' });
    const logo = new Image();
    logo.src = document.querySelector('link[rel="icon"]').getAttribute('href').replace('192', '512');
    await logo.decode().catch(() => {});
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    const g = cv.getContext('2d');
    let y = 0;
    const box = (x, w, h, fill) => {
        g.fillStyle = fill; g.fillRect(x, y, w, h);
        g.strokeStyle = '#1b4332'; g.lineWidth = 2; g.strokeRect(x, y, w, h);
    };
    const font = (size, weight) => g.font = `${weight} ${size}px Tajawal, sans-serif`;
    const wrap = (text, max, size, weight) => {
        font(size, weight);
        const lines = []; let line = '';
        text.trim().split(/\s+/).filter(Boolean).forEach(word => {
            const next = line ? line + ' ' + word : word;
            if (line && g.measureText(next).width > max) { lines.push(line); line = word; }
            else line = next;
        });
        if (line) lines.push(line);
        return lines;
    };
    const text = (str, x, cy, size, weight, color, align = 'right') => {
        font(size, weight); g.fillStyle = color; g.textAlign = align; g.fillText(str, x, cy);
    };
    const bar = (str, h, fill, color, size) => {
        box(M, W - 2 * M, h, fill);
        text(str, W - M - 18, y + h / 2, size, 900, color);
        y += h;
    };
    const mark = (state, x, w, h, bg) => {
        box(x, w, h, state === 'done' ? '#b7e4c7' : state === 'fail' ? '#f8d7da' : bg);
        if (!state) return;
        const cx = x + w / 2, cy = y + h / 2;
        g.strokeStyle = state === 'done' ? '#0f5132' : '#842029'; g.lineWidth = 5; g.beginPath();
        if (state === 'done') { g.moveTo(cx - 13, cy); g.lineTo(cx - 3, cy + 10); g.lineTo(cx + 14, cy - 11); }
        else { g.moveTo(cx - 10, cy - 10); g.lineTo(cx + 10, cy + 10); g.moveTo(cx + 10, cy - 10); g.lineTo(cx - 10, cy + 10); }
        g.stroke();
    };
    const state = td => td.classList.contains('done') ? 'done' : td.classList.contains('fail') ? 'fail' : '';
    const tableHead = title => {
        bar(title, 56, '#d8f3dc', '#1b4332', 27);
        box(W - M - NAME, NAME, 48, '#1b4332');
        text('البنود / العبادات', W - M - NAME / 2, y + 24, 23, 900, '#fff', 'center');
        ['السبت', 'الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'].forEach((d, i) => {
            const x = W - M - NAME - (i + 1) * DAY;
            box(x, DAY, 48, '#1b4332');
            text(d, x + DAY / 2, y + 24, 20, 900, '#fff', 'center');
        });
        y += 48;
    };

    const banner = () => {
        g.fillStyle = '#1b4332'; g.fillRect(M, y, W - 2 * M, 150);
        if (logo.complete && logo.naturalWidth) g.drawImage(logo, W - M - 140, y + 10, 130, 130);
        text('تقرير المحاسبة الأسبوعي', (W - 140) / 2, y + 52, 46, 900, '#fff', 'center');
        text('للعبادات والطاعات', (W - 140) / 2, y + 107, 32, 700, '#d8f3dc', 'center');
        y += 170;
        const week = document.getElementById('weekNumber').value.trim();
        text('الاسم: ........................................', W - M - 10, y + 24, 27, 700, '#1b4332');
        text('رقم الأسبوع: ' + (week || '............'), M + 330, y + 24, 27, 700, '#1b4332');
        y += 70;
    };

    // ١) تجهيز الصفوف وتوزيعها على الصفحات
    const TOP = 56, BOTTOM = H - 90, HEAD = 104, pages = [];
    let page, used;
    const newPage = first => {
        page = { first, blocks: [] }; pages.push(page);
        used = first ? 240 : 0;
    };
    const add = block => { page.blocks.push(block); used += block.h; };
    const room = h => TOP + used + h <= BOTTOM;

    document.querySelectorAll('.pdf-page-wrapper').forEach((group, gi) => {
        newPage(gi === 0);
        // المجموعة الطويلة تاخد خط أصغر شوية عشان تفضل في صفحة واحدة
        const long = group.querySelectorAll('tbody tr').length > 20 && gi > 0;
        const size = long ? 22 : 24, line = long ? 26 : 30, small = long ? 18 : 20, smallLine = long ? 22 : 26;
        group.querySelectorAll('table').forEach(table => {
            const title = table.querySelector('.section-header').textContent.trim();
            const head = () => add({ h: HEAD, draw: () => tableHead(title) });
            const gap = page.blocks.length ? 28 : 0;
            if (!room(gap + HEAD + 120)) newPage(false); else if (gap) add({ h: gap, draw: h => { y += h; } });
            head();
            let n = 0;
            table.querySelectorAll('tbody tr').forEach(tr => {
                const first = tr.cells[0];
                if (first.classList.contains('sub-section-divider')) {
                    if (!room(44 + 90)) { newPage(false); head(); }
                    const label = first.textContent.trim();
                    add({ h: 44, draw: h => bar(label, h, '#eef7f1', '#2d6a4f', 24) });
                    return;
                }
                const sub = first.querySelector('.sub-text');
                const main = first.querySelector('strong') || first;
                const a = wrap(main.textContent, NAME - 36, size, 700);
                const b = sub ? wrap(sub.textContent, NAME - 36, small, 500) : [];
                const min = Math.max(long ? 40 : 44, a.length * line + b.length * smallLine + (long ? 4 : 8));
                if (!room(min)) { newPage(false); head(); }
                const cells = [...tr.cells].slice(1), stripe = n++ % 2 ? '#f6faf7' : '#fff';
                add({ h: min, stretch: true, draw: h => {
                    box(W - M - NAME, NAME, h, stripe);
                    let ly = y + (h - a.length * line - b.length * smallLine) / 2;
                    a.forEach(l => { text(l, W - M - 18, ly + line / 2, size, 700, '#111827'); ly += line; });
                    b.forEach(l => { text(l, W - M - 18, ly + smallLine / 2, small, 500, '#4b5563'); ly += smallLine; });
                    if (cells.length === 1) mark(state(cells[0]), M, DAY * 7, h, stripe);
                    else cells.forEach((td, i) => mark(state(td), W - M - NAME - (i + 1) * DAY, DAY, h, stripe));
                    y += h;
                } });
            });
        });
    });

    // ٢) الرسم: توسيع الصفوف لملء الصفحة وتوسيط الباقي
    pages.forEach((pg, i) => {
        g.fillStyle = '#fff'; g.fillRect(0, 0, W, H);
        g.direction = 'rtl'; g.textBaseline = 'middle';
        g.strokeStyle = '#1b4332'; g.lineWidth = 4; g.strokeRect(18, 18, W - 36, H - 36);
        g.lineWidth = 1; g.strokeRect(28, 28, W - 56, H - 56);
        const total = pg.blocks.reduce((s, b) => s + b.h, pg.first ? 240 : 0);
        const rows = pg.blocks.filter(b => b.stretch).length;
        const extra = BOTTOM - TOP - total;
        const per = rows ? Math.min(28, extra / rows) : 0;
        y = TOP + (pg.first ? 0 : (extra - per * rows) / 2);
        if (pg.first) banner();
        pg.blocks.forEach(b => b.draw(b.stretch ? b.h + per : b.h));
        text(`صفحة ${i + 1} من ${pages.length}`, W / 2, H - 56, 21, 700, '#2d6a4f', 'center');
        if (i) pdf.addPage();
        pdf.addImage(cv.toDataURL('image/jpeg', 0.93), 'JPEG', 0, 0, 210, 297);
    });
    pdf.save('تقرير_محاسبة_العبادات.pdf');
}
