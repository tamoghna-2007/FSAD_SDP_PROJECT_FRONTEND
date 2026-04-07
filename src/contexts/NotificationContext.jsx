import { Alert, Snackbar } from '@mui/material'
import { createContext, useCallback, useContext, useMemo, useState } from 'react'

const NotificationContext = createContext(null)

export function NotificationProvider({ children }) {
  const [state, setState] = useState({
    open: false,
    message: '',
    severity: 'info',
  })

  const notify = useCallback((message, severity = 'info') => {
    setState({ open: true, message, severity })
  }, [])

  const close = () => {
    setState((prev) => ({ ...prev, open: false }))
  }

  const value = useMemo(() => ({ notify }), [notify])

  return (
    <NotificationContext.Provider value={value}>
      {children}
      <Snackbar open={state.open} autoHideDuration={3000} onClose={close} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
        <Alert severity={state.severity} variant="filled" onClose={close}>
          {state.message}
        </Alert>
      </Snackbar>
    </NotificationContext.Provider>
  )
}

export const useNotification = () => {
  const ctx = useContext(NotificationContext)
  if (!ctx) {
    throw new Error('useNotification must be used inside NotificationProvider')
  }
  return ctx
}
