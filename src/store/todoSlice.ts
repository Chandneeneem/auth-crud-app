
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export interface Todo {
    id: number;
    title: string;
    status: 'active' | 'inactive';
}

interface TodoState {
    todos: Todo[];
}

const initialState: TodoState = {
    todos: [],
};

const todoSlice = createSlice({
    name: 'todos',
    initialState,
    reducers: {
        addTodo: (state, action: PayloadAction<string>) => {
            state.todos.push({
                id: Date.now(),
                title: action.payload,
                status: 'active',
            });
        },

        toggleTodoStatus: (state, action: PayloadAction<number>) => {
            const todo = state.todos.find(
                (item) => item.id === action.payload,
            );

            if (todo) {
                todo.status =
                    todo.status === 'active' ? 'inactive' : 'active';
            }
        },

        deleteTodo: (state, action: PayloadAction<number>) => {
            state.todos = state.todos.filter(
                (item) => item.id !== action.payload,
            );
        },
    },
});

export const {
    addTodo,
    toggleTodoStatus,
    deleteTodo,
} = todoSlice.actions;

export default todoSlice.reducer;

