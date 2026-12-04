const App = (() => {
    const Tabs = {};
    let currentTab = 'home';

    const TAB_LABELS = {
        home:       '🏠 Главная',
        sim:        '🎛 Пульт СВП',
        courses:    '🎓 Обучение',
        tools:      '🛠 Справочник',
        docs:       '📚 Документация',
        profile:    '👤 Кабинет',
        instructor: '👨‍🏫 Инструктор',
        s7studio:   '💻 S7 Studio',
        hydraulic:  '🔧 Гидростенд'
    };

    function registerTab(name, config) {
        Tabs[name] = { ...config, _initialized: false };
    }

    function switchTab(name, params = {}) {
        if (!Tabs[name]) {
            console.warn('Вкладка не найдена:', name);
            return;
        }
        document.querySelectorAll('.site-view').forEach(el => el.classList.add('hidden'));
        const container = document.getElementById('tabView-' + name);
        if (container) container.classList.remove('hidden');

        if (!Tabs[name]._initialized && typeof Tabs[name].init === 'function') {
            Tabs[name].init(container, params);
            Tabs[name]._initialized = true;
        } else if (typeof Tabs[name].onShow === 'function') {
            Tabs[name].onShow(container, params);
        }

        currentTab = name;
        updateBreadcrumb(name);
        updateMenuActive(name);
        updateMobileNav(name);
        closeMainMenu();
        window.scrollTo({ top: 0, behavior: 'instant' });
        history.replaceState(null, '', '#/' + name);
    }

    function updateBreadcrumb(name) {
        const el = document.getElementById('lblCurrentSectionBreadcrumb');
        if (el) el.textContent = TAB_LABELS[name] || name;
    }

    function updateMenuActive(tab) {
        document.querySelectorAll('[data-switch-tab]').forEach(btn => {
            btn.classList.toggle('tab-active', btn.dataset.switchTab === tab);
        });
    }

    function updateMobileNav(tab) {
        document.querySelectorAll('#mobileBottomNav .mobile-tab').forEach(btn => {
            const route = (btn.dataset.route || '').replace('#/', '');
            btn.classList.toggle('active', route === tab);
        });
    }

    // === Главное меню ===
    function buildMainMenu() {
        const mount = document.getElementById('mainMenuItemsMount');
        if (!mount) return;

        const items = [
            { tab: 'home',       icon: '🏠', title: 'Главная',          desc: 'Обзор платформы', color: 'text-slate-900 dark:text-white' },
            { tab: 'sim',        icon: '🎛', title: 'Пульт СВП',        desc: 'Тренажёр бурения Gen-2', color: 'text-emerald-600 dark:text-emerald-300', badge: 'Gen-2' },
            { tab: 'courses',    icon: '🎓', title: 'Обучение',         desc: '3 профессии, 14 модулей', color: 'text-amber-600 dark:text-amber-300', badge: '3 prof' },
            { tab: 'tools',      icon: '🛠', title: 'Справочник',       desc: 'Карты ТО, моменты, ГСМ', color: 'text-slate-900 dark:text-white' },
            { tab: 'docs',       icon: '📚', title: 'Документация',     desc: '7 томов мануала', color: 'text-cyan-600 dark:text-cyan-300' },
            { tab: 'profile',    icon: '👤', title: 'Личный кабинет',   desc: 'Сертификат А4', color: 'text-emerald-600 dark:text-emerald-300' },
            { tab: 'instructor', icon: '👨‍🏫', title: 'Инструктор',      desc: 'Ведомость УКК', color: 'text-rose-600 dark:text-rose-300' },
            { tab: 's7studio',   icon: '💻', title: 'S7 TD Studio',     desc: 'ПЛК Siemens S7-300/400', color: 'text-sky-600 dark:text-sky-300' },
            { tab: 'hydraulic',  icon: '🔧', title: 'Гидростенд',       desc: 'ISO-схема, 6 разрезов', color: 'text-amber-600 dark:text-amber-300' }
        ];

        mount.innerHTML = `
            <div class="flex items-center justify-between border-b border-slate-200 dark:border-slate-700 pb-3 mb-4">
                <div>
                    <div class="text-xs font-extrabold text-amber-600 dark:text-amber-400 uppercase tracking-wider">Главное меню</div>
                    <div class="text-base font-black text-slate-900 dark:text-white mt-0.5">Куда вы хотите перейти?</div>
                </div>
                <button id="btnCloseMainMenu" type="button" class="bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-900 dark:text-white text-xs font-extrabold px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-600 transition">
                    ✕ Закрыть
                </button>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                ${items.map(it => `
                    <button data-switch-tab="${it.tab}" class="menu-nav-card w-full text-left p-3.5 rounded-xl flex items-start gap-3">
                        <span class="text-2xl leading-none mt-0.5">${it.icon}</span>
                        <span class="flex-1 min-w-0">
                            <span class="flex items-center justify-between gap-2">
                                <span class="text-sm font-black ${it.color} truncate">${it.title}</span>
                                ${it.badge ? `<span class="text-[10px] px-1.5 py-0.5 rounded bg-emerald-600 text-white font-bold whitespace-nowrap">${it.badge}</span>` : ''}
                            </span>
                            <span class="block text-xs text-slate-500 dark:text-slate-400 mt-0.5">${it.desc}</span>
                        </span>
                    </button>
                `).join('')}
            </div>
        `;

        const closeBtn = document.getElementById('btnCloseMainMenu');
        if (closeBtn) closeBtn.addEventListener('click', closeMainMenu);
    }

    function openMainMenu() {
        document.getElementById('mainDropdownMenu').classList.remove('hidden');
        document.getElementById('mainMenuBackdrop').classList.remove('hidden');
        document.getElementById('mainMenuChevron').style.transform = 'rotate(180deg)';
        document.getElementById('btnToggleMainMenu').setAttribute('aria-expanded', 'true');
    }
    function closeMainMenu() {
        document.getElementById('mainDropdownMenu').classList.add('hidden');
        document.getElementById('mainMenuBackdrop').classList.add('hidden');
        document.getElementById('mainMenuChevron').style.transform = 'rotate(0deg)';
        document.getElementById('btnToggleMainMenu').setAttribute('aria-expanded', 'false');
    }
    function toggleMainMenu() {
        const menu = document.getElementById('mainDropdownMenu');
        menu.classList.contains('hidden') ? openMainMenu() : closeMainMenu();
    }

    // === Тема ===
    function initTheme() {
        const saved = localStorage.getItem('drillsim_theme') || 'light';
        applyTheme(saved);
    }
    function applyTheme(name) {
        const isDark = name === 'dark';
        document.documentElement.classList.toggle('dark', isDark);
        const icon = document.getElementById('lblThemeIcon');
        if (icon) icon.textContent = isDark ? '☀️' : '🌙';
        localStorage.setItem('drillsim_theme', name);
    }
    function toggleTheme() {
        applyTheme(document.documentElement.classList.contains('dark') ? 'light' : 'dark');
    }

    // === Ошибки ===
    function showError(msg, hint = '', type = 'red') {
        const toast = document.getElementById('errorToastBanner');
        const overlay = document.getElementById('errorFlashOverlay');
        document.getElementById('errorToastMsg').textContent = msg;
        document.getElementById('errorToastHint').textContent = hint;
        toast.classList.remove('hidden');
        overlay.className = (type === 'red' ? 'fixed inset-0 z-40 flash-active' : 'fixed inset-0 z-40 flash-yellow-active');
        setTimeout(() => { overlay.className = 'fixed inset-0 z-40 pointer-events-none opacity-0'; }, 900);
    }

    // === Инициализация ===
    function init() {
        initTheme();
        buildMainMenu();

        document.getElementById('btnToggleMainMenu').addEventListener('click', toggleMainMenu);
        document.getElementById('mainMenuBackdrop').addEventListener('click', closeMainMenu);
        document.getElementById('btnThemeToggle').addEventListener('click', toggleTheme);
        document.getElementById('btnDismissError').addEventListener('click', () => {
            document.getElementById('errorToastBanner').classList.add('hidden');
        });
        document.getElementById('btnTopAuthStatus').addEventListener('click', () => {
            console.log('Открыть модалку профиля (будет на след. шаге)');
        });

        // Делегирование клика по кнопкам маршрутов
        document.body.addEventListener('click', (e) => {
            const tabBtn = e.target.closest('[data-switch-tab]');
            if (tabBtn) { e.preventDefault(); switchTab(tabBtn.dataset.switchTab); return; }

            const routeBtn = e.target.closest('[data-route]');
            if (routeBtn) {
                e.preventDefault();
                switchTab(routeBtn.dataset.route.replace('#/', ''));
            }
        });

        // Реакция на хэш (кнопки назад/вперёд)
        window.addEventListener('hashchange', () => {
            switchTab(location.hash.replace('#/', '') || 'home');
        });

        // Первичная вкладка
        switchTab(location.hash.replace('#/', '') || 'home');
    }

    return { init, registerTab, switchTab, showError, openMainMenu, closeMainMenu };
})();