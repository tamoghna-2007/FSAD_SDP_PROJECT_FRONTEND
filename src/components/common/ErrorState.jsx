import { Alert, Button, Stack } from '@mui/material'

export function ErrorState({ message, onRetry }) {
  return (
    <Stack spacing={2} sx={{ my: 2 }}>
      <Alert severity="error">{message}</Alert>
      {onRetry ? (
        <Button onClick={onRetry} variant="outlined" sx={{ width: 'fit-content' }}>
          Retry
        </Button>
      ) : null}
    </Stack>
  )
}
