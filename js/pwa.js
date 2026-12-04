// Регистрируем Service Worker ТОЛЬКО на http/https
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js')
            .then(() => console.log('✅ Service Worker активирован'))
            .catch(err => console.warn('⚠️ SW не зарегистрирован:', err.message));
    });
}

// Кнопка установки PWA (появится, если браузер поддерживает)
let _deferredPrompt = null;
window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    _deferredPrompt = e;
    console.log('💡 PWA-установка доступна');
});

async function triggerPwaInstall() {
    if (!_deferredPrompt) {
        alert('Установка недоступна. Откройте сайт в Chrome или Edge.');
        return;
    }
    _deferredPrompt.prompt();
    const { outcome } = await _deferredPrompt.userChoice;
    console.log('PWA выбор:', outcome);
    _deferredPrompt = null;
}
window.triggerPwaInstall = triggerPwaInstall;