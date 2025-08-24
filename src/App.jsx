import React , { useState } from 'react'
import { Header } from '../src/components/Header'
import { TextFields } from '../src/components/TextFields'
import './App.css'

function App() {
    const [todos, setTodos] = useState([]);
    const [input, setInput] = useState("");
    const [search, setSearch] = useState("");
  return (
    <>
    <Header/>
    <TextFields input={input} setInput={setInput} todos={todos} setTodos={setTodos} search={search} setSearch={setSearch}/>
    
    </>
  )
}

export default App
