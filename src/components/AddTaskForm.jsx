import React, {useState} from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../redux/taskReducer";
import { v4 as uuidv4 } from "uuid";

function AddTaskForm(){
    const [text, setText] = useState("")
    const [columnId, setColumnId] = useState("todo")
    const dispatch = useDispatch()


    const handleAddTask = (e) => {
        e.preventDefault();
        if(!text.trim()) return;

        dispatch(
            addTask({
                id: uuidv4(),
                content: text,
                columnId
            })
        )

        setText("")
    }

    return (
         <form onSubmit={handleAddTask} className="top-add-form">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add new task..."
        />

        <select className="choose-column" value={columnId} onChange={(e) => setColumnId(e.target.value)}>
            <option value="todo">To Do</option>
            <option value="inProgress">In Progress</option>
            <option value="done">Done</option>
        </select>
        <button type="submit">Add</button>
      </form>
    )
}

export default AddTaskForm;