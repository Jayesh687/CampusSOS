import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';

import {
  router,
  useLocalSearchParams,
} from 'expo-router';

export default function SOSReport() {

  const {
    time,
    latitude,
    longitude,
  } = useLocalSearchParams();

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{
        alignItems: 'center',
      }}
    >

      <Text style={styles.title}>
        📄 SOS Report
      </Text>

      <View style={styles.card}>

        <Text style={styles.text}>
          ⏰ Time: {time}
        </Text>

        <Text style={styles.text}>
          📍 Latitude: {latitude}
        </Text>

        <Text style={styles.text}>
          📍 Longitude: {longitude}
        </Text>

        <Text style={styles.text}>
          📞 Contacts Alerted:
        </Text>

        <Text style={styles.text}>
          👨 Parent
        </Text>

        <Text style={styles.text}>
          🏫 Warden
        </Text>

        <Text style={styles.text}>
          🛡 Security
        </Text>

        <Text style={styles.success}>
          ✅ SOS Sent Successfully
        </Text>

      </View>

      <TouchableOpacity
        style={styles.btn}
        onPress={() =>
          router.back()
        }
      >
        <Text style={styles.btnText}>
          Back to Dashboard
        </Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#0B0F1A',
    padding: 20,
  },

  title: {
    color: '#fff',
    fontSize: 32,
    fontWeight: 'bold',
    marginTop: 30,
    marginBottom: 20,
  },

  card: {
    width: '100%',
    backgroundColor: '#1F2937',
    padding: 20,
    borderRadius: 15,
  },

  text: {
    color: '#fff',
    fontSize: 18,
    marginBottom: 10,
  },

  success: {
    color: '#22C55E',
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 15,
  },

  btn: {
    marginTop: 25,
    backgroundColor: '#2563EB',
    padding: 15,
    borderRadius: 12,
  },

  btnText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});