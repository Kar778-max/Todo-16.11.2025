import React from 'react'
import './Todo.css'


const Todo = ({ state, toDoText, add }) => {
    return (
        <div className='porentTodo'>
            <input type='text'
                value={state.text}
                placeholder='ՀԱՎԱՔԵԼ'
                onChange={toDoText}
            />
            <button onClick={add}>Ավելացնել</button>
        </div>
    )
}

export default Todo