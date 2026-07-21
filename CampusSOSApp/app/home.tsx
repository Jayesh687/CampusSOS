import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { router, Stack } from 'expo-router';

export default function Home() {
  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />

      <View style={styles.container}>

        <Text style={styles.title}>
          Welcome to CampusSOS
        </Text>

        <Text style={styles.subtitle}>
          Choose an option below
        </Text>

        <TouchableOpacity
          style={styles.exploreBtn}
          onPress={() => router.push('/explore')}
        >
          <Text style={styles.btnText}>
            📖 Explore CampusSOS
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.setupBtn}
          onPress={() => router.push('/setup')}
        >
          <Text style={styles.btnText}>
            ⚙️ Setup SOS
          </Text>
        </TouchableOpacity>

      </View>
    </>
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

  title: {
    color: '#fff',
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },

  subtitle: {
    color: '#ccc',
    fontSize: 16,
    marginBottom: 40,
  },

  exploreBtn: {
    width: '90%',
    backgroundColor: '#2563EB',
    padding: 18,
    borderRadius: 15,
    marginBottom: 20,
  },

  setupBtn: {
    width: '90%',
    backgroundColor: '#DC2626',
    padding: 18,
    borderRadius: 15,
  },

  btnText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 18,
    fontWeight: 'bold',
  },
});