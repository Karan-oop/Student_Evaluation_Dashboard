import React from 'react'

export default function StatsCards({ stats }) {
  const cards = [
    {
      label: 'TOTAL STUDENTS',
      value: stats.total,
      icon: '◈',
      color: 'var(--peach)',
      desc: 'Enrolled this session',
    },
    {
      label: 'PASSED',
      value: stats.passed,
      icon: '◉',
      color: 'var(--green)',
      desc: 'Score',
    },
    {
      label: 'AVERAGE SCORE',
      value: stats.avg,
      icon: '◆',
      color: 'var(--aqua)',
      desc: 'Mean across all students',
    },
  ]

  return (
    <div className="stats-grid">
      {cards.map((card, i) => (
        <div className="stat-card" key={i} style={{ '--accent': card.color, '--delay': `${i * 0.1}s` }}>
          <div className="stat-top">
            <span className="stat-icon" style={{ color: card.color }}>{card.icon}</span>
            <span className="stat-label">{card.label}</span>
          </div>
          <div className="stat-value" style={{ color: card.color }}>{card.value}</div>
          <div className="stat-desc">{card.desc}</div>
          <div className="stat-bar">
            <div className="stat-bar-fill" style={{ background: card.color }} />
          </div>
        </div>
      ))}
    </div>
  )
}
