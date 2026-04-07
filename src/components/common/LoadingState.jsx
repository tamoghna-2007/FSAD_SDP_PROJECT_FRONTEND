import { Box, CircularProgress, Typography } from '@mui/material'

export function LoadingState({ label = 'Loading...' }) {
  return (
    <Box sx={{ py: 8, textAlign: 'center' }}>
      <CircularProgress />
      <Typography sx={{ mt: 2 }} color="text.secondary">
        {label}
      </Typography>
    </Box>
  )
}
