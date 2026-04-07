export const emptyUser = {
  id: '',
  name: '',
  email: '',
  role: '',
  groupId: '',
}

export const userFormFields = [
  { name: 'name', label: 'Name', required: true },
  { name: 'email', label: 'Email', required: true, type: 'email' },
  { name: 'role', label: 'Role', required: true },
  { name: 'groupId', label: 'Group ID', type: 'number' },
]
