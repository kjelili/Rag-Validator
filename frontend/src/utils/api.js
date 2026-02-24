import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const validateAnswer = async (answer, options = {}) => {
  const response = await api.post('/validate', {
    answer: answer.trim(),
    use_vector_search: options.use_vector_search ?? true,
    top_k: options.top_k ?? 5,
    source_chunks: options.source_chunks ?? [],
  })
  return response.data
}

export const indexChunks = async (docId, chunks, metadata = {}) => {
  const response = await api.post('/index', {
    doc_id: docId,
    chunks,
    metadata,
  })
  return response.data
}

export const getStats = async () => {
  const response = await api.get('/stats')
  return response.data
}

export const healthCheck = async () => {
  const response = await api.get('/health')
  return response.data
}

export default api
