import { Audio } from 'expo-av';
import * as SMS from 'expo-sms';
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
  Linking,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import * as Location from 'expo-location';

export default function Dashboard() {

  const [alertSent, setAlertSent] = useState(false);

  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');

  const [history, setHistory] = useState<string[]>([]);
  const [sound, setSound] = useState<Audio.Sound | null>(null);
  const [extraContacts, setExtraContacts] = useState<
  { name: string; phone: string }[]
>([]);


const [contactName, setContactName] = useState('');
const [contactPhone, setContactPhone] = useState('');
const [showAddContact, setShowAddContact] =
  useState(false);
  const [countdown, setCountdown] = useState<number | null>(null);
  const { parent, warden, security } =
  useLocalSearchParams();

  useEffect(() => {
    (async () => {
      let { status } =
        await Location.requestForegroundPermissionsAsync();

      if (status !== 'granted') {
        Alert.alert(
          'Permission Required',
          'Location permission is needed.'
        );
        return;
      }

      let location =
        await Location.getCurrentPositionAsync({});

      setLatitude(
        location.coords.latitude.toString()
      );

      setLongitude(
        location.coords.longitude.toString()
      );
    })();
  }, []);
  useEffect(() => {

  const loadHistory = async () => {

    const savedHistory =
      await AsyncStorage.getItem('sosHistory');

    if (savedHistory) {
      setHistory(JSON.parse(savedHistory));
    }
  };

  loadHistory();

}, []);
useEffect(() => {

  const loadContacts = async () => {

    const savedContacts =
      await AsyncStorage.getItem('extraContacts');

    if (savedContacts) {
      setExtraContacts(
        JSON.parse(savedContacts)
      );
    }
  };

  loadContacts();

}, []);

 const handleSOS = () => {
  if (!parent || !warden || !security) {
  Alert.alert(
    "Missing Contacts",
    "Please add your emergency contacts first."
  );
  return;
}
  Alert.alert(
    '⚠ Emergency SOS',
    'Are you sure you want to send an emergency alert?',
    [
      {
  text: 'Cancel',
  style: 'cancel',
  onPress: async () => {
    await stopSiren();
  },
},

      {
        text: 'Send SOS',

      onPress: async () => {

  await playSiren();
  setTimeout(async () => {
  await stopSiren();
}, 10000); // Stops after 10 seconds

  setCountdown(3);

  let counter = 3;

          const timer = setInterval(async () => {

            counter--;

            if (counter > 0) {

              setCountdown(counter);

            } else {

              clearInterval(timer);

              setCountdown(null);

              setAlertSent(true);

              const time =
                new Date().toLocaleTimeString();

              setHistory(prev => {

  const updatedHistory = [
    `🚨 SOS Alert - ${time}`,
    ...prev,
  ];

  AsyncStorage.setItem(
    'sosHistory',
    JSON.stringify(updatedHistory)
  );

  return updatedHistory;
});
await sendSOSSMS();

await stopSiren();

router.push({
  pathname: '/sos-report',
  params: {
    time,
    latitude,
    longitude,
  },
});
            }

          }, 1000);
        },
      },
    ]
  );
};
const openMaps = () => {

  if (!latitude || !longitude) {
    Alert.alert(
      'Location Error',
      'Location not available yet.'
    );
    return;
  }

  const url =
    `https://www.google.com/maps?q=${latitude},${longitude}`;

  Linking.openURL(url);
};
const sendSOSSMS = async () => {

  const isAvailable =
    await SMS.isAvailableAsync();

  if (!isAvailable) {
    Alert.alert(
      'SMS Not Available',
      'SMS service is not available.'
    );
    return;
  }

  const message = `
🚨 EMERGENCY ALERT 🚨

I need immediate help.

Latitude: ${latitude}
Longitude: ${longitude}

Google Maps:
https://www.google.com/maps?q=${latitude},${longitude}
`;

  await SMS.sendSMSAsync(
    [
      String(parent),
      String(warden),
      String(security),
    ],
    message
  );
};
const playSiren = async () => {
  try {
    const { sound } = await Audio.Sound.createAsync(
      require("../assets/sounds/siren.mp3")
    );

    setSound(sound);

    await sound.setIsLoopingAsync(false);
    await sound.playAsync();
  } catch (error) {
    console.log("SIREN ERROR:", JSON.stringify(error));
    Alert.alert("Siren Error", String(error));
  }
};
const stopSiren = async () => {
  if (sound) {
    await sound.stopAsync();
    await sound.unloadAsync();
    setSound(null);
  }
};
const callParent = () => {
  Linking.openURL(`tel:${parent}`);
};

const callWarden = () => {
  Linking.openURL(`tel:${warden}`);
};

const callSecurity = () => {
  Linking.openURL(`tel:${security}`);
};
const openHospitals = () => {
  Linking.openURL(
    'https://www.google.com/maps/search/hospitals+near+me'
  );
};
const openPolice = () => {
  Linking.openURL(
    'https://www.google.com/maps/search/police+station+near+me'
  );
};

const openAmbulance = () => {
  Linking.openURL(
    'https://www.google.com/maps/search/ambulance+near+me'
  );
};
const addContact = async () => {

  if (!contactName || !contactPhone) {
    Alert.alert(
      'Missing Details',
      'Please enter name and phone number.'
    );
    return;
  }

  const updatedContacts = [
    ...extraContacts,
    {
      name: contactName,
      phone: contactPhone,
    },
  ];

  setExtraContacts(updatedContacts);

  await AsyncStorage.setItem(
    'extraContacts',
    JSON.stringify(updatedContacts)
  );

  setContactName('');
  setContactPhone('');
};
const removeContact = async (
  index: number
) => {

  const updatedContacts =
    extraContacts.filter(
      (_, i) => i !== index
    );

  setExtraContacts(updatedContacts);

  await AsyncStorage.setItem(
    'extraContacts',
    JSON.stringify(updatedContacts)
  );
};
  return (
    <ScrollView
  style={styles.container}
  contentContainerStyle={{
    alignItems: 'center',
    paddingBottom: 50,
  }}
>

      <Text style={styles.title}>
        CampusSOS
      </Text>

      <View style={styles.statusContainer}>
        <Text style={styles.status}>
          🟢 GPS Active
        </Text>

        <Text style={styles.status}>
          🟢 Emergency Ready
        </Text>
      </View>

      <TouchableOpacity
        style={styles.sosButton}
        onPress={handleSOS}
      >
        <Text style={styles.sosText}>
          🚨 SOS
        </Text>
      </TouchableOpacity>

      <Text style={styles.message}>
        Press only during emergency
      </Text>
      {countdown !== null && (
  <Text style={styles.countdown}>
    Sending SOS in {countdown}...
  </Text>
)}
     <View style={styles.infoCard}>
  <Text style={styles.infoTitle}>
    📍 Current Location
  </Text>

  <Text style={styles.infoText}>
    Latitude: {latitude}
  </Text>

  <Text style={styles.infoText}>
    Longitude: {longitude}
  </Text>

  <TouchableOpacity
    style={styles.mapBtn}
    onPress={openMaps}
  >
    <Text style={styles.mapBtnText}>
      🗺 Open in Google Maps
    </Text>
  </TouchableOpacity>

</View>
      {alertSent && (
        <View style={styles.alertBox}>

          <Text style={styles.alertTitle}>
            🚨 EMERGENCY ALERT SENT
          </Text>

          <Text style={styles.alertText}>
            📍 Latitude: {latitude}
          </Text>

          <Text style={styles.alertText}>
            📍 Longitude: {longitude}
          </Text>

          <Text style={styles.alertText}>
            📞 Parent Alerted
          </Text>

          <Text style={styles.alertText}>
            📞 Warden Alerted
          </Text>

          <Text style={styles.alertText}>
            📞 Security Alerted
          </Text>

        </View>
      )}

     <View style={styles.infoCard}>
  <Text style={styles.infoTitle}>
    👨‍👩‍👧 Emergency Contacts
  </Text>

  <Text style={styles.infoText}>
    👨 Parent: {parent || 'Not Added'}
  </Text>

  <Text style={styles.infoText}>
    🏫 Warden: {warden || 'Not Added'}
  </Text>

  <Text style={styles.infoText}>
    🛡 Security: {security || 'Not Added'}
  </Text>

  <TouchableOpacity
    style={styles.editBtn}
    onPress={() => router.push('/setup')}
  >
    <Text style={styles.editBtnText}>
      ✏️ Edit Contacts
    </Text>
  </TouchableOpacity>

</View>
      <View style={styles.infoCard}>
  <Text style={styles.infoTitle}>
    📞 Emergency Calls
  </Text>

  <TouchableOpacity
    style={styles.callBtn}
    onPress={callParent}
  >
    <Text style={styles.callBtnText}>
      📞 Call Parent
    </Text>
  </TouchableOpacity>

  <TouchableOpacity
    style={styles.callBtn}
    onPress={callWarden}
  >
    <Text style={styles.callBtnText}>
      📞 Call Warden
    </Text>
  </TouchableOpacity>

  <TouchableOpacity
    style={styles.callBtn}
    onPress={callSecurity}
  >
    <Text style={styles.callBtnText}>
      📞 Call Security
    </Text>
  </TouchableOpacity>

</View>
<View style={styles.infoCard}>
  <Text style={styles.infoTitle}>
    🚑 Nearby Emergency Services
  </Text>

  <TouchableOpacity
    style={styles.callBtn}
    onPress={openHospitals}
  >
    <Text style={styles.callBtnText}>
      🏥 Find Nearby Hospitals
    </Text>
  </TouchableOpacity>

  <TouchableOpacity
    style={styles.callBtn}
    onPress={openPolice}
  >
    <Text style={styles.callBtnText}>
      🚓 Find Nearby Police
    </Text>
  </TouchableOpacity>

  <TouchableOpacity
    style={styles.callBtn}
    onPress={openAmbulance}
  >
    <Text style={styles.callBtnText}>
      🚑 Find Nearby Ambulance
    </Text>
  </TouchableOpacity>

</View>
<View style={styles.infoCard}>
  <Text style={styles.infoTitle}>
    📱 Additional Contacts
  </Text>

  {!showAddContact ? (
    <TouchableOpacity
      style={styles.callBtn}
      onPress={() => setShowAddContact(true)}
    >
      <Text style={styles.callBtnText}>
        ➕ Add Contact
      </Text>
    </TouchableOpacity>
  ) : (
    <>
      <TextInput
        placeholder="Contact Name"
        placeholderTextColor="#999"
        style={styles.input}
        value={contactName}
        onChangeText={setContactName}
      />

      <TextInput
        placeholder="Phone Number"
        placeholderTextColor="#999"
        style={styles.input}
        value={contactPhone}
        onChangeText={setContactPhone}
      />

      <TouchableOpacity
        style={styles.callBtn}
        onPress={async () => {
          await addContact();
          setShowAddContact(false);
        }}
      >
        <Text style={styles.callBtnText}>
          💾 Save Contact
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.editBtn}
        onPress={() => setShowAddContact(false)}
      >
        <Text style={styles.editBtnText}>
          ❌ Cancel
        </Text>
      </TouchableOpacity>
    </>
  )}

  {extraContacts.map((contact, index) => (
    <View key={index}>
      <Text style={styles.infoText}>
        {contact.name} - {contact.phone}
      </Text>

      <TouchableOpacity
        style={styles.editBtn}
        onPress={() => removeContact(index)}
      >
        <Text style={styles.editBtnText}>
          🗑 Remove
        </Text>
      </TouchableOpacity>
    </View>
  ))}
</View>

<View style={styles.infoCard}>
  <Text style={styles.infoTitle}>
    📜 Alert History
  </Text>

  {history.length === 0 ? (
    <Text style={styles.infoText}>
      No Previous Alerts
    </Text>
  ) : (
    history.map((item, index) => (
      <Text
        key={index}
        style={styles.infoText}
      >
        {item}
      </Text>
    ))
  )}
</View>
<View style={styles.infoCard}>
  <Text style={styles.infoTitle}>
    📊 CampusSOS Status
  </Text>

  <Text style={styles.infoText}>
    GPS: Active ✅
  </Text>

  <Text style={styles.infoText}>
    SMS Service: Ready ✅
  </Text>

  <Text style={styles.infoText}>
    Emergency Contacts: Saved ✅
  </Text>

  <Text style={styles.infoText}>
    Alert History: Active ✅
  </Text>

  <Text style={styles.infoText}>
    SOS System: Ready ✅
  </Text>
</View>
      <View style={styles.infoCard}>
  <Text style={styles.infoTitle}>
    ⚙ Settings
  </Text>

  <Text style={styles.infoText}>
    GPS Enabled
  </Text>

  <Text style={styles.infoText}>
    Emergency Mode Ready
  </Text>
</View>
      <TouchableOpacity
        style={styles.logoutBtn}
        onPress={() => router.replace('/')}
      >
        <Text style={styles.logoutText}>
          Logout
        </Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
  flex: 1,
  backgroundColor: '#0B0F1A',
  paddingHorizontal: 20,
},

  title: {
    fontSize: 38,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 30,
  },

  statusContainer: {
    width: '100%',
    marginBottom: 30,
  },

  status: {
    color: '#fff',
    fontSize: 18,
    marginBottom: 10,
    textAlign: 'center',
  },

  sosButton: {
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: 'red',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },

  sosText: {
    color: '#fff',
    fontSize: 36,
    fontWeight: 'bold',
  },

  message: {
    color: '#ccc',
    fontSize: 16,
    marginBottom: 20,
  },

  alertBox: {
    width: '100%',
    backgroundColor: '#1F2937',
    padding: 15,
    borderRadius: 15,
    marginTop: 10,
  },

  alertTitle: {
    color: 'red',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  alertText: {
    color: '#fff',
    fontSize: 16,
    marginBottom: 5,
  },

  infoCard: {
    width: '100%',
    backgroundColor: '#1F2937',
    padding: 15,
    borderRadius: 15,
    marginTop: 15,
  },

  infoTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  infoText: {
    color: '#ccc',
    fontSize: 15,
    marginBottom: 5,
  },

  logoutBtn: {
    marginTop: 20,
    backgroundColor: '#374151',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 12,
    marginBottom: 30,
  },

  logoutText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
mapBtn: {
  marginTop: 12,
  backgroundColor: '#2563EB',
  padding: 12,
  borderRadius: 10,
},

mapBtnText: {
  color: '#fff',
  textAlign: 'center',
  fontWeight: 'bold',
},

countdown: {
  color: '#FBBF24',
  fontSize: 24,
  fontWeight: 'bold',
  marginBottom: 20,
},

callBtn: {
  backgroundColor: '#16A34A',
  padding: 12,
  borderRadius: 10,
  marginTop: 10,
},

callBtnText: {
  color: '#fff',
  textAlign: 'center',
  fontWeight: 'bold',
},
editBtn: {
  backgroundColor: '#2563EB',
  padding: 12,
  borderRadius: 10,
  marginTop: 10,
},

editBtnText: {
  color: '#fff',
  textAlign: 'center',
  fontWeight: 'bold',
},
input: {
  backgroundColor: '#374151',
  color: '#fff',
  padding: 12,
  borderRadius: 10,
  marginBottom: 10,
},
});