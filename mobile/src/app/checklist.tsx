// serves: REQ-004

import { Redirect, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Button, ScrollView, Switch, Text, View } from "react-native";
import { API_BASE, useAuth } from "@/auth";

type Item = { number: number; text: string; completed: boolean };
type Checklist = { checklist_id: number; items: Item[] };

export default function ChecklistScreen() {
  const { user } = useAuth();
  const { transcript } = useLocalSearchParams<{ transcript?: string }>();
  const [checklist, setChecklist] = useState<Checklist | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  if (!user) return <Redirect href="/" />;
  if (!transcript?.trim()) return <Redirect href="/session" />;

  const headers = {
    Authorization: `Bearer ${user.token}`,
    "Content-Type": "application/json",
  };

  async function save(item?: Item) {
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      if (item && checklist) {
        const response = await fetch(
          `${API_BASE}/checklists/${checklist.checklist_id}/items/${item.number}`,
          { method: "PATCH", headers, body: JSON.stringify({ completed: !item.completed }) },
        );
        const updated = await response.json();
        if (!response.ok) throw new Error(typeof updated.detail === "string" ? updated.detail : "Could not update the item.");
        setChecklist({
          ...checklist,
          items: checklist.items.map((entry) => entry.number === item.number ? updated : entry),
        });
      } else {
        const response = await fetch(`${API_BASE}/checklists`, {
          method: "POST",
          headers,
          body: JSON.stringify({ transcript }),
        });
        const created = await response.json();
        if (!response.ok) throw new Error(typeof created.detail === "string" ? created.detail : "Could not create the checklist.");
        setChecklist(created);
      }
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Checklist request failed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <ScrollView contentContainerStyle={{ padding: 24, gap: 16, backgroundColor: "#fff", flexGrow: 1 }}>
      <Text style={{ fontSize: 26, fontWeight: "700", color: "#111827" }}>Skill Checklist</Text>
      {checklist ? (
        checklist.items.map((item) => (
          <View key={item.number} style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
            <Text style={{ flex: 1, color: "#111827" }}>{item.number}. {item.text}</Text>
            <Switch
              accessibilityLabel={`Step ${item.number}: ${item.text}`}
              value={item.completed}
              disabled={busy}
              onValueChange={() => void save(item)}
            />
          </View>
        ))
      ) : (
        <Button title={busy ? "Creating…" : "Create Checklist"} disabled={busy} onPress={() => void save()} />
      )}
      {error ? <Text accessibilityRole="alert" style={{ color: "#991b1b" }}>{error}</Text> : null}
    </ScrollView>
  );
}
