export default function ToDo({todo, onToggle, onEliminate}){  
    return (
        <>
            <div className ="to-do-parent">
                <strong className={`text ${todo.completed ? 'completed' : 'not-completed'}`}
                 onClick = {onToggle}>
                    {todo.text}
                </strong> 
                <button onClick={onEliminate}>
                    X
                </button>
            </div>
        </>
    )
}

