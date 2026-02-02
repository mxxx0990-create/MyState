import React, { useReducer } from "react";


type Action =
|{type: 'Chang_Input', payload: string}
|{type: 'Add_Input'}


interface State{
    text: string;
    tasks: string[]
}

 function useMyState() {

    const myState = (state: State, action: Action) => {
        switch(action.type) {
            case 'Chang_Input':
                return {...state, text: action.payload}
            case 'Add_Input':
                return {...state, tasks: [...state.tasks, state.text],
                text: ''
                 } 

            default: 
            return state
        }
    }

    const [state, dispatch] = useReducer(myState, {text: "", tasks: []})

    const forInt = (e: React.ChangeEvent<HTMLInputElement>) => {
        dispatch({type: 'Chang_Input', payload: e.target.value})
    }

    const forBtn = (e: React.MouseEvent<HTMLButtonElement>) => {
        dispatch({type: 'Add_Input'})
    }

   

    return {state, forInt, forBtn}
 }


 export default useMyState
