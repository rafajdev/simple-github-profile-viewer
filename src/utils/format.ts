const compactNumberFormatter = new Intl.NumberFormat('pt-BR', {
  notation: 'compact',
  maximumFractionDigits: 1,
})
const numberFormatter = new Intl.NumberFormat('pt-BR')
const dateFormatter = new Intl.DateTimeFormat('pt-BR', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
})

export const formatCompactNumber = (value: number) =>
  compactNumberFormatter.format(value)
export const formatNumber = (value: number) => numberFormatter.format(value)
export const formatDate = (value: string) =>
  dateFormatter.format(new Date(value))
