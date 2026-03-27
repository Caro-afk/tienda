const API_URL = "https://jsonplaceholder.typicode.com"

export const api = {
  get: (endpoint: string) => fetch(`${API_URL}${endpoint}`),
  
  post: (endpoint: string, data: any) =>
    fetch(`${API_URL}${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }),
    
  delete: (endpoint: string) =>
    fetch(`${API_URL}${endpoint}`, {
      method: 'DELETE'
    })
}

export const tareasAPI = {
  obtenerTodas: () => api.get('/todos?userId=1'),
  crear: (title: string) => api.post('/todos', { title, userId: 1, completed: false }),
  eliminar: (id: number) => api.delete(`/todos/${id}`)
}