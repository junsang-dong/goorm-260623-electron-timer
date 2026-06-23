import { useClock } from '../../hooks/useClock'
import styles from './Clock.module.css'

export default function Clock() {
  const now = useClock()
  const hours = now.format('HH')
  const minutes = now.format('mm')
  const ampm = now.format('A')

  return (
    <div className={styles.wrapper}>
      <div className={styles.timeDisplay}>
        <span className={styles.hours}>{hours}</span>
        <span className={styles.colon}>:</span>
        <span className={styles.minutes}>{minutes}</span>
      </div>
      <div className={styles.ampm}>{ampm}</div>
    </div>
  )
}
