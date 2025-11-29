import React from "react";
import { Droppable } from "@hello-pangea/dnd";
import TaskCard from "./TaskCard"
import AddTaskForm from "./AddTaskForm"

function Column({ title, id, tasks}){
    return (
        <div className="column">
            <h2>{title}</h2>
            <Droppable droppableId={id} >
                {(provided) => (
                    <div className="task-list" ref={provided.innerRef} {...provided.droppableProps}>
                        {tasks.map((task, index) => (
                            <TaskCard key={task.id} task={task} index={index} columnId={id} />
                        ))}
                        {provided.placeholder}

                    </div>
                )}
            </Droppable>    

                
        </div>
    )
}

export default Column;