import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
} from "react-native";

export default function App() {
  return (
    <SafeAreaView style={styles.container}>

      <Text style={styles.logo}>
        CampusSOS
      </Text>

      <Text style={styles.subtitle}>
        Emergency Help In One Tap
      </Text>

      <TouchableOpacity style={styles.loginBtn}>
        <Text style={styles.btnText}>
          Login
        </Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.signupBtn}>
        <Text style={styles.btnText}>
          Signup
        </Text>
      </TouchableOpacity>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  container: {

    flex: 1,

    backgroundColor: "#0b0d14",

    justifyContent: "center",

    alignItems: "center",

    padding: 20,
  },

  logo: {

    fontSize: 42,

    fontWeight: "bold",

    color: "#ffffff",

    marginBottom: 15,
  },

  subtitle: {

    fontSize: 18,

    color: "#bdbdbd",

    marginBottom: 50,

    textAlign: "center",
  },

  loginBtn: {

    width: "85%",

    padding: 18,

    backgroundColor: "#ff0000",

    borderRadius: 15,

    alignItems: "center",

    marginBottom: 20,
  },

  signupBtn: {

    width: "85%",

    padding: 18,

    backgroundColor: "#1f2937",

    borderRadius: 15,

    alignItems: "center",
  },

  btnText: {

    color: "#ffffff",

    fontSize: 18,

    fontWeight: "600",
  },
});