import React, { useEffect, useState } from 'react';
import { launches, launchpads } from '../api/spacex.js';
import { collectPads } from '../data.js';
import { demoLaunches, demoPads } from '../demo-data.js';
import { LaunchList } from './LaunchList.jsx';
import { WorldMap } from './WorldMap.jsx';

const isDemo = new URLSearchParams(window.location.search).get('demo') === '1';

export function App() {
    const [launchList, setLaunchList] = useState([]);
    const [pads, setPads] = useState([]);
    const [activePadId, setActivePadId] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // useEffect выполняется после первого отображения компонента.
    useEffect(() => {
        async function loadData() {
            try {
                const items = isDemo ? demoLaunches : await launches();
                const sites = isDemo ? demoPads : await launchpads();
                setLaunchList(items);
                setPads(collectPads(sites, items));
            } catch (e) {
                setError(e.message);
            } finally {
                setLoading(false);
            }
        }
        loadData();
    }, []);

    const activePad = pads.find(pad => String(pad.id) === activePadId);

    return (
        <main>
            <header>
                <h1>SpaceX Stats</h1>
                <a href={isDemo ? './' : '?demo=1'}>
                    {isDemo ? 'Реальные данные' : 'Деморежим'}
                </a>
            </header>
            {isDemo && <p className="notice">ДЕМО — учебные данные, не ответы API</p>}
            {loading && <p>Загрузка данных...</p>}
            {error && <p className="error">{error} <a href="?demo=1">Открыть деморежим</a></p>}
            <div className="layout">
                <section>
                    <h2>Запуски ({launchList.length})</h2>
                    <LaunchList launches={launchList} activePadId={activePadId}
                        onSelect={setActivePadId} />
                </section>
                <section>
                    <h2>Стартовые площадки ({pads.length})</h2>
                    <WorldMap pads={pads} activePadId={activePadId}
                        onSelect={setActivePadId} />
                    <p className="details">
                        {activePad ? activePad.name : 'Наведите курсор на запуск или точку карты'}
                    </p>
                </section>
            </div>
        </main>
    );
}
