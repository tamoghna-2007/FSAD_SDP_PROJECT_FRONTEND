import { TASK_STATUS_OPTIONS } from '../constants/taskStatus'

export const emptyTask = {
  id: '',
  title: '',
  description: '',
  status: TASK_STATUS_OPTIONS[0],
  groupId: '',
  assignedToUserId: '',
}

export const taskFormFields = [
  { name: 'title', label: 'Title', required: true },
  { name: 'description', label: 'Description', multiline: true, minRows: 3, required: true },
  {
    name: 'status',
    label: 'Status',
    type: 'select',
    required: true,
    options: TASK_STATUS_OPTIONS.map((item) => ({ value: item, label: item })),
  },
  { name: 'groupId', label: 'Group ID', type: 'number' },
  { name: 'assignedToUserId', label: 'Assigned User ID', type: 'number' },
]
