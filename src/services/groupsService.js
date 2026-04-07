import { createCrudService } from './crudFactory'
import { http } from './http'

const base = createCrudService('/groups')

export const groupsService = {
  ...base,
  assignUser: async (groupId, userId) => {
    const { data } = await http.put(`/groups/${groupId}/assign-user/${userId}`)
    return data
  },
  assignTask: async (groupId, taskId) => {
    const { data } = await http.put(`/groups/${groupId}/assign-task/${taskId}`)
    return data
  },
}
