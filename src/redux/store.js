import { legacy_createStore as createStore, combineReducers } from 'redux'
import taskReducer from './taskReducer'

const rootReducer = combineReducers({
    tasks: taskReducer
})

const store = createStore(rootReducer)

export default store

// import { configureStore } from "@reduxjs/toolkit";
// import taskReducer from "./taskSlice";

// const store = configureStore({
//   reducer: {
//     tasks: taskReducer,
//   },
// });

// export default store;
