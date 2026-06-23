import { useState } from 'react'
import dayjs from 'dayjs'
import styles from './Calendar.module.css'

const WEEKDAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S']

function buildCalendarGrid(ref) {
  const start = ref.startOf('month').startOf('week')
  const end = ref.endOf('month').endOf('week')
  const days = []
  let cur = start
  while (cur.isBefore(end) || cur.isSame(end, 'day')) {
    days.push(cur)
    cur = cur.add(1, 'day')
  }
  return days
}

export default function Calendar() {
  const today = dayjs()
  const [viewMonth, setViewMonth] = useState(today)
  const [yearMode, setYearMode] = useState(false)

  const grid = buildCalendarGrid(viewMonth)
  const monthLabel = viewMonth.format('MMM').toUpperCase()
  const yearLabel = viewMonth.format('YYYY')

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <button
          className={styles.navBtn}
          onClick={() => setViewMonth(m => yearMode ? m.subtract(1, 'year') : m.subtract(1, 'month'))}
        >
          ‹
        </button>

        <div className={styles.titleGroup}>
          {yearMode ? (
            <button className={`${styles.yearLabel} ${styles.active}`} onClick={() => setYearMode(false)}>
              {yearLabel}
            </button>
          ) : (
            <>
              <span className={styles.monthLabel}>{monthLabel}</span>
              <button className={styles.yearLabel} onClick={() => setYearMode(true)}>
                {yearLabel}
              </button>
            </>
          )}
        </div>

        <button
          className={styles.navBtn}
          onClick={() => setViewMonth(m => yearMode ? m.add(1, 'year') : m.add(1, 'month'))}
        >
          ›
        </button>
      </div>

      <div className={styles.grid}>
        {WEEKDAYS.map((d, i) => (
          <span key={i} className={styles.weekday}>{d}</span>
        ))}
        {grid.map((day, i) => {
          const isCurrentMonth = day.month() === viewMonth.month()
          const isToday = day.isSame(today, 'day')
          return (
            <span
              key={i}
              className={[
                styles.day,
                isCurrentMonth ? styles.currentMonth : styles.otherMonth,
                isToday ? styles.today : '',
              ].join(' ')}
            >
              {day.date()}
            </span>
          )
        })}
      </div>
    </div>
  )
}
