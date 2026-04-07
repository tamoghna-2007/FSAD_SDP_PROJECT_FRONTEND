import { Button, Stack, TextField, Typography } from '@mui/material'
import { useMemo, useState } from 'react'
import { CrudModulePage } from '../../components/modules/CrudModulePage'
import { useAuth } from '../../contexts/AuthContext'
import { useNotification } from '../../contexts/NotificationContext'
import { emptySubmission, submissionFormFields } from '../../models/submissionModel'
import { submissionsService } from '../../services/submissionsService'
import { toDateTimeInputValue } from '../../utils/formatters'
import { normalizeOptionalNumber, normalizeRequiredNumber, validateRequired, validateUrl } from '../../utils/validation'

const columns = [
  { key: 'id', label: 'ID' },
  { key: 'fileUrl', label: 'File URL' },
  { key: 'timestamp', label: 'Timestamp' },
  { key: 'grade', label: 'Grade' },
  { key: 'projectId', label: 'Project ID' },
]

const validate = (values) => {
  const errors = {
    fileUrl: validateUrl(values.fileUrl),
    projectId: validateRequired(values.projectId, 'Project ID'),
  }
  return Object.fromEntries(Object.entries(errors).filter(([, value]) => value))
}

const toPayload = (values) => ({
  fileUrl: values.fileUrl?.trim(),
  timestamp: toDateTimeInputValue(values.timestamp) || null,
  grade: normalizeOptionalNumber(values.grade),
  projectId: normalizeRequiredNumber(values.projectId),
})

export function SubmissionsPage() {
  const { auth, isAdmin } = useAuth()
  const [projectId, setProjectId] = useState('')
  const [fileUrl, setFileUrl] = useState('')
  const { notify } = useNotification()

  const pageService = useMemo(() => {
    if (isAdmin || !auth?.userId) {
      return submissionsService
    }
    return {
      ...submissionsService,
      list: () => submissionsService.listByUser(auth.userId),
    }
  }, [auth?.userId, isAdmin])

  return (
    <CrudModulePage
      title="Submissions"
      subtitle={
        isAdmin
          ? 'Review final submissions and manage submission records.'
          : 'Submit group work and track submission history.'
      }
      columns={columns}
      fields={submissionFormFields}
      emptyModel={emptySubmission}
      service={pageService}
      validate={validate}
      toPayload={toPayload}
      canCreate={false}
      canEdit={isAdmin}
      canDelete={isAdmin}
      afterLoadContent={
        isAdmin
          ? undefined
          : ({ refresh }) => (
              <Stack spacing={1.5}>
                <Typography variant="h6">Submit Project File URL</Typography>
                <Stack direction={{ xs: 'column', md: 'row' }} spacing={1.5}>
                  <TextField
                    label="Project ID"
                    type="number"
                    value={projectId}
                    onChange={(event) => setProjectId(event.target.value)}
                    fullWidth
                  />
                  <TextField
                    label="File URL"
                    value={fileUrl}
                    onChange={(event) => setFileUrl(event.target.value)}
                    fullWidth
                  />
                  <Button
                    variant="outlined"
                    onClick={async () => {
                      if (!projectId || !fileUrl) {
                        notify('Project ID and file URL are required', 'warning')
                        return
                      }
                      const urlError = validateUrl(fileUrl)
                      if (urlError) {
                        notify(urlError, 'warning')
                        return
                      }
                      try {
                        await submissionsService.create({
                          projectId: Number(projectId),
                          fileUrl: fileUrl.trim(),
                          userId: auth?.userId,
                        })
                        notify('Project file submitted', 'success')
                        setProjectId('')
                        setFileUrl('')
                        await refresh()
                      } catch (err) {
                        notify(err.message, 'error')
                      }
                    }}
                  >
                    Submit File
                  </Button>
                </Stack>
              </Stack>
            )
      }
    />
  )
}
