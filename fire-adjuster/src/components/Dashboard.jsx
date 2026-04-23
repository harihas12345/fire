import { useState, useEffect } from 'react'
import './Dashboard.css'

const STATUS_CONFIG = {
    submitted: { label: 'Submitted', color: '#ffd166', icon: '📨' },
    reviewing: { label: 'Under Review', color: '#ff6b35', icon: '🔍' },
    adjuster_assigned: { label: 'Adjuster Assigned', color: '#06d6a0', icon: '👤' },
    in_progress: { label: 'In Progress', color: '#4ecdc4', icon: '🔧' },
    resolved: { label: 'Resolved', color: '#06d6a0', icon: '✅' },
}

function Dashboard({ claims, onNewClaim }) {
    return (
        <div className="dashboard-page">
            <div className="dashboard-header">
                <div>
                    <h2>Your Claims</h2>
                    <p className="dashboard-subtitle">
                        {claims.length === 0
                            ? 'No claims yet. File one to get started.'
                            : `${claims.length} claim${claims.length > 1 ? 's' : ''} on file`}
                    </p>
                </div>
                <button className="btn btn-primary" onClick={onNewClaim}>
                    + New Claim
                </button>
            </div>

            {claims.length === 0 ? (
                <div className="empty-state glass-card">
                    <div className="empty-icon">📋</div>
                    <h3>No claims yet</h3>
                    <p>When you file a fire damage claim, it will appear here so you can track its progress.</p>
                    <button className="btn btn-primary" onClick={onNewClaim}>
                        File Your First Claim
                    </button>
                </div>
            ) : (
                <div className="claims-list">
                    {claims.map(claim => (
                        <ClaimCard key={claim.id} claim={claim} />
                    ))}
                </div>
            )}
        </div>
    )
}

function ClaimCard({ claim }) {
    const [expanded, setExpanded] = useState(false)
    const status = STATUS_CONFIG[claim.status] || STATUS_CONFIG.submitted

    // Simulate status progression
    const [currentStatus, setCurrentStatus] = useState(claim.status)
    useEffect(() => {
        const timer1 = setTimeout(() => setCurrentStatus('reviewing'), 3000)
        const timer2 = setTimeout(() => setCurrentStatus('adjuster_assigned'), 8000)
        return () => { clearTimeout(timer1); clearTimeout(timer2) }
    }, [])

    const s = STATUS_CONFIG[currentStatus] || status

    return (
        <div className="claim-card glass-card">
            <div className="claim-card-top" onClick={() => setExpanded(!expanded)} role="button" tabIndex={0} aria-expanded={expanded}>
                <div className="claim-id-section">
                    <span className="claim-id">{claim.id}</span>
                    <span className="claim-date">
                        {new Date(claim.submittedAt).toLocaleDateString('en-US', {
                            month: 'short', day: 'numeric', year: 'numeric'
                        })}
                    </span>
                </div>
                <div className="claim-location">
                    {claim.address}, {claim.city}
                </div>
                <div className="claim-status-badge" style={{ background: `${s.color}18`, color: s.color, borderColor: `${s.color}40` }}>
                    <span>{s.icon}</span> {s.label}
                </div>
                <div className={`expand-arrow ${expanded ? 'open' : ''}`}>▾</div>
            </div>

            {expanded && (
                <div className="claim-details">
                    <div className="detail-grid">
                        <div className="detail-item">
                            <span className="detail-label">Fire Type</span>
                            <span className="detail-value">{claim.fireType}</span>
                        </div>
                        <div className="detail-item">
                            <span className="detail-label">Fire Date</span>
                            <span className="detail-value">{claim.fireDate}</span>
                        </div>
                        <div className="detail-item">
                            <span className="detail-label">Severity</span>
                            <span className="detail-value">{claim.damageSeverity || 'N/A'}</span>
                        </div>
                        <div className="detail-item">
                            <span className="detail-label">Est. Loss</span>
                            <span className="detail-value">
                                {claim.estimatedLoss ? `$${Number(claim.estimatedLoss).toLocaleString()}` : 'N/A'}
                            </span>
                        </div>
                        <div className="detail-item">
                            <span className="detail-label">Affected Areas</span>
                            <span className="detail-value">{claim.damageAreas?.join(', ') || 'N/A'}</span>
                        </div>
                        <div className="detail-item">
                            <span className="detail-label">Policy</span>
                            <span className="detail-value">{claim.policyNumber || 'N/A'}</span>
                        </div>
                    </div>

                    <div className="status-timeline">
                        <h4>Claim Progress</h4>
                        <div className="timeline">
                            {Object.entries(STATUS_CONFIG).map(([key, val], i) => {
                                const statusKeys = Object.keys(STATUS_CONFIG)
                                const currentIdx = statusKeys.indexOf(currentStatus)
                                const isComplete = i <= currentIdx
                                const isCurrent = i === currentIdx
                                return (
                                    <div key={key} className={`timeline-step ${isComplete ? 'complete' : ''} ${isCurrent ? 'current' : ''}`}>
                                        <div className="timeline-dot" style={isComplete ? { background: val.color, borderColor: val.color } : {}} />
                                        <div className="timeline-info">
                                            <span className="timeline-label">{val.icon} {val.label}</span>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default Dashboard
