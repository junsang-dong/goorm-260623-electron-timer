import { useState } from 'react'
import Clock from '../Clock/Clock'
import Timer from '../Timer/Timer'
import Calendar from '../Calendar/Calendar'
import styles from './Widget.module.css'

export default function Widget() {
  const [flipped, setFlipped] = useState(false)

  const handleClose = () => window.electronAPI?.closeWindow()
  const handleMinimize = () => window.electronAPI?.minimizeWindow()

  return (
    <div className={styles.container}>
      <div className={styles.titleBar}>
        <div className={styles.trafficLights}>
          <button className={`${styles.dot} ${styles.close}`} onClick={handleClose} title="닫기" />
          <button className={`${styles.dot} ${styles.minimize}`} onClick={handleMinimize} title="최소화" />
        </div>
      </div>
      <div className={styles.panels}>
        <div
          className={styles.clockPanel}
          onClick={(e) => { if (!e.target.closest('button')) setFlipped(f => !f) }}
          title={flipped ? '시계로 돌아가기' : '타이머 열기'}
        >
          <div className={`${styles.flipCard} ${flipped ? styles.flipped : ''}`}>
            <div className={styles.flipFront}>
              <Clock />
            </div>
            <div className={styles.flipBack}>
              <Timer />
            </div>
          </div>
        </div>
        <div className={styles.calendarPanel}>
          <Calendar />
        </div>
      </div>
    </div>
  )
}
