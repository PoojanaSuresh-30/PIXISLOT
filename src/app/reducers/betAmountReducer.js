import { SPINBET, INCREASEBET, DECREASEBET } from "../actions/betAmountActionTypes";

const initialState = { betamount : 0.10, balance : 5000, win : 0.00};
export default function betAmountReducer(state = initialState, action)
{
    switch(action.type)
    {
        case SPINBET : 
                 return {...state, balance : +((state.balance - state.betamount).toFixed(2))}
        case INCREASEBET : 
                 return {...state, betamount : +(state.betamount + 0.10)}
        case DECREASEBET :
                 return {...state, betamount : +(state.betamount - 0.10)}
        default : return state;
    }
}