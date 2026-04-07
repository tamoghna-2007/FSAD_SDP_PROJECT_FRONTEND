import { Button, MenuItem, Stack, TextField, Typography } from '@mui/material'
import { useState } from 'react'
import { TASK_STATUS_OPTIONS } from '../../constants/taskStatus'
import { CrudModulePage } from '../../components/modules/CrudModulePage'
import { useAuth } from '../../contexts/AuthContext'
import { useNotification } from '../../contexts/NotificationContext'
import { emptyTask, taskFormFields } from '../../models/taskModel'
import { tasksService } from '../../services/tasksService'
import { normalizeOptionalNumber, validateRequired } from '../../utils/validation'

const columns = [
  { key: 'id', label: 'ID' },
  { key: 'title', label: 'Title' },
  { key: 'description', label: 'Description' },
  { key: 'status', label: 'Status' },
  { key: 'groupId', label: 'Group ID' },
  { key: 'assignedToUserId', label: 'Assigned User ID' },
]

const validate = (values) => {
  const errors = {
    title: validateRequired(values.title, 'Title'),
    description: validateRequired(values.description, 'Description'),
    status: validateRequired(values.status, 'Status'),
  }
  return Object.fromEntries(Object.entries(errors).filter(([, value]) => value))
}

const toPayload = (values) => ({
  title: values.title?.trim(),
  description: values.description?.trim(),
  status: values.status,
  groupId: normalizeOptionalNumber(values.groupId),
  assignedToUserId: normalizeOptionalNumber(values.assignedToUserId),
})

export function TasksPage() {
  const { isAdmin } = useAuth()
  const [taskIdForAssign, setTaskIdForAssign] = useState('')
  const [assignUserId, setAssignUserId] = useState('')
  const [taskIdForStatus, setTaskIdForStatus] = useState('')
  const [status, setStatus] = useState(TASK_STATUS_OPTIONS[0])
  const { notify } = useNotification()

  return (
    <CrudModulePage
      title="Tasks"
      subtitle={
        isAdmin
          ? 'Plan, assign, and monitor task progress by status.'
          : 'Coordinate tasks and keep progress statuses up to date.'
      }
      columns={columns}
      fields={taskFormFields}
      emptyModel={emptyTask}
      service={tasksService}
      validate={validate}
      toPayload={toPayload}
      canCreate={isAdmin}
      canEdit={isAdmin}
      canDelete={isAdmin}
      afterLoadContent={({ refresh }) => (
        <Stack spacing={2}>
          <Typography variant="h6">Task Operations</Typography>

          {isAdmin ? (
            <Stack direction={{ xs: 'column', md: 'row' }} spacing={1.5}>
              <TextField label="Task ID" type="number" value={taskIdForAssign} onChange={(event) => setTaskIdForAssign(event.target.value)} fullWidth />
              <TextField label="User ID" type="number" value={assignUserId} onChange={(event) => setAssignUserId(event.target.value)} fullWidth />
              <Button
                variant="outlined"
                onClick={async () => {
                  if (!taskIdForAssign || !assignUserId) {
                    notify('Task ID and User ID are required', 'warning')
                    return
                  }
                  try {
                    await tasksService.assignUser(Number(taskIdForAssign), Number(assignUserId))
                    notify('Task assigned to user', 'success')
                    await refresh()
                  } catch (err) {
                    notify(err.message, 'error')
                  }
                }}
              >
                Assign User
              </Button>
            </Stack>
          ) : null}

          <Stack direction={{ xs: 'column', md: 'row' }} spacing={1.5}>
            <TextField label="Task ID" type="number" value={taskIdForStatus} onChange={(event) => setTaskIdForStatus(event.target.value)} fullWidth />
            <TextField select label="Status" value={status} onChange={(event) => setStatus(event.target.value)} fullWidth>
              {TASK_STATUS_OPTIONS.map((item) => (
                <MenuItem key={item} value={item}>
                  {item}
                </MenuItem>
              ))}
            </TextField>
            <Button
              variant="outlined"
              onClick={async () => {
                if (!taskIdForStatus || !status) {
                  notify('Task ID and status are required', 'warning')
                  return
                }
                try {
                  await tasksService.updateStatus(Number(taskIdForStatus), status)
                  notify('Task status updated', 'success')
                  await refresh()
                } catch (err) {
                  notify(err.message, 'error')
                }
              }}
            >
              Update Status
            </Button>
          </Stack>
        </Stack>
      )}
    />
  )
}
