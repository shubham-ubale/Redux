import { useSelector } from "react-redux";
import AddForm from "./AddForm";
import { useDispatch } from "react-redux";
import { deleteTodo } from "../features/todo/todoSlice";
import { markAsDone } from "../features/todo/todoSlice";

export default function Todo() {
    const todos = useSelector((state) => state.todos);
    console.log(todos);
    const dispatch = useDispatch();

    const deleteHandler = (id) => {
        console.log("delete", id);
        dispatch(deleteTodo(id));
    }

    const doneHandler = (id) => {
        console.log("done", id);
        dispatch(markAsDone(id));
    }

    return (
        <>
            <AddForm />
            <h3>Todo List App</h3>
            <ul>
                {todos.map((todo) => (
                    <li key={todo.id} className={todo.isDone ? 'todo-done' : ''}>
                        {todo.task}
                        &nbsp;
                        <button onClick={() => deleteHandler(todo.id)}>Delete</button>
                        &nbsp;
                        <button onClick={() => doneHandler(todo.id)}>Mark as Done</button>
                    </li>
                ))}
            </ul>
        </>
    );
}