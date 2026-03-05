import { DECREMENT, INCREMENT } from "./actionTypes"

const intialState = {
    value:0
}

const dynamicReducers = (state = intialState,action) =>{
    switch(action.type){
        case INCREMENT:
            return{
                ...state,
                value: state.value + action.payload
            };
        
        case DECREMENT:
            return{
                ...state,
                value: state.value - action.payload
            };

        default:
            return state;
    }
}

export default dynamicReducers;