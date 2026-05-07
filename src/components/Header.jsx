import React, { useEffect, useState } from 'react'

export default function Header() {
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const pad = n => String(n).padStart(2, '0')
  const timeStr = `${pad(time.getHours())}:${pad(time.getMinutes())}:${pad(time.getSeconds())}`
  const dateStr = time.toLocaleDateString('en-US', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' })

  return (
    <header className="header">
      <div className="header-left">
        <div className="header-badge">
          <span className="pulse-dot" />
          LIVE
        </div>
        <div className="header-brand">
          <div className="brand-line" />
          <div>
            <h1 className="header-title">STUDENT EVALUATION</h1>
            <p className="header-subtitle">Academic Terminal — Scoreboard System</p>
          </div>
        </div>
      </div>
      <div className="header-right">
        <div className="clock-display">
          <div className="clock-time">{timeStr}</div>
          <div className="clock-date">{dateStr}</div>
        </div>
      </div>
    </header>
  )
}
