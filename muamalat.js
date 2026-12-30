const reportsData = [
            {
                id: "walidain",
                title: "أ. تقرير حسن الخلق مع الوالدين",
                items: [
                    "الإحسان إليهما بالقول والفعل",
                    "خفض الجناح لهما بالتواضع في التعامل",
                    "الحذر من نهرهما أو رفع الصوت عليهما",
                    "الإصغاء لحديثهما وترك مقاطعتهما",
                    "مساعدة الأم في الأعمال المنزلية",
                    "الإنشغال بسلامة دينهما ( و لو بالدعاء )",
                    "مقابلتهما بالبشاشة والترحاب وعدم العبوس في وجهيهما",
                    "عدم الضجر من أوامرهما أو التأفف في وجهيهما",
                    "التحبب لهما والتودد إليهما",
                    "تقبيل يديهما",
                    "احترامهما في المجلس من خلال تعديل الجلسة ، والبعد عما يمكن أن يشعرهما بالإهانة",
                    "عدم التمنن عليهما في العمل أو الخدمة",
                    "الإسراع في تلبية ندائهما سواء في حال الإنشغال أو عدمه",
                    "الإهتمام بصحتهما",
                    "فهم طبيعتهما والتعامل معهما بما يناسب ذلك",
                    "الإكثار من الدعاء والإستغفار لهما في حياتهما ( وبعد موتهما )"
                ]
            },
            {
                id: "zwaj",
                title: "ب. تقرير حسن الخلق مع الزوج",
                items: [
                    "تنظيف البيت وتعطيره خاصة قبل مجيء الزوج",
                    "إعداد الطعام وتجهيزه قبل مجيئه",
                    "حسن استقباله عند العودة",
                    "حسن المظهر وطلاقة الوجه",
                    "الإعتناء بأغراضه الشخصية",
                    "لين الجانب وخفض الصوت",
                    "حسن الخطاب وجميل الكلام",
                    "عدم الجدال العقيم",
                    "شكره على القيام بواجباته والإعتراف بالجميل",
                    "الصبر عليه والمواساة له",
                    "تجنب مناقشته عند غضبه",
                    "عدم الخروج من البيت إلا بإذنه \" إلا إذا أعطاك إذن عام \"",
                    "الإعتناء بمظهر الأولاد وصحتهم النفسية والبدنية",
            "إتمام المطلوب من قناة ( طريقنا لبيوت مستقرة)"
        ],
        note: '" مع سؤال الله تعالى أن يرزقكِ فقه التعامل الذي يساعدك على التحرك بسهولة وحكمة حتى تتحقق الأهداف المطلوبة في الوقت المطلوب ودون إضاعة أي من الحقوق"'
            },
            {
                id: "raia",
                title: "ج. تقرير الأمانة مع الرعية (الأبناء)",
                items: [
                    "صلاة الفروض في المسجد للذكور",
                    "كمال حجاب الإناث في الخارج",
                    "الزي المطلوب مع الإناث في البيت",
                    "عدم سماع الأبناء للموسيقى ، لأفلام ، لأغاني",
                    "عدم اختلاط الأبناء بغير جنسهم",
                    "سلامة وضوء وصلاة الأبناء",
                    "عدم تقديم دنیا الأبناء على دينهم",
                    "عدم شتم الأبناء أو السماح بشتم بعضهم بعضا",
                    "عمل دروس للأبناء (لا تقل عن 3 ساعات) خلال الأسبوع",
                    "الاهتمام بالضروري في دنياهم (الصحة النفسية – التغذية – العلاج)",
            "عدم إلحاق الأذى البدني بهم عند العقاب ( كالضرب على الوجه أو الأماكن التي تسبب ضرر بدني)"
        ]
            }
        ];

const M_KEY = 'weekly_report_all_data';
const M_DAYS = ['sat', 'sun', 'mon', 'tue', 'wed', 'thu', 'fri'];
const M_HEAD = '<th>السبت</th><th>الأحد</th><th>الإثنين</th><th>الثلاثاء</th><th>الأربعاء</th><th>الخميس</th><th>الجمعة</th>';
const M_RATINGS = { '': '-', good: 'جيد', medium: 'متوسط', weak: 'ضعيف', unavailable: 'غير متاح' };
let mData = { studentName: '', reportDate: '', ratings: {} };
const mLocked = new Set();

function mSave() {
    mData.studentName = document.getElementById('studentName').value;
    mData.reportDate = document.getElementById('reportDate').value;
    localStorage.setItem(M_KEY, JSON.stringify(mData));
}

function mTable(report) {
    const table = document.createElement('table');
    table.className = 'm-table';
    table.innerHTML = '<colgroup><col class="m-item">' + '<col>'.repeat(7) + '</colgroup>' +
        '<tbody><tr><th class="section-header" colspan="8">' + report.title + '</th></tr>' +
        '<tr><th>البنـــود</th>' + M_HEAD + '</tr>' +
        report.items.map((item, i) => '<tr><td class="item-name">' + (i + 1) + '. ' + item + '</td>' +
            M_DAYS.map(day => {
                const key = report.id + '_' + i + '_' + day;
                const value = mData.ratings[key] || '';
                return '<td class="m-cell ' + (value ? 'r-' + value : '') + (mLocked.has(key) ? ' locked' : '') +
                    '" data-key="' + key + '">' + M_RATINGS[value] + '</td>';
            }).join('') + '</tr>').join('') + '</tbody>';
    return table;
}

function mNote(text) {
    const p = document.createElement('p');
    p.className = 'm-note';
    p.textContent = text;
    return p;
}

function mHeading() {
    const h = document.createElement('h3');
    h.className = 'm-head';
    h.textContent = '• تقارير الطاعات المتعلقة بحق الخلق:';
    return h;
}

function mRender() {
    const box = document.getElementById('mTables');
    box.innerHTML = '';
    reportsData.forEach(report => {
        const wrap = document.createElement('div');
        wrap.className = 'table-responsive';
        wrap.appendChild(mTable(report));
        box.appendChild(mHeading());
        box.appendChild(wrap);
        if (report.note) box.appendChild(mNote(report.note));
    });
}

// تستدعى من زرار إعادة الضبط اللي فوق (الاسم والتاريخ بيفضلوا)
function mReset() {
    mData.ratings = {};
    mLocked.clear();
    mSave();
    mRender();
}

async function exportMuamalat() {
    const name = document.getElementById('studentName').value.trim();
    const date = document.getElementById('reportDate').value.trim();
    const week = document.getElementById('weekNumber').value.trim();
    await savePdf(document.getElementById('mPdfBtn'), 'تقارير_المعاملات_' + (name || 'طالبة') + '.pdf', [1123, 794], holder =>
        reportsData.map((report, index) => {
            const page = document.createElement('div');
            page.className = 'pdf-page land';
            page.innerHTML = '<div class="pdf-body"><div class="pdf-content"></div></div><div class="pdf-foot"></div>';
                page.insertAdjacentHTML('afterbegin', '<div class="pdf-head"><div class="m-info"><div><i>اسم الطالبة:</i><em></em></div><div><i>التاريخ:</i><em></em></div><div><i>رقم الأسبوع:</i><em></em></div></div></div>');
                const fields = page.querySelectorAll('.m-info em');
                fields[0].textContent = name || '........';
                fields[1].textContent = date || '........';
                fields[2].textContent = week || '........';
            page.querySelector('.pdf-foot').textContent = (index + 1) + ' / ' + reportsData.length;
            page.querySelector('.pdf-content').append(mHeading(), mTable(report));
            if (report.note) page.querySelector('.pdf-content').appendChild(mNote(report.note));
            holder.appendChild(page);
            return page;
        }));
}

(function () {
    try {
        const saved = JSON.parse(localStorage.getItem(M_KEY));
        if (saved) mData = Object.assign(mData, saved);
    } catch (e) {}
    Object.keys(mData.ratings).forEach(key => mLocked.add(key));
    document.getElementById('studentName').value = mData.studentName;
    document.getElementById('reportDate').value = mData.reportDate;
    document.getElementById('mTables').addEventListener('click', e => {
        const cell = e.target.closest('.m-cell');
        if (!cell || mLocked.has(cell.dataset.key)) return;
        const order = Object.keys(M_RATINGS);
        const next = order[(order.indexOf(mData.ratings[cell.dataset.key] || '') + 1) % order.length];
        if (next) mData.ratings[cell.dataset.key] = next; else delete mData.ratings[cell.dataset.key];
        cell.className = 'm-cell ' + (next ? 'r-' + next : '');
        cell.textContent = M_RATINGS[next];
        mSave();
    });
    mRender();
})();
