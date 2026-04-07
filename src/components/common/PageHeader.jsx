import { Box, Button, Chip, Stack, Typography } from '@mui/material'

export function PageHeader({ title, subtitle, onCreate, createLabel = 'Create', badgeLabel, badgeColor = 'default' }) {
  return (
    <Stack
      direction={{ xs: 'column', sm: 'row' }}
      spacing={2}
      justifyContent="space-between"
      alignItems={{ xs: 'flex-start', sm: 'center' }}
      sx={{ mb: 2 }}
    >
      <Box>
        <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: subtitle ? 0.4 : 0 }}>
          <Typography variant="h4" sx={{ fontSize: { xs: '1.5rem', md: '1.9rem' } }}>
            {title}
          </Typography>
          {badgeLabel ? (
            <Chip
              size="small"
              label={badgeLabel}
              color={badgeColor}
              sx={{
                fontWeight: 600,
                letterSpacing: '0.02em',
              }}
            />
          ) : null}
        </Stack>
        {subtitle ? <Typography color="text.secondary">{subtitle}</Typography> : null}
      </Box>
      {onCreate ? (
        <Button variant="contained" color="primary" onClick={onCreate}>
          {createLabel}
        </Button>
      ) : null}
    </Stack>
  )
}
