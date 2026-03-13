import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addTodo, deleteTodo } from "../features/todo/todoSlice";

const Todo = () => {

const [text, setText] = useState("");

const todos = useSelector((state) => state.todo.todos);

const dispatch = useDispatch();

const handleAdd = () => {

if(text.trim() === "") return;

const newTodo = {
 id: Date.now(),
 text
};

dispatch(addTodo(newTodo));
setText("");

};

return (

<div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">

<div className="w-full max-w-xl bg-gray-800 rounded-xl shadow-lg p-6">

<h1 className="text-2xl md:text-3xl font-bold text-white text-center mb-6">
Todo App
</h1>

{/* Input Section */}

<div className="flex flex-col sm:flex-row gap-3 mb-6">

<input
type="text"
value={text}
onChange={(e)=>setText(e.target.value)}
placeholder="Enter your task..."
className="flex-1 px-4 py-2 rounded-lg bg-gray-700 text-white outline-none hover:bg-gray-600 hover:shadow-lg transition duration-300"
/>


<button
onClick={handleAdd}
className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-lg transition"
>
Add
</button>

</div>

{/* Todo List */}

<div className="space-y-3">

{todos.length === 0 && (
<p className="text-gray-400 text-center">
No tasks yet
</p>
)}

{todos.map((todo)=>(
<div
key={todo.id}
className="flex items-center justify-between bg-gray-700 p-3 rounded-lg"
>

<p className="text-white">{todo.text}</p>

<button
onClick={()=>dispatch(deleteTodo(todo.id))}
className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
>
Delete
</button>

</div>
))}

</div>

</div>

</div>

);

};

export default Todo;