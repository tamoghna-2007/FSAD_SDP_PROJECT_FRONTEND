export const isBlank = (value) => value === null || value === undefined || `${value}`.trim() === ''

export const validateRequired = (value, label) => {
  if (isBlank(value)) {
    return `${label} is required`
  }
  return ''
}

export const validateEmail = (value) => {
  if (isBlank(value)) {
    return 'Email is required'
  }
  const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
  return ok ? '' : 'Email format is invalid'
}

export const validateUrl = (value) => {
  if (isBlank(value)) {
    return 'URL is required'
  }
  try {
    // eslint-disable-next-line no-new
    new URL(value)
    return ''
  } catch {
    return 'Please enter a valid URL'
  }
}

export const normalizeOptionalNumber = (value) => {
  if (isBlank(value)) {
    return null
  }
  const num = Number(value)
  return Number.isNaN(num) ? null : num
}

export const normalizeRequiredNumber = (value) => {
  const num = Number(value)
  return Number.isNaN(num) ? null : num
}
