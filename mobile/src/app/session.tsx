// serves: REQ-002, REQ-003

import Constants from "expo-constants";
import * as DocumentPicker from "expo-document-picker";
import { useLocalSearchParams } from "expo-router";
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

type SelectedMedia = {
  uri: string;
  name: string;
  mimeType: string;
};

export default function SessionScreen() {
  const params = useLocalSearchParams<{ token?: string }>();
  const token = params.token ?? "";

  const [name, setName] = useState("");
  const [media, setMedia] = useState<SelectedMedia | null>(null);
  const [sessionId, setSessionId] = useState<number | null>(null);
  const [transcript, setTranscript] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function selectMedia() {
    const result = await DocumentPicker.getDocumentAsync({
      type: ["audio/*", "video/*"],
      copyToCacheDirectory: true,
    });

    if (result.canceled) {
      return;
    }

    const asset = result.assets[0];

    setMedia({
      uri: asset.uri,
      name: asset.name,
      mimeType: asset.mimeType ?? guessMimeType(asset.name),
    });

    setMessage(`Selected: ${asset.name}`);
  }

  function guessMimeType(filename: string) {
    const lower = filename.toLowerCase();

    if (lower.endsWith(".mp3")) return "audio/mpeg";
    if (lower.endsWith(".wav")) return "audio/wav";
    if (lower.endsWith(".mp4")) return "video/mp4";
    if (lower.endsWith(".webm")) return "video/webm";

    return "application/octet-stream";
  }

  async function createSession() {
    if (!token) {
      setMessage("Login token is missing.");
      return;
    }

    if (!name.trim()) {
      setMessage("Enter a Skill name.");
      return;
    }

    if (!media) {
      setMessage("Select an audio or video file.");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      const formData = new FormData();

      formData.append("name", name.trim());

      formData.append(
        "media",
        {
          uri: media.uri,
          name: media.name,
          type: media.mimeType,
        } as any
      );

      const response = await fetch(`${API_BASE}/sessions`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.detail || "Could not create session.");
        return;
      }

      setSessionId(data.session_id);
      setMessage(`Session ${data.session_id} created successfully.`);
    } catch {
      setMessage("Could not connect to the SkillMirror server.");
    } finally {
      setLoading(false);
    }
  }

  async function transcribeSession() {
    if (!sessionId) {
      setMessage("Create a session first.");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      const response = await fetch(
        `${API_BASE}/sessions/${sessionId}/transcribe`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.detail || "Could not transcribe recording.");
        return;
      }

      setTranscript(data.transcript);
      setMessage("Transcription completed.");
    } catch {
      setMessage("Could not connect to the SkillMirror server.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.logo}>SkillMirror</Text>
        <Text style={styles.title}>New Skill Session</Text>

        <TextInput
          style={styles.input}
          placeholder="Skill name"
          value={name}
          onChangeText={setName}
        />

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={selectMedia}
        >
          <Text style={styles.secondaryButtonText}>
            Select Audio / Video
          </Text>
        </TouchableOpacity>

        {media ? (
          <Text style={styles.fileText}>{media.name}</Text>
        ) : null}

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={createSession}
          disabled={loading}
        >
          <Text style={styles.primaryButtonText}>Create Session</Text>
        </TouchableOpacity>

        {sessionId ? (
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={transcribeSession}
            disabled={loading}
          >
            <Text style={styles.primaryButtonText}>
              Transcribe Recording
            </Text>
          </TouchableOpacity>
        ) : null}

        {loading ? <ActivityIndicator /> : null}

        {message ? <Text style={styles.message}>{message}</Text> : null}

        {transcript ? (
          <View style={styles.transcriptBox}>
            <Text style={styles.transcriptTitle}>Transcript</Text>
            <Text>{transcript}</Text>
          </View>
        ) : null}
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
    color: "#208AEF",
    fontWeight: "700",
    fontSize: 18,
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
  },
  input: {
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
  },
  primaryButton: {
    backgroundColor: "#208AEF",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  primaryButtonText: {
    color: "#ffffff",
    fontWeight: "700",
  },
  secondaryButton: {
    borderWidth: 1,
    borderColor: "#208AEF",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  secondaryButtonText: {
    color: "#208AEF",
    fontWeight: "600",
  },
  fileText: {
    color: "#374151",
  },
  message: {
    color: "#374151",
    textAlign: "center",
  },
  transcriptBox: {
    backgroundColor: "#f3f4f6",
    padding: 14,
    borderRadius: 12,
    gap: 8,
  },
  transcriptTitle: {
    fontWeight: "700",
  },
});