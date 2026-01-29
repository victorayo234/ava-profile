import React from 'react';
import './KanbanBoard.css';

const STATUS_COLUMNS = [
    { id: 'Available', label: 'Available', color: '#10b981' },
    { id: 'In Interview', label: 'In Interview', color: '#3b82f6' },
    { id: 'Hired', label: 'Hired', color: '#8b5cf6' },
    { id: 'On Hold', label: 'On Hold', color: '#f59e0b' }
];

const KanbanBoard = ({ profiles, updateStatus, onCardClick }) => {
    return (
        <div className="kanban-container">
            <div className="kanban-board">
                {STATUS_COLUMNS.map(column => (
                    <div key={column.id} className="kanban-column">
                        <div className="column-header" style={{ borderTop: `4px solid ${column.color}` }}>
                            <h3>{column.label}</h3>
                            <span className="count">
                                {profiles.filter(p => p.status === column.id).length}
                            </span>
                        </div>

                        <div className="column-cards">
                            {profiles
                                .filter(p => p.status === column.id)
                                .map(profile => (
                                    <div
                                        key={profile.id}
                                        className="kanban-card"
                                        onClick={() => onCardClick(profile)}
                                    >
                                        <div className="kanban-card-header">
                                            <h4>{profile.name}</h4>
                                            <span className="kanban-role">{profile.role}</span>
                                        </div>

                                        <div className="kanban-skills">
                                            {profile.skills.slice(0, 2).map((s, i) => (
                                                <span key={i} className="mini-skill">
                                                    {typeof s === 'object' ? s.name : s}
                                                </span>
                                            ))}
                                            {profile.skills.length > 2 && (
                                                <span className="mini-skill">+{profile.skills.length - 2}</span>
                                            )}
                                        </div>

                                        <div className="kanban-actions" onClick={(e) => e.stopPropagation()}>
                                            <select
                                                value={profile.status}
                                                onChange={(e) => updateStatus(profile.id, e.target.value)}
                                                className="status-mini-select"
                                            >
                                                {STATUS_COLUMNS.map(col => (
                                                    <option key={col.id} value={col.id}>{col.label}</option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>
                                ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default KanbanBoard;
