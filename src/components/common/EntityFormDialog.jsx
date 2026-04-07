import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  MenuItem,
  Stack,
  TextField,
} from '@mui/material'

export function EntityFormDialog({
  open,
  title,
  fields,
  values,
  errors,
  onChange,
  onSubmit,
  onClose,
  loading,
}) {
  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>{title}</DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ mt: 1 }}>
          {fields.map((field) => {
            const value = values[field.name] ?? ''
            if (field.type === 'select') {
              return (
                <TextField
                  key={field.name}
                  select
                  label={field.label}
                  value={value}
                  onChange={(event) => onChange(field.name, event.target.value)}
                  error={Boolean(errors[field.name])}
                  helperText={errors[field.name] || ''}
                  required={field.required}
                  fullWidth
                >
                  {field.options?.map((option) => (
                    <MenuItem key={option.value} value={option.value}>
                      {option.label}
                    </MenuItem>
                  ))}
                </TextField>
              )
            }

            return (
              <TextField
                key={field.name}
                label={field.label}
                value={value}
                type={field.type || 'text'}
                onChange={(event) => onChange(field.name, event.target.value)}
                error={Boolean(errors[field.name])}
                helperText={errors[field.name] || ''}
                required={field.required}
                multiline={field.multiline}
                minRows={field.minRows}
                InputLabelProps={field.type === 'date' || field.type === 'datetime-local' ? { shrink: true } : undefined}
                fullWidth
              />
            )
          })}
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} disabled={loading}>
          Cancel
        </Button>
        <Button variant="contained" onClick={onSubmit} disabled={loading}>
          Save
        </Button>
      </DialogActions>
    </Dialog>
  )
}
