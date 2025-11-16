import { useReducer, useState } from 'react'
import './App.css'
import { change } from './store/store'
import { inishelState } from './store/store'

import Todo from './Todo/Todo'
import Add from './Todoadd/Add'
function App() {
  let [state, dispatch] = useReducer(change, inishelState)
  const toDoText = (e) => dispatch({ type: "changeText", payload: e.target.value });
  const add = () => dispatch({ type: "add" });
  const deleteToDo = (id) => dispatch({ type: "delete", id });
  const checked = (id) => dispatch({ type: "checked", id });
  return (
    <>
      <Todo state={state} toDoText={toDoText} add={add} />
      <Add deleteToDo={deleteToDo} toDo={state.todos} checked={checked} />
    </>
  )
}

export default App
