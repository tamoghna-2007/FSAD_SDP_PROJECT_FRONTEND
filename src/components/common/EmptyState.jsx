import { Paper, Typography } from '@mui/material'

export function EmptyState({ message = 'No records found.' }) {
  return (
    <Paper sx={{ p: 4, textAlign: 'center', mt: 2 }}>
      <Typography color="text.secondary">{message}</Typography>
    </Paper>
  )
}
