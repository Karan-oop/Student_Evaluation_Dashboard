import React, { useState, useMemo, useCallback } from 'react'
import { useLocalStorage } from './hooks/useLocalStorage'
import Header from './components/Header'
import AddStudentForm from './components/AddStudentForm'
import StatsCards from './components/StatsCards'
import StudentTable from './components/StudentTable'
import './styles/dashboard.css'

let idCounter = Date.now()

export default function App() {
  const [students, setStudents] = useLocalStorage('sed_students', [])
  const [removingIds, setRemovingIds] = useState(new Set())
  const [searchQuery, setSearchQuery] = useState('')
  const [sortOrder, setSortOrder] = useState('none') // 'none' | 'asc' | 'desc'
  const [showClearConfirm, setShowClearConfirm] = useState(false)

  const addStudent = useCallback((name, score) => {
    const newStudent = {
      id: ++idCounter,
      name: name.trim(),
      score: Number(score),
      createdAt: Date.now(),
    }
    setStudents(prev => [newStudent, ...prev])
  }, [setStudents])

  const updateScore = useCallback((id, newScore) => {
    setStudents(prev =>
      prev.map(s => s.id === id ? { ...s, score: Number(newScore) } : s)
    )
  }, [setStudents])

  const deleteStudent = useCallback((id) => {
    setRemovingIds(prev => new Set([...prev, id]))
    setTimeout(() => {
      setStudents(prev => prev.filter(s => s.id !== id))
      setRemovingIds(prev => {
        const next = new Set(prev)
        next.delete(id)
        return next
      })
    }, 450)
  }, [setStudents])

  const clearAll = useCallback(() => {
    setShowClearConfirm(true)
  }, [])

  const confirmClear = useCallback(() => {
    setStudents([])
    setShowClearConfirm(false)
  }, [setStudents])

  const stats = useMemo(() => {
    const total = students.length
    const passed = students.filter(s => s.score >= 33).length
    const avg = total > 0
      ? (students.reduce((sum, s) => sum + s.score, 0) / total).toFixed(1)
      : '0.0'
    return { total, passed, avg }
  }, [students])

  const topScorerId = useMemo(() => {
    if (students.length === 0) return null
    return students.reduce((top, s) => s.score > top.score ? s : top, students[0]).id
  }, [students])

  const filteredAndSorted = useMemo(() => {
    let result = students.filter(s =>
      s.name.toLowerCase().includes(searchQuery.toLowerCase())
    )
    if (sortOrder === 'asc') result = [...result].sort((a, b) => a.score - b.score)
    else if (sortOrder === 'desc') result = [...result].sort((a, b) => b.score - a.score)
    return result
  }, [students, searchQuery, sortOrder])

  const cycleSort = () => {
    setSortOrder(prev =>
      prev === 'none' ? 'desc' : prev === 'desc' ? 'asc' : 'none'
    )
  }

  return (
    <div className="app-root">
      <div className="bg-grid" />
      <div className="bg-orbs">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
      </div>

      <div className="dashboard-container">
        <Header />
        <AddStudentForm onAdd={addStudent} />
        <StatsCards stats={stats} />

        <div className="table-controls">
          <div className="search-wrapper">
            <span className="search-icon">⌕</span>
            <input
              className="search-input"
              type="text"
              placeholder="Search by student name..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button className="search-clear" onClick={() => setSearchQuery('')}>✕</button>
            )}
          </div>
          <div className="control-actions">
            <button className="sort-btn" onClick={cycleSort}>
              <span className="sort-icon">
                {sortOrder === 'none' ? '⇅' : sortOrder === 'desc' ? '↓' : '↑'}
              </span>
              {sortOrder === 'none' ? 'Sort' : sortOrder === 'desc' ? 'High → Low' : 'Low → High'}
            </button>
            {students.length > 0 && (
              <button className="clear-btn" onClick={clearAll}>
                ✕ Clear All
              </button>
            )}
          </div>
        </div>

        <StudentTable
          students={filteredAndSorted}
          removingIds={removingIds}
          topScorerId={topScorerId}
          onUpdate={updateScore}
          onDelete={deleteStudent}
        />
      </div>

      {showClearConfirm && (
        <div className="modal-overlay" onClick={() => setShowClearConfirm(false)}>
          <div className="confirm-modal" onClick={e => e.stopPropagation()}>
            <div className="modal-icon">⚠</div>
            <h3 className="modal-title">CLEAR ALL DATA?</h3>
            <p className="modal-desc">
              This will permanently delete all <strong>{students.length}</strong> student records.
              This action cannot be undone.
            </p>
            <div className="modal-actions">
              <button className="modal-cancel" onClick={() => setShowClearConfirm(false)}>
                Cancel
              </button>
              <button className="modal-confirm" onClick={confirmClear}>
                Confirm Clear
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
