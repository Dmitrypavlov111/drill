const API = {
    async post(endpoint, data) {
        try {
            const res = await fetch('./backend/' + endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
            return await res.json();
        } catch (e) {
            console.error('API error:', e);
            return { ok: false, error: 'Ошибка сети. Проверьте соединение.' };
        }
    }
};