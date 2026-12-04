const BASE_URL = 'https://ll.thespacedevs.com/2.3.0/';
const CACHE_TIME = 30 * 60 * 1000;

// Запрос к API. Кеш на 30 минут экономит ограниченные запросы.
async function request(path, params = {}) {
    const url = new URL(path, BASE_URL);
    url.search = new URLSearchParams(params).toString();
    const key = 'spacex-react:' + url;

    try {
        const saved = JSON.parse(localStorage.getItem(key));
        if (saved && Date.now() - saved.time < CACHE_TIME) {
            return saved.data;
        }
    } catch { /* Если кеш недоступен, просто запрашиваем API. */ }

    const response = await fetch(url);
    if (response.status === 429) {
        throw new Error('Превышен лимит запросов API. Попробуйте позже.');
    }
    if (!response.ok) {
        throw new Error('Ошибка API: HTTP ' + response.status);
    }
    const data = await response.json();

    try {
        localStorage.setItem(key, JSON.stringify({ time: Date.now(), data }));
    } catch { /* Работа без кеша тоже возможна. */ }
    return data;
}

// 80 последних завершённых запусков SpaceX (идентификатор агентства 121).
export async function launches() {
    const data = await request('launches/previous/', {
        lsp__id: 121, limit: 80, ordering: '-net', mode: 'normal',
    });
    return data.results;
}

// Все стартовые площадки SpaceX, включая следующие страницы ответа.
export async function launchpads() {
    const pads = [];
    let offset = 0;
    while (true) {
        const data = await request('pads/', {
            agencies_ids: 121, limit: 100, offset, ordering: 'id',
        });
        pads.push(...data.results);
        if (!data.next) return pads;
        if (!data.results.length) throw new Error('Ошибка пагинации API');
        offset += data.results.length;
    }
}

export function launchpad(id) {
    return request(`pads/${id}/`);
}
