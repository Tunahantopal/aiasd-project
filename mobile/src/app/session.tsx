// serves: REQ-002
// serves: REQ-003

import { API_BASE, useAuth } from "@/auth";
import * as DocumentPicker from "expo-document-picker";
import { Redirect, router } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const mimeByExtension: Record<string, string> = {
  mp3: "audio/mpeg",
  wav: "audio/wav",
  mp4: "video/mp4",
  webm: "video/webm",
};
const allowedMediaTypes = [...Object.values(mimeByExtension), "audio/x-wav"];

export default function SessionScreen() {
  const { user } = useAuth();
  const token = user?.token;
  const [picking, setPicking] = useState(false);
  const [skillName, setSkillName] = useState("");
  const [media, setMedia] = useState<(DocumentPicker.DocumentPickerAsset & { mimeType: string }) | null>(null);
  const [sessionId, setSessionId] = useState<number | null>(null);
  const [transcript, setTranscript] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  if (!token) return <Redirect href="/" />;

  async function selectMedia() {
    try {
      setPicking(true);
      const result = await DocumentPicker.getDocumentAsync({
        type: ["audio/*", "video/*"],
        copyToCacheDirectory: true,
      });

      if (result.canceled) {
        return;
      }

      const asset = result.assets[0];

      const extension = asset.name.split(".").pop()?.toLowerCase() ?? "";
      const mimeType = asset.mimeType && allowedMediaTypes.includes(asset.mimeType)
        ? asset.mimeType
        : mimeByExtension[extension];

      if (!mimeType || asset.size === 0) {
        setMedia(null);
        setMessage("Choose a non-empty MP3, WAV, MP4, or WebM file.");
        return;
      }

      setMedia({ ...asset, mimeType });
      setMessage(`Selected: ${asset.name}`);
    } catch {
      setMessage("Could not select the media file.");
    } finally {
      setPicking(false);
    }
  }

  async function createSession() {
    if (!skillName.trim()) {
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

      formData.append(
        "name",
        skillName.trim()
      );

      formData.append(
        "media",
        media.file ?? ({
          uri: media.uri,
          name: media.name,
          type: media.mimeType,
        } as unknown as Blob)
      );

      const response = await fetch(
        `${API_BASE}/sessions`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formData,
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setMessage(
          data.detail ||
            "Could not create session."
        );
        return;
      }

      setSessionId(data.session_id);
      setTranscript("");

      setMessage(
        `Session ${data.session_id} created successfully.`
      );
    } catch {
      setMessage(
        "Could not connect to the SkillMirror server."
      );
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
        setMessage(
          data.detail ||
            "Could not transcribe recording."
        );
        return;
      }

      setTranscript(data.transcript);

      setMessage(
        "Transcription completed."
      );
    } catch {
      setMessage(
        "Could not connect to the SkillMirror server."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={
          styles.scrollContent
        }
      >
        <View style={styles.card}>
          <Text style={styles.logo}>
            SkillMirror
          </Text>

          <Text style={styles.title}>
            New Skill Session
          </Text>

          <Text style={styles.description}>
            Create a session and attach an
            audio or video recording.
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Skill name"
            placeholderTextColor="#6b7280"
            value={skillName}
            onChangeText={setSkillName}
          />

          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={selectMedia}
            disabled={loading || picking}
          >
            <Text
              style={
                styles.secondaryButtonText
              }
            >
              Select Audio / Video
            </Text>
          </TouchableOpacity>

          {media ? (
            <View style={styles.fileBox}>
              <Text style={styles.fileLabel}>
                Selected file
              </Text>

              <Text style={styles.fileName}>
                {media.name}
              </Text>
            </View>
          ) : null}

          <TouchableOpacity
            style={styles.primaryButton}
            onPress={createSession}
            disabled={loading || picking}
          >
            <Text
              style={
                styles.primaryButtonText
              }
            >
              Create Session
            </Text>
          </TouchableOpacity>

          {sessionId ? (
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={transcribeSession}
              disabled={loading || picking}
            >
              <Text
                style={
                  styles.primaryButtonText
                }
              >
                Transcribe Recording
              </Text>
            </TouchableOpacity>
          ) : null}

          {sessionId !== null ? <Text style={styles.message}>Session ID: {sessionId}</Text> : null}

          {loading ? (
            <ActivityIndicator
              size="large"
              color="#208AEF"
            />
          ) : null}

          {message ? (
            <Text style={styles.message}>
              {message}
            </Text>
          ) : null}

          {transcript ? (
            <View
              style={
                styles.transcriptBox
              }
            >
              <Text
                style={
                  styles.transcriptTitle
                }
              >
                Transcript
              </Text>

              <Text
                style={
                  styles.transcriptText
                }
              >
                {transcript}
              </Text>
              <TouchableOpacity
                style={styles.primaryButton}
                disabled={loading || picking}
                onPress={() => router.push({ pathname: "/checklist", params: { transcript } })}
              >
                <Text style={styles.primaryButtonText}>Open Checklist</Text>
              </TouchableOpacity>
            </View>
          ) : null}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f7fb",
  },

  scrollContent: {
    flexGrow: 1,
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
    fontSize: 28,
    fontWeight: "700",
    color: "#111827",
  },

  description: {
    color: "#6b7280",
    fontSize: 15,
  },

  input: {
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 13,
    fontSize: 16,
    color: "#111827",
  },

  primaryButton: {
    backgroundColor: "#208AEF",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
  },

  primaryButtonText: {
    color: "#ffffff",
    fontWeight: "700",
    fontSize: 16,
  },

  secondaryButton: {
    borderWidth: 1,
    borderColor: "#208AEF",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
  },

  secondaryButtonText: {
    color: "#208AEF",
    fontWeight: "600",
  },

  fileBox: {
    backgroundColor: "#f3f4f6",
    borderRadius: 12,
    padding: 12,
  },

  fileLabel: {
    color: "#6b7280",
    fontSize: 12,
  },

  fileName: {
    color: "#111827",
    fontWeight: "600",
    marginTop: 4,
  },

  message: {
    textAlign: "center",
    color: "#374151",
  },

  transcriptBox: {
    backgroundColor: "#f3f4f6",
    borderRadius: 12,
    padding: 14,
    gap: 8,
  },

  transcriptTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111827",
  },

  transcriptText: {
    color: "#374151",
    lineHeight: 21,
  },
});