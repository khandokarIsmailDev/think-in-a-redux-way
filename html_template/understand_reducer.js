const action = [
    {type:"increment",payload:1},
    {type:"increment",payload:1},
    {type:"increment",payload:1},
    {type:"decrement",payload:1}
]

const intialstate = {
    value:0
}

const counterReducer = (state,action) =>{
    if(action.type === "increment"){
        return {
            ...state,
            value: state.value + action.payload
        }
    }else if(action.type === "decrement"){
        return{
            ...state,
            value: state.value - action.payload
        }
    }
}



const finalResult = action.reduce(counterReducer,intialstate)
console.log(finalResult)