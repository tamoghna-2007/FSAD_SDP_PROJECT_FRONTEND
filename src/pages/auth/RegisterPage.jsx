import {
  Box,
  Button,
  Link,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import { useState } from 'react'
import { Link as RouterLink, useNavigate } from 'react-router-dom'
import { ROUTES } from '../../constants/routes'
import { useAuth } from '../../contexts/AuthContext'
import { useNotification } from '../../contexts/NotificationContext'
import { validateEmail, validateRequired } from '../../utils/validation'

export function RegisterPage() {
  const [values, setValues] = useState({ name: '', email: '', password: '', role: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const { register } = useAuth()
  const { notify } = useNotification()
  const navigate = useNavigate()

  const handleSubmit = async () => {
    const nextErrors = {
      name: validateRequired(values.name, 'Name'),
      email: validateEmail(values.email),
      password: validateRequired(values.password, 'Password'),
      role: validateRequired(values.role, 'Role'),
    }
    const cleaned = Object.fromEntries(Object.entries(nextErrors).filter(([, value]) => value))
    setErrors(cleaned)
    if (Object.keys(cleaned).length > 0) {
      return
    }

    setLoading(true)
    try {
      await register(values)
      notify('Registration successful. You can now log in.', 'success')
      navigate(ROUTES.login, {
        replace: true,
        state: { email: values.email },
      })
    } catch (err) {
      notify(err.message, 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        p: 2,
      }}
    >
      <Paper sx={{ width: '100%', maxWidth: 480, p: { xs: 3, md: 4 } }}>
        <Stack spacing={2.2}>
          <Typography variant="h4">Create Account</Typography>
          <Typography color="text.secondary">Register with your details and choose your role.</Typography>

          <TextField
            label="Name"
            value={values.name}
            onChange={(event) => setValues((prev) => ({ ...prev, name: event.target.value }))}
            error={Boolean(errors.name)}
            helperText={errors.name || ''}
            fullWidth
          />
          <TextField
            label="Email"
            value={values.email}
            onChange={(event) => setValues((prev) => ({ ...prev, email: event.target.value }))}
            error={Boolean(errors.email)}
            helperText={errors.email || ''}
            type="email"
            fullWidth
          />
          <TextField
            label="Password"
            value={values.password}
            onChange={(event) => setValues((prev) => ({ ...prev, password: event.target.value }))}
            error={Boolean(errors.password)}
            helperText={errors.password || ''}
            type="password"
            fullWidth
          />
          <TextField
            label="Role"
            value={values.role}
            onChange={(event) => setValues((prev) => ({ ...prev, role: event.target.value }))}
            error={Boolean(errors.role)}
            helperText={errors.role || ''}
            fullWidth
          />

          <Button variant="contained" size="large" onClick={handleSubmit} disabled={loading}>
            Register
          </Button>

          <Typography color="text.secondary">
            Already registered?{' '}
            <Link component={RouterLink} to={ROUTES.login} underline="hover">
              Go to login
            </Link>
          </Typography>
        </Stack>
      </Paper>
    </Box>
  )
}
