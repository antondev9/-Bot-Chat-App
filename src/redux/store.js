import { createStore, combineReducers } from "redux";
import { ChatReducer } from "./chat/reducer";

const rootReducer = combineReducers({ ChatReducer: ChatReducer });
export default createStore(rootReducer);
