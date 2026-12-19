export function TodoList() {
    return (
        <>
       <ul className="todo-list">
        <li className="completed">
          <div className="view">
            <input className="toggle" type="checkbox" id="toggle-completed"></input>
            <label htmlFor="toggle-completed">
              <span className="description">Completed task</span>
              <span className="created">created 17 seconds ago</span>
            </label>
            <button className="icon icon-edit"></button>
            <button className="icon icon-destroy"></button>
          </div>
        </li>
        <li className="editing">
          <div className="view">
            <input className="toggle" type="checkbox" id="toggle-editing"></input>
            <label htmlFor="toggle-editing">
              <span className="description">Editing task</span>
              <span className="created">created 5 minutes ago</span>
            </label>
            {/* <input className="edit" type="text" value="Editing task"></input> */}
            <button className="icon icon-edit"></button>
            <button className="icon icon-destroy"></button>
          </div>
          <input type="text" className="edit" defaultValue="Editing task"></input>
        </li>
        <li>
          <div className="view">
            <input className="toggle" type="checkbox" id="toggle-active"></input>
            <label htmlFor="toggle-active">
              <span className="description">Active task</span>
              <span className="created">created 5 minutes ago</span>
            </label>
            <button className="icon icon-edit"></button>
            <button className="icon icon-destroy"></button>
          </div>
        </li>
      </ul>
      
     </>
    );
}
