import React from 'react'
import {DragDropContext} from '@hello-pangea/dnd'
import Column from './Column'
import {useSelector, useDispatch} from 'react-redux'
import { moveTask } from "../redux/taskReducer"

function Board(){
    const tasks = useSelector((state) => state.tasks)
    const dispatch = useDispatch()

    const handleDrag = (result) => {
        if(!result.destination) return;
        

        dispatch(
            moveTask({
                source: result.source,
                destination: result.destination
            })
        )
    }

    return(
        <DragDropContext onDragEnd={handleDrag}>
            <div className="board">
                <Column title="To Do" id="todo" tasks={tasks.todo} />
                <Column title="In Progress" id="inProgress" tasks={tasks.inProgress} />
                <Column title="Done" id="done" tasks={tasks.done} />
            </div>

        </DragDropContext>

    )
}

export default Board;