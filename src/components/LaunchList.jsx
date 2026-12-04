import React from 'react';

export function LaunchList({ launches, activePadId, onSelect }) {
    return (
        <ul className="launch-list">
            {launches.map(launch => {
                const padId = launch.pad?.id == null ? null : String(launch.pad.id);
                return (
                    <li key={launch.id}>
                        <button type="button"
                            className={padId !== null && padId === activePadId ? 'active' : ''}
                            onMouseEnter={() => onSelect(padId)}
                            onMouseLeave={() => onSelect(null)}
                            onFocus={() => onSelect(padId)}
                            onBlur={() => onSelect(null)}
                            onClick={() => onSelect(padId)}>
                            <strong>{launch.name}</strong>
                            <span>{launch.pad?.name || 'Площадка не указана'}</span>
                        </button>
                    </li>
                );
            })}
        </ul>
    );
}
