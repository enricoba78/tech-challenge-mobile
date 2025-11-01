import React, { useEffect, useState } from 'react'
import { View, TextInput, Button } from 'react-native'
import { createTeacher, fetchTeacher, updateTeacher } from '../api/api'

export default function TeacherFormScreen({ route, navigation }){
  const id = route.params?.id
  const [name,setName]=useState(''); const [email,setEmail]=useState('')

  useEffect(()=>{ if (id){ (async()=>{ const t = await fetchTeacher(id); setName(t.name); setEmail(t.email) })() } },[id])

  async function submit(){
    if (id) await updateTeacher(id,{name,email}); else await createTeacher({name,email})
    navigation.navigate('Teachers')
  }

  return (
    <View style={{padding:12}}>
      <TextInput placeholder="Nome" value={name} onChangeText={setName} style={{borderWidth:1,padding:8,marginBottom:8}}/>
      <TextInput placeholder="Email" value={email} onChangeText={setEmail} style={{borderWidth:1,padding:8,marginBottom:8}}/>
      <Button title={id ? "Salvar" : "Criar"} onPress={submit} />
    </View>
  )
}
