import axios from 'axios'
import { API_BASE_URL } from '../config/apiConfig'

const API = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' }
})

API.interceptors.request.use(cfg => {
  const token = global.authToken || null
  if (token) cfg.headers.Authorization = `Bearer ${token}`
  return cfg
})

// Posts
export const fetchPosts = () => API.get('/posts').then(r=>r.data)
export const fetchPost = id => API.get(`/posts/${id}`).then(r=>r.data)
export const createPost = payload => API.post('/posts', payload).then(r=>r.data)
export const updatePost = (id,payload) => API.put(`/posts/${id}`, payload).then(r=>r.data)
export const deletePost = id => API.delete(`/posts/${id}`).then(r=>r.data)

// Teachers (professores)
export const fetchTeachers = page => API.get(`/teachers?page=${page||1}`).then(r=>r.data)
export const fetchTeacher = id => API.get(`/teachers/${id}`).then(r=>r.data)
export const createTeacher = p => API.post('/teachers', p).then(r=>r.data)
export const updateTeacher = (id,p) => API.put(`/teachers/${id}`, p).then(r=>r.data)
export const deleteTeacher = id => API.delete(`/teachers/${id}`).then(r=>r.data)

// Students (alunos)
export const fetchStudents = page => API.get(`/students?page=${page||1}`).then(r=>r.data)
export const fetchStudent = id => API.get(`/students/${id}`).then(r=>r.data)
export const createStudent = p => API.post('/students', p).then(r=>r.data)
export const updateStudent = (id,p) => API.put(`/students/${id}`, p).then(r=>r.data)
export const deleteStudent = id => API.delete(`/students/${id}`).then(r=>r.data)

// Auth
export const loginRequest = creds => API.post('/auth/login', creds).then(r=>r.data)

export default API
