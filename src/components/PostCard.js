import React from 'react'
import { View, Text } from 'react-native'

export default function PostCard({ post }){
  return (
    <View style={{ borderWidth:1, borderRadius:8, padding:10, marginBottom:10 }}>
      <Text style={{ fontWeight:'bold', fontSize:16 }}>{post.title}</Text>
      <Text style={{ fontStyle:'italic' }}>Por {post.author}</Text>
      <Text numberOfLines={3}>{post.description || post.content}</Text>
    </View>
  )
}
