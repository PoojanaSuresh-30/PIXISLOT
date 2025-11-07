import { SPIN, STOP, RESPIN } from "../actions/spinningActionTypes";


const initialState = { status : "idle", count : 0};

export default function SpinningReducer (state = initialState, action)
{
    switch(action.type)
    {
        case SPIN : 
                        return { ...state, status : "spinning", count : state.count + 1};
        
        case RESPIN :
                        return{...state, status : "Re-spinning",count : state.count + 1};

        case STOP : 
                        return {...state, status : "idle", count : 0};

        default : return state;


    }
}