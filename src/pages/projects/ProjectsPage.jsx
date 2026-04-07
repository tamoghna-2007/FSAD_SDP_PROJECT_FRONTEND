import { CrudModulePage } from '../../components/modules/CrudModulePage'
import { useMemo } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { emptyProject, projectFormFields } from '../../models/projectModel'
import { projectsService } from '../../services/projectsService'
import { toDateInputValue } from '../../utils/formatters'
import { normalizeOptionalNumber, validateRequired } from '../../utils/validation'

const columns = [
  { key: 'id', label: 'ID' },
  { key: 'title', label: 'Title' },
  { key: 'description', label: 'Description' },
  { key: 'deadline', label: 'Deadline' },
  { key: 'groupId', label: 'Group ID' },
]

const validate = (values) => {
  const errors = {
    title: validateRequired(values.title, 'Title'),
    description: validateRequired(values.description, 'Description'),
  }
  return Object.fromEntries(Object.entries(errors).filter(([, value]) => value))
}

const toPayload = (values) => ({
  title: values.title?.trim(),
  description: values.description?.trim(),
  deadline: toDateInputValue(values.deadline) || null,
  groupId: normalizeOptionalNumber(values.groupId),
})

export function ProjectsPage() {
  const { auth, isAdmin, role } = useAuth()

  const pageService = useMemo(() => {
    if (isAdmin || !auth?.userId) {
      return projectsService
    }

    return {
      ...projectsService,
      list: () => projectsService.listForUser(auth.userId, role),
    }
  }, [auth?.userId, isAdmin, role])

  return (
    <CrudModulePage
      title="Projects"
      subtitle={
        isAdmin
          ? 'Assign and manage project scope, details, and deadlines.'
          : 'Track project scope, details, and milestone deadlines.'
      }
      columns={columns}
      fields={projectFormFields}
      emptyModel={emptyProject}
      service={pageService}
      validate={validate}
      toPayload={toPayload}
      canCreate={isAdmin}
      canEdit={isAdmin}
      canDelete={isAdmin}
    />
  )
}
