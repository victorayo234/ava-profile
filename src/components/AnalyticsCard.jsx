import React from "react";

function AnalyticsCard({ profiles }) {
    if (profiles.length === 0) return null;

    // Calculate Experience Distribution
    const experienceCount = profiles.reduce((acc, p) => {
        acc[p.experience] = (acc[p.experience] || 0) + 1;
        return acc;
    }, {});

    // Calculate Status Distribution
    const statusCount = profiles.reduce((acc, p) => {
        acc[p.status || "Available"] = (acc[p.status || "Available"] || 0) + 1;
        return acc;
    }, {});

    // Calculate Top Skills
    const allSkills = profiles.flatMap(p => p.skills || []);
    const skillCount = allSkills.reduce((acc, s) => {
        const name = typeof s === 'object' ? s.name : s;
        if (name) acc[name] = (acc[name] || 0) + 1;
        return acc;
    }, {});

    const topSkills = Object.entries(skillCount)
        .sort(([, a], [, b]) => b - a)
        .slice(0, 5);

    // Calculate Pipeline Distribution
    const pipelineCount = profiles.reduce((acc, p) => {
        const name = p.pipeline || "Unassigned";
        acc[name] = (acc[name] || 0) + 1;
        return acc;
    }, {});

    const getPercentage = (count) => (count / profiles.length) * 100;

    return (
        <div className="analytics-section">
            <div className="analytics-grid">
                <div className="analytics-card">
                    <h4>Talent Experience</h4>
                    <div className="chart-container">
                        {Object.entries(experienceCount).map(([level, count]) => (
                            <div key={level} className="chart-row">
                                <span className="chart-label">{level}</span>
                                <div className="chart-bar-bg">
                                    <div className="chart-bar-fill" style={{ width: `${getPercentage(count)}%` }}></div>
                                </div>
                                <span className="chart-value">{count}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="analytics-card">
                    <h4>Candidate Status</h4>
                    <div className="chart-container">
                        {Object.entries(statusCount).map(([status, count]) => (
                            <div key={status} className="chart-row">
                                <span className="chart-label">{status}</span>
                                <div className={`chart-bar-bg status-${status.toLowerCase().replace(" ", "-")}`}>
                                    <div className="chart-bar-fill" style={{ width: `${getPercentage(count)}%` }}></div>
                                </div>
                                <span className="chart-value">{count}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="analytics-card">
                    <h4>Pipeline Distribution</h4>
                    <div className="chart-container">
                        {Object.entries(pipelineCount).map(([name, count]) => (
                            <div key={name} className="chart-row">
                                <span className="chart-label">{name}</span>
                                <div className="chart-bar-bg">
                                    <div className="chart-bar-fill" style={{ width: `${getPercentage(count)}%`, background: 'var(--accent)' }}></div>
                                </div>
                                <span className="chart-value">{count}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="analytics-card">
                    <h4>Top 5 Skills</h4>
                    <div className="chart-container">
                        {topSkills.map(([name, count]) => (
                            <div key={name} className="chart-row">
                                <span className="chart-label">{name}</span>
                                <div className="chart-bar-bg">
                                    <div className="chart-bar-fill" style={{ width: `${getPercentage(count)}%`, background: 'linear-gradient(90deg, var(--primary), var(--accent))' }}></div>
                                </div>
                                <span className="chart-value">{count}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AnalyticsCard;
