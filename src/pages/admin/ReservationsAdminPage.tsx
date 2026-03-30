import { useState } from 'react'
import { useReservations } from '../../hooks/useReservations'
import ReservationTable from '../../components/admin/ReservationTable'
import ReservationCalendar from '../../components/admin/ReservationCalendar'

export default function ReservationsAdminPage() {
  const { reservations, loading } = useReservations()
  const [filterDate, setFilterDate] = useState('')

  const pending = reservations.filter(r => r.status === 'pending')
  const today = new Date().toISOString().split('T')[0]
  const todayCount = reservations.filter(r => r.date === today && r.status !== 'rejected').length

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-cream font-serif text-2xl">Rezervasyonlar</h2>
          <p className="text-cream/40 text-sm mt-1">Gelen rezervasyon taleplerini yönetin</p>
        </div>
        <div className="flex gap-4">
          <div className="bg-yellow-500/10 border border-yellow-500/20 px-4 py-2 text-center">
            <div className="text-yellow-400 font-bold text-xl">{pending.length}</div>
            <div className="text-yellow-400/60 text-[10px] uppercase tracking-widest">Bekleyen</div>
          </div>
          <div className="bg-terracotta/10 border border-terracotta/20 px-4 py-2 text-center">
            <div className="text-terracotta font-bold text-xl">{todayCount}</div>
            <div className="text-terracotta/60 text-[10px] uppercase tracking-widest">Bugün</div>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="w-8 h-8 border-2 border-terracotta border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_240px] gap-6">
          {/* Table */}
          <div className="bg-charcoal-800 border border-cream/10">
            <div className="px-4 py-3 border-b border-cream/10 flex items-center justify-between">
              <span className="text-cream/60 text-sm">
                {filterDate ? `${filterDate} — ${reservations.filter(r => r.date === filterDate).length} rezervasyon` : `Toplam ${reservations.length} rezervasyon`}
              </span>
            </div>
            <ReservationTable reservations={reservations} filterDate={filterDate || undefined} />
          </div>

          {/* Calendar */}
          <ReservationCalendar
            reservations={reservations}
            selectedDate={filterDate}
            onSelectDate={setFilterDate}
          />
        </div>
      )}
    </div>
  )
}
