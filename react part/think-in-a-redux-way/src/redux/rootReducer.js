import { combineReducers } from "redux";
import counterReducer from "./counter/counterReducer";
import dynamicReducers from "./dynamicCounter/dynamicReducer";


const rootReducer = combineReducers({
    counter:counterReducer,
    dynamicCounter:dynamicReducers
})
export default rootReducer;