import React, { useState } from 'react'

export default function AddStudentForm({ onAdd }) {
  const [name, setName] = useState('')
  const [score, setScore] = useState('')
  const [errors, setErrors] = useState({})
  const [success, setSuccess] = useState(false)

  const validate = () => {
    const errs = {}
    if (!name.trim()) errs.name = 'Name is required'
    if (score === '') errs.score = 'Score is required'
    else if (isNaN(score) || Number(score) < 0 || Number(score) > 100)
      errs.score = 'Score must be 0–100'
    return errs
  }

  const handleAdd = () => {
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }
    onAdd(name, score)
    setName('')
    setScore('')
    setErrors({})
    setSuccess(true)
    setTimeout(() => setSuccess(false), 2000)
  }

  const handleKey = (e) => {
    if (e.key === 'Enter') handleAdd()
  }

  return (
    <section className="add-panel">
      <div className="panel-header">
        <span className="panel-tag">INPUT TERMINAL</span>
        <h2 className="panel-title">Register Student</h2>
      </div>
      <div className="add-form">
        <div className="field-group">
          <div className={`field-wrap ${errors.name ? 'field-error' : ''}`}>
            <label className="field-label">STUDENT NAME</label>
            <input
              className="field-input"
              type="text"
              placeholder="Enter full name..."
              value={name}
              onChange={e => { setName(e.target.value); setErrors(p => ({ ...p, name: '' })) }}
              onKeyDown={handleKey}
            />
            {errors.name && <span className="error-msg">{errors.name}</span>}
          </div>
          <div className={`field-wrap field-wrap--sm ${errors.score ? 'field-error' : ''}`}>
            <label className="field-label">SCORE (0–100)</label>
            <input
              className="field-input"
              type="number"
              placeholder="00"
              min="0"
              max="100"
              value={score}
              onChange={e => { setScore(e.target.value); setErrors(p => ({ ...p, score: '' })) }}
              onKeyDown={handleKey}
            />
            {errors.score && <span className="error-msg">{errors.score}</span>}
          </div>
          <button
            className={`add-btn ${success ? 'add-btn--success' : ''}`}
            onClick={handleAdd}
          >
            {success ? '✓ ADDED' : '+ ADD'}
          </button>
        </div>
      </div>
    </section>
  )
}
