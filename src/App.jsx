import React from 'react'
import './App.css'
import Board from './components/Board'
import AddTaskForm from './components/AddTaskForm'

function App() {
  

  return (
    <div className="App">
      <h1>Kanban Task Manager</h1>
      <AddTaskForm  />
      <Board />
    </div>
  )
}

export default App

