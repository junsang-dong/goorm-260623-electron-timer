import { useState, useEffect, useRef } from 'react'

const PRESETS = [5, 10, 25]

export function useTimer() {
  const [totalSeconds, setTotalSeconds] = useState(25 * 60)
  const [remaining, setRemaining] = useState(25 * 60)
  const [running, setRunning] = useState(false)
  const intervalRef = useRef(null)

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setRemaining(prev => {
          if (prev <= 1) {
            clearInterval(intervalRef.current)
            setRunning(false)
            return 0
          }
          return prev - 1
        })
      }, 1000)
    } else {
      clearInterval(intervalRef.current)
    }
    return () => clearInterval(intervalRef.current)
  }, [running])

  const start = () => { if (remaining > 0) setRunning(true) }
  const pause = () => setRunning(false)
  const reset = () => { setRunning(false); setRemaining(totalSeconds) }

  const setPreset = (minutes) => {
    const secs = minutes * 60
    setRunning(false)
    setTotalSeconds(secs)
    setRemaining(secs)
  }

  const mm = String(Math.floor(remaining / 60)).padStart(2, '0')
  const ss = String(remaining % 60).padStart(2, '0')
  const progress = totalSeconds > 0 ? remaining / totalSeconds : 0

  return { mm, ss, running, progress, start, pause, reset, setPreset, presets: PRESETS }
}
