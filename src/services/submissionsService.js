import { createCrudService } from './crudFactory'
import { http } from './http'

const base = createCrudService('/submissions')

export const submissionsService = {
  ...base,
  listByUser: async (userId) => {
    const { data } = await http.get(`/submissions/user/${userId}`)
    return data
  },
  submitProject: async (projectId, fileUrl) => {
    const { data } = await http.post(`/submissions/submit/project/${projectId}`, { fileUrl })
    return data
  },
}
