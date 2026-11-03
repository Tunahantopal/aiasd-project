// serves: REQ-001

import Constants from "expo-constants";
import { router } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const host =
  Constants.expoConfig?.hostUri?.split(":")[0] ?? "127.0.0.1";

const API_BASE = `http://${host}:8002`;

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [loggedInEmail, setLoggedInEmail] = useState("");
  const [loginToken, setLoginToken] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function requestCode() {
    if (!email.trim()) {
      setMessage("Please enter your e-mail.");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      const response = await fetch(`${API_BASE}/auth/code`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.detail || "Could not send the code.");
        return;
      }

      setMessage("Verification code sent.");
    } catch {
      setMessage("Cannot connect to the SkillMirror server.");
    } finally {
      setLoading(false);
    }
  }

  async function login() {
    if (!email.trim() || !code.trim()) {
      setMessage("Enter your e-mail and verification code.");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      const response = await fetch(`${API_BASE}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim(),
          code: code.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.detail || "Login failed.");
        return;
      }

      await loadCurrentUser(data.token);
    } catch {
      setMessage("Cannot connect to the SkillMirror server.");
    } finally {
      setLoading(false);
    }
  }

  async function loadCurrentUser(token: string) {
    try {
      const response = await fetch(`${API_BASE}/auth/me`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.detail || "Could not load the user.");
        return;
      }

      setLoginToken(token);
      setLoggedInEmail(data.email);
      setMessage("Login successful.");
    } catch {
      setMessage("Could not load the logged-in user.");
    }
  }

  if (loggedInEmail) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.logo}>SkillMirror</Text>
          <Text style={styles.title}>Welcome</Text>

          <Text style={styles.label}>Logged in as</Text>
          <Text style={styles.email}>{loggedInEmail}</Text>

          <Text style={styles.success}>Login successful ✓</Text>

          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() =>
              router.push({
                pathname: "/session",
                params: { token: loginToken },
              })
            }
          >
            <Text style={styles.primaryButtonText}>
              Create Skill Session
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.logo}>SkillMirror</Text>
        <Text style={styles.title}>Sign in</Text>

        <Text style={styles.description}>
          Enter your e-mail to receive a verification code.
        </Text>

        <TextInput
          style={styles.input}
          placeholder="E-mail"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
        />

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={requestCode}
          disabled={loading}
        >
          <Text style={styles.secondaryButtonText}>
            Send verification code
          </Text>
        </TouchableOpacity>

        <TextInput
          style={styles.input}
          placeholder="4-digit code"
          value={code}
          onChangeText={setCode}
          keyboardType="number-pad"
          maxLength={4}
        />

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={login}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#ffffff" />
          ) : (
            <Text style={styles.primaryButtonText}>Login</Text>
          )}
        </TouchableOpacity>

        {message ? <Text style={styles.message}>{message}</Text> : null}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f7fb",
    justifyContent: "center",
    padding: 24,
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 20,
    padding: 24,
    gap: 14,
  },
  logo: {
    fontSize: 18,
    fontWeight: "700",
    color: "#208AEF",
  },
  title: {
    fontSize: 30,
    fontWeight: "700",
    color: "#111827",
  },
  description: {
    fontSize: 15,
    color: "#6b7280",
  },
  input: {
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 13,
    fontSize: 16,
  },
  primaryButton: {
    backgroundColor: "#208AEF",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  primaryButtonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "700",
  },
  secondaryButton: {
    borderWidth: 1,
    borderColor: "#208AEF",
    paddingVertical: 13,
    borderRadius: 12,
    alignItems: "center",
  },
  secondaryButtonText: {
    color: "#208AEF",
    fontWeight: "600",
  },
  message: {
    textAlign: "center",
    color: "#374151",
  },
  label: {
    color: "#6b7280",
  },
  email: {
    fontSize: 18,
    fontWeight: "600",
  },
  success: {
    color: "#15803d",
    fontWeight: "600",
  },
});