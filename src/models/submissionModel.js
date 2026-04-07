export const emptySubmission = {
  id: '',
  fileUrl: '',
  timestamp: '',
  grade: '',
  projectId: '',
}

export const submissionFormFields = [
  { name: 'fileUrl', label: 'File URL', required: true },
  { name: 'timestamp', label: 'Timestamp', type: 'datetime-local' },
  { name: 'grade', label: 'Grade', type: 'number' },
  { name: 'projectId', label: 'Project ID', type: 'number', required: true },
]
