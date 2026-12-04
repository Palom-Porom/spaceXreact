// Учебные записи для демонстрации интерфейса без доступа к API.
// Это НЕ реальные записи о запусках.
export const demoPads = [
    { id: 1, name: 'Kennedy Space Center — LC-39A', latitude: 28.608, longitude: -80.604 },
    { id: 2, name: 'Vandenberg — SLC-4E', latitude: 34.632, longitude: -120.611 },
    { id: 3, name: 'Starbase — Boca Chica', latitude: 25.997, longitude: -97.157 },
];
export const demoLaunches = [
    { id: 'demo-1', name: 'Учебный запуск A', pad: demoPads[0] },
    { id: 'demo-2', name: 'Учебный запуск B', pad: demoPads[1] },
    { id: 'demo-3', name: 'Учебный запуск C', pad: demoPads[2] },
    { id: 'demo-4', name: 'Учебный запуск D', pad: demoPads[0] },
];
