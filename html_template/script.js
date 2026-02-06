//select dom elements
const counterEl = document.querySelector("#counter .text-2xl");
const incrementEl = document.getElementById("increment");
const decrementEl = document.getElementById("decrement"); 

//action identifier
const INCREMENT = "increment";
const DECREMENT = "decrement";

//action creators
const increment = (value) =>{
    return{
        type:INCREMENT,
        payloads:value
    }
}

const decrement = (value) =>{
    return{
        type:DECREMENT,
        payloads:value
    }
}


//intial state
const intialstate = {
    value:0
}

//create reducer function
function counterReducer(state = intialstate,action){
    if(action.type === INCREMENT){
        return{
            ...state,
            value:state.value + action.payloads,
        }
    }else if(action.type === DECREMENT){
        return {
            ...state,
            value: state.value - action.payloads
        }
    }else{
        return state;
    }
}

//create store
const store = Redux.createStore(counterReducer);

const render = () =>{
    const state = store.getState();
    // console.log(state.value);
    counterEl.innerText = state.value.toString();
}

store.subscribe(render);

//button click listeners
incrementEl.addEventListener("click",(value) =>{
    // console.log("clicked increment")
    store.dispatch(increment(5))
})

decrementEl.addEventListener("click",(value) =>{
    store.dispatch(decrement(2))
})