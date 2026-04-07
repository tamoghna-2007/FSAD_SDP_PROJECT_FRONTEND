import { Button, Paper, Stack, TextField } from '@mui/material'
import { useState } from 'react'

export function LookupByIdBar({ label = 'ID', onLookup }) {
  const [value, setValue] = useState('')

  return (
    <Paper sx={{ p: 2, mb: 2 }}>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
        <TextField
          label={label}
          type="number"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          fullWidth
        />
        <Button
          variant="outlined"
          onClick={() => onLookup(value)}
          disabled={!value}
          sx={{ minWidth: 140 }}
        >
          View by ID
        </Button>
      </Stack>
    </Paper>
  )
}
