import { useState } from 'react'
import './AdjusterCard.css'

function AdjusterCard({ adjuster }) {
    const [expanded, setExpanded] = useState(false)

    const availClass =
        adjuster.availability === 'Available' ? 'avail-yes' : 'avail-busy'

    return (
        <div className={`adjuster-card glass-card ${expanded ? 'expanded' : ''}`}>
            <div
                className="adjuster-card-top"
                onClick={() => setExpanded(!expanded)}
                role="button"
                tabIndex={0}
                aria-expanded={expanded}
                onKeyDown={(e) => e.key === 'Enter' && setExpanded(!expanded)}
            >
                <div className="adjuster-avatar">
                    {adjuster.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="adjuster-info">
                    <h3 className="adjuster-name">{adjuster.name}</h3>
                    <p className="adjuster-title">{adjuster.title}</p>
                    <div className="adjuster-meta">
                        <span className="adjuster-cred">{adjuster.credentials}</span>
                        <span className="adjuster-dot">·</span>
                        <span>{adjuster.experience} yrs exp</span>
                        <span className="adjuster-dot">·</span>
                        <span>⭐ {adjuster.rating}</span>
                    </div>
                </div>
                <div className="adjuster-right">
                    <span className={`avail-badge ${availClass}`}>
                        {adjuster.availability}
                    </span>
                    <span className={`expand-chevron ${expanded ? 'open' : ''}`}>▾</span>
                </div>
            </div>

            {expanded && (
                <div className="adjuster-details">
                    <p className="adjuster-bio">{adjuster.bio}</p>
                    <div className="adjuster-detail-grid">
                        <div className="adj-detail">
                            <span className="adj-detail-label">Specialty</span>
                            <span className="adj-detail-value">{adjuster.specialty}</span>
                        </div>
                        <div className="adj-detail">
                            <span className="adj-detail-label">Region</span>
                            <span className="adj-detail-value">{adjuster.region}</span>
                        </div>
                        <div className="adj-detail">
                            <span className="adj-detail-label">Cases Handled</span>
                            <span className="adj-detail-value">{adjuster.casesHandled}+</span>
                        </div>
                        <div className="adj-detail">
                            <span className="adj-detail-label">Response Time</span>
                            <span className="adj-detail-value adj-highlight">{adjuster.responseTime}</span>
                        </div>
                        <div className="adj-detail">
                            <span className="adj-detail-label">Phone</span>
                            <span className="adj-detail-value">{adjuster.phone}</span>
                        </div>
                        <div className="adj-detail">
                            <span className="adj-detail-label">Email</span>
                            <span className="adj-detail-value">{adjuster.email}</span>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default AdjusterCard
