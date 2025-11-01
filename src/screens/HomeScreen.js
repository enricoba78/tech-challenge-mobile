import React, { useEffect, useState } from 'react'
import { View, FlatList, TextInput, TouchableOpacity } from 'react-native'
import { fetchPosts } from '../api/api'
import PostCard from '../components/PostCard'
import Loading from '../components/Loading'

export default function HomeScreen({ navigation }){
  const [posts, setPosts] = useState([])
  const [q, setQ] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(()=>{ load() }, [])

  async function load(){
    setLoading(true)
    try { const data = await fetchPosts(); setPosts(data) } catch(e){ console.error(e) }
    setLoading(false)
  }

  const filtered = posts.filter(p=>{
    const s = q.toLowerCase()
    return p.title?.toLowerCase().includes(s) || p.author?.toLowerCase().includes(s) || (p.description||'').toLowerCase().includes(s)
  })

  if (loading) return <Loading />

  return (
    <View style={{flex:1,padding:12}}>
      <TextInput placeholder="Buscar posts..." value={q} onChangeText={setQ} style={{borderWidth:1,padding:8,marginBottom:12}} />
      <FlatList
        data={filtered}
        keyExtractor={item => String(item.id)}
        renderItem={({item})=>(
          <TouchableOpacity onPress={()=>navigation.navigate('Post',{id:item.id})}>
            <PostCard post={item} />
          </TouchableOpacity>
        )}
      />
    </View>
  )
}
