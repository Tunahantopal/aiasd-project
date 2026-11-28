// serves: REQ-001
// serves: REQ-002
// serves: REQ-003
// serves: REQ-004
// serves: REQ-011
// serves: REQ-012

import Constants from "expo-constants";
import * as DocumentPicker from "expo-document-picker";
import { useState } from "react";
import {
  ActivityIndicator,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const localHost =
  Constants.expoConfig?.hostUri?.split(":")[0] ?? "127.0.0.1";

const API_BASE =
  process.env.EXPO_PUBLIC_API_URL ??
  `http://${localHost}:8002`;

type SelectedMedia = {
  uri: string;
  name: string;
  mimeType: string;
};

type ChecklistItem = {
  number: number;
  text: string;
  completed: boolean;
};

export default function SkillMirrorScreen() {
  // REQ-001
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [token, setToken] = useState("");
  const [loggedInEmail, setLoggedInEmail] = useState("");

  // REQ-002
  const [skillName, setSkillName] = useState("");
  const [media, setMedia] = useState<SelectedMedia | null>(null);
  const [sessionId, setSessionId] = useState<number | null>(null);

  // REQ-003
  const [transcript, setTranscript] = useState("");

  // REQ-004
  const [checklistId, setChecklistId] = useState<number | null>(null);
  const [items, setItems] = useState<ChecklistItem[]>([]);

  // REQ-011
  const [chatMessage, setChatMessage] = useState("");
  const [chatAnswer, setChatAnswer] = useState("");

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

      // POST /auth/code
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
        setMessage(data.detail || "Could not send verification code.");
        return;
      }

      setMessage("Verification code sent.");
    } catch {
      setMessage("Cannot connect to SkillMirror server.");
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

      // POST /auth/login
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
      setMessage("Cannot connect to SkillMirror server.");
    } finally {
      setLoading(false);
    }
  }

  async function loadCurrentUser(loginToken: string) {
    try {
      // GET /auth/me
      const response = await fetch(`${API_BASE}/auth/me`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${loginToken}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.detail || "Could not load user.");
        return;
      }

      setToken(loginToken);
      setLoggedInEmail(data.email);
      setMessage("Login successful.");
    } catch {
      setMessage("Could not load logged-in user.");
    }
  }

  function guessMimeType(filename: string) {
    const lower = filename.toLowerCase();

    if (lower.endsWith(".mp3")) {
      return "audio/mpeg";
    }

    if (lower.endsWith(".wav")) {
      return "audio/wav";
    }

    if (lower.endsWith(".mp4")) {
      return "video/mp4";
    }

    if (lower.endsWith(".webm")) {
      return "video/webm";
    }

    return "application/octet-stream";
  }

  async function selectMedia() {
    try {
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
    } catch {
      setMessage("Could not select media.");
    }
  }

  async function createSession() {
    if (!token) {
      setMessage("You must login first.");
      return;
    }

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

      formData.append("name", skillName.trim());

      formData.append(
        "media",
        {
          uri: media.uri,
          name: media.name,
          type: media.mimeType,
        } as any
      );

      // POST /sessions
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
      setTranscript("");
      setChecklistId(null);
      setItems([]);

      setMessage(`Session ${data.session_id} created successfully.`);
    } catch {
      setMessage("Could not create Skill session.");
    } finally {
      setLoading(false);
    }
  }

  async function transcribeSession() {
    if (!token || !sessionId) {
      setMessage("Create a session first.");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      // POST /sessions/{session_id}/transcribe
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
      setMessage("Could not transcribe recording.");
    } finally {
      setLoading(false);
    }
  }

  async function createChecklist() {
    if (!token || !transcript) {
      setMessage("Create a transcript first.");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      // POST /checklists
      const response = await fetch(`${API_BASE}/checklists`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          transcript,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.detail || "Could not create checklist.");
        return;
      }

      setChecklistId(data.checklist_id);
      setItems(data.items);
      setMessage("Checklist created.");
    } catch {
      setMessage("Could not create checklist.");
    } finally {
      setLoading(false);
    }
  }

  async function toggleChecklistItem(item: ChecklistItem) {
    if (!token || !checklistId) {
      return;
    }

    const newCompleted = !item.completed;

    try {
      setLoading(true);

      // PATCH /checklists/{checklist_id}/items/{item_number}
      const response = await fetch(
        `${API_BASE}/checklists/${checklistId}/items/${item.number}`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            completed: newCompleted,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.detail || "Could not update checklist item.");
        return;
      }

      setItems((currentItems) =>
        currentItems.map((currentItem) =>
          currentItem.number === item.number
            ? {
                ...currentItem,
                completed: data.completed,
              }
            : currentItem
        )
      );

      setMessage(
        newCompleted
          ? "Step marked as completed."
          : "Step marked as incomplete."
      );
    } catch {
      setMessage("Could not update checklist item.");
    } finally {
      setLoading(false);
    }
  }

  async function sendChatMessage() {
    if (!token) {
      setMessage("You must login first.");
      return;
    }

    if (!chatMessage.trim()) {
      setMessage("Enter a message for the AI chatbot.");
      return;
    }

    try {
      setLoading(true);
      setMessage("");
      setChatAnswer("");

      // serves: REQ-011
      // POST /chat
      const response = await fetch(`${API_BASE}/chat`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: chatMessage.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 429) {
          setMessage("Daily chatbot message limit reached.");
          return;
        }

        if (response.status === 503) {
          setMessage("AI service is currently unavailable.");
          return;
        }

        setMessage(data.detail || "Could not get AI answer.");
        return;
      }

      setChatAnswer(data.answer);
      setChatMessage("");
      setMessage("AI answer received.");
    } catch {
      setMessage("Could not connect to the AI chatbot.");
    } finally {
      setLoading(false);
    }
  }


  async function reportAnswer() {
    if (!token || !chatAnswer) {
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(`${API_BASE}/chat/report`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          answer: chatAnswer,
        }),
      });

      if (!response.ok) {
        setMessage("Could not report the answer.");
        return;
      }

      setMessage("Answer reported.");
    } catch {
      setMessage("Could not send report.");
    } finally {
      setLoading(false);
    }
  }

  if (!loggedInEmail) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.logo}>SkillMirror</Text>

          <Text style={styles.title}>Sign in</Text>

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
            <Text style={styles.primaryButtonText}>Login</Text>
          </TouchableOpacity>

          {loading ? (
            <ActivityIndicator size="large" color="#208AEF" />
          ) : null}

          {message ? <Text style={styles.message}>{message}</Text> : null}
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.card}>
          <Text style={styles.logo}>SkillMirror</Text>

          <Text style={styles.loggedIn}>
            Logged in as {loggedInEmail}
          </Text>

          <Text style={styles.success}>Login successful ✓</Text>

          <View style={styles.divider} />

          <Text style={styles.sectionTitle}>1. Skill Session</Text>

          <TextInput
            style={styles.input}
            placeholder="Skill name"
            value={skillName}
            onChangeText={setSkillName}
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
            <Text style={styles.fileName}>
              Selected: {media.name}
            </Text>
          ) : null}

          <TouchableOpacity
            style={styles.primaryButton}
            onPress={createSession}
            disabled={loading}
          >
            <Text style={styles.primaryButtonText}>
              Create Session
            </Text>
          </TouchableOpacity>

          {sessionId ? (
            <>
              <Text style={styles.result}>
                Session ID: {sessionId}
              </Text>

              <View style={styles.divider} />

              <Text style={styles.sectionTitle}>
                2. Transcription
              </Text>

              <TouchableOpacity
                style={styles.primaryButton}
                onPress={transcribeSession}
                disabled={loading}
              >
                <Text style={styles.primaryButtonText}>
                  Transcribe Recording
                </Text>
              </TouchableOpacity>
            </>
          ) : null}

          {transcript ? (
            <>
              <View style={styles.transcriptBox}>
                <Text style={styles.boxTitle}>Transcript</Text>
                <Text style={styles.bodyText}>{transcript}</Text>
              </View>

              <View style={styles.divider} />

              <Text style={styles.sectionTitle}>
                3. Checklist
              </Text>

              <TouchableOpacity
                style={styles.primaryButton}
                onPress={createChecklist}
                disabled={loading}
              >
                <Text style={styles.primaryButtonText}>
                  Generate Checklist
                </Text>
              </TouchableOpacity>
            </>
          ) : null}

          {items.length > 0 ? (
            <View style={styles.checklistBox}>
              {items.map((item) => (
                <TouchableOpacity
                  key={item.number}
                  style={styles.checklistItem}
                  onPress={() => toggleChecklistItem(item)}
                >
                  <Text style={styles.checkbox}>
                    {item.completed ? "☑" : "☐"}
                  </Text>

                  <Text
                    style={[
                      styles.itemText,
                      item.completed && styles.completedText,
                    ]}
                  >
                    {item.number}. {item.text}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          ) : null}

          <View style={styles.divider} />

          <Text style={styles.sectionTitle}>4. AI Chatbot</Text>

          <Text style={styles.chatHint}>
            Ask SkillMirror for help about your skill or workflow.
          </Text>

          <TextInput
            style={[styles.input, styles.chatInput]}
            placeholder="Ask the AI chatbot..."
            value={chatMessage}
            onChangeText={setChatMessage}
            multiline
          />

          <TouchableOpacity
            style={styles.primaryButton}
            onPress={sendChatMessage}
            disabled={loading}
          >
            <Text style={styles.primaryButtonText}>
              Send Message
            </Text>
          </TouchableOpacity>

          {chatAnswer ? (
            <View style={styles.answerBox}>
              <Text style={styles.chatAnswerLabel}>AI answer</Text>
              <Text style={styles.bodyText}>{chatAnswer}</Text>
              <TouchableOpacity
                style={styles.secondaryButton}
                onPress={reportAnswer}
                disabled={loading}
              >
                <Text style={styles.secondaryButtonText}>
                  Report
                </Text>
              </TouchableOpacity>
            </View>
          ) : null}

          {loading ? (
            <ActivityIndicator size="large" color="#208AEF" />
          ) : null}

          {message ? <Text style={styles.message}>{message}</Text> : null}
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
    padding: 20,
  },

  card: {
    backgroundColor: "#ffffff",
    borderRadius: 20,
    padding: 22,
    gap: 13,
  },

  logo: {
    fontSize: 20,
    fontWeight: "700",
    color: "#208AEF",
  },

  title: {
    fontSize: 30,
    fontWeight: "700",
    color: "#111827",
  },

  loggedIn: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
  },

  success: {
    color: "#15803d",
    fontWeight: "600",
  },

  sectionTitle: {
    fontSize: 21,
    fontWeight: "700",
    color: "#111827",
  },

  divider: {
    height: 1,
    backgroundColor: "#e5e7eb",
    marginVertical: 6,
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

  fileName: {
    color: "#374151",
  },

  result: {
    color: "#15803d",
    fontWeight: "600",
    textAlign: "center",
  },

  transcriptBox: {
    backgroundColor: "#f3f4f6",
    borderRadius: 12,
    padding: 14,
    gap: 8,
  },

  boxTitle: {
    fontSize: 16,
    fontWeight: "700",
  },

  bodyText: {
    color: "#374151",
    lineHeight: 21,
  },

  checklistBox: {
    gap: 8,
  },

  checklistItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f9fafb",
    borderRadius: 10,
    padding: 12,
  },

  checkbox: {
    fontSize: 22,
    marginRight: 10,
  },

  itemText: {
    flex: 1,
    color: "#111827",
    fontSize: 15,
  },

  completedText: {
    textDecorationLine: "line-through",
    color: "#6b7280",
  },

  chatHint: {
    color: "#6b7280",
    lineHeight: 20,
  },

  chatInput: {
    minHeight: 90,
    textAlignVertical: "top",
  },

  answerBox: {
    backgroundColor: "#eef6ff",
    borderRadius: 12,
    padding: 14,
    gap: 7,
  },

  chatAnswerLabel: {
    color: "#208AEF",
    fontWeight: "700",
    fontSize: 15,
  },

  message: {
    color: "#374151",
    textAlign: "center",
    marginTop: 4,
  },
});