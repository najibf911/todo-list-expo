import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { TodoForm } from '@/components/todos/TodoForm';
import { useTodoStore } from '@/stores/todoStore';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import { ActivityIndicator, Alert, StyleSheet, View } from 'react-native';

export default function TodoDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getById, updateTodo, fetchTodos, deleteTodo } = useTodoStore();
  const todo = getById(String(id));
  const router = useRouter();

  useEffect(() => {
    if (!todo) fetchTodos();
  }, [todo, fetchTodos]);

  if (!todo) {
    return (
      <ParallaxScrollView headerBackgroundColor={{ light: '#E6F4FE', dark: '#1B2838' }} headerImage={<View />}>
        <ActivityIndicator style={{ marginTop: 20 }} />
      </ParallaxScrollView>
    );
  }

  return (
    <ParallaxScrollView headerBackgroundColor={{ light: '#E6F4FE', dark: '#1B2838' }} headerImage={<View />}>
      <ThemedView style={styles.container}>
        <ThemedText type="title">Edit Tugas</ThemedText>
        <TodoForm
          initialTitle={todo.title}
          initialNotes={todo.notes}
          submitLabel="Simpan"
          onSubmit={async (values) => {
            await updateTodo(todo.id, values);
            router.back();
          }}
        />
        <ThemedText
          onPress={() => {
            Alert.alert('Hapus Tugas', 'Yakin ingin menghapus?', [
              { text: 'Batal', style: 'cancel' },
              {
                text: 'Hapus',
                style: 'destructive',
                onPress: async () => {
                  await deleteTodo(todo.id);
                  router.replace('/(tabs)/todos');
                },
              },
            ]);
          }}
          type="link"
          style={{ marginTop: 16, alignSelf: 'center' }}
        >
          Hapus tugas ini
        </ThemedText>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 16,
  },
});
