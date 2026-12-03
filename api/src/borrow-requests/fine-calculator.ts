export function calculateFine(dueDate: Date, returnDate: Date, ratePerDay: number): number {
  if (!Number.isFinite(ratePerDay) || ratePerDay < 0) throw new Error('ratePerDay must be a non-negative number')
  const lateMilliseconds = returnDate.getTime() - dueDate.getTime()
  if (lateMilliseconds <= 0) return 0
  const lateDays = Math.ceil(lateMilliseconds / (1000 * 60 * 60 * 24))
  return Number((lateDays * ratePerDay).toFixed(2))
}
