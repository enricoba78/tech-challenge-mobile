import React, { useEffect, useState } from 'react'
import { View, Text, FlatList, Button } from 'react-native'
import { fetchPosts, deletePost } from '../api/api'

export default function AdminPostsScreen({ navigation }){
  const [posts, setPosts] = useState([])

  async function load(){ try{ const d=await fetchPosts(); setPosts(d) }catch(e){console.error(e)} }

  useEffect(()=>{ load() }, [])

  async function handleDelete(id){
    // simple confirm replacement for RN (alert could be used)
    if (!global.confirm || !global.confirm('Confirma excluir?')) { /* no-op in some env */ }
    await deletePost(id); load()
  }

  return (
    <View style={{flex:1,padding:12}}>
      <Button title="Criar Post" onPress={()=>navigation.navigate('CreatePost')} />
      <FlatList data={posts} keyExtractor={i=>String(i.id)} renderItem={({item})=>(
        <View style={{padding:8,borderBottomWidth:1}}>
          <Text style={{fontWeight:'bold'}}>{item.title}</Text>
          <Text>Por {item.author}</Text>
          <View style={{flexDirection:'row',marginTop:6}}>
            <Button title="Editar" onPress={()=>navigation.navigate('EditPost',{id:item.id})} />
            <View style={{width:8}} />
            <Button title="Excluir" onPress={()=>handleDelete(item.id)} />
          </View>
        </View>
      )} />
    </View>
  )
}
