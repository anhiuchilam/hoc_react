const TodoData = (props) => {
    const {todoslist,deleteTodo} = props
    const {name , age, data}= props
    const handleClick =(id)=>{
      deleteTodo(id)
    }
  return (
    <div>
      {todoslist.map((item,index)=>{
        return(
          <div className={`todo-item`} key={item.id}>
            {item.name}
            <button onClick={()=>handleClick(item.id)}>delet</button>
            </div>
        )
      })}
    </div>
  )  
}

export default TodoData