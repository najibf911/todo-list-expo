export type Todo = {
  id: string;
  title: string;
  completed: boolean;
  notes?: string;
  createdAt?: string;
};

export type NewTodoInput = {
  title: string;
  notes?: string;
};

export type UpdateTodoInput = Partial<Omit<Todo, 'id'>>;
