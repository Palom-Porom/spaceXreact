import React from 'react';
import { geoNaturalEarth1, geoPath } from 'd3';
import world from '../geo.json';
import { coordinates } from '../data.js';

const width = 900;
const height = 480;
// D3 вычисляет положение стран и площадок на плоской карте.
const projection = geoNaturalEarth1()
    .fitExtent([[10, 10], [width - 10, height - 10]], { type: 'Sphere' });
const path = geoPath(projection);
const countryPaths = world.features.map(country => path(country));

export function WorldMap({ pads, activePadId, onSelect }) {
    const activePad = pads.find(pad => String(pad.id) === activePadId);
    const activePoint = activePad ? projection(coordinates(activePad)) : null;

    return (
        <svg className="world-map" viewBox={`0 0 ${width} ${height}`}
            role="img" aria-label="Карта стартовых площадок SpaceX">
            <path d={path({ type: 'Sphere' })} className="ocean" />
            {countryPaths.map((d, index) => (
                <path key={index} d={d} className="country" />
            ))}
            {pads.map(pad => {
                const id = String(pad.id);
                const [x, y] = projection(coordinates(pad));
                return (
                    <circle key={id} cx={x} cy={y} r={4} className="pad"
                        onMouseEnter={() => onSelect(id)}
                        onMouseLeave={() => onSelect(null)}
                        onClick={() => onSelect(id)}>
                        <title>{pad.name}</title>
                    </circle>
                );
            })}
            {/* Рисуем подсветку поверх всех точек, не перехватывая мышь. */}
            {activePoint && <circle cx={activePoint[0]} cy={activePoint[1]}
                r={9} className="active-pad" pointerEvents="none" />}
        </svg>
    );
}
