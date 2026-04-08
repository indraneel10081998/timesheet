import { http } from './http';

export const authApi = {
  login: (payload: { email: string; password: string }) => http.post('/auth/login', payload)
};

export const clientsApi = {
  list: () => http.get('/clients'),
  create: (payload: any) => http.post('/clients', payload)
};

export const projectsApi = {
  list: () => http.get('/projects'),
  create: (payload: any) => http.post('/projects', payload),
  addMember: (projectId: number, userId: number) => http.post(`/projects/${projectId}/members`, { userId }),
  hours: (projectId: number) => http.get(`/projects/${projectId}/hours`)
};

export const tasksApi = {
  list: (projectId: number) => http.get(`/tasks/project/${projectId}`),
  importExcel: (projectId: number, formData: FormData) =>
    http.post(`/tasks/project/${projectId}/import`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
};

export const subtasksApi = {
  listByTask: (taskId: number) => http.get(`/subtasks/task/${taskId}`),
  create: (payload: any) => http.post('/subtasks', payload)
};

export const timesheetsApi = {
  list: () => http.get('/timesheets'),
  create: (payload: any) => http.post('/timesheets', payload)
};

export const reportsApi = {
  summary: (params: any) => http.get('/reports/summary', { params })
};
