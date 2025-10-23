import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import React, { useState } from 'react';
import { Alert, Pressable, StyleSheet, TextInput, View } from 'react-native';

export function TodoForm({
  initialTitle = '',
  initialNotes = '',
  submitLabel = 'Save',
  onSubmit,
}: {
  initialTitle?: string;
  initialNotes?: string;
  submitLabel?: string;
  onSubmit: (values: { title: string; notes?: string }) => Promise<void> | void;
}) {
  const [title, setTitle] = useState(initialTitle);
  const [notes, setNotes] = useState(initialNotes);
  const [saving, setSaving] = useState(false);

  const handleSubmit = async () => {
    if (!title.trim()) {
      Alert.alert('Title required', 'Please enter a title');
      return;
    }
    try {
      setSaving(true);
      await onSubmit({ title: title.trim(), notes: notes.trim() ? notes.trim() : undefined });
    } finally {
      setSaving(false);
    }
  };

  return (
    <ThemedView style={styles.container}>
      <View style={styles.field}>
        <ThemedText type="subtitle">Title</ThemedText>
        <TextInput
          value={title}
          onChangeText={setTitle}
          placeholder="e.g. Belajar React Native"
          style={styles.input}
          editable={!saving}
        />
      </View>
      <View style={styles.field}>
        <ThemedText type="subtitle">Notes</ThemedText>
        <TextInput
          value={notes}
          onChangeText={setNotes}
          placeholder="Catatan tambahan (opsional)"
          style={[styles.input, styles.multiline]}
          multiline
          numberOfLines={4}
          editable={!saving}
        />
      </View>
      <Pressable onPress={handleSubmit} disabled={saving} style={[styles.submitBtn, saving && { opacity: 0.6 }]} accessibilityRole="button">
        <IconSymbol name="square.and.arrow.down" size={18} color="#fff" />
        <ThemedText style={styles.submitLabel}>{saving ? 'Saving…' : submitLabel}</ThemedText>
      </Pressable>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 16,
  },
  field: {
    gap: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  multiline: {
    minHeight: 90,
    textAlignVertical: 'top',
  },
  submitBtn: {
    marginTop: 8,
    backgroundColor: '#007AFF',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  submitLabel: {
    color: '#fff',
    fontSize: 16,
  },
});
