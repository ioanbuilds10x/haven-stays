import { useState } from 'react'
import { scrollToId } from '../lib/scroll'
import { Button } from './ui/Button'
import { DateField, GuestField } from './ui/Fields'

/** Format from local calendar parts — toISOString() shifts the day in UTC+ zones. */
const toISO = (date: Date) =>
  `${date.getFullYear()}-${`${date.getMonth() + 1}`.padStart(2, '0')}-${`${date.getDate()}`.padStart(2, '0')}`

const isoToday = () => toISO(new Date())

const addDays = (value: string, days: number) => {
  const date = new Date(`${value}T00:00:00`)
  date.setDate(date.getDate() + days)
  return toISO(date)
}

/** Visual booking bar. The fields behave sensibly; there is no availability engine behind it. */
export function SearchBar() {
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState(2)

  const handleCheckIn = (value: string) => {
    setCheckIn(value)
    // Keep the range coherent: check-out always follows check-in.
    if (value && (!checkOut || checkOut <= value)) setCheckOut(addDays(value, 2))
  }

  return (
    <form
      id="book"
      onSubmit={(event) => {
        event.preventDefault()
        scrollToId('stays')
      }}
      className="scroll-mt-28 rounded-[20px] border border-line/60 bg-surface p-2 shadow-lift sm:rounded-full"
    >
      <div className="grid grid-cols-2 sm:grid-cols-[1.1fr_1.1fr_1fr_auto] sm:items-center">
        <DateField
          label="Check-in"
          value={checkIn}
          min={isoToday()}
          onChange={handleCheckIn}
          className="border-b border-line/70 sm:border-r sm:border-b-0"
        />
        <DateField
          label="Check-out"
          value={checkOut}
          min={checkIn ? addDays(checkIn, 1) : isoToday()}
          onChange={setCheckOut}
          className="border-b border-l border-line/70 sm:border-r sm:border-b-0 sm:border-l-0"
        />
        <GuestField
          value={guests}
          onChange={setGuests}
          className="col-span-2 sm:col-span-1"
        />
        <div className="col-span-2 p-2 sm:col-span-1 sm:pl-1">
          <Button type="submit" className="w-full sm:w-auto sm:px-8">
            Search
          </Button>
        </div>
      </div>
    </form>
  )
}
