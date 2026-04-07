export const emptyProject = {
  id: '',
  title: '',
  description: '',
  deadline: '',
  groupId: '',
}

export const projectFormFields = [
  { name: 'title', label: 'Title', required: true },
  { name: 'description', label: 'Description', multiline: true, minRows: 3, required: true },
  { name: 'deadline', label: 'Deadline', type: 'date' },
  { name: 'groupId', label: 'Group ID', type: 'number' },
]
