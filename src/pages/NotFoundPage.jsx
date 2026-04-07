import { Button, Paper, Stack, Typography } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { ROUTES } from '../constants/routes'

export function NotFoundPage() {
  const navigate = useNavigate()

  return (
    <Stack sx={{ minHeight: '100vh', alignItems: 'center', justifyContent: 'center', p: 2 }}>
      <Paper sx={{ p: 4, textAlign: 'center', maxWidth: 520 }}>
        <Typography variant="h4" sx={{ mb: 1 }}>
          404
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 2 }}>
          The page you requested could not be found.
        </Typography>
        <Button variant="contained" onClick={() => navigate(ROUTES.dashboard)}>
          Back to Dashboard
        </Button>
      </Paper>
    </Stack>
  )
}
