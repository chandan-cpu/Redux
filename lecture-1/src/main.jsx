import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import { createStore } from "redux";
import {Provider} from "react-redux";
//Step-3 create the store
//Step-1
let intialState={name:"REACt",version:"18.2.0"};
const store = createStore(reducer);
//Intialized the state


//step-2 create the reducer function which will update the state based on the action
function reducer(state=intialState,action) {
  //condion what we wanty to see
  console.log(action)
  if(action.type=="Update_code")
  {
    console.log("Reducer is called")
    const oldState={...state};
    oldState.name=action.value;
    return oldState;
  }

  if(action.type=="update_version")
  {
    console.log("Reducer is called")
    const oldState={...state};
    oldState.version=action.value;
    return oldState;

  }
  console.log(state.name)
  return state;
}


//step-4 dispatch the action
// function action(){
//     return{
//         type:"Update_code",
//         value:"REACT JS"
//     }
// }
// function action2(){
//   return{
//     type:"update_version",
//     value:"18.3.0"
//   }
// }
store.subscribe(()=>{
  // console.log(store.getState()) //getStore is a method on redux store which gives us the current state of the store

  console.log("state is updated",store.getState())
})

//step-5 subscribe to the store
// store.dispatch(action());
// store.dispatch(action2());



ReactDOM.createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <App/>
  </Provider>

);
