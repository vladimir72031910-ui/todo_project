
import { useState } from "react";

import { TodoList } from "./TodoList.tsx";
import Footer from "./footer.tsx";





function SectionTasks() {
     const[todos, setTodos] = useState([ 
                { id: 1, description: 'Completed task', created: '17 seconds ago', completed: true },
                { id: 2, description: 'Editing task', created: '5 minutes ago', completed: false },
                { id: 3, description: 'Active task', created: '5 minutes ago', completed: false },
    
            ]);
            const [selectedFilter, setSelectedFilter] = useState("All");
            const filteredTodos = todos.filter((todo) => {
                if (selectedFilter === "All") {
                    return true;
                }
                if (selectedFilter === "Active") {
                    return !todo.completed;
                }
                if (selectedFilter === "Completed") {
                    return todo.completed;
                }
                return false;
            });
            const ClearCompleted = () =>{
                 setTodos(todos.filter((todo)=> !todo.completed));
                
                };
    return (
       <section className="main">
            <TodoList todos={filteredTodos} setTodos={setTodos} />
            <Footer 
                selectedFilter={selectedFilter}
                setSelectedFilter={setSelectedFilter}
                ClearCompleted={ClearCompleted}
            />
        </section>
    );
}

export default SectionTasks;