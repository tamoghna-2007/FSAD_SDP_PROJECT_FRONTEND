import { createCrudService } from './crudFactory'
import { http } from './http'

const base = createCrudService('/projects')

export const projectsService = {
	...base,
	listForUser: async (userId, role) => {
		const { data } = await http.get('/projects', {
			params: {
				userId,
				role,
			},
		})
		return data
	},
	listByGroup: async (groupId, userId, role) => {
		const { data } = await http.get(`/projects/group/${groupId}`, {
			params: {
				userId,
				role,
			},
		})
		return data
	},
}
