import {
  Alert,
  Box,
  Button,
  Link,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import { useState } from 'react'
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom'
import { ROUTES } from '../../constants/routes'
import { useAuth } from '../../contexts/AuthContext'
import { useNotification } from '../../contexts/NotificationContext'
import { validateEmail, validateRequired } from '../../utils/validation'

export function LoginPage() {
  const [values, setValues] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const { notify } = useNotification()
  const navigate = useNavigate()
  const location = useLocation()

  const handleSubmit = async () => {
    const nextErrors = {
      email: validateEmail(values.email),
      password: validateRequired(values.password, 'Password'),
    }
    const cleaned = Object.fromEntries(Object.entries(nextErrors).filter(([, value]) => value))
    setErrors(cleaned)
    if (Object.keys(cleaned).length > 0) {
      return
    }

    setLoading(true)
    try {
      await login(values)
      notify('Login successful', 'success')
      navigate(location.state?.from?.pathname || ROUTES.dashboard, { replace: true })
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
      <Paper sx={{ width: '100%', maxWidth: 460, p: { xs: 3, md: 4 } }}>
        <Stack spacing={2.2}>
          <Typography variant="h4">Welcome Back</Typography>
          <Typography color="text.secondary">Login to continue managing your SDP workspace.</Typography>

          <TextField
            label="Email"
            value={values.email}
            onChange={(event) => {
              setValues((prev) => ({ ...prev, email: event.target.value }))
            }}
            error={Boolean(errors.email)}
            helperText={errors.email || ''}
            type="email"
            fullWidth
          />
          <TextField
            label="Password"
            value={values.password}
            onChange={(event) => {
              setValues((prev) => ({ ...prev, password: event.target.value }))
            }}
            error={Boolean(errors.password)}
            helperText={errors.password || ''}
            type="password"
            fullWidth
          />

          <Button variant="contained" size="large" onClick={handleSubmit} disabled={loading}>
            Login
          </Button>

          <Typography color="text.secondary">
            Forgot password?{' '}
            <Link
              component={RouterLink}
              to={ROUTES.forgotPassword}
              state={{ email: values.email }}
              underline="hover"
            >
              Reset here
            </Link>
          </Typography>

          <Typography color="text.secondary">
            New user?{' '}
            <Link component={RouterLink} to={ROUTES.register} underline="hover">
              Register here
            </Link>
          </Typography>
        </Stack>
      </Paper>
    </Box>
  )
}
