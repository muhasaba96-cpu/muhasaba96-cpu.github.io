// جداول العبادات: البنود والعلامات والمجموع وتصدير الـ PDF
    const defaultDataGroups = [
        {
            pdfPageGroup: 1,
            sections: [
                {
                    heading: "• تقارير الطاعات المتعلقة بحق الله عز وجل:",
                    headingClass: "m-head",
                    sectionTitle: "أ. تقرير أوراد القرآن",
                    secKey: "q",
                    quran: true,
                    items: [
                        { n: 1, weight: 1, title: "سماع الورد المطلوب (1/1)" },
                        { n: 2, weight: 3, title: "التسميع على النفس (3/3)" },
                        { n: 3, weight: 3, title: "التسميع على الغير (3/3)" },
                        { n: 6, weight: 3, title: "الصلاة بالورد (3/3)" },
                        { n: 7, weight: 2, title: "قراءة سورة البقرة (2/2)" },
                        { n: 9, weight: 1, title: 'الهدية "التسميع للغير" (1/1)' }
                    ]
                },
                {
                    heading: "• تقارير الطاعات المتعلقة بحق الله عز وجل:",
                    headingClass: "m-head",
                    sectionTitle: "ب. تقرير العبادات الجارحية",
                    secKey: "p",
                    items: [
                        { type: "divider", title: "• أولاً: الفرائض (الصلوات اليومية)" },
                        "• صلاة الفجر", "• صلاة الظهر", "• صلاة العصر", "• صلاة المغرب", "• صلاة العشاء",
                        
                        { type: "divider", title: "• ثانياً: السنن الراتبة والنوافل" },
                        "• سنة الفجر", "• سنة الظهر", "• سنة العصر", "• سنة المغرب", "• سنة العشاء",
                        "• صلاة الضحى",
                        "• 4. القيام",
                        
                        { type: "divider", title: "• ثالثاً: الصيام والأذكار والعبادات اليومية" },
                        "• 5. الصوم",
                        "• 6. أذكار الصباح والتسبيح قُبيل الشروق",
                        "• 6. أذكار المساء والتسبيح قُبيل الغروب",
                        "• 6. الإكثار من التهليل (حد أدنى 100 مرة)",
                        "• 6. الذكر المطلق (منوع)",
                        "• 7. الدعاء: (تحري مواطن الإجابة جميعها أو بعضها - الإلحاح)",
                        "• 8. الصدقة بأنواعها",
                        "• 9. الالتزام بالحجاب الشرعي أمام الرجال",
                        "• 10. المحاسبة على جميع بنود التقرير لتكونى صادقة فى طلب الإرتقاء "
                    ]
                }
            ]
        },
        {
            pdfPageGroup: 2,
            sections: [
                {
                    heading: "• تقارير الطاعات المتعلقة بحق الله عز وجل:",
                    headingClass: "m-head",
                    sectionTitle: "جـ. ورد المحاسبة على الطاعات القلبية",
                    secKey: "h",
                    items: [
                        { title: "1. الصبر", sub: "(وضده التسخط)" },
                        { title: "2. الإخلاص", sub: "(وضده الرياء)" },
                        { title: "3. الانكسار", sub: "(وضده العُجب رؤية النفس)" },
                        { title: "4. حسن الظن بالمسلمين", sub: "(وضده سوء الظن بالمسلمين)" },
                        { title: "5. اليقظة", sub: "(وضدها الغفلة)" },
                        { title: "6. موافقة الهوى لمراد الله عزوجل", sub: "(وضده النفور من أمر يريده الله)" }
                    ]
                }
            ]
        },
        {
            pdfPageGroup: 3,
            sections: [
                {
                    heading: "• تقارير الطاعات المتعلقة بحق الله عز وجل:",
                    headingClass: "m-head",
                    sectionTitle: "د. حسن السمت",
                    secKey: "sm",
                    items: [
                        "1. الالتزام بالزي الشرعي أمام النساء والمحارم",
                        "2. تنظيف البيت وتنظيمه وتعطيره",
                        "3. النظافة وحسن المظهر في البدن والملبس داخل البيت وخارجه بما لا يتعارض مع شرع الله ",
                        "4. خفض الصوت في الكلام والضحك امتثالا لأمر الله عز وجل ",
                        "5. التعفف عن أخذ مال الآخرين أو السؤال لغير حاجة",
                        "6. الحياء وعدم الاختلاط بالرجال نيلاً لمحبة الله ",
                        "7. انتقاء الألفاظ المهذبة مع جميع من حولك ( وإن كانوا من الأبناء أو الصغار )",
                        "8. تعظيم المواعيد والدقة في الالتزام بها لتحفظى وقتك ووقت غيرك ",
                        { title: "9. تطبيق سنن النبي ﷺ فى يومك", sub: "( كخضاب الشيب والشرب جالسا والاضطجاع بعد سنة الفجر و.....)" },
                        { title: "10. المحافظة على الأوقات من تضيعها في فضول المباحات", sub: "( كالكلام ، والتجول في الأسواق ، واستخدام الهاتف و.....)" },
                        "11. الأدب والتقيد بالشرع عند الخلاف",
                        { title: "12. عدم التشبه بغير المسلمين في جميع نواحي الحياة", sub: "( في الملبس والمصطلحات والألفاظ والعادات و.....)" },
                        "13. الورع واتقاء الشبهات خوفاً من الوقوع فيما يغضب الله ",
                        "14. الزهد في الدنيا بالزهد في فضول المباحات الزائدة عن الحاجة التي تُقيم دينك",
                        "15. إظهار الهوية الإسلامية في الأفراح والأحزان",
                        "16. تعظيم ومراعاة حقوق الآخرين : عامة فى تعاملاتك ",
                        "17. الصدق وعدم الزيف فيما يتم إدعائه",
                        "18. الصدق في الأقوال وإن كان في حال المزاح لتُكتبى عند الله من الصديقين ",
                        "19. خلو البيت من التلفاز",
                        "20. الرقي في التعامل مع من حولك لتكونى من أحسن الناس خلقاً ",
                        "21. الوفاء بالعهود والوعود حذرا من خصلة من خصال النفاق ",
                        "22. تجنب سرعة الاعتراض قبل الفهم لترتقى فى حواركِ مع غير وتنتفعى بما تستمعين ",
                        "23. البشاشة وطلاقة الوجه تأسيًا برسول الله ﷺ وحرصًا على كسب معروف",
                        "24. تحمل المسئولية التي تُوكل إليكِ أداءً للأمانة ",
                        "25. أداء المطلوب من قناة (هذه أخلاقنا حين نكون مسلمين) طلباً للإرتقاء فى حسن الخلق"
                    ]
                }
            ]
        },
        {
            pdfPageGroup: 4,
            sections: [
                {
                    heading: "• تقارير الطاعات المتعلقة بحق الله عز وجل:",
                    headingClass: "m-head",
                    sectionTitle: "هـ. طلب العلم",
                    secKey: "e",
                    items: [
                        { title: "1. حضور حلقة المتابعة أو إرسال عذر معتبر", type: "weekly" },
                        { title: "2. الالتزام بموعد حلقة المتابعة أو إرسال عذر معتبر", type: "weekly" },
                        { title: "3. التفاعل مع بنود وفقرات الحلقة", type: "weekly" },
                        { title: "4. كتابة المستفاد من الحلقة", type: "weekly" },
                        { title: "5. المنهج العلمي الخاص بالمدرسة", type: "weekly" },
                        { title: "6. التزود بالمواد العلمية", sub: "(خارج نطاق المدرسة ) بعد الرجوع لإحدى مشرفات المدرسة", type: "weekly" }
                    ]
                },
                {
                    heading: "• تقارير الطاعات المتعلقة بحق الله عز وجل:",
                    headingClass: "m-head",
                    sectionTitle: "و. الدعوة",
                    secKey: "d",
                    items: [
                        "1. التمسك ببنود التقرير مساهمة لنصرة الدين",
                        "2. حمل هم نشر الدين ونصرته ولو بالدعاء ",
                        "3. الأمر بالمعروف والنهي عن المنكر بالحكمة والموعظة الحسنة ",
                        "4. إعانة أخواتك في المدرسة على الإتيان ببنود التقرير ",
                        "5. الدعاء للمدرسة والمنهج والمعلمة والدعوة والمسجد ردًا للجميل وحفظًا للنعمة "
                    ]
                }
            ]
        },
        {
            pdfPageGroup: 5,
            sections: [
                {
                    heading: "• تقارير الطاعات المتعلقة بحق الله عز وجل:",
                    headingClass: "m-head",
                    sectionTitle: "ز. الجهاد",
                    secKey: "j",
                    items: [
                        "1. قراءة سورة البقرة",
                        "2. سماع سورة البقرة( حد أدنى مرة)",
                        "3. سماع الرقية الشرعية(حد أدنى مرتين )",
                        "4. رش ماء مقروء عليه",
                        "5. كثرة قول حسبي الله ونعم الوكيل",
                        "6. جهاد النفس وهواها طلبا للهداية ",
                        "7. الدعاء للمجاهدين ولإخواننا المستضعفين فى شتى بقاع الأرض "
                    ]
                },
                {
                    heading: "تقارير الطاعات المتعلقة بحق الخلق",
                    secKey: "k",
                    idStart: 1,
                    singleColumn: "بفضل الله تم / لم يتم",
                    items: [
                        { title: "1. حضور حلقة الترابط كاملة أو إرسال عذر معتبر", type: "weekly" },
                        { title: "2. الالتزام بموعد حلقة الترابط أو إرسال عذر معتبر", type: "weekly" },
                        { title: "3. التفاعل مع بنود وفقرات حلقة الترابط", type: "weekly" },
                        { title: "4. كتابة المستفاد من حلقة الترابط", type: "weekly" }
                    ]
                },
                {
                    secKey: "k",
                    itemLabel: "البند",
                    items: [
                        "عدم قطع صلة الرحم إلا إذا تعارضت مع مراد الله عز وجل"
                    ]
                }
            ]
        }
    ]; 

    function buildTable() {
        const container = document.getElementById('tablesContainer');
        let html = ''; 

        defaultDataGroups.forEach((group, gIdx) => {
            html += `<div class="pdf-page-wrapper" data-page-group="${group.pdfPageGroup}">`;
            
            group.sections.forEach(sec => {
                if (sec.quran) { html += quranTable(sec); return; }
                html += `
                    ${sec.heading ? `<h3 class="${sec.headingClass || 'group-title'}">${sec.heading}</h3>` : ''}
                    <div class="table-responsive">
                        <table data-heading="${sec.heading || ''}" data-heading-class="${sec.headingClass || 'group-title'}">
                            <thead>
                                ${sec.sectionTitle ? `<tr><th colspan="8" class="section-header">${sec.sectionTitle}</th></tr>` : ''}
                                <tr>
                                    <th class="item-col">${sec.singleColumn ? 'البنود' : (sec.itemLabel || 'البنود / العبادات')}</th>
                                    ${sec.singleColumn
                                        ? `<th colspan="7">${sec.singleColumn}</th>`
                                        : ['السبت','الأحد','الإثنين','الثلاثاء','الأربعاء','الخميس','الجمعة'].map(d => `<th class="day-col">${d}</th>`).join('')}
                                </tr>
                            </thead>
                            <tbody>
                `;

                sec.items.forEach((item, idx) => {
                    if (typeof item === 'object' && item.type === 'divider') {
                        html += `<tr><td colspan="8" class="sub-section-divider">${item.title}</td></tr>`;
                        return;
                    }

                    let nameHtml = '';
                    let isWeekly = false; 

                    if (typeof item === 'object') {
                        nameHtml = `<strong>${item.title}</strong> ${item.sub ? `<span class="sub-text">${item.sub}</span>` : ''}`;
                        if (item.type === 'weekly') isWeekly = true;
                    } else {
                        nameHtml = item;
                    } 

                    if (isWeekly) {
                        const cellId = `${sec.secKey}_${idx + (sec.idStart || 0)}_weekly`;
                        html += `<tr><td class="item-name">${nameHtml}</td><td colspan="7" class="single-weekly-cell" data-sec="${sec.secKey}" data-id="${cellId}" onclick="toggleWeeklyCell(this)"></td></tr>`;
                    } else {
                        html += `<tr><td class="item-name">${nameHtml}</td>`;
                        for (let d = 0; d < 7; d++) {
                            const cellId = `${sec.secKey}_${idx}_${d}`;
                            html += `<td class="cell-check" data-sec="${sec.secKey}" data-id="${cellId}" onclick="toggleCell(this)"></td>`;
                        }
                        html += `</tr>`;
                    }
                });

                html += `
                            </tbody>
                        </table>
                    </div>
                `;
            });

            html += `</div>`;
        });

        container.innerHTML = html;
        restoreCheckStates();
        restoreWeekNumber();
    } 

    // جدول أوراد القرآن: من السبت للخميس مع صف المجموع
    const QURAN_DAYS = ['السبت','الأحد','الإثنين','الثلاثاء','الأربعاء','الخميس'];
    function quranTable(sec) {
        const days = QURAN_DAYS.map((name, d) => d);
        const rows = sec.items.map(item => `<tr><td class="item-name">${item.n}. ${item.title}</td>` +
            days.map(d => `<td class="cell-check" data-sec="q" data-id="q_${item.n}_${d}" data-day="${d}" data-weight="${item.weight}" onclick="toggleCell(this)"></td>`).join('') + '</tr>').join('');
        return `<h3 class="${sec.headingClass}">${sec.heading}</h3>
            <div class="table-responsive">
                <table class="q-table" data-days="6" data-heading="${sec.heading}" data-heading-class="${sec.headingClass}">
                    <thead>
                        <tr><th colspan="7" class="section-header">${sec.sectionTitle}</th></tr>
                        <tr><th class="item-col">البنود</th>${QURAN_DAYS.map(d => `<th class="day-col">${d}</th>`).join('')}</tr>
                    </thead>
                    <tbody>${rows}
                        <tr class="q-sum"><td class="item-name">المجموع <span id="qWeek"></span></td>${days.map(d => `<td class="q-total" data-day="${d}"></td>`).join('')}</tr>
                    </tbody>
                </table>
            </div>`;
    }

    // كل ✔ يضيف درجة البند لمجموع اليوم
    function updateQuranTotals() {
        const cells = Array.from(document.querySelectorAll('#tablesContainer .q-table .cell-check'));
        const sum = list => list.reduce((total, c) => total + Number(c.dataset.weight), 0);
        const done = list => sum(list.filter(c => c.classList.contains('done')));
        document.querySelectorAll('#tablesContainer .q-total').forEach(total => {
            const day = cells.filter(c => c.dataset.day === total.dataset.day);
            total.textContent = `(${done(day)}/${sum(day)})`;
        });
        const week = document.getElementById('qWeek');
        if (week) week.textContent = `(${done(cells)}/${sum(cells)})`;
    }

    function toggleCell(cell) {
        if (cell.classList.contains('locked')) {
            return; 
        }

        const id = cell.getAttribute('data-id');
        cell.classList.remove('done', 'fail');

        if (!cell.classList.contains('active-state-done') && !cell.classList.contains('active-state-fail')) {
            cell.classList.add('done', 'active-state-done'); 
            cell.innerText = '✔️'; 
            localStorage.setItem(id, 'done');
        } else if (cell.classList.contains('active-state-done')) {
            cell.classList.remove('active-state-done');
            cell.classList.add('fail', 'active-state-fail'); 
            cell.innerText = '❌'; 
            localStorage.setItem(id, 'fail');
        } else {
            cell.classList.remove('active-state-fail');
            cell.innerText = ''; 
            localStorage.removeItem(id);
        }
        updateProgress();
    } 

    function toggleWeeklyCell(cell) {
        if (cell.classList.contains('locked')) {
            return; 
        }

        const id = cell.getAttribute('data-id');
        cell.classList.remove('done', 'fail');

        if (!cell.classList.contains('active-state-done') && !cell.classList.contains('active-state-fail')) {
            cell.classList.add('done', 'active-state-done'); 
            cell.innerText = '✔️ (تم)'; 
            localStorage.setItem(id, 'done');
        } else if (cell.classList.contains('active-state-done')) {
            cell.classList.remove('active-state-done');
            cell.classList.add('fail', 'active-state-fail'); 
            cell.innerText = '❌ (لم يتم)'; 
            localStorage.setItem(id, 'fail');
        } else {
            cell.classList.remove('active-state-fail');
            cell.innerText = ''; 
            localStorage.removeItem(id);
        }
        updateProgress();
    } 

    function restoreCheckStates() {
        document.querySelectorAll('.cell-check').forEach(cell => {
            const savedState = localStorage.getItem(cell.getAttribute('data-id'));
            if (savedState === 'done') { 
                cell.classList.add('done', 'active-state-done', 'locked'); 
                cell.innerText = '✔️'; 
            } else if (savedState === 'fail') { 
                cell.classList.add('fail', 'active-state-fail', 'locked'); 
                cell.innerText = '❌'; 
            }
        });

        document.querySelectorAll('.single-weekly-cell').forEach(cell => {
            const savedState = localStorage.getItem(cell.getAttribute('data-id'));
            if (savedState === 'done') { 
                cell.classList.add('done', 'active-state-done', 'locked'); 
                cell.innerText = '✔️ (تم)'; 
            } else if (savedState === 'fail') { 
                cell.classList.add('fail', 'active-state-fail', 'locked'); 
                cell.innerText = '❌ (لم يتم)'; 
            }
        });

        updateProgress();
    } 

    function saveWeekNumber() {
        const val = document.getElementById('weekNumber').value;
        localStorage.setItem('saved_week_number', val);
    }

    function restoreWeekNumber() {
        const val = localStorage.getItem('saved_week_number');
        if (val) {
            document.getElementById('weekNumber').value = val;
        }
    }

    function updateProgress() {
        updateQuranTotals();
        const sections = ['p', 'h', 'sm', 'e', 'd', 'j'];
        sections.forEach(sec => {
            const normalTotal = document.querySelectorAll(`.cell-check[data-sec="${sec}"]`).length;
            const normalDone = document.querySelectorAll(`.cell-check.done[data-sec="${sec}"]`).length;
            
            const weeklyTotal = document.querySelectorAll(`.single-weekly-cell[data-sec="${sec}"]`).length;
            const weeklyDone = document.querySelectorAll(`.single-weekly-cell.done[data-sec="${sec}"]`).length; 

            const secTotal = normalTotal + weeklyTotal;
            const secDone = normalDone + weeklyDone; 

            const secPercent = secTotal > 0 ? Math.round((secDone / secTotal) * 100) : 0; 

            const percentElem = document.getElementById(`p_sec_${sec}`);
            const barElem = document.getElementById(`p_sec_${sec}_bar`); 

            if (percentElem && barElem) {
                percentElem.innerText = secPercent + '%';
                barElem.style.width = secPercent + '%';
            }
        });
    } 

    function confirmReset() {
        document.getElementById('confirmModal').classList.add('active');
    }

    function closeConfirmModal() {
        document.getElementById('confirmModal').classList.remove('active');
    }

    function executeReset() {
        localStorage.clear();
        document.getElementById('weekNumber').value = '';
        buildTable();
        mReset();
        closeConfirmModal();
    } 

    function exportPDF() {
        return savePdf(document.querySelector('.btn-pdf'), 'تقرير_محاسبة_العبادات.pdf', [794, 1123], buildPdfPages);
    }

    async function savePdf(btn, filename, format, build) {
        const label = btn.textContent;
        btn.disabled = true;
        const scrollBefore = window.scrollY;
        btn.textContent = 'جاري التجهيز...';
        const holder = document.createElement('div');
        holder.style.cssText = 'position:absolute;top:0;left:-10000px;width:794px';
        try {
            await document.fonts.ready;
            document.body.classList.add('is-exporting');
            document.body.appendChild(holder);
            window.scrollTo(0, 0);
            const pages = build(holder);
            pages.forEach(page => { splitWords(page); fitPage(page); });
            await downloadPdf(pages, filename, format);
        } catch (err) {
            btn.textContent = 'تعذّر التصدير، حاولي مرة أخرى';
            await new Promise(r => setTimeout(r, 2500));
        } finally {
            holder.remove();
            window.scrollTo(0, scrollBefore);
            document.body.classList.remove('is-exporting');
            btn.disabled = false;
            btn.textContent = label;
        }
    }

    // رسم كل كلمة لوحدها عشان المسافات بين الكلمات ما تضيعش في الملف
    function splitWords(root) {
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        const nodes = [];
        while (walker.nextNode()) nodes.push(walker.currentNode);
        nodes.forEach(node => {
            if (!node.textContent.trim() || node.parentElement.closest('colgroup')) return;
            const parts = node.textContent.split(/(\s+)/).filter(Boolean).map(part => {
                if (!part.trim()) return document.createTextNode(part);
                const span = document.createElement('span');
                span.textContent = '\u200F' + part + '\u200F';
                return span;
            });
            node.replaceWith(...parts);
        });
    }

    // توزيع الجداول على صفحات A4 من غير ما ينقسم أي صف
    function buildPdfPages(holder) {
        const week = document.getElementById('weekNumber').value.trim();
        const tables = Array.from(document.querySelectorAll('#tablesContainer table'));
        // الأقسام اللي في كل صفحة: ٤ و٥ مع بعض، و٦ و٧ مع بعض
        const groups = [[0], [1], [2], [3], [4, 5], [6, 7, 8]];
        return groups.map((group, index) => {
            const page = document.createElement('div');
            page.className = 'pdf-page';
            page.innerHTML = '<div class="pdf-body"><div class="pdf-content"></div></div><div class="pdf-foot"></div>';
            if (index === 0) {
                page.insertAdjacentHTML('afterbegin', '<div class="pdf-head"><img src="logo.png" alt=""><b>تقرير الأوراد الشامل للمسار التربوي العلمي</b><em></em></div>');
                page.querySelector('.pdf-head em').textContent = 'رقم الأسبوع: ' + (week || '........');
            }
            page.querySelector('.pdf-foot').textContent = (index + 1) + ' / ' + groups.length;
            group.forEach(n => {
                const table = document.createElement('table');
                const days = Number(tables[n].dataset.days || 7);
                table.innerHTML = '<colgroup><col style="width:44%">' + `<col style="width:${56 / days}%">`.repeat(days) + '</colgroup><tbody></tbody>';
                table.className = tables[n].className;
                Array.from(tables[n].rows).forEach(r => table.tBodies[0].appendChild(r.cloneNode(true)));
                if (tables[n].dataset.heading) {
                    const title = document.createElement('h3');
                    title.className = tables[n].dataset.headingClass;
                    title.textContent = tables[n].dataset.heading;
                    page.querySelector('.pdf-content').appendChild(title);
                }
                page.querySelector('.pdf-content').appendChild(table);
            });
            holder.appendChild(page);
            fitPage(page);
            return page;
        });
    }

    // أكبر مقاس خط وصفوف يخلي القسم كله في صفحة واحدة
    function fitPage(page) {
        const body = page.querySelector('.pdf-body');
        const content = page.querySelector('.pdf-content');
        const land = page.classList.contains('land');
        for (let size = land ? 17 : 15; size >= 8; size -= 0.5) {
            page.style.setProperty('--f', size + 'px');
            for (let row = land ? 52 : Math.round(size * 3.2); row >= Math.round(size * 1.9); row -= 2) {
                page.style.setProperty('--h', row + 'px');
                if (content.offsetHeight <= body.clientHeight) return;
            }
        }
    }

    window.onload = function() {
        buildTable();
    };
