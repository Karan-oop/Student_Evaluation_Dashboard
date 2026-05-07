import React, { useState } from 'react'

export default function StudentRow({ student, isRemoving, isTop, onUpdate, onDelete }) {
  const [editScore, setEditScore] = useState(String(student.score))
  const [saved, setSaved] = useState(false)
  const [scoreError, setScoreError] = useState('')

  const isPassed = student.score >= 33

  const handleSave = () => {
    const val = Number(editScore)
    if (isNaN(val) || val < 0 || val > 100) {
      setScoreError('0–100')
      return
    }
    setScoreError('')
    onUpdate(student.id, val)
    setSaved(true)
    setTimeout(() => setSaved(false), 1800)
  }

  const scoreColor = student.score >= 75 ? 'var(--green)' :
                     student.score >= 33 ? 'var(--peach)' : 'var(--red)'

  return (
    <tr className={[
      'student-row',
      isRemoving ? 'row-exit' : 'row-enter',
      isTop ? 'row-top' : '',
    ].join(' ')}>
      <td className="td-name">
        {isTop && <span className="crown" title="Top Scorer">♛</span>}
        <span className="student-name">{student.name}</span>
      </td>
      <td className="td-score">
        <span className="score-badge" style={{ color: scoreColor, borderColor: scoreColor }}>
          {student.score}
        </span>
      </td>
      <td className="td-status">
        <span className={`status-badge ${isPassed ? 'badge-pass' : 'badge-fail'}`}>
          {isPassed ? 'PASS' : 'FAIL'}
        </span>
      </td>
      <td className="td-update">
        <div className="update-row">
          <div className="update-field-wrap">
            <input
              className={`update-input ${scoreError ? 'input-err' : ''}`}
              type="number"
              min="0"
              max="100"
              value={editScore}
              onChange={e => { setEditScore(e.target.value); setScoreError('') }}
              onKeyDown={e => e.key === 'Enter' && handleSave()}
            />
            {scoreError && <span className="update-err">{scoreError}</span>}
          </div>
          <button
            className={`save-btn ${saved ? 'save-btn--saved' : ''}`}
            onClick={handleSave}
          >
            {saved ? '✓' : 'SAVE'}
          </button>
        </div>
      </td>
      <td className="td-delete">
        <button className="delete-btn" onClick={() => onDelete(student.id)}>
          DELETE
        </button>
      </td>
    </tr>
  )
}
