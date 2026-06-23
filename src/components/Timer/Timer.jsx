import { useTimer } from '../../hooks/useTimer'
import styles from './Timer.module.css'

export default function Timer() {
  const { mm, ss, running, progress, start, pause, reset, setPreset, presets } = useTimer()

  const circumference = 2 * Math.PI * 54
  const dashOffset = circumference * (1 - progress)

  return (
    <div className={styles.wrapper}>
      <div className={styles.ringContainer}>
        <svg className={styles.ring} viewBox="0 0 120 120">
          <circle className={styles.ringTrack} cx="60" cy="60" r="54" />
          <circle
            className={styles.ringProgress}
            cx="60" cy="60" r="54"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
          />
        </svg>
        <div className={styles.timeDisplay}>
          <span className={styles.mm}>{mm}</span>
          <span className={styles.colon}>:</span>
          <span className={styles.ss}>{ss}</span>
        </div>
      </div>

      <div className={styles.controls}>
        {presets.map(m => (
          <button key={m} className={styles.preset} onClick={() => setPreset(m)}>
            {m}m
          </button>
        ))}
      </div>

      <div className={styles.actions}>
        <button className={styles.reset} onClick={reset}>↺</button>
        <button
          className={`${styles.startPause} ${running ? styles.pausing : styles.starting}`}
          onClick={running ? pause : start}
        >
          {running ? '⏸' : '▶'}
        </button>
      </div>
    </div>
  )
}
