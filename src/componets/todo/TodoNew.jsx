import { useState } from "react";

const TodoNew = (props) => {
  const [valueInput,setValueInput] = useState("")
    // console.log(props);
    const {addNewTodo} = props;
    const handleClick = ()=>{
      addNewTodo(valueInput)
      console.log("check ",valueInput);
      setValueInput("")
    }
    const hanleOnChange = (name)=>{
      setValueInput(name)
    }
  return (
     <div>
      <input type="text" 
      onChange={(event)=>hanleOnChange(event.target.value)}
      value = {valueInput}
      /> 
      <button onClick={handleClick}>Add</button>
    </div>
  )
}

export default TodoNew