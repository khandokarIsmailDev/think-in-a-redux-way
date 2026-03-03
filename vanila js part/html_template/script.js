//select dom elements
const counterEl = document.querySelector("#counter .text-2xl");
const incrementEl = document.getElementById("increment");
const decrementEl = document.getElementById("decrement"); 


//intial state
const intialstate = {
    value:0
}

//create reducer function
function counterReducer(state = intialstate,action){
    if(action.type === "increment"){
        return{
            ...state,
            value:state.value+1,
        }
    }else if(action.type === "decrement"){
        return {
            ...state,
            value: state.value-1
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
incrementEl.addEventListener("click",() =>{
    // console.log("clicked increment")
    store.dispatch({
        type:"increment"
    })
})

decrementEl.addEventListener("click",() =>{
    store.dispatch({
        type:"decrement"
    })
})