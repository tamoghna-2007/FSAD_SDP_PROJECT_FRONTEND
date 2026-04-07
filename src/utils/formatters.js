export const formatDateTime = (value) => {
  if (!value) {
    return '-'
  }
  const dt = new Date(value)
  if (Number.isNaN(dt.getTime())) {
    return value
  }
  return dt.toLocaleString()
}

export const toDateInputValue = (value) => {
  if (!value) {
    return ''
  }
  if (typeof value === 'string' && value.length >= 10) {
    return value.slice(0, 10)
  }
  return ''
}

export const toDateTimeInputValue = (value) => {
  if (!value) {
    return ''
  }
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) {
    return ''
  }
  const offset = date.getTimezoneOffset()
  const localDate = new Date(date.getTime() - offset * 60000)
  return localDate.toISOString().slice(0, 16)
}
