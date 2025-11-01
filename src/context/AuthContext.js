import React, { createContext, useContext, useState, useEffect } from 'react'
import * as api from '../api/api'
import AsyncStorage from '@react-native-async-storage/async-storage'

const AuthContext = createContext()

export function AuthProvider({ children }){
  const [user, setUser] = useState(null)

  useEffect(()=>{
    (async()=>{
      try{
        const storedUser = await AsyncStorage.getItem('user')
        const token = await AsyncStorage.getItem('token')
        if (storedUser && token){
          global.authToken = token
          setUser(JSON.parse(storedUser))
        }
      }catch(e){ console.warn(e) }
    })()
  },[])

  async function login(credentials){
    const data = await api.loginRequest(credentials) // { token, user }
    global.authToken = data.token
    await AsyncStorage.setItem('token', data.token)
    await AsyncStorage.setItem('user', JSON.stringify(data.user))
    setUser(data.user)
    return data.user
  }

  async function logout(){
    global.authToken = null
    await AsyncStorage.removeItem('token')
    await AsyncStorage.removeItem('user')
    setUser(null)
  }

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
