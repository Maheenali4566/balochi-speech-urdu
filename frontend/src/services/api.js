
import axios from 'axios'

const API = axios.create({
  baseURL: 'http://127.0.0.1:8001',
})

export const uploadAudio = async (audioFile) => {
  const formData = new FormData()
  formData.append('audio', audioFile)

  const response = await API.post('/api/translate', formData)

  return response.data
}

export default API
