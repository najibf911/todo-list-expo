import { api, ApiListResponse } from '@/lib/api';
import { NewTodoInput, Todo, UpdateTodoInput } from '@/types/todo';

const resource = '/todos';

export const todoApi = {
  async list(): Promise<Todo[]> {
    const res = await api.get<ApiListResponse<Todo>>(resource);
    return res.data;
  },

  async get(id: string): Promise<Todo> {
    const res = await api.get<Todo>(`${resource}/${id}`);
    return res.data;
  },

  async create(input: NewTodoInput): Promise<Todo> {
    const res = await api.post<Todo>(resource, { ...input, completed: false, createdAt: new Date().toISOString() });
    return res.data;
  },

  async update(id: string, input: UpdateTodoInput): Promise<Todo> {
    const res = await api.put<Todo>(`${resource}/${id}`, input);
    return res.data;
  },

  async remove(id: string): Promise<void> {
    await api.delete(`${resource}/${id}`);
  },
};
