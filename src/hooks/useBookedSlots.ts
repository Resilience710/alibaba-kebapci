import { useEffect, useState } from 'react'
import { getBookedSlots } from '../services/reservationService'

export function useBookedSlots(date: string) {
  const [bookedSlots, setBookedSlots] = useState<string[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!date) {
      setBookedSlots([])
      return
    }
    setLoading(true)
    getBookedSlots(date)
      .then(slots => setBookedSlots(slots))
      .catch(() => setBookedSlots([]))
      .finally(() => setLoading(false))
  }, [date])

  return { bookedSlots, loading }
}
