

const loadState = () => {
  try {
    const saved = localStorage.getItem("kanban_tasks");
    if (saved) return JSON.parse(saved);
  } catch (e) {
    console.error("Error loading tasks:", e);
  }
  return { todo: [], inProgress: [], done: [] };
};

const saveState = (state) => {
  try {
    localStorage.setItem("kanban_tasks", JSON.stringify(state));
  } catch (e) {
    console.error("Error saving tasks:", e);
  }
};

const initialState = loadState();

const ADD_TASK = "ADD_TASK";
const MOVE_TASK = "MOVE_TASK";
const DELETE_TASK = "DELETE_TASK";
const EDIT_TASK = "EDIT_TASK";

export const addTask = (payload) => ({
  type: ADD_TASK,
  payload,
});

export const moveTask = (payload) => ({
  type: MOVE_TASK,
  payload,
});

export const deleteTask = (payload) => ({
  type: DELETE_TASK,
  payload,
});

export const editTask = (payload) => ({
  type: EDIT_TASK,
  payload,
});

function taskReducer(state = initialState, action) {
  let newState = state;

  switch (action.type) {
    case ADD_TASK: {
      const { id, columnId, content } = action.payload;
      newState = {
        ...state,
        [columnId]: [...state[columnId], { id, content }],
      };
      break;
    }

    case MOVE_TASK: {
      const { source, destination } = action.payload;


       if (
    source.droppableId === destination.droppableId &&
    source.index === destination.index
  ) {
    return state;
  }

      const sourceTasks = [...state[source.droppableId]];
      const [movedTask] = sourceTasks.splice(source.index, 1);
      const destTasks =
    source.droppableId === destination.droppableId
      ? sourceTasks
      : [...state[destination.droppableId]];
      destTasks.splice(destination.index, 0, movedTask);

      newState = {
    
        ...state,
        [source.droppableId]: sourceTasks,
        [destination.droppableId]: destTasks,
      };
      break;
    }

    case DELETE_TASK: {
      const { columnId, taskId } = action.payload;
      newState = {
        ...state,
        [columnId]: state[columnId].filter((task) => task.id !== taskId),
      };
      break;
    }

    case EDIT_TASK: {
      const { columnId, taskId, newContent } = action.payload;
      newState = {
        ...state,
        [columnId]: state[columnId].map((task) =>
          task.id === taskId ? { ...task, content: newContent } : task
        ),
      };
      break;
    }

    default:
      return state;
  }

  // ✅ Save every change to localStorage
  saveState(newState);
  return newState;
}

export default taskReducer;

