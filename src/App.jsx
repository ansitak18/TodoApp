import { useEffect, useState } from 'react'
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import Navbar from './components/Navbar'
import './App.css'
import { v4 as uuidv4 } from "uuid";
import bg from "./assets/OIP.png";
import { Routes, Route } from "react-router-dom";
import About from "./pages/About";
import Home from "./pages/Home";

uuidv4(); // ⇨ 'ab16e731-6cee-424d-81a0-5929e9bdb0cc'

function App() {
  const [todo, setTodo] = useState(" ")
  const [todos, setTodos] = useState([])
  const [showFinished, setshowFinished] = useState(true)

useEffect(() => {
   let todoString = localStorage.getItem("todos")
   if(todoString){
     let todos = JSON.parse(localStorage.getItem("todos"))
     setTodos(todos)
   }
   
}, [])

const saveToLoS = (params) =>{
  localStorage.setItem("todos", JSON.stringify(todos))
}

const toggleFinished = (e) => {
  setshowFinished(!showFinished)
}


 //to edit a todo description
  const handleEdit = (e, id)=>{
     let t = todos.filter(i=>i.id === id)
     setTodo(t[0].todo)

      let newTodos = todos.filter(item=>{
       return item.id!== id
     });
     setTodos(newTodos)
     saveToLoS()
  }
//to delete a todo 
  const handleDelete = (e, id)=>{
     
     let newTodos = todos.filter(item=>{
       return item.id!== id
     });
     setTodos(newTodos)
     saveToLoS()
  }
//to add a todo
  const handleAdd= ()=> {
     setTodos([...todos, {id: uuidv4(),  todo, isCompleted: false}])
     setTodo("")
     saveToLoS()
  }

  
  const handleChange = (e)=>{
    setTodo(e.target.value)
  }

  const handleCheckbox= (e) => {
    let id = e.target.name;
    let index = todos.findIndex(item=> {
      return item.id === id;
    })
    let newTodos = [...todos];
    newTodos[index].isCompleted = !newTodos[index].isCompleted;
    setTodos(newTodos)
    saveToLoS()
  }

  

  return (
    <>
    <Navbar/>
     <Routes>
      <Route path="/home" element={<Home />} />
      <Route path="/" element={
        <>
          <div className="mx-3 md:container md:mx-auto my-5 rounded-xl p-5 bg-violet-300 min-h-[80vh] md:w-1/2 bg-cover bg-center
     bg-[url('./assets/OIP.png')]">
     <h1 className='font-bold text-center text-xl text-violet-950'>iTask - Manage your tasks at one place</h1>

       <div className="addTodo my-5 flex flex-col gap-4 ">
        <h2 className="text-lg font-semibold text-center">Add a Todo</h2>
         <input onChange={handleChange} value={todo} type='text' className=' w-full p-3 py-1 rounded-md' />
         <button onClick={handleAdd} disabled={todo.length<=3} className='bg-violet-500 hover:bg-violet-950 disabled:bg-violet-700 p-3 py-1 text-white rounded-md '>Save</button>
        </div>

          <input onChange={toggleFinished} type="checkbox" checked={showFinished} />Show Finished
          <h2 className='text-lg font-semibold'>Your To-Dos</h2>
          <div className="todos">
            {todos.length ===0 && <div className='m-5'>No Todos to display</div>}
            {todos.map(item => {

            
           
              return (showFinished || !item.isCompleted ) &&<div key={item.id} className="todo flex md:w-1/2 justify-between my-3  ">
                <div className='flex gap-5'>

              <input name={item.id} onChange={handleCheckbox} type="checkbox" checked={item.isCompleted} id=""/>
              <div className={item.isCompleted?"line-through":""}>{item.todo}</div>
            </div>
            <div className="buttons flex h-full">
              <button onClick={(e)=> {handleEdit(e, item.id)}} className='bg-violet-500 hover:bg-violet-950 p-3 py-1 text-sm font-bold text-white rounded-md mx-2'><FaEdit /></button>
              <button onClick={(e)=> {handleDelete(e, item.id)}} className='bg-violet-500 hover:bg-violet-950 p-3 py-1 text-sm font-bold text-white rounded-md mx-2'><MdDelete /></button>
            </div>

           </div>
           })}
        </div>
       
          </div> 
         
        </>
      } />
      
      
      <Route path="/about" element={<About />} />

    </Routes>
     
    </>
  )
}

export default App
