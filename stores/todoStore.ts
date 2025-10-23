import { todoApi } from '@/services/todoApi';
import { NewTodoInput, Todo, UpdateTodoInput } from '@/types/todo';
import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

interface TodoState {
  todos: Todo[];
  loading: boolean;
  error?: string;
  fetchTodos: () => Promise<void>;
  addTodo: (input: NewTodoInput) => Promise<Todo | undefined>;
  toggleTodo: (id: string) => Promise<void>;
  updateTodo: (id: string, input: UpdateTodoInput) => Promise<void>;
  deleteTodo: (id: string) => Promise<void>;
  getById: (id: string) => Todo | undefined;
}

export const useTodoStore = create<TodoState>()(
  devtools((set, get) => ({
    todos: [],
    loading: false,
    error: undefined,

    async fetchTodos() {
      set({ loading: true, error: undefined });
      try {
        const data = await todoApi.list();
        set({ todos: data, loading: false });
      } catch (e: any) {
        set({ error: e?.message ?? 'Failed to load todos', loading: false });
      }
    },

    async addTodo(input) {
      try {
        const created = await todoApi.create(input);
        set({ todos: [created, ...get().todos] });
        return created;
      } catch (e: any) {
        set({ error: e?.message ?? 'Failed to create todo' });
      }
    },

    async toggleTodo(id) {
      const current = get().todos.find(t => t.id === id);
      if (!current) return;
      const optimistic = { ...current, completed: !current.completed };
      set({ todos: get().todos.map(t => (t.id === id ? optimistic : t)) });
      try {
        await todoApi.update(id, { completed: optimistic.completed });
      } catch (e: any) {
        // revert on error
        set({ todos: get().todos.map(t => (t.id === id ? current : t)), error: e?.message ?? 'Failed to update todo' });
      }
    },

    async updateTodo(id, input) {
      const prev = get().todos;
      set({ todos: prev.map(t => (t.id === id ? { ...t, ...input } : t)) });
      try {
        await todoApi.update(id, input);
      } catch (e: any) {
        set({ todos: prev, error: e?.message ?? 'Failed to update todo' });
      }
    },

    async deleteTodo(id) {
      const prev = get().todos;
      set({ todos: prev.filter(t => t.id !== id) });
      try {
        await todoApi.remove(id);
      } catch (e: any) {
        set({ todos: prev, error: e?.message ?? 'Failed to delete todo' });
      }
    },

    getById(id) {
      return get().todos.find(t => t.id === id);
    },
  }))
);
