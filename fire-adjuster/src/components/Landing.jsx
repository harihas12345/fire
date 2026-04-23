import { useState, useEffect } from 'react'
import AdjusterCard from './AdjusterCard'
import './Landing.css'

const API_URL = import.meta.env.VITE_API_URL || ''

const features = [
    {
        icon: '⚡',
        title: 'Instant Response',
        desc: 'Get matched with a licensed adjuster within minutes of filing your claim.',
    },
    {
        icon: '📋',
        title: 'Easy Documentation',
        desc: 'Our guided form walks you through everything — no insurance jargon.',
    },
    {
        icon: '📍',
        title: 'Local Adjusters',
        desc: 'We connect you with adjusters who know your area and local regulations.',
    },
    {
        icon: '🔒',
        title: 'Secure & Private',
        desc: 'Your data is encrypted and only shared with your assigned adjuster.',
    },
]

const steps = [
    { num: '01', title: 'Report the Fire', desc: 'Tell us where and when the fire occurred.' },
    { num: '02', title: 'Describe Damage', desc: 'Walk through the damage details step by step.' },
    { num: '03', title: 'Get Matched', desc: 'We assign a licensed adjuster to your case.' },
    { num: '04', title: 'Get Settled', desc: 'Your adjuster handles the rest. You focus on recovery.' },
]

function Landing({ onStart }) {
    const [adjusters, setAdjusters] = useState([])
    const [adjustersLoading, setAdjustersLoading] = useState(true)
    const [adjustersError, setAdjustersError] = useState(null)

    useEffect(() => {
        if (!API_URL) {
            // Fallback demo data when no API is configured
            setAdjusters([
                { adjusterId: 'ADJ-001', name: 'Sarah Mitchell', title: 'Senior Fire Claims Adjuster', credentials: 'CPCU, AIC', experience: 12, specialty: 'Residential fire damage', rating: 4.9, casesHandled: 340, bio: 'Sarah specializes in residential fire claims with over a decade of experience helping families recover.', availability: 'Available', responseTime: '< 15 min', region: 'Northeast', phone: '(555) 201-0001', email: 'sarah.mitchell@fireguard.example.com' },
                { adjusterId: 'ADJ-002', name: 'Marcus Chen', title: 'Commercial Fire Specialist', credentials: 'CPCU, ARM', experience: 15, specialty: 'Commercial & industrial fire damage', rating: 4.8, casesHandled: 510, bio: 'Marcus brings 15 years of expertise in commercial fire claims, from small businesses to large industrial facilities.', availability: 'Available', responseTime: '< 20 min', region: 'West Coast', phone: '(555) 201-0002', email: 'marcus.chen@fireguard.example.com' },
                { adjusterId: 'ADJ-003', name: 'Diana Reeves', title: 'Wildfire Claims Expert', credentials: 'AIC, CFDP', experience: 9, specialty: 'Wildfire & natural disaster claims', rating: 4.9, casesHandled: 275, bio: 'Diana is a wildfire claims specialist who has worked extensively in California and Colorado.', availability: 'On Assignment', responseTime: '< 30 min', region: 'West / Mountain', phone: '(555) 201-0003', email: 'diana.reeves@fireguard.example.com' },
                { adjusterId: 'ADJ-004', name: 'James Okafor', title: 'Fire Investigation Adjuster', credentials: 'IAAI-CFI, CPCU', experience: 18, specialty: 'Fire origin & cause investigation', rating: 4.7, casesHandled: 620, bio: 'James is a certified fire investigator and adjuster with nearly two decades of experience.', availability: 'Available', responseTime: '< 15 min', region: 'Southeast', phone: '(555) 201-0004', email: 'james.okafor@fireguard.example.com' },
                { adjusterId: 'ADJ-005', name: 'Elena Vasquez', title: 'Residential Recovery Specialist', credentials: 'AIC, AINS', experience: 7, specialty: 'Residential fire & smoke damage', rating: 4.8, casesHandled: 190, bio: 'Elena focuses on helping homeowners through the entire recovery process. Bilingual (English/Spanish).', availability: 'Available', responseTime: '< 10 min', region: 'Southwest', phone: '(555) 201-0005', email: 'elena.vasquez@fireguard.example.com' },
            ])
            setAdjustersLoading(false)
            return
        }

        fetch(`${API_URL}/adjusters`)
            .then(res => res.json())
            .then(data => {
                setAdjusters(data)
                setAdjustersLoading(false)
            })
            .catch(err => {
                console.error('Failed to load adjusters:', err)
                setAdjustersError('Could not load adjusters')
                setAdjustersLoading(false)
            })
    }, [])
    return (
        <div className="landing">
            <section className="hero">
                <div className="hero-content">
                    <div className="hero-badge">🔥 Fire Damage? We've got you.</div>
                    <h1 className="hero-title">
                        Get an Insurance Adjuster
                        <span className="hero-highlight"> in Minutes</span>
                    </h1>
                    <p className="hero-subtitle">
                        When fire strikes, every minute counts. FireGuard connects you with
                        licensed insurance adjusters fast — so you can focus on what matters.
                    </p>
                    <div className="hero-actions">
                        <button className="btn btn-primary btn-lg" onClick={onStart}>
                            File a Claim Now
                            <span className="btn-arrow" aria-hidden="true">→</span>
                        </button>
                        <button className="btn btn-ghost btn-lg" onClick={() => {
                            document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })
                        }}>
                            How It Works
                        </button>
                    </div>
                    <div className="hero-stats">
                        <div className="stat">
                            <span className="stat-value">2,400+</span>
                            <span className="stat-label">Claims Processed</span>
                        </div>
                        <div className="stat-divider" />
                        <div className="stat">
                            <span className="stat-value">&lt; 15 min</span>
                            <span className="stat-label">Avg. Response Time</span>
                        </div>
                        <div className="stat-divider" />
                        <div className="stat">
                            <span className="stat-value">98%</span>
                            <span className="stat-label">Satisfaction Rate</span>
                        </div>
                    </div>
                </div>
                <div className="hero-visual" aria-hidden="true">
                    <div className="hero-card glass-card">
                        <div className="hero-card-header">
                            <div className="pulse-dot" />
                            <span>Adjuster En Route</span>
                        </div>
                        <div className="hero-card-body">
                            <div className="hero-card-name">Sarah Mitchell, CPCU</div>
                            <div className="hero-card-detail">Licensed Fire Adjuster</div>
                            <div className="hero-card-eta">ETA: 12 minutes</div>
                        </div>
                        <div className="hero-card-progress">
                            <div className="progress-bar">
                                <div className="progress-fill" style={{ width: '65%' }} />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="features" id="features">
                <h2 className="section-title">Why FireGuard?</h2>
                <div className="features-grid">
                    {features.map((f) => (
                        <div key={f.title} className="feature-card glass-card">
                            <div className="feature-icon">{f.icon}</div>
                            <h3>{f.title}</h3>
                            <p>{f.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="how-it-works" id="how-it-works">
                <h2 className="section-title">How It Works</h2>
                <div className="steps-grid">
                    {steps.map((s) => (
                        <div key={s.num} className="step-card">
                            <div className="step-num">{s.num}</div>
                            <h3>{s.title}</h3>
                            <p>{s.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="adjusters-section" id="adjusters">
                <h2 className="section-title">Our Adjusters</h2>
                <p className="section-subtitle">
                    Click any adjuster to see their full profile, specialties, and contact details.
                </p>
                {adjustersLoading ? (
                    <div className="adjusters-loading">
                        <div className="spinner" />
                        <p>Loading adjusters...</p>
                    </div>
                ) : adjustersError ? (
                    <div className="adjusters-error glass-card">
                        <p>{adjustersError}</p>
                    </div>
                ) : (
                    <div className="adjusters-list">
                        {adjusters.map(adj => (
                            <AdjusterCard key={adj.adjusterId} adjuster={adj} />
                        ))}
                    </div>
                )}
            </section>

            <section className="cta-section">
                <div className="cta-card glass-card">
                    <h2>Ready to get help?</h2>
                    <p>File your fire damage claim in under 5 minutes. No paperwork, no hassle.</p>
                    <button className="btn btn-primary btn-lg" onClick={onStart}>
                        Start Your Claim
                        <span className="btn-arrow" aria-hidden="true">→</span>
                    </button>
                </div>
            </section>

            <footer className="footer">
                <p>© 2026 FireGuard. Helping communities recover, one claim at a time.</p>
            </footer>
        </div>
    )
}

export default Landing
