import { createCrudService } from './crudFactory'
import { http } from './http'

const base = createCrudService('/users')

export const usersService = {
  ...base,
  assignGroup: async (userId, groupId) => {
    const { data } = await http.put(`/users/${userId}/assign-group/${groupId}`)
    return data
  },
}
