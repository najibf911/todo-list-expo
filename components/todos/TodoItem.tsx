import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Todo } from '@/types/todo';
import { useRouter } from 'expo-router';
import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

export function TodoItem({ item, onToggle, onDelete }: { item: Todo; onToggle: (id: string) => void; onDelete: (id: string) => void; }) {
  const router = useRouter();
  return (
    <ThemedView style={styles.container}>
      <Pressable onPress={() => onToggle(item.id)} style={styles.left} accessibilityRole="button">
        <IconSymbol name={item.completed ? 'checkmark.circle.fill' : 'circle'} size={24} color={item.completed ? '#4CAF50' : '#999'} />
        <ThemedText style={[styles.title, item.completed && styles.completed]}>{item.title}</ThemedText>
      </Pressable>
      <View style={styles.actions}>
        <Pressable onPress={() => router.push(`/todos/${item.id}`)} style={styles.actionBtn} accessibilityRole="button">
          <IconSymbol name="pencil" size={20} color="#666" />
        </Pressable>
        <Pressable onPress={() => onDelete(item.id)} style={styles.actionBtn} accessibilityRole="button">
          <IconSymbol name="trash" size={20} color="#c0392b" />
        </Pressable>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#ccc',
    gap: 8,
  },
  left: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  title: {
    fontSize: 16,
  },
  completed: {
    textDecorationLine: 'line-through',
    color: '#999',
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  actionBtn: {
    padding: 4,
  },
});
