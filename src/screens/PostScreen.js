import React, { useEffect, useState } from 'react'
import { ScrollView, Text } from 'react-native'
import { fetchPost } from '../api/api'
import Loading from '../components/Loading'

export default function PostScreen({ route }){
  const { id } = route.params
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(()=>{
    (async()=>{
      try{ setPost(await fetchPost(id)) }catch(e){ console.error(e) }
      setLoading(false)
    })()
  },[id])

  if (loading) return <Loading />
  if (!post) return <Text>Post não encontrado</Text>

  return (
    <ScrollView style={{padding:12}}>
      <Text style={{fontSize:22,fontWeight:'bold'}}>{post.title}</Text>
      <Text style={{fontStyle:'italic',marginBottom:10}}>Por {post.author}</Text>
      <Text>{post.content}</Text>
    </ScrollView>
  )
}
