import React from 'react'
import { useTodoStore } from './TodoStore/store'

const App = () => {
	const { todos, addTodo, removeTodo,editTodo } = useTodoStore();

	const handleAddTodo = () => {
		const todoInput = document.getElementById('todoInput');
		const todo = todoInput.value.trim();
		if (todo) {
			addTodo(todo);
			todoInput.value = '';
		}
	}

	const handleEditTodo = (index) => {
		const newTodo = prompt('Edit todo:', todos[index]);
		if (newTodo !== null && newTodo.trim()) {
			editTodo(index, newTodo.trim());
		}
	}
	
  return (
	<div>
		<h1>Todo List</h1>
		<input type="text" id="todoInput" placeholder="Enter todo" />
		<button onClick={handleAddTodo}>Add Todo</button>
		<ul>
			{todos.map((todo, index) => (
				<li key={index}>
					{todo} 
					<button onClick={()=>handleEditTodo(index)}>Edit</button>
					<button onClick={() => removeTodo(index)}>Remove</button>
				</li>
			))}
		</ul>
	</div>
  )
}

export default App