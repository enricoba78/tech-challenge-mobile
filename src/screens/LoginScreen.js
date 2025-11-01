import React, { useState } from 'react'
import { View, TextInput, Button, Text } from 'react-native'
import { useAuth } from '../context/AuthContext'

export default function LoginScreen({ navigation }){
  const [email,setEmail]=useState(''); const [password,setPassword]=useState('')
  const [error,setError]=useState(null)
  const { login } = useAuth()

  async function submit(){
    setError(null)
    try{
      await login({ email, password })
      navigation.navigate('Public', { screen: 'Home' })
    }catch(e){
      console.error(e); setError('Falha no login')
    }
  }

  return (
    <View style={{padding:12}}>
      <TextInput placeholder="Email" value={email} onChangeText={setEmail} style={{borderWidth:1,padding:8,marginBottom:8}}/>
      <TextInput placeholder="Senha" secureTextEntry value={password} onChangeText={setPassword} style={{borderWidth:1,padding:8,marginBottom:8}}/>
      {error && <Text style={{color:'red'}}>{error}</Text>}
      <Button title="Entrar" onPress={submit} />
    </View>
  )
}
