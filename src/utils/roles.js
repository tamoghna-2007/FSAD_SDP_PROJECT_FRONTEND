export const normalizeRole = (role) => String(role || '').trim().toUpperCase()

const ADMIN_ROLES = new Set(['ADMIN', 'TEACHER'])
const STUDENT_ROLES = new Set(['USER', 'STUDENT'])

export const isAdminRole = (role) => ADMIN_ROLES.has(normalizeRole(role))
export const isStudentRole = (role) => STUDENT_ROLES.has(normalizeRole(role))
