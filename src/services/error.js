export const getErrorMessage = (error) => {
  const responseData = error?.response?.data
  if (typeof responseData === 'string') {
    return responseData
  }
  if (responseData?.message) {
    return responseData.message
  }
  if (responseData?.error) {
    return responseData.error
  }
  return error?.message || 'Request failed. Please try again.'
}
