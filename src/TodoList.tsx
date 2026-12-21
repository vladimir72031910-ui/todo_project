import { useState } from 'react';

type Todo = {
    id: number;
    description: string;
    created: string;
    completed: boolean;
};
 
export function TodoList({ todos, setTodos }: { todos: Todo[]; setTodos: React.Dispatch<React.SetStateAction<Todo[]>> }) {
    
   
        const[editingId, setEditingId] = useState<number | null>(2);
    function handleEdit(id: number) {
        // Edit functionality
        console.log('Edit button clicked');
        setEditingId(id);
    }
    function handleDelete(id: number) {
        // Delete functionality
        console.log('Delete button clicked');
        
        const NewTodoTask = todos.filter((todo) => todo.id !== id);
        setTodos(NewTodoTask);
    }

    function handleToggle(id: number) {
        // Toggle functionality
        console.log('Toggle button clicked');
        const updatedTodos = todos.map((todo) => {
            if (todo.id === id) {
                return { ...todo, completed: !todo.completed };
            }
            return todo;
        });
        setTodos(updatedTodos);
    }
    function handleSave(id: number, newDescription: string) {
        // Save functionality
        console.log('Save button clicked');
        const updatedTodos = todos.map((todo) => {
            if (todo.id === id) {
                return { ...todo, description: newDescription };
            }
            return todo;
        });
        setTodos(updatedTodos);
        setEditingId(null);
    }

    return (
        <>
       <ul className="todo-list">
       {todos.map((todo) => (
         <li
        key={todo.id}
               className={`${todo.completed ? 'completed' : ''} ${editingId === todo.id ? 'editing' : ''}`}>
           <div className="view">
             <input className="toggle" type="checkbox" id={`toggle-${todo.id}`} checked={todo.completed} onChange={() => handleToggle(todo.id)} />
             <label htmlFor={`toggle-${todo.id}`}>
               <span className="description">{todo.description}</span>
               <span className="created">created {todo.created}</span>
             </label>
             <button className="icon icon-edit" onClick={() => handleEdit(todo.id)}></button>
             <button className="icon icon-destroy" onClick={() => handleDelete(todo.id)}></button>
           </div>
            <input type="text" className="edit" defaultValue={todo.description}
            autoFocus onBlur={(e) => handleSave(todo.id, e.target.value)} onKeyDown={(e) => {
                if (e.key === 'Enter') {
                    handleSave(todo.id, e.currentTarget.value);
                }
            }} ></input>
         </li>
       ))}
      </ul>
      
     </>
    );
}
