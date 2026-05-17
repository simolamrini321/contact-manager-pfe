const API_URL = 'http://localhost:3000/contacts'

async function request(url, options = {}) {
  const response = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })

  if (!response.ok) {
    throw new Error('Erreur API : impossible de terminer l’opération')
  }

  if (response.status === 204) return null
  return response.json()
}

export const contactService = {
  getAll() {
    return request(API_URL)
  },
  create(contact) {
    return request(API_URL, {
      method: 'POST',
      body: JSON.stringify(contact),
    })
  },
  update(id, contact) {
    return request(`${API_URL}/${id}`, {
      method: 'PUT',
      body: JSON.stringify(contact),
    })
  },
  remove(id) {
    return request(`${API_URL}/${id}`, { method: 'DELETE' })
  },
}
