import { Paper, Stack } from '@mui/material'
import { useCallback, useEffect, useState } from 'react'
import { useNotification } from '../../contexts/NotificationContext'
import { ConfirmDialog } from '../common/ConfirmDialog'
import { EmptyState } from '../common/EmptyState'
import { EntityFormDialog } from '../common/EntityFormDialog'
import { EntityTable } from '../common/EntityTable'
import { ErrorState } from '../common/ErrorState'
import { LoadingState } from '../common/LoadingState'
import { LookupByIdBar } from '../common/LookupByIdBar'
import { PageHeader } from '../common/PageHeader'
import { ViewItemDialog } from '../common/ViewItemDialog'

export function CrudModulePage({
  title,
  subtitle,
  columns,
  fields,
  emptyModel,
  service,
  validate,
  toPayload,
  afterLoadContent,
  canCreate = true,
  canEdit = true,
  canDelete = true,
}) {
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [formOpen, setFormOpen] = useState(false)
  const [formValues, setFormValues] = useState(emptyModel)
  const [formErrors, setFormErrors] = useState({})
  const [editingId, setEditingId] = useState(null)
  const [submitLoading, setSubmitLoading] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [viewOpen, setViewOpen] = useState(false)
  const [viewData, setViewData] = useState(null)
  const { notify } = useNotification()

  const loadRows = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const data = await service.list()
      setRows(data || [])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [service])

  useEffect(() => {
    loadRows()
  }, [loadRows])

  const resetForm = () => {
    setFormValues(emptyModel)
    setFormErrors({})
    setEditingId(null)
  }

  const openCreate = () => {
    if (!canCreate) {
      return
    }
    resetForm()
    setFormOpen(true)
  }

  const openEdit = (row) => {
    if (!canEdit) {
      return
    }
    setFormValues({ ...emptyModel, ...row })
    setFormErrors({})
    setEditingId(row.id)
    setFormOpen(true)
  }

  const handleView = async (id) => {
    try {
      const data = await service.getById(id)
      setViewData(data)
      setViewOpen(true)
    } catch (err) {
      notify(err.message, 'error')
    }
  }

  const handleLookup = async (idText) => {
    const id = Number(idText)
    if (!id) {
      notify('Enter a valid ID', 'warning')
      return
    }
    await handleView(id)
  }

  const handleSubmit = async () => {
    if (!canCreate && !editingId) {
      return
    }
    if (!canEdit && editingId) {
      return
    }

    const errors = validate(formValues, Boolean(editingId))
    setFormErrors(errors)
    if (Object.keys(errors).length > 0) {
      return
    }

    const payload = toPayload(formValues)
    setSubmitLoading(true)
    try {
      if (editingId) {
        await service.update(editingId, payload)
        notify(`${title} updated`, 'success')
      } else {
        await service.create(payload)
        notify(`${title} created`, 'success')
      }
      setFormOpen(false)
      resetForm()
      await loadRows()
    } catch (err) {
      notify(err.message, 'error')
    } finally {
      setSubmitLoading(false)
    }
  }

  const confirmDelete = async () => {
    if (!deleteTarget) {
      return
    }
    if (!canDelete) {
      return
    }
    try {
      await service.remove(deleteTarget.id)
      notify(`${title} deleted`, 'success')
      setDeleteTarget(null)
      await loadRows()
    } catch (err) {
      notify(err.message, 'error')
    }
  }

  return (
    <Stack spacing={2}>
      <PageHeader
        title={title}
        subtitle={subtitle}
        onCreate={canCreate ? openCreate : undefined}
        createLabel={`Create ${title.slice(0, -1)}`}
      />
      <LookupByIdBar label={`${title.slice(0, -1)} ID`} onLookup={handleLookup} />

      {afterLoadContent ? (
        <Paper sx={{ p: 2 }}>
          {afterLoadContent({ refresh: loadRows })}
        </Paper>
      ) : null}

      {loading ? <LoadingState label={`Loading ${title.toLowerCase()}...`} /> : null}
      {!loading && error ? <ErrorState message={error} onRetry={loadRows} /> : null}
      {!loading && !error && rows.length === 0 ? <EmptyState message={`No ${title.toLowerCase()} found.`} /> : null}
      {!loading && !error && rows.length > 0 ? (
        <EntityTable
          rows={rows}
          columns={columns}
          onView={handleView}
          onEdit={openEdit}
          onDelete={setDeleteTarget}
          canEdit={canEdit}
          canDelete={canDelete}
        />
      ) : null}

      {canCreate || canEdit ? (
        <EntityFormDialog
          open={formOpen}
          title={editingId ? `Update ${title.slice(0, -1)}` : `Create ${title.slice(0, -1)}`}
          fields={fields}
          values={formValues}
          errors={formErrors}
          onChange={(name, value) => setFormValues((prev) => ({ ...prev, [name]: value }))}
          onSubmit={handleSubmit}
          onClose={() => setFormOpen(false)}
          loading={submitLoading}
        />
      ) : null}

      {canDelete ? (
        <ConfirmDialog
          open={Boolean(deleteTarget)}
          title={`Delete ${title.slice(0, -1)}`}
          message={`Are you sure you want to delete ${title.slice(0, -1)} #${deleteTarget?.id}?`}
          onCancel={() => setDeleteTarget(null)}
          onConfirm={confirmDelete}
        />
      ) : null}

      <ViewItemDialog
        open={viewOpen}
        title={`${title.slice(0, -1)} Details`}
        data={viewData}
        onClose={() => setViewOpen(false)}
      />
    </Stack>
  )
}
