import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { TodoItem } from '@/components/todos/TodoItem';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useTodoStore } from '@/stores/todoStore';
import { Link } from 'expo-router';
import React, { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, FlatList, RefreshControl, StyleSheet, TextInput, View } from 'react-native';

export default function TodosScreen() {
  const { todos, loading, error, fetchTodos, toggleTodo, deleteTodo } = useTodoStore();
  const [query, setQuery] = useState('');

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return todos;
    return todos.filter(t => t.title.toLowerCase().includes(q) || (t.notes ?? '').toLowerCase().includes(q));
  }, [todos, query]);

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#E6F4FE', dark: '#1B2838' }}
      headerImage={
        <View style={styles.headerIconWrap}>
          <IconSymbol name="checkmark.circle" size={120} color="#60a5fa" />
        </View>
      }>
      <ThemedView style={styles.titleRow}>
        <ThemedText type="title">To‑Do List</ThemedText>
        <Link href="/todos/new" asChild>
          <View style={styles.addBtn}>
            <IconSymbol name="plus" size={18} color="#fff" />
            <ThemedText style={styles.addBtnLabel}>Add</ThemedText>
          </View>
        </Link>
      </ThemedView>

      <View style={styles.searchBox}>
        <IconSymbol name="magnifyingglass" size={18} color="#666" />
        <TextInput
          placeholder="Cari tugas…"
          value={query}
          onChangeText={setQuery}
          style={styles.searchInput}
        />
      </View>

      {error ? (
        <ThemedText style={{ color: '#c0392b' }}>{error}</ThemedText>
      ) : null}

      {loading && todos.length === 0 ? (
        <ActivityIndicator style={{ marginTop: 20 }} />
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TodoItem item={item} onToggle={toggleTodo} onDelete={deleteTodo} />
          )}
          refreshControl={<RefreshControl refreshing={loading} onRefresh={fetchTodos} />}
          ListEmptyComponent={<ThemedText>Belum ada tugas. Tap Add untuk menambah.</ThemedText>}
          contentContainerStyle={{ paddingBottom: 40 }}
        />
      )}
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  addBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#16a34a',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 10,
  },
  addBtnLabel: {
    color: '#fff',
    fontSize: 16,
  },
  headerIconWrap: {
    position: 'absolute',
    right: 16,
    bottom: -20,
  },
  searchBox: {
    marginTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#fff',
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
  },
});
