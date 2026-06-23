import { useState, useEffect } from 'react'
import dayjs from 'dayjs'

export function useClock() {
  const [now, setNow] = useState(dayjs())

  useEffect(() => {
    const id = setInterval(() => setNow(dayjs()), 1000)
    return () => clearInterval(id)
  }, [])

  return now
}
