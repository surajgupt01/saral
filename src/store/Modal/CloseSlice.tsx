import { createSlice } from "@reduxjs/toolkit";


interface ModalState  {
    open : boolean
}


const initialState : ModalState = {
    open : false
}

const CloseSlice = createSlice({
    name : "ModalView",
    initialState,
    reducers : {
        setOpen : (state)=>{
            state.open  = !state.open
        }
    }

})

export const { setOpen } = CloseSlice.actions;

export default CloseSlice.reducer