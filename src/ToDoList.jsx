import React,{useState} from "react";

function ToDOList(){
   const [Task, setTask] = useState(["Eat Breakfast","Take a shower","Walk the dog"]);
   const[newTask , setNewTask] = useState("");
   
   function handleInputChange (event){
      setNewTask(event.target.value);
   }

   function addTask(){

      if(newTask.trim() !==""){
         setTask(t =>[...t, newTask]);
         setNewTask("")

      }
   }

   function deletTask(index){
      const updatedTask = Task.filter((_,i) => i !==index);
      setTask(updatedTask);

   }

   function moveTaskUp(index){
      if(index > 0){
         const updatedTask = [...Task];
         const temp = updatedTask[index];
         updatedTask[index] = updatedTask[index - 1];
         updatedTask[index - 1] = temp;
         setTask(updatedTask);
      }
   }

   function moveTaskDown(index){
      if(index < Task.length - 1){
         const updatedTask = [...Task];
         const temp = updatedTask[index];
         updatedTask[index] = updatedTask[index + 1];
         updatedTask[index + 1] = temp;
         setTask(updatedTask);
      }
   }

   return(
    <div className="to-do-list">
      <h1>To-Do-List</h1>
      <div>
        <input 
           type="text"
           placeholder="Enter a task..."
           value={newTask}
           onChange={handleInputChange} />
           <button className="add-button" onClick={addTask}>Add Task</button>
      </div>

      <ol>
        {Task.map((Task,index) =>
         <li key={index}>
            <span className="text">{Task}</span>
            <button className="delete-button" onClick={() => deletTask(index)}>Delete</button>
            <button className="move-button" onClick={() => moveTaskUp(index)}>👆</button>
            <button className="move-button" onClick={() => moveTaskDown(index)}>👇</button>
         </li>
        )}
      </ol>
    </div>
   );
}

export default ToDOList;