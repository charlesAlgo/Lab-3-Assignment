/**
 * index.js
 * One object per backend resource. Import what a page needs:
 *   import { projectsApi } from '../api'
 */
import { apiRequest, resource } from './client'

export const projectsApi = resource('/api/projects')
export const qualificationsApi = resource('/api/qualifications')
export const contactsApi = resource('/api/contacts')
export const usersApi = resource('/api/users')

export const authApi = {
  signin: (email, password) => apiRequest('POST', '/auth/signin', { email, password }),
  signout: () => apiRequest('GET', '/auth/signout'),
  me: () => apiRequest('GET', '/auth/me'),
  signup: (values) => apiRequest('POST', '/api/users', values),
}
