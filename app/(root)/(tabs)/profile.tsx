
import { useAuth } from '@clerk/expo';
import { router } from 'expo-router';
import React from 'react'
import { Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const profile = () => {
  const { signOut } = useAuth();
  const handleSignOut = async () => {
    try{
      await signOut();
      router.replace("/sign-in");
    }catch(error){
      console.log('Error signing out:', error);
    }
  }
  return (
    <SafeAreaView>
      <Text>hello profile</Text>
      <TouchableOpacity onPress={handleSignOut}>
        <Text>SignOut</Text>
        </TouchableOpacity>
    </SafeAreaView>
  )
}

export default profile