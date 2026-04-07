import { groupsService } from './groupsService'
import { projectsService } from './projectsService'
import { submissionsService } from './submissionsService'
import { tasksService } from './tasksService'
import { usersService } from './usersService'

export const dashboardService = {
  getSummary: async ({ isAdmin, userId, role }) => {
    const [users, groups, projects, tasks, submissions] = await Promise.all([
      usersService.list(),
      groupsService.list(),
      !isAdmin && userId ? projectsService.listForUser(userId, role) : projectsService.list(),
      tasksService.list(),
      !isAdmin && userId ? submissionsService.listByUser(userId) : submissionsService.list(),
    ])

    return {
      users,
      groups,
      projects,
      tasks,
      submissions,
    }
  },
}
