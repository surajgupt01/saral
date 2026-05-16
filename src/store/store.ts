import {configureStore} from "@reduxjs/toolkit"
import Modalreducer  from './Modal/CloseSlice'
import EventReducer from './Modal/EventSlice'

export const store = configureStore({
 

    reducer : {
       modal:  Modalreducer,
       event : EventReducer
    }

})


export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch