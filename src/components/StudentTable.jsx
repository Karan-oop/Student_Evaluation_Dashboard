import React from 'react'
import StudentRow from './StudentRow'

export default function StudentTable({ students, removingIds, topScorerId, onUpdate, onDelete }) {
  if (students.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">◈</div>
        <p className="empty-title">NO RECORDS FOUND</p>
        <p className="empty-sub">Add students using the form above to populate the dashboard</p>
      </div>
    )
  }

  return (
    <div className="table-wrapper">
      <div className="table-scroll">
        <table className="student-table">
          <thead>
            <tr>
              <th className="th-name">STUDENT NAME</th>
              <th className="th-score">SCORE</th>
              <th className="th-status">STATUS</th>
              <th className="th-update">UPDATE SCORE</th>
              <th className="th-delete">ACTION</th>
            </tr>
          </thead>
          <tbody>
            {students.map(student => (
              <StudentRow
                key={student.id}
                student={student}
                isRemoving={removingIds.has(student.id)}
                isTop={student.id === topScorerId}
                onUpdate={onUpdate}
                onDelete={onDelete}
              />
            ))}
          </tbody>
        </table>
      </div>
      <div className="table-footer">
        <span className="footer-count">
          Showing {students.length} record{students.length !== 1 ? 's' : ''}
        </span>
        <span className="footer-sys">SED-SYSTEM ONLINE</span>
      </div>
    </div>
  )
}
