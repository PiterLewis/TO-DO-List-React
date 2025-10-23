import { useState } from 'react'

export default function FormToDo({addToDo}){
    
    const[text, setText] = useState('');
    
    const handleSubmit = (e) => {
        e.preventDefault();
        addToDo(text);
        setText('');
    };

    return (
        <>
            <form onSubmit={handleSubmit}>
                <input type="text" id="textBox" value = {text} name="Escriba una tarea" onChange={(e) => setText(e.target.value)}/>
                <button>Añadir Tarea</button>
            </form>
        </>
    )
}