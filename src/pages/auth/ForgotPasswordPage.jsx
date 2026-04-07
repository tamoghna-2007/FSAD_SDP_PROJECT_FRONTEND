import {
  Box,
  Button,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { ROUTES } from '../../constants/routes'
import { useNotification } from '../../contexts/NotificationContext'
import { authService } from '../../services/authService'
import { validateEmail, validateRequired } from '../../utils/validation'

export function ForgotPasswordPage() {
  const location = useLocation()
  const prefilledEmail = location.state?.email || ''
  const [values, setValues] = useState({ email: prefilledEmail, otp: '', newPassword: '' })
  const [errors, setErrors] = useState({})
  const [sendLoading, setSendLoading] = useState(false)
  const [resetLoading, setResetLoading] = useState(false)
  const { notify } = useNotification()
  const navigate = useNavigate()

  const handleSendOtp = async () => {
    const emailError = validateEmail(values.email)
    if (emailError) {
      setErrors((prev) => ({ ...prev, email: emailError }))
      return
    }

    setSendLoading(true)
    try {
      await authService.forgotPassword({ email: values.email })
      notify('Password reset OTP sent to your email', 'success')
    } catch (err) {
      notify(err.message, 'error')
    } finally {
      setSendLoading(false)
    }
  }

  const handleResetPassword = async () => {
    const nextErrors = {
      email: validateEmail(values.email),
      otp: validateRequired(values.otp, 'OTP'),
      newPassword: validateRequired(values.newPassword, 'New password'),
    }
    const cleaned = Object.fromEntries(Object.entries(nextErrors).filter(([, value]) => value))
    setErrors(cleaned)
    if (Object.keys(cleaned).length > 0) {
      return
    }

    setResetLoading(true)
    try {
      await authService.resetPassword({
        email: values.email,
        otp: values.otp.trim(),
        newPassword: values.newPassword,
      })
      notify('Password reset successful. Please login.', 'success')
      navigate(ROUTES.login, { replace: true })
    } catch (err) {
      notify(err.message, 'error')
    } finally {
      setResetLoading(false)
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
          <Typography variant="h4">Forgot Password</Typography>
          <Typography color="text.secondary">
            Request OTP, then reset your password using that OTP.
          </Typography>

          <TextField
            label="Email"
            value={values.email}
            onChange={(event) => setValues((prev) => ({ ...prev, email: event.target.value }))}
            error={Boolean(errors.email)}
            helperText={errors.email || ''}
            type="email"
            fullWidth
          />

          <Button variant="outlined" onClick={handleSendOtp} disabled={sendLoading}>
            Send OTP
          </Button>

          <TextField
            label="OTP"
            value={values.otp}
            onChange={(event) => setValues((prev) => ({ ...prev, otp: event.target.value }))}
            error={Boolean(errors.otp)}
            helperText={errors.otp || ''}
            fullWidth
          />

          <TextField
            label="New Password"
            value={values.newPassword}
            onChange={(event) => setValues((prev) => ({ ...prev, newPassword: event.target.value }))}
            error={Boolean(errors.newPassword)}
            helperText={errors.newPassword || ''}
            type="password"
            fullWidth
          />

          <Button variant="contained" size="large" onClick={handleResetPassword} disabled={resetLoading}>
            Reset Password
          </Button>

          <Typography color="text.secondary">
            OTP is only used for password reset.
          </Typography>
        </Stack>
      </Paper>
    </Box>
  )
}
