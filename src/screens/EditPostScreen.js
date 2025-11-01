import React, { useEffect, useState } from 'react'
import { View, TextInput, Button } from 'react-native'
import { fetchPost, updatePost } from '../api/api'

export default function EditPostScreen({ route, navigation }){
  const { id } = route.params
  const [initial, setInitial] = useState(null)
  const [title,setTitle]=useState(''); const [author,setAuthor]=useState(''); const [content,setContent]=useState('')

  useEffect(()=>{
    (async()=>{
      try{
        const p = await fetchPost(id)
        setInitial(p)
        setTitle(p.title); setAuthor(p.author); setContent(p.content || p.description || '')
      }catch(e){ console.error(e) }
    })()
  },[id])

  async function save(){
    await updatePost(id, { title, author, content })
    navigation.navigate('AdminPosts')
  }

  if (!initial) return null

  return (
    <View style={{padding:12}}>
      <TextInput placeholder="Título" value={title} onChangeText={setTitle} style={{borderWidth:1,padding:8,marginBottom:8}}/>
      <TextInput placeholder="Autor" value={author} onChangeText={setAuthor} style={{borderWidth:1,padding:8,marginBottom:8}}/>
      <TextInput placeholder="Conteúdo" value={content} onChangeText={setContent} multiline style={{borderWidth:1,padding:8,height:160,marginBottom:8}}/>
      <Button title="Salvar" onPress={save}/>
    </View>
  )
}
