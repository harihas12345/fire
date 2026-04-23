import { useState } from 'react'
import './ClaimForm.css'

const STEPS = ['Location', 'Fire Details', 'Damage', 'Contact', 'Review']

const initialData = {
    address: '',
    city: '',
    state: '',
    zip: '',
    fireDate: '',
    fireTime: '',
    fireType: '',
    fireContained: '',
    fireDeptCalled: '',
    damageAreas: [],
    damageSeverity: '',
    damageDescription: '',
    estimatedLoss: '',
    fullName: '',
    phone: '',
    email: '',
    policyNumber: '',
    insuranceCompany: '',
    preferredContact: 'email',
}

const fireTypes = ['Electrical', 'Kitchen/Cooking', 'Wildfire', 'Arson', 'Lightning', 'Heating Equipment', 'Other']
const damageAreaOptions = ['Roof', 'Exterior Walls', 'Interior Rooms', 'Garage', 'Basement', 'Landscaping', 'Vehicles', 'Personal Property']
const severityLevels = ['Minor — Cosmetic damage', 'Moderate — Structural concerns', 'Major — Uninhabitable', 'Total Loss']

function ClaimForm({ onSubmit, onCancel }) {
    const [step, setStep] = useState(0)
    const [data, setData] = useState(initialData)
    const [errors, setErrors] = useState({})

    const update = (field, value) => {
        setData(prev => ({ ...prev, [field]: value }))
        if (errors[field]) setErrors(prev => ({ ...prev, [field]: null }))
    }

    const toggleDamageArea = (area) => {
        setData(prev => ({
            ...prev,
            damageAreas: prev.damageAreas.includes(area)
                ? prev.damageAreas.filter(a => a !== area)
                : [...prev.damageAreas, area],
        }))
    }

    const validate = () => {
        const e = {}
        if (step === 0) {
            if (!data.address.trim()) e.address = 'Required'
            if (!data.city.trim()) e.city = 'Required'
            if (!data.state.trim()) e.state = 'Required'
            if (!data.zip.trim()) e.zip = 'Required'
        } else if (step === 1) {
            if (!data.fireDate) e.fireDate = 'Required'
            if (!data.fireType) e.fireType = 'Select a type'
        } else if (step === 2) {
            if (data.damageAreas.length === 0) e.damageAreas = 'Select at least one'
            if (!data.damageSeverity) e.damageSeverity = 'Select severity'
        } else if (step === 3) {
            if (!data.fullName.trim()) e.fullName = 'Required'
            if (!data.email.trim()) e.email = 'Required'
            if (!data.phone.trim()) e.phone = 'Required'
        }
        setErrors(e)
        return Object.keys(e).length === 0
    }

    const next = () => { if (validate()) setStep(s => s + 1) }
    const prev = () => setStep(s => s - 1)
    const submit = () => onSubmit(data)

    return (
        <div className="claim-form-page">
            <div className="form-container glass-card">
                <div className="form-header">
                    <h2>File a Fire Claim</h2>
                    <p className="form-subtitle">Step {step + 1} of {STEPS.length}</p>
                </div>

                <div className="stepper">
                    {STEPS.map((label, i) => (
                        <div key={label} className={`step ${i < step ? 'done' : ''} ${i === step ? 'current' : ''}`}>
                            <div className="step-circle">
                                {i < step ? '✓' : i + 1}
                            </div>
                            <span className="step-label">{label}</span>
                        </div>
                    ))}
                </div>

                <div className="form-body">
                    {step === 0 && <StepLocation data={data} update={update} errors={errors} />}
                    {step === 1 && <StepFireDetails data={data} update={update} errors={errors} fireTypes={fireTypes} />}
                    {step === 2 && (
                        <StepDamage
                            data={data}
                            update={update}
                            errors={errors}
                            toggleDamageArea={toggleDamageArea}
                            damageAreaOptions={damageAreaOptions}
                            severityLevels={severityLevels}
                        />
                    )}
                    {step === 3 && <StepContact data={data} update={update} errors={errors} />}
                    {step === 4 && <StepReview data={data} />}
                </div>

                <div className="form-actions">
                    {step === 0 ? (
                        <button className="btn btn-ghost" onClick={onCancel}>Cancel</button>
                    ) : (
                        <button className="btn btn-ghost" onClick={prev}>← Back</button>
                    )}
                    {step < 4 ? (
                        <button className="btn btn-primary" onClick={next}>
                            Continue <span aria-hidden="true">→</span>
                        </button>
                    ) : (
                        <button className="btn btn-primary btn-submit" onClick={submit}>
                            🚀 Submit Claim
                        </button>
                    )}
                </div>
            </div>
        </div>
    )
}

/* ---- Step Components ---- */

function Field({ label, error, children }) {
    return (
        <div className="field">
            <label className="field-label">{label}</label>
            {children}
            {error && <span className="field-error">{error}</span>}
        </div>
    )
}

function StepLocation({ data, update, errors }) {
    return (
        <div className="step-content">
            <h3>Where did the fire occur?</h3>
            <Field label="Street Address" error={errors.address}>
                <input
                    className="input"
                    placeholder="123 Main Street"
                    value={data.address}
                    onChange={e => update('address', e.target.value)}
                />
            </Field>
            <div className="field-row">
                <Field label="City" error={errors.city}>
                    <input className="input" placeholder="Springfield" value={data.city} onChange={e => update('city', e.target.value)} />
                </Field>
                <Field label="State" error={errors.state}>
                    <input className="input" placeholder="IL" value={data.state} onChange={e => update('state', e.target.value)} />
                </Field>
                <Field label="ZIP Code" error={errors.zip}>
                    <input className="input" placeholder="62704" value={data.zip} onChange={e => update('zip', e.target.value)} />
                </Field>
            </div>
        </div>
    )
}

function StepFireDetails({ data, update, errors, fireTypes }) {
    return (
        <div className="step-content">
            <h3>Tell us about the fire</h3>
            <div className="field-row">
                <Field label="Date of Fire" error={errors.fireDate}>
                    <input className="input" type="date" value={data.fireDate} onChange={e => update('fireDate', e.target.value)} />
                </Field>
                <Field label="Approximate Time" error={errors.fireTime}>
                    <input className="input" type="time" value={data.fireTime} onChange={e => update('fireTime', e.target.value)} />
                </Field>
            </div>
            <Field label="Type of Fire" error={errors.fireType}>
                <div className="chip-group">
                    {fireTypes.map(t => (
                        <button
                            key={t}
                            type="button"
                            className={`chip ${data.fireType === t ? 'active' : ''}`}
                            onClick={() => update('fireType', t)}
                        >
                            {t}
                        </button>
                    ))}
                </div>
            </Field>
            <div className="field-row">
                <Field label="Was the fire contained?">
                    <div className="toggle-group">
                        {['Yes', 'No', 'Unsure'].map(v => (
                            <button key={v} type="button" className={`chip ${data.fireContained === v ? 'active' : ''}`} onClick={() => update('fireContained', v)}>{v}</button>
                        ))}
                    </div>
                </Field>
                <Field label="Fire department called?">
                    <div className="toggle-group">
                        {['Yes', 'No'].map(v => (
                            <button key={v} type="button" className={`chip ${data.fireDeptCalled === v ? 'active' : ''}`} onClick={() => update('fireDeptCalled', v)}>{v}</button>
                        ))}
                    </div>
                </Field>
            </div>
        </div>
    )
}

function StepDamage({ data, update, errors, toggleDamageArea, damageAreaOptions, severityLevels }) {
    return (
        <div className="step-content">
            <h3>Describe the damage</h3>
            <Field label="Affected Areas" error={errors.damageAreas}>
                <div className="chip-group">
                    {damageAreaOptions.map(a => (
                        <button
                            key={a}
                            type="button"
                            className={`chip ${data.damageAreas.includes(a) ? 'active' : ''}`}
                            onClick={() => toggleDamageArea(a)}
                        >
                            {a}
                        </button>
                    ))}
                </div>
            </Field>
            <Field label="Damage Severity" error={errors.damageSeverity}>
                <div className="severity-options">
                    {severityLevels.map(s => (
                        <button
                            key={s}
                            type="button"
                            className={`severity-btn ${data.damageSeverity === s ? 'active' : ''}`}
                            onClick={() => update('damageSeverity', s)}
                        >
                            {s}
                        </button>
                    ))}
                </div>
            </Field>
            <Field label="Additional Details">
                <textarea
                    className="input textarea"
                    placeholder="Describe any additional damage or concerns..."
                    rows={3}
                    value={data.damageDescription}
                    onChange={e => update('damageDescription', e.target.value)}
                />
            </Field>
            <Field label="Estimated Loss ($)">
                <input
                    className="input"
                    type="number"
                    placeholder="50000"
                    value={data.estimatedLoss}
                    onChange={e => update('estimatedLoss', e.target.value)}
                />
            </Field>
        </div>
    )
}

function StepContact({ data, update, errors }) {
    return (
        <div className="step-content">
            <h3>Your contact information</h3>
            <Field label="Full Name" error={errors.fullName}>
                <input className="input" placeholder="Jane Doe" value={data.fullName} onChange={e => update('fullName', e.target.value)} />
            </Field>
            <div className="field-row">
                <Field label="Email" error={errors.email}>
                    <input className="input" type="email" placeholder="jane@example.com" value={data.email} onChange={e => update('email', e.target.value)} />
                </Field>
                <Field label="Phone" error={errors.phone}>
                    <input className="input" type="tel" placeholder="(555) 123-4567" value={data.phone} onChange={e => update('phone', e.target.value)} />
                </Field>
            </div>
            <div className="field-row">
                <Field label="Policy Number">
                    <input className="input" placeholder="POL-123456" value={data.policyNumber} onChange={e => update('policyNumber', e.target.value)} />
                </Field>
                <Field label="Insurance Company">
                    <input className="input" placeholder="State Farm" value={data.insuranceCompany} onChange={e => update('insuranceCompany', e.target.value)} />
                </Field>
            </div>
            <Field label="Preferred Contact Method">
                <div className="toggle-group">
                    {['email', 'phone', 'text'].map(v => (
                        <button key={v} type="button" className={`chip ${data.preferredContact === v ? 'active' : ''}`} onClick={() => update('preferredContact', v)}>
                            {v.charAt(0).toUpperCase() + v.slice(1)}
                        </button>
                    ))}
                </div>
            </Field>
        </div>
    )
}

function StepReview({ data }) {
    return (
        <div className="step-content review">
            <h3>Review your claim</h3>
            <p className="review-note">Please verify all information before submitting.</p>
            <div className="review-grid">
                <ReviewSection title="📍 Location">
                    <p>{data.address}</p>
                    <p>{data.city}, {data.state} {data.zip}</p>
                </ReviewSection>
                <ReviewSection title="🔥 Fire Details">
                    <p>Date: {data.fireDate} {data.fireTime && `at ${data.fireTime}`}</p>
                    <p>Type: {data.fireType}</p>
                    <p>Contained: {data.fireContained || 'N/A'}</p>
                    <p>Fire Dept: {data.fireDeptCalled || 'N/A'}</p>
                </ReviewSection>
                <ReviewSection title="🏚️ Damage">
                    <p>Areas: {data.damageAreas.join(', ') || 'None selected'}</p>
                    <p>Severity: {data.damageSeverity || 'N/A'}</p>
                    {data.estimatedLoss && <p>Est. Loss: ${Number(data.estimatedLoss).toLocaleString()}</p>}
                    {data.damageDescription && <p>Notes: {data.damageDescription}</p>}
                </ReviewSection>
                <ReviewSection title="👤 Contact">
                    <p>{data.fullName}</p>
                    <p>{data.email} · {data.phone}</p>
                    {data.policyNumber && <p>Policy: {data.policyNumber}</p>}
                    {data.insuranceCompany && <p>Insurer: {data.insuranceCompany}</p>}
                    <p>Preferred: {data.preferredContact}</p>
                </ReviewSection>
            </div>
        </div>
    )
}

function ReviewSection({ title, children }) {
    return (
        <div className="review-section glass-card">
            <h4>{title}</h4>
            {children}
        </div>
    )
}

export default ClaimForm
