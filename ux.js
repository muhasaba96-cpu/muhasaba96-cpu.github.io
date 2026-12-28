// تحسينات العرض فقط: البيانات وطريقة الحفظ والقفل زي ما هي
window.addEventListener('load', () => {
    const DAYS = ['السبت', 'الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'];
    const todayIndex = () => (new Date().getDay() + 1) % 7;
    let day = todayIndex(), week = false, lastToday = day;

    const style = document.createElement('style');
    style.textContent = `
    .ux-bar{position:sticky;top:0;z-index:20;background:#fff;border:2px solid #1b4332;border-radius:14px;padding:8px;margin:10px 0}
    .ux-days{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}
    .ux-bar button{font-family:inherit;font-weight:800;font-size:13px;padding:8px 2px;border-radius:10px;border:1px solid #b7e4c7;background:#f4fbf6;color:#1b4332}
    .ux-bar button.on{background:#1b4332;color:#fff}
    .ux-bar button.today{border:3px solid #e9a100}
    .ux-note{font-size:12px;font-weight:800;text-align:center;margin-top:6px;color:#1b4332}
    .ux-note.warn{color:#9a3412;background:#fff7ed;border-radius:8px;padding:4px}
    th.section-header{cursor:pointer}
    .ux-count{float:left;background:#1b4332;color:#fff;border-radius:20px;padding:1px 10px;font-size:12px;margin-right:6px;white-space:nowrap}
    body:not(.is-exporting) table.closed tbody, body:not(.is-exporting) table.closed thead tr + tr{display:none}
    body:not(.is-exporting) .ux-hide{display:none}
    body:not(.is-exporting) th.ux-today{background:#e9a100;color:#1b1b1b}
    body:not(.is-exporting) td.ux-today:not(.done):not(.fail){background:#fff6d9}
    body.ux-day:not(.is-exporting) table{min-width:0;width:100%}
    body.ux-day:not(.is-exporting) thead tr + tr{display:none}
    body.ux-day:not(.is-exporting) th.section-header{font-size:15px;padding:12px 8px}
    body.ux-day:not(.is-exporting) td{padding:9px 6px}
    body.ux-day:not(.is-exporting) .item-col{width:auto}
    body.ux-day:not(.is-exporting) .item-name{font-size:15px}
    body.ux-day:not(.is-exporting) .sub-text{font-size:12px}
    body.ux-day:not(.is-exporting) .cell-check{width:76px;min-width:76px;font-size:22px;height:48px}`;
    document.head.appendChild(style);

    const tables = [...document.querySelectorAll('#tablesContainer table')];
    const bar = document.createElement('div');
    bar.className = 'ux-bar';
    bar.innerHTML = '<div class="ux-days">' + DAYS.map((d, i) => `<button type="button" data-d="${i}">${d}</button>`).join('') +
        '<button type="button" data-d="week">الأسبوع كله</button></div><div class="ux-note"></div>';
    document.getElementById('tablesContainer').before(bar);

    const count = () => tables.forEach(t => {
        const cells = [...t.querySelectorAll('tbody .cell-check')].filter(c => !c.classList.contains('ux-hide'));
        const badge = t.querySelector('.ux-count');
        if (badge) badge.textContent = `${cells.filter(c => c.classList.contains('done')).length} من ${cells.length}`;
    });

    const render = () => {
        const today = todayIndex();
        document.body.classList.toggle('ux-day', !week);
        tables.forEach(t => {
            t.querySelectorAll('thead tr + tr th').forEach((th, i) => i && th.classList.toggle('ux-today', i - 1 === today));
            t.querySelector('.section-header').colSpan = week ? 8 : 2;
            t.querySelectorAll('tbody tr').forEach(tr => {
                if (tr.cells[0].classList.contains('sub-section-divider')) { tr.cells[0].colSpan = week ? 8 : 2; return; }
                const cells = [...tr.cells].slice(1);
                if (cells.length === 1) { cells[0].colSpan = week ? 7 : 1; return; }
                cells.forEach((td, i) => {
                    td.classList.toggle('ux-hide', !week && i !== day);
                    td.classList.toggle('ux-today', i === today);
                });
            });
        });
        bar.querySelectorAll('button').forEach(b => {
            b.classList.toggle('on', week ? b.dataset.d === 'week' : b.dataset.d === String(day));
            b.classList.toggle('today', b.dataset.d === String(today));
        });
        const note = bar.querySelector('.ux-note');
        const other = !week && day !== today;
        note.classList.toggle('warn', other);
        note.textContent = week ? `النهارده ${DAYS[today]}` : other ? `خدي بالك: ده يوم ${DAYS[day]} والنهارده ${DAYS[today]}` : `النهارده ${DAYS[today]}`;
        count();
    };

    tables.forEach((t, i) => {
        const header = t.querySelector('.section-header');
        const badge = document.createElement('span');
        badge.className = 'ux-count';
        header.appendChild(badge);
        if (i) t.classList.add('closed');
        header.addEventListener('click', () => t.classList.toggle('closed'));
    });
    // العداد مش جزء من عنوان القسم في ملف PDF
    const exporter = window.exportPDF;
    window.exportPDF = async () => {
        const badges = [...document.querySelectorAll('.ux-count')].map(b => [b.parentNode, b]);
        badges.forEach(([, b]) => b.remove());
        try { await exporter(); } finally { badges.forEach(([p, b]) => p.appendChild(b)); }
    };
    bar.addEventListener('click', e => {
        const d = e.target.dataset.d;
        if (d === undefined) return;
        week = d === 'week';
        if (!week) day = Number(d);
        render();
    });
    document.addEventListener('click', () => setTimeout(count, 0));
    // لو اليوم اتغير والتطبيق لسه مفتوح
    document.addEventListener('visibilitychange', () => {
        if (!document.hidden && todayIndex() !== lastToday) { day = lastToday = todayIndex(); render(); }
    });
    render();
});
