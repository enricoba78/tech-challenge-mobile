import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import HomeScreen from '../screens/HomeScreen'
import PostScreen from '../screens/PostScreen'
import LoginScreen from '../screens/LoginScreen'
import CreatePostScreen from '../screens/CreatePostScreen'
import EditPostScreen from '../screens/EditPostScreen'
import AdminPostsScreen from '../screens/AdminPostsScreen'
import TeachersListScreen from '../screens/TeachersListScreen'
import TeacherFormScreen from '../screens/TeacherFormScreen'
import StudentsListScreen from '../screens/StudentsListScreen'
import StudentFormScreen from '../screens/StudentFormScreen'
import { useAuth } from '../context/AuthContext'
import { Button } from 'react-native'

const Stack = createNativeStackNavigator()
const Tab = createBottomTabNavigator()

function PublicStack(){
  return (
    <Stack.Navigator>
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="Post" component={PostScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
    </Stack.Navigator>
  )
}

function AdminStack(){
  return (
    <Stack.Navigator>
      <Stack.Screen name="AdminPosts" component={AdminPostsScreen} options={{ title: 'Posts (Admin)' }} />
      <Stack.Screen name="CreatePost" component={CreatePostScreen} options={{ title: 'Criar Post' }} />
      <Stack.Screen name="EditPost" component={EditPostScreen} options={{ title: 'Editar Post' }} />
      <Stack.Screen name="Teachers" component={TeachersListScreen} />
      <Stack.Screen name="TeacherForm" component={TeacherFormScreen} />
      <Stack.Screen name="Students" component={StudentsListScreen} />
      <Stack.Screen name="StudentForm" component={StudentFormScreen} />
    </Stack.Navigator>
  )
}

export default function RootNavigator(){
  const { user, logout } = useAuth()

  return (
    <Tab.Navigator screenOptions={{
      headerRight: () => user ? <Button title="Sair" onPress={logout} /> : null
    }}>
      <Tab.Screen name="Public" component={PublicStack} options={{ title: 'Home' }} />
      {user && <Tab.Screen name="Admin" component={AdminStack} options={{ title: 'Admin' }} />}
    </Tab.Navigator>
  )
}
