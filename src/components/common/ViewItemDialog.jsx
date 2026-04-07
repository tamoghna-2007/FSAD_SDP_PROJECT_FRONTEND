import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Button,
  Divider,
  Stack,
  Typography,
} from '@mui/material'

export function ViewItemDialog({ open, title, data, onClose }) {
  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>{title}</DialogTitle>
      <DialogContent>
        {!data ? (
          <Typography color="text.secondary">No data loaded.</Typography>
        ) : (
          <Stack divider={<Divider flexItem />} spacing={1}>
            {Object.entries(data).map(([key, value]) => (
              <Stack key={key} direction="row" justifyContent="space-between" sx={{ py: 1 }}>
                <Typography color="text.secondary">{key}</Typography>
                <Typography sx={{ ml: 3, wordBreak: 'break-word', textAlign: 'right' }}>{String(value ?? '-')}</Typography>
              </Stack>
            ))}
          </Stack>
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Close</Button>
      </DialogActions>
    </Dialog>
  )
}
