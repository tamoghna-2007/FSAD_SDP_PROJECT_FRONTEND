import { Button, Stack, TextField, Typography } from '@mui/material'
import { useState } from 'react'
import { CrudModulePage } from '../../components/modules/CrudModulePage'
import { useNotification } from '../../contexts/NotificationContext'
import { emptyUser, userFormFields } from '../../models/userModel'
import { usersService } from '../../services/usersService'
import { normalizeOptionalNumber, validateEmail, validateRequired } from '../../utils/validation'

const columns = [
  { key: 'id', label: 'ID' },
  { key: 'name', label: 'Name' },
  { key: 'email', label: 'Email' },
  { key: 'role', label: 'Role' },
  { key: 'groupId', label: 'Group ID' },
]

const validate = (values) => {
  const errors = {
    name: validateRequired(values.name, 'Name'),
    email: validateEmail(values.email),
    role: validateRequired(values.role, 'Role'),
  }
  return Object.fromEntries(Object.entries(errors).filter(([, value]) => value))
}

const toPayload = (values) => ({
  name: values.name?.trim(),
  email: values.email?.trim(),
  role: values.role?.trim(),
  groupId: normalizeOptionalNumber(values.groupId),
})

export function UsersPage() {
  const [userId, setUserId] = useState('')
  const [groupId, setGroupId] = useState('')
  const { notify } = useNotification()

  return (
    <CrudModulePage
      title="Users"
      subtitle="Manage platform users and group assignment."
      columns={columns}
      fields={userFormFields}
      emptyModel={emptyUser}
      service={usersService}
      validate={validate}
      toPayload={toPayload}
      afterLoadContent={({ refresh }) => (
        <Stack spacing={1.5}>
          <Typography variant="h6">Assign User to Group</Typography>
          <Stack direction={{ xs: 'column', md: 'row' }} spacing={1.5}>
            <TextField label="User ID" type="number" value={userId} onChange={(event) => setUserId(event.target.value)} fullWidth />
            <TextField label="Group ID" type="number" value={groupId} onChange={(event) => setGroupId(event.target.value)} fullWidth />
            <Button
              variant="outlined"
              onClick={async () => {
                if (!userId || !groupId) {
                  notify('Both User ID and Group ID are required', 'warning')
                  return
                }
                try {
                  await usersService.assignGroup(Number(userId), Number(groupId))
                  notify('User assigned to group', 'success')
                  setUserId('')
                  setGroupId('')
                  await refresh()
                } catch (err) {
                  notify(err.message, 'error')
                }
              }}
            >
              Assign
            </Button>
          </Stack>
        </Stack>
      )}
    />
  )
}
