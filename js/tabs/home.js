App.registerTab('home', {
    init(container) {
        container.innerHTML = `
        <div class="max-w-6xl mx-auto px-4 py-8 sm:py-12 space-y-8">

            <!-- HERO -->
            <section class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-12 shadow-sm">
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

                    <div class="space-y-6">
                        <span class="inline-flex items-center gap-2 bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-500/40 text-emerald-700 dark:text-emerald-300 text-xs font-bold px-3 py-1.5 rounded-full">
                            ⏳ 7 дней бесплатно
                        </span>

                        <h1 class="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white leading-[1.1]">
                            Отработайте пульт СВП<br>
                            <span class="text-amber-500">NOV TDS-11SA</span> до смены
                        </h1>

                        <p class="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
                            Интерактивный тренажёр пульта, курсы для механиков и электриков ЧРП, база на 526 запчастей и калькулятор моментов.
                        </p>

                        <div class="flex flex-wrap gap-3 pt-2">
                            <button data-route="#/sim" class="bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-base px-7 py-3.5 rounded-2xl shadow-lg shadow-amber-500/30 transition">
                                ▶ Запустить тренажёр
                            </button>
                            <button data-route="#/courses" class="bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-900 dark:text-white font-bold text-base px-5 py-3.5 rounded-2xl transition">
                                Выбрать курс
                            </button>
                        </div>

                        <div class="flex gap-4 pt-1 text-sm">
                            <a href="#" download class="text-slate-500 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition">📱 Android (APK)</a>
                            <a href="#" download class="text-slate-500 dark:text-slate-400 hover:text-sky-600 dark:hover:text-sky-400 transition">💻 Windows (EXE)</a>
                        </div>
                    </div>

                    <!-- Превью пульта -->
                    <div>
                        <button data-route="#/sim" class="w-full group block rounded-2xl overflow-hidden border-2 border-slate-300 dark:border-slate-700 hover:border-amber-500 transition shadow-xl">
                            <div class="nov-panel p-5 space-y-4">
                                <div class="flex justify-between items-center border-b border-slate-500/50 pb-2">
                                    <span class="phenolic-tag text-[10px] font-black px-2 py-1 rounded">NOV TDS-11SA</span>
                                    <span class="text-[11px] font-black text-emerald-800 bg-emerald-200 px-2 py-0.5 rounded">800 HP</span>
                                </div>
                                <div class="grid grid-cols-3 gap-3 text-center">
                                    <div class="bg-slate-900 rounded-xl p-3 border border-slate-600">
                                        <div class="text-[10px] text-slate-400 font-bold uppercase">TORQUE</div>
                                        <div class="text-xl font-black mono text-amber-400">37.5</div>
                                    </div>
                                    <div class="bg-slate-900 rounded-xl p-3 border border-slate-600">
                                        <div class="text-[10px] text-slate-400 font-bold uppercase">SPEED</div>
                                        <div class="text-xl font-black mono text-emerald-400">114</div>
                                    </div>
                                    <div class="bg-slate-900 rounded-xl p-3 border border-slate-600">
                                        <div class="text-[10px] text-slate-400 font-bold uppercase">HYD</div>
                                        <div class="text-xl font-black mono text-cyan-400">2000</div>
                                    </div>
                                </div>
                                <div class="text-center text-sm font-black text-slate-900 bg-amber-400 group-hover:bg-amber-300 rounded-xl py-2.5 transition">
                                    Открыть живой пульт →
                                </div>
                            </div>
                        </button>
                    </div>
                </div>
            </section>

            <!-- СЕТКА РАЗДЕЛОВ -->
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                ${this._card('courses',    '🎓', 'Обучение и экзамены',      '3 профессии', 'Пошаговые программы для бурильщика, механика и электрика ЧРП.', 'emerald')}
                ${this._card('tools',      '🛠', 'Запчасти и график ТО',     '526 позиций', 'Каталог с разбивкой: ежедневно, еженедельно, 3 мес., 6 мес.', 'amber')}
                ${this._card('tools',      '📐', 'Инженерный справочник',    '10 инструментов', 'Калькулятор DS00008, карта портов, коды ABB ACS880.', 'cyan')}
                ${this._card('instructor', '👨‍🏫', 'Кабинет инструктора',     'Ведомость УКК', 'Проверка протоколов экзаменов и разбор ошибок.', 'rose')}
            </div>

            <!-- Баннер S7 TD Studio -->
            <div class="bg-white dark:bg-slate-900 border border-sky-300 dark:border-sky-500/40 rounded-2xl p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-sm">
                <div class="space-y-1">
                    <span class="text-[11px] font-black uppercase px-2.5 py-0.5 rounded-full bg-sky-100 dark:bg-sky-500/20 text-sky-700 dark:text-sky-300 border border-sky-300 dark:border-sky-500/30">Siemens S7-300 / S7-400</span>
                    <h3 class="text-base sm:text-lg font-black text-slate-900 dark:text-white mt-2">💻 S7 TD Studio — анализ ПЛК без STEP 7</h3>
                    <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-2xl">Открывайте проекты .s7p и .zip, смотрите карту блоков, таймеры и уставки.</p>
                </div>
                <button data-route="#/s7studio" class="bg-sky-500 hover:bg-sky-400 text-slate-950 font-black text-sm px-5 py-2.5 rounded-xl shrink-0">Открыть →</button>
            </div>
        </div>
        `;
    },

    _card(route, icon, title, badge, desc, color) {
        const colors = {
            emerald: { hover: 'hover:border-emerald-500', badge: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300' },
            amber:   { hover: 'hover:border-amber-500',   badge: 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300' },
            cyan:    { hover: 'hover:border-cyan-500',    badge: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-500/20 dark:text-cyan-300' },
            rose:    { hover: 'hover:border-rose-500',    badge: 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300' }
        }[color];

        return `
            <button data-route="#/${route}" class="text-left bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 ${colors.hover} rounded-2xl p-5 transition flex flex-col gap-2 shadow-sm">
                <div class="flex justify-between items-center gap-2">
                    <span class="text-base font-black text-slate-900 dark:text-white">${icon} ${title}</span>
                    <span class="text-[11px] font-bold px-2.5 py-1 rounded-full whitespace-nowrap ${colors.badge}">${badge}</span>
                </div>
                <p class="text-sm text-slate-500 dark:text-slate-400">${desc}</p>
            </button>
        `;
    }
});