import { configureStore, combineReducers } from "@reduxjs/toolkit";
import SpinningReducer from "../reducers/SpinningReducer";
import betAmountReducer from "../reducers/betAmountReducer";




const rootReducer = combineReducers({
    spin : SpinningReducer,
    betamount : betAmountReducer,
  
});

export const store = configureStore (
    {
        reducer:rootReducer,
    });
store.subscribe(() => {
  console.log(store.getState());
});

 

export const RootState = store.getState;
export const AppDispatch = store.dispatch;