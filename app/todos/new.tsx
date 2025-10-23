import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { TodoForm } from '@/components/todos/TodoForm';
import { useTodoStore } from '@/stores/todoStore';
import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, View } from 'react-native';

export default function NewTodoScreen() {
  const addTodo = useTodoStore(s => s.addTodo);
  const router = useRouter();

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#E6F4FE', dark: '#1B2838' }}
      headerImage={<View />}>
      <ThemedView style={styles.container}>
        <ThemedText type="title">Tambah Tugas</ThemedText>
        <TodoForm
          submitLabel="Tambah"
          onSubmit={async (values) => {
            const created = await addTodo(values);
            if (created) router.replace('/(tabs)/todos');
          }}
        />
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 16,
  },
});
