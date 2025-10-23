
import ToDo from "./ToDo"
export default function ListToDo({todos, onToggle, onEliminate}){
    return (
        <>
            {
                todos.map(todo =>
                    <ToDo key={todo.id} todo={todo} onToggle={() => onToggle(todo.id)} onEliminate={() => onEliminate(todo.id)}/>
                )
            }
        </>
    )
}
