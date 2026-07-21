import './componets/todo/todo.css'
import TodoData from './componets/todo/TodoData'
import TodoNew from './componets/todo/TodoNew'
import reactlogo from './assets/react.svg'
import { useState } from 'react'
function App() {
  const [todosList,setTodosList] = useState([
  ])

  const addNewTodo =(name)=>{
    const newTodo ={
     id: randomIntFromInterval(1,100),
      name:name
    }
    setTodosList([...todosList,newTodo])
  }
  const randomIntFromInterval=(min, max)=>{ // min and max included 
  return Math.floor(Math.random() * (max - min + 1) + min);
}
  const deleteTodo =(id)=>{
   const newTodo = todosList.filter(item=>item.id!==id)
   setTodosList(newTodo)
   
  }
  return (
 <div>
  <div className="todo-container">
    <div className="todo-list">Todo List</div>
      <TodoNew 
      addNewTodo = {addNewTodo}
      />
      {todosList.length >0?
      <TodoData 
      todoslist = {todosList}
      deleteTodo ={deleteTodo}
      />:
      <div className="todo-image">
      <img src={reactlogo} className='logo'/>

      </div>
}
  </div>
 </div>
  )
}

export default App
