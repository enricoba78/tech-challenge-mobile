import React, { useEffect, useState } from 'react'
import { View, TextInput, Button } from 'react-native'
import { createStudent, fetchStudent, updateStudent } from '../api/api'

export default function StudentFormScreen({ route, navigation }){
  const id = route.params?.id
  const [name,setName]=useState(''); const [email,setEmail]=useState('')

  useEffect(()=>{ if (id){ (async()=>{ const t = await fetchStudent(id); setName(t.name); setEmail(t.email) })() } },[id])

  async function submit(){
    if (id) await updateStudent(id,{name,email}); else await createStudent({name,email})
    navigation.navigate('Students')
  }

  return (
    <View style={{padding:12}}>
      <TextInput placeholder="Nome" value={name} onChangeText={setName} style={{borderWidth:1,padding:8,marginBottom:8}}/>
      <TextInput placeholder="Email" value={email} onChangeText={setEmail} style={{borderWidth:1,padding:8,marginBottom:8}}/>
      <Button title={id ? "Salvar" : "Criar"} onPress={submit} />
    </View>
  )
}
