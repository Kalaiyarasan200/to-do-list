import React, { useState } from 'react';
import './TodoApp.css';
import bin from "../TodoApp/bin.png"

const TodoApp= () =>{
    const [todos, setTodos] =useState([]);
    const [input,setInput]= useState('');
    const handleAddTodo =(e)=>{
        e.preventDefault();
        if(!input.trim())return
        const newTodo={
            id:Date.now(),
            text:input,
            completed:false,
        }
        setTodos([newTodo,...todos]);
        setInput('');
    }
    const toggleComplete=(id)=>{
        setTodos(
            todos.map((todo)=> 
            todo.id===id ? {...todo, completed: !todo.completed} : todo)
        )
    }
    const handleDelete=(id)=>{
        setTodos(todos.filter((todo)=> todo.id !== id));
    }
    return(
         <>
         
        <div><div className='todo-container '>
            <h1>To-Do List</h1>
          

            <form action="#" onSubmit={handleAddTodo}>
              <input type="text" placeholder='Enter a Task' value={input} onChange={(e)=>setInput(e.target.value)}/>
              <button type="submit">Add</button>  
              </form>
              <div className='icon-box'>
              <ul style={{listStyleType:"none",paddingLeft:"0",margin:"0"}}>
                {
                    todos.map((todo)=>(
                        <li key={todo.id} className={todo.completed ? 'completed' : ''}>
                            <div className='box'>
                            <span className='txt' onClick={()=>toggleComplete(todo.id)}>{todo.text}</span>
                            <button className="bt" onClick={()=>handleDelete(todo.id)}>
                                                
                                  <img className='bin' src={bin}></img>
                                </button>
                                </div>
                        </li>
                    ))
                }
                </ul>
                </div>
                </div>
                </div>
                <div>
                </div>
               </>
    )
}
export default TodoApp;