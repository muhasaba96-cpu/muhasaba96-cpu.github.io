// رسم صفحات الـ PDF مباشرة على canvas (من غير تصوير الشاشة) ثم تجميعها في ملف
async function drawPage(page) {
    const scale = 2;
    const base = page.getBoundingClientRect();
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(base.width * scale);
    canvas.height = Math.round(base.height * scale);
    const ctx = canvas.getContext('2d');
    ctx.scale(scale, scale);
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, base.width, base.height);
    const clear = c => c === 'transparent' || c === 'rgba(0, 0, 0, 0)';
    const rect = el => { const r = el.getBoundingClientRect(); return { x: r.left - base.left, y: r.top - base.top, w: r.width, h: r.height }; };

    for (const el of page.querySelectorAll('*')) {
        const s = getComputedStyle(el), r = rect(el);
        if (!r.w || !r.h) continue;
        if (el.tagName === 'IMG') {
            await el.decode().catch(() => {});
            if (el.naturalWidth) {
                const k = Math.min(r.w / el.naturalWidth, r.h / el.naturalHeight);
                const w = el.naturalWidth * k, h = el.naturalHeight * k;
                ctx.drawImage(el, r.x + (r.w - w) / 2, r.y + (r.h - h) / 2, w, h);
            }
            continue;
        }
        if (!clear(s.backgroundColor)) {
            ctx.fillStyle = s.backgroundColor;
            ctx.fillRect(r.x, r.y, r.w, r.h);
        }
        [['Top', r.x, r.y, r.w, 0], ['Bottom', r.x, r.y + r.h, r.w, 0], ['Left', r.x, r.y, 0, r.h], ['Right', r.x + r.w, r.y, 0, r.h]]
            .forEach(([side, x, y, w, h]) => {
                const width = parseFloat(s['border' + side + 'Width']);
                if (!width || s['border' + side + 'Style'] === 'none') return;
                ctx.strokeStyle = s['border' + side + 'Color'];
                ctx.lineWidth = width;
                ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + w, y + h); ctx.stroke();
            });
    }

    const walker = document.createTreeWalker(page, NodeFilter.SHOW_TEXT);
    const range = document.createRange();
    while (walker.nextNode()) {
        const node = walker.currentNode, text = node.textContent.trim();
        if (!text) continue;
        range.selectNodeContents(node);
        const r = range.getBoundingClientRect();
        const s = getComputedStyle(node.parentElement);
        ctx.font = s.fontWeight + ' ' + s.fontSize + ' ' + s.fontFamily;
        ctx.fillStyle = s.color;
        ctx.direction = 'rtl';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(text, r.left - base.left + r.width / 2, r.top - base.top + r.height / 2);
    }
    return { jpeg: atob(canvas.toDataURL('image/jpeg', 0.92).split(',')[1]), w: canvas.width, h: canvas.height };
}

// ملف PDF بسيط: صورة واحدة تملأ كل صفحة
function makePdf(images, size) {
    const W = size[0] * 0.75, H = size[1] * 0.75;
    const objects = ['<< /Type /Catalog /Pages 2 0 R >>', ''];
    const kids = [];
    images.forEach(img => {
        const n = objects.length + 1;
        const draw = 'q ' + W + ' 0 0 ' + H + ' 0 0 cm /I Do Q';
        kids.push(n + ' 0 R');
        objects.push('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + W + ' ' + H + '] /Resources << /XObject << /I ' + (n + 2) + ' 0 R >> >> /Contents ' + (n + 1) + ' 0 R >>');
        objects.push('<< /Length ' + draw.length + ' >>\nstream\n' + draw + '\nendstream');
        objects.push('<< /Type /XObject /Subtype /Image /Width ' + img.w + ' /Height ' + img.h + ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + img.jpeg.length + ' >>\nstream\n' + img.jpeg + '\nendstream');
    });
    objects[1] = '<< /Type /Pages /Kids [' + kids.join(' ') + '] /Count ' + kids.length + ' >>';
    let out = '%PDF-1.4\n';
    const offsets = objects.map((body, i) => {
        const at = out.length;
        out += (i + 1) + ' 0 obj\n' + body + '\nendobj\n';
        return at;
    });
    const xref = out.length;
    out += 'xref\n0 ' + (objects.length + 1) + '\n0000000000 65535 f \n' +
        offsets.map(o => String(o).padStart(10, '0') + ' 00000 n \n').join('') +
        'trailer\n<< /Size ' + (objects.length + 1) + ' /Root 1 0 R >>\nstartxref\n' + xref + '\n%%EOF';
    return new Blob([Uint8Array.from(out, c => c.charCodeAt(0))], { type: 'application/pdf' });
}

async function downloadPdf(pages, filename, size) {
    const images = [];
    for (const page of pages) images.push(await drawPage(page));
    const link = document.createElement('a');
    link.href = URL.createObjectURL(makePdf(images, size));
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(link.href), 60000);
}
