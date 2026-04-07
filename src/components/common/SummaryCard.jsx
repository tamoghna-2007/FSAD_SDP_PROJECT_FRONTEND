import { Paper, Stack, Typography } from '@mui/material'

export function SummaryCard({ label, value, accent = 'primary.main' }) {
  return (
    <Paper
      sx={{
        p: 2,
        borderLeft: `5px solid`,
        borderLeftColor: accent,
      }}
    >
      <Stack spacing={0.5}>
        <Typography variant="body2" color="text.secondary">
          {label}
        </Typography>
        <Typography variant="h5">{value}</Typography>
      </Stack>
    </Paper>
  )
}
