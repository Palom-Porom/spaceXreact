// D3 принимает координаты в порядке [долгота, широта].
export function coordinates(pad) {
    if (pad?.longitude == null || pad?.latitude == null) return null;
    const lon = Number(pad.longitude);
    const lat = Number(pad.latitude);
    if (!Number.isFinite(lon) || !Number.isFinite(lat) ||
        Math.abs(lon) > 180 || Math.abs(lat) > 90) return null;
    return [lon, lat];
}

// Объединяем список площадок с площадками из самих запусков.
// Map позволяет убрать повторы по идентификатору.
export function collectPads(pads, launches) {
    const byId = new Map();
    for (const pad of [...pads, ...launches.map(launch => launch.pad)]) {
        if (pad?.id == null) continue;
        const id = String(pad.id);
        if (!byId.has(id) || !coordinates(byId.get(id))) {
            byId.set(id, pad);
        }
    }
    return [...byId.values()].filter(pad => coordinates(pad));
}
