import React, { useEffect, useState } from 'react'
import { View, FlatList, Text, Button } from 'react-native'
import { fetchTeachers, deleteTeacher } from '../api/api'

export default function TeachersListScreen({ navigation }){
  const [data, setData] = useState([])
  async function load(){ try{ const d=await fetchTeachers(); setData(d) }catch(e){console.error(e)} }
  useEffect(()=>{ load() }, [])
  async function handleDelete(id){ if (!global.confirm || !global.confirm('Confirma excluir?')) return; await deleteTeacher(id); load() }
  return (
    <View style={{flex:1,padding:12}}>
      <Button title="Criar Professor" onPress={()=>navigation.navigate('TeacherForm')} />
      <FlatList data={data} keyExtractor={i=>String(i.id)} renderItem={({item})=>(
        <View style={{padding:8,borderBottomWidth:1}}>
          <Text style={{fontWeight:'bold'}}>{item.name}</Text>
          <Text>{item.email}</Text>
          <View style={{flexDirection:'row',marginTop:6}}>
            <Button title="Editar" onPress={()=>navigation.navigate('TeacherForm',{id:item.id})} />
            <View style={{width:8}} />
            <Button title="Excluir" onPress={()=>handleDelete(item.id)} />
          </View>
        </View>
      )} />
    </View>
  )
}
