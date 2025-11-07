import { SPIN ,STOP,RESPIN} from "./spinningActionTypes";

export  const Spinning = () => ({ type : SPIN});
export const stop = () => ({type : STOP});
export const respin = () => ({type : RESPIN});