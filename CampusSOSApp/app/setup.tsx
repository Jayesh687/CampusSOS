import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet
} from 'react-native';
import { router, Stack } from 'expo-router';

export default function Setup() {
  const [parent, setParent] = useState('');
const [warden, setWarden] = useState('');
const [security, setSecurity] = useState('');
  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />

      <View style={styles.container}>

      <Text style={styles.title}>
        Emergency Setup
      </Text>

     <TextInput
  placeholder="Parent Contact"
  placeholderTextColor="#999"
  style={styles.input}
  value={parent}
  onChangeText={setParent}
/>

      <TextInput
  placeholder="Warden Contact"
  placeholderTextColor="#999"
  style={styles.input}
  value={warden}
  onChangeText={setWarden}
/>
      <TextInput
  placeholder="Security Contact"
  placeholderTextColor="#999"
  style={styles.input}
  value={security}
  onChangeText={setSecurity}
/>

      <TouchableOpacity
        style={styles.button}
       onPress={() =>
  router.push({
    pathname: '/dashboard',
    params: {
      parent,
      warden,
      security,
    },
  })
}
      >
        <Text style={styles.btnText}>
          Save & Continue
        </Text>
      </TouchableOpacity>

          </View>
    </>
  );
}
const styles = StyleSheet.create({
  container:{
    flex:1,
    backgroundColor:'#0B0F1A',
    justifyContent:'center',
    padding:20
  },

  title:{
    color:'#fff',
    fontSize:32,
    fontWeight:'bold',
    marginBottom:30,
    textAlign:'center'
  },

  input:{
    backgroundColor:'#1F2937',
    color:'#fff',
    padding:15,
    borderRadius:12,
    marginBottom:15
  },

  button:{
    backgroundColor:'red',
    padding:18,
    borderRadius:15,
    marginTop:10
  },

  btnText:{
    color:'#fff',
    textAlign:'center',
    fontSize:18,
    fontWeight:'bold'
  }
});