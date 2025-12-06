import {create} from 'zustand';

export const useTodoStore = create((set)=>({
	todos: [],
	addTodo : (todo)=>set((state)=>({todos: [...state.todos, todo]})),
	editTodo : (index, newTodo)=> set((state)=>({
		todos: state.todos.map((todo, i) => i === index ? newTodo : todo)
	})),
	removeTodo : (index)=> set((state)=>({
		todos: state.todos.filter((_, i) => i !== index)
	}))
}))