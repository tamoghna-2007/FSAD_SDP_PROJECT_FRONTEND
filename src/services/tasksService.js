import { createCrudService } from './crudFactory'
import { http } from './http'

const base = createCrudService('/tasks')

export const tasksService = {
  ...base,
  assignUser: async (taskId, userId) => {
    const { data } = await http.put(`/tasks/${taskId}/assign/${userId}`)
    return data
  },
  updateStatus: async (taskId, status) => {
    const { data } = await http.put(`/tasks/${taskId}/status/${status}`)
    return data
  },
}
