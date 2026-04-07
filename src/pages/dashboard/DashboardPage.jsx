import {
  Grid,
  List,
  ListItem,
  ListItemText,
  Paper,
  Stack,
  Typography,
} from '@mui/material'
import { useEffect, useState } from 'react'
import { ErrorState } from '../../components/common/ErrorState'
import { LoadingState } from '../../components/common/LoadingState'
import { PageHeader } from '../../components/common/PageHeader'
import { SummaryCard } from '../../components/common/SummaryCard'
import { useAuth } from '../../contexts/AuthContext'
import { dashboardService } from '../../services/dashboardService'

const recentByIdDesc = (items = []) => [...items].sort((a, b) => Number(b.id || 0) - Number(a.id || 0)).slice(0, 5)

export function DashboardPage() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const { auth, isAdmin, role } = useAuth()

  const load = async () => {
    setLoading(true)
    setError('')
    try {
      const summary = await dashboardService.getSummary({ isAdmin, userId: auth?.userId, role })
      setData(summary)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [auth?.userId, isAdmin])

  if (loading) {
    return <LoadingState label="Loading dashboard..." />
  }

  if (error) {
    return <ErrorState message={error} onRetry={load} />
  }

  const users = data?.users || []
  const groups = data?.groups || []
  const projects = data?.projects || []
  const tasks = data?.tasks || []
  const submissions = data?.submissions || []

  const recents = [
    { title: 'Recent Projects', items: recentByIdDesc(projects).map((item) => `#${item.id} - ${item.title}`) },
    { title: 'Recent Tasks', items: recentByIdDesc(tasks).map((item) => `#${item.id} - ${item.title} (${item.status || '-'})`) },
    { title: 'Recent Submissions', items: recentByIdDesc(submissions).map((item) => `#${item.id} - ${item.fileUrl}`) },
  ]
  const adminGuidance = [
    'Assign group projects and task ownership from Groups and Tasks modules.',
    'Monitor progress by checking task statuses and milestone deadlines.',
    'Review final submissions in the Submissions module.',
  ]
  const studentGuidance = [
    'Coordinate with your team using task status updates.',
    'Track milestone deadlines from Projects.',
    'Submit group work using Submit Project File URL.',
  ]

  return (
    <Stack spacing={2.5}>
      <PageHeader
        title={isAdmin ? 'Admin Dashboard' : 'Student Dashboard'}
        subtitle={
          isAdmin
            ? 'Assign group projects, monitor progress, and review submissions.'
            : 'Coordinate tasks, track milestones, and submit group work.'
        }
        badgeLabel={isAdmin ? 'Admin / Teacher' : 'Student'}
        badgeColor={isAdmin ? 'secondary' : 'primary'}
      />

      <Grid container spacing={2}>
        {isAdmin ? (
          <>
            <Grid size={{ xs: 12, sm: 6, md: 4, lg: 2.4 }}>
              <SummaryCard label="Users" value={users.length} accent="#0f766e" />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4, lg: 2.4 }}>
              <SummaryCard label="Groups" value={groups.length} accent="#0ea5e9" />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4, lg: 2.4 }}>
              <SummaryCard label="Projects" value={projects.length} accent="#f59e0b" />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4, lg: 2.4 }}>
              <SummaryCard label="Tasks" value={tasks.length} accent="#f97316" />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4, lg: 2.4 }}>
              <SummaryCard label="Submissions" value={submissions.length} accent="#ef4444" />
            </Grid>
          </>
        ) : (
          <>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <SummaryCard label="Projects" value={projects.length} accent="#f59e0b" />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <SummaryCard label="Tasks" value={tasks.length} accent="#f97316" />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <SummaryCard label="Submissions" value={submissions.length} accent="#ef4444" />
            </Grid>
          </>
        )}
      </Grid>

      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 4 }}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" sx={{ mb: 1 }}>
              {isAdmin ? 'Admin Operations' : 'Student Operations'}
            </Typography>
            <List dense>
              {(isAdmin ? adminGuidance : studentGuidance).map((line) => (
                <ListItem key={line}>
                  <ListItemText primary={line} />
                </ListItem>
              ))}
            </List>
          </Paper>
        </Grid>
        {recents.map((block) => (
          <Grid size={{ xs: 12, md: 4 }} key={block.title}>
            <Paper sx={{ p: 2 }}>
              <Typography variant="h6" sx={{ mb: 1 }}>
                {block.title}
              </Typography>
              <List dense>
                {block.items.length === 0 ? (
                  <ListItem>
                    <ListItemText primary="No items yet" />
                  </ListItem>
                ) : (
                  block.items.map((line) => (
                    <ListItem key={line}>
                      <ListItemText primary={line} />
                    </ListItem>
                  ))
                )}
              </List>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Stack>
  )
}
