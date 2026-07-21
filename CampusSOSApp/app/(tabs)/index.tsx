import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { router } from 'expo-router';

export default function HomeScreen() {
  return (
    <View style={styles.container}>

      <Text style={styles.logo}>
        CampusSOS
      </Text>

      <Text style={styles.subtitle}>
        Emergency Help In One Tap
      </Text>

      <TouchableOpacity
  style={styles.loginBtn}
  onPress={() => router.push('/home')}
>
  <Text style={styles.btnText}>
    Login
  </Text>
</TouchableOpacity>

     <TouchableOpacity
  style={styles.signupBtn}
  onPress={() => router.push('/signup')}
>
  <Text style={styles.btnText}>
    Signup
  </Text>
</TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#0B0F1A',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  logo: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 15,
  },

  subtitle: {
    fontSize: 18,
    color: '#BDBDBD',
    marginBottom: 50,
    textAlign: 'center',
  },

  loginBtn: {
    width: '85%',
    backgroundColor: '#FF0000',
    padding: 18,
    borderRadius: 15,
    alignItems: 'center',
    marginBottom: 20,
  },

  signupBtn: {
    width: '85%',
    backgroundColor: '#1F2937',
    padding: 18,
    borderRadius: 15,
    alignItems: 'center',
  },

  btnText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },

});