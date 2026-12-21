
import { useState } from "react";
import { TodoList } from "./TodoList.tsx";
import Footer from "./footer.tsx";

function SectionTasks() {
     const[todos, setTodos] = useState([ 
                { id: 1, description: 'Completed task', created: '17 seconds ago', completed: true },
                { id: 2, description: 'Editing task', created: '5 minutes ago', completed: false },
                { id: 3, description: 'Active task', created: '5 minutes ago', completed: false },
    
            ]);
    return (
       <section className="main">
            <TodoList todos={todos} setTodos={setTodos} />
            <Footer />
        </section>
    );
}

export default SectionTasks;