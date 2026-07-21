import React, { useState } from 'react';
import {
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { router, Stack } from 'expo-router';

export default function Explore() {
  const [activeFAQ, setActiveFAQ] = useState<number | null>(null);
const [activeSituation, setActiveSituation] = useState<number | null>(null);
  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />

      <ScrollView style={styles.container}>

        <Text style={styles.title}>
          CampusSOS
        </Text>

        <Text style={styles.subtitle}>
          Emergency Help In One Tap
        </Text>
        <Text style={styles.heading}>
  ⭐ Core Innovation
</Text>

<Text style={styles.text}>
  CampusSOS is designed to provide emergency assistance even when internet
  connectivity is unavailable. Unlike traditional safety applications that
  depend entirely on mobile data or Wi-Fi, CampusSOS can utilize the device's
  GPS capabilities, stored emergency contacts, and available SIM network
  services to help users during critical situations.
</Text>

<Text style={styles.text}>
  In emergencies, every second matters. If internet access is lost, most
  applications fail to send alerts. CampusSOS aims to overcome this problem by
  ensuring that emergency communication remains possible through alternative
  network methods and locally stored information.
</Text>

<Text style={styles.text}>
  🚨 Works During Internet Outages{"\n"}
  📡 Uses Available SIM Network Services{"\n"}
  📍 Uses GPS Location Data{"\n"}
  📞 Alerts Stored Emergency Contacts{"\n"}
  ⚡ Designed For Rapid Emergency Response
</Text>

        <Text style={styles.heading}>
  Why CampusSOS Is Different?
</Text>

        <Text style={styles.text}>
          <Text style={styles.text}>
  Most emergency applications stop working when internet connectivity is
  unavailable. CampusSOS focuses on providing emergency assistance even in
  low-network situations by leveraging GPS, locally stored emergency contacts,
  and available SIM network services. This makes the application more reliable
  during critical situations where communication is essential.
</Text>
        </Text>

        <Text style={styles.heading}>
  🛡️ Emergency Situations Covered
</Text>

{[
  {
    title: "🏥 Medical Emergency",
    desc: "Use when immediate medical help is required due to injury, illness, or health complications.",
  },
  {
    title: "😡 Ragging Incident",
    desc: "Report ragging, bullying, harassment, or threatening behavior.",
  },
  {
    title: "🚶 Personal Safety Threat",
    desc: "Use when you feel unsafe, followed, or threatened.",
  },
  {
    title: "🚗 Accident",
    desc: "Alert emergency contacts during accidents.",
  },
  {
    title: "🔥 Fire Emergency",
    desc: "Use during fire, smoke hazard, or evacuation situations.",
  },
].map((item, index) => (
  <View key={index} style={styles.card}>
    <TouchableOpacity
      onPress={() =>
        setActiveSituation(
          activeSituation === index ? null : index
        )
      }>
      <Text style={styles.question}>
        {item.title}
      </Text>
    </TouchableOpacity>

    {activeSituation === index && (
      <Text style={styles.answer}>
        {item.desc}
      </Text>
    )}
  </View>
))}

        <Text style={styles.heading}>
          Key Features
        </Text>

        <Text style={styles.text}>
          🚨 One Tap SOS Alert{"\n"}
          📍 Live GPS Location Sharing{"\n"}
          📞 Emergency Contact System{"\n"}
          🔒 Secure User Data{"\n"}
          ⚡ Fast Emergency Response
        </Text>

        <Text style={styles.heading}>
          How It Works
        </Text>

        <Text style={styles.text}>
          1. Login into CampusSOS{"\n"}
          2. Setup Emergency Contacts{"\n"}
          3. Access Dashboard{"\n"}
          4. Press SOS During Emergency{"\n"}
          5. Contacts Receive Alert & Location{"\n"}
          6. Help Reaches You Quickly
        </Text>
        <Text style={styles.heading}>
  ❓ Frequently Asked Questions
</Text>

{[
  {
    q: "What is CampusSOS?",
    a: "CampusSOS is a student safety application designed for emergency response.",
  },
  {
    q: "How does SOS work?",
    a: "Pressing SOS triggers emergency mode and shares location with saved contacts.",
  },
  {
    q: "Does CampusSOS work without internet?",
    a: "The system is designed to support emergency communication even in limited connectivity situations.",
  },
  {
    q: "Who receives emergency alerts?",
    a: "Parents, wardens, security personnel, and trusted contacts.",
  },
  {
    q: "Is my data secure?",
    a: "Yes. Only essential information is used for emergency assistance.",
  },
].map((faq, index) => (
  <View key={index} style={styles.card}>
    <TouchableOpacity
      onPress={() =>
        setActiveFAQ(
          activeFAQ === index ? null : index
        )
      }>
      <Text style={styles.question}>
        {activeFAQ === index ? "▲ " : "▼ "}
        {faq.q}
      </Text>
    </TouchableOpacity>

    {activeFAQ === index && (
      <Text style={styles.answer}>
        {faq.a}
      </Text>
    )}
  </View>
))}
        <Text style={styles.heading}>
          Future Enhancements
        </Text>

        <Text style={styles.text}>
          • Real-Time GPS Tracking{"\n"}
          • SMS Emergency Alerts{"\n"}
          • Fake Call Feature{"\n"}
          • Emergency History Logs{"\n"}
          • Nearby Hospital Support{"\n"}
          • AI Powered Risk Detection
        </Text>

        <Text style={styles.mission}>
          "Your Safety, One Tap Away."
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push('/setup')}
        >
          <Text style={styles.buttonText}>
            Continue To Setup →
          </Text>
        </TouchableOpacity>

      </ScrollView>
    </>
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
    fontSize: 38,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 40,
  },

  subtitle: {
    color: '#ccc',
    textAlign: 'center',
    marginBottom: 30,
    fontSize: 18,
  },

  heading: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 25,
    marginBottom: 12,
  },

  text: {
    color: '#d1d5db',
    fontSize: 16,
    lineHeight: 26,
  },

  card: {
    backgroundColor: '#161B22',
    padding: 18,
    borderRadius: 16,
    marginTop: 12,
    borderWidth: 1,
    borderColor: '#232A36',
  },

  question: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },

  answer: {
    color: '#d1d5db',
    fontSize: 15,
    lineHeight: 24,
    marginTop: 10,
  },

  mission: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 35,
    marginBottom: 30,
  },

  button: {
    backgroundColor: '#FF0000',
    padding: 18,
    borderRadius: 15,
    marginTop: 20,
    marginBottom: 40,
    shadowColor: '#FF0000',
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 6,
  },

  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 18,
    fontWeight: 'bold',
  },

});