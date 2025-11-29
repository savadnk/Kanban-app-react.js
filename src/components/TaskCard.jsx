import React, {useState} from "react";
import { Draggable } from "@hello-pangea/dnd";
import { useDispatch } from "react-redux";
import { deleteTask, editTask } from "../redux/taskReducer";

function TaskCard({task, index, columnId}) {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [newContent, setNewContent] = useState(task.content);

  const handleDelete = () => {
    dispatch(
      deleteTask({
        taskId: task.id,
        columnId,
      })
    );
  };

   const handleSave = () => {
    if (newContent.trim() === "") return; 
    dispatch(editTask({ columnId, taskId: task.id, newContent }));
    setIsEditing(false);
  };



  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided) => (
        <div
          className={`task-card ${columnId}`}
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          
        >
          {isEditing ? (
            <input
              type="text"
              value={newContent}
              onChange={(e) => setNewContent(e.target.value)}
              onBlur={handleSave}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSave(); 
              }}
              autoFocus
            />
          ) : (
            <p className={`${columnId} task-text`}>{task.content}</p>
          )}

       
          <button className={`${columnId} edit-btn`} onClick={() => setIsEditing(true)}>🖋️</button>
          <button className="delete-btn" onClick={handleDelete}>
            ✖
          </button>
        </div>
      )}
    </Draggable>
  );
}

export default TaskCard;
