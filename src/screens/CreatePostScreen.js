import React, { useState } from 'react'
import { View, TextInput, Button } from 'react-native'
import { createPost } from '../api/api'

export default function CreatePostScreen({ navigation }){
  const [title,setTitle]=useState(''); const [author,setAuthor]=useState(''); const [content,setContent]=useState('')

  async function submit(){
    await createPost({ title, author, content })
    navigation.navigate('AdminPosts')
  }

  return (
    <View style={{padding:12}}>
      <TextInput placeholder="Título" value={title} onChangeText={setTitle} style={{borderWidth:1,padding:8,marginBottom:8}}/>
      <TextInput placeholder="Autor" value={author} onChangeText={setAuthor} style={{borderWidth:1,padding:8,marginBottom:8}}/>
      <TextInput placeholder="Conteúdo" value={content} onChangeText={setContent} multiline style={{borderWidth:1,padding:8,height:160,marginBottom:8}}/>
      <Button title="Criar" onPress={submit}/>
    </View>
  )
}
