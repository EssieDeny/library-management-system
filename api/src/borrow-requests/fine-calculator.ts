export function calculateFine(dueDate: Date, returnDate: Date, ratePerDay: number): number {
  if (!Number.isFinite(ratePerDay) || ratePerDay < 0) {
    throw new Error('ratePerDay must be a non-negative number')
  }

  // A return made on the due calendar date is on time, regardless of the hour.
  // Fines begin on the following calendar day.
  const dueDay = Date.UTC(dueDate.getUTCFullYear(), dueDate.getUTCMonth(), dueDate.getUTCDate())
  const returnedDay = Date.UTC(returnDate.getUTCFullYear(), returnDate.getUTCMonth(), returnDate.getUTCDate())
  const lateDays = Math.max(0, Math.floor((returnedDay - dueDay) / (1000 * 60 * 60 * 24)))

  return Number((lateDays * ratePerDay).toFixed(2))
}
