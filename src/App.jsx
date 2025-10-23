import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import FormToDo from '../components/FormToDo'
import Logo from '../components/Logo'
import ListToDo from '../components/ListToDo'

function App() {
  const [todos, setTodos] = useState([]) //array vacío
  const [nextId, setNextId] = useState(0);

  const addTodo = (text) =>{
    
    //if(text === ""){
    //  return;
    //}

    const trimmed = text.trim();
    if(!trimmed) return;
    
    const newTodo = {
      id: nextId,
      text: text,
      completed: false
    }

    setNextId((nextId) => nextId + 1)
    setTodos([...todos, newTodo])
  }

  const toggle = (id) => {
    setTodos(todos.map( todo => (
      (todo.id === id) ? {...todo, completed: !todo.completed } : todo
    )));
  }

  const eliminate = (id) => {
    setTodos(todos.filter(t => t.id !== id))
  }

  return (
    <>
      <Logo/>
      <FormToDo addToDo={addTodo}/>
      <ListToDo todos={todos} onToggle={toggle} onEliminate={eliminate}/>   
    </>
  )
}

export default App
