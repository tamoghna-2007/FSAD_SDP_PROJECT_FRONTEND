import { Button, Stack, TextField, Typography } from '@mui/material'
import { useEffect, useState } from 'react'
import { CrudModulePage } from '../../components/modules/CrudModulePage'
import { useNotification } from '../../contexts/NotificationContext'
import { emptyGroup } from '../../models/groupModel'
import { groupsService } from '../../services/groupsService'
import { projectsService } from '../../services/projectsService'
import { normalizeOptionalNumber, validateRequired } from '../../utils/validation'

const columns = [
  { key: 'id', label: 'ID' },
  { key: 'groupName', label: 'Group Name' },
  { key: 'projectId', label: 'Project ID' },
]

const validate = (values) => {
  const errors = {
    groupName: validateRequired(values.groupName, 'Group Name'),
  }
  return Object.fromEntries(Object.entries(errors).filter(([, value]) => value))
}

const toPayload = (values) => ({
  groupName: values.groupName?.trim(),
  projectId: normalizeOptionalNumber(values.projectId),
})

export function GroupsPage() {
  const [groupIdForUser, setGroupIdForUser] = useState('')
  const [userId, setUserId] = useState('')
  const [groupIdForTask, setGroupIdForTask] = useState('')
  const [taskId, setTaskId] = useState('')
  const [projectOptions, setProjectOptions] = useState([])
  const { notify } = useNotification()

  useEffect(() => {
    const loadProjects = async () => {
      try {
        const projects = await projectsService.list()
        const options = (projects || []).map((project) => ({
          value: String(project.id),
          label: `${project.id} - ${project.title || 'Untitled Project'}`,
        }))
        setProjectOptions(options)
      } catch {
        notify('Could not load projects. You can still create a group without linking a project.', 'warning')
      }
    }

    loadProjects()
  }, [notify])

  const groupFormFields = [
    { name: 'groupName', label: 'Group Name', required: true },
    {
      name: 'projectId',
      label: 'Project (optional)',
      type: 'select',
      options: [{ value: '', label: 'None' }, ...projectOptions],
    },
  ]

  return (
    <CrudModulePage
      title="Groups"
      subtitle="Create groups and connect users/tasks to teams."
      columns={columns}
      fields={groupFormFields}
      emptyModel={emptyGroup}
      service={groupsService}
      validate={validate}
      toPayload={toPayload}
      afterLoadContent={({ refresh }) => (
        <Stack spacing={2}>
          <Typography variant="h6">Assignments</Typography>

          <Stack direction={{ xs: 'column', md: 'row' }} spacing={1.5}>
            <TextField label="Group ID" type="number" value={groupIdForUser} onChange={(event) => setGroupIdForUser(event.target.value)} fullWidth />
            <TextField label="User ID" type="number" value={userId} onChange={(event) => setUserId(event.target.value)} fullWidth />
            <Button
              variant="outlined"
              onClick={async () => {
                if (!groupIdForUser || !userId) {
                  notify('Group ID and User ID are required', 'warning')
                  return
                }
                try {
                  await groupsService.assignUser(Number(groupIdForUser), Number(userId))
                  notify('User assigned to group', 'success')
                  await refresh()
                } catch (err) {
                  notify(err.message, 'error')
                }
              }}
            >
              Assign User
            </Button>
          </Stack>

          <Stack direction={{ xs: 'column', md: 'row' }} spacing={1.5}>
            <TextField label="Group ID" type="number" value={groupIdForTask} onChange={(event) => setGroupIdForTask(event.target.value)} fullWidth />
            <TextField label="Task ID" type="number" value={taskId} onChange={(event) => setTaskId(event.target.value)} fullWidth />
            <Button
              variant="outlined"
              onClick={async () => {
                if (!groupIdForTask || !taskId) {
                  notify('Group ID and Task ID are required', 'warning')
                  return
                }
                try {
                  await groupsService.assignTask(Number(groupIdForTask), Number(taskId))
                  notify('Task assigned to group', 'success')
                  await refresh()
                } catch (err) {
                  notify(err.message, 'error')
                }
              }}
            >
              Assign Task
            </Button>
          </Stack>
        </Stack>
      )}
    />
  )
}
