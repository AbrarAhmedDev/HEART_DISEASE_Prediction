
import axios from 'axios'

const api = axios.create({
  baseURL: 'https://heart-disease-prediction-model-t159.onrender.com',
  timeout: 35000,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const checkBackend = async () => {
  const response = await api.get('/')
  return response.data
}

export const predictDisease = async (patientData) => {
  const response = await api.post('/predict', patientData)
  return response.data
}

export default api
