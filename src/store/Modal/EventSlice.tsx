import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface EventWithState {
  type: string;
  data?: { X: string; Y?: string };
  triggerid: number;
}
interface DateState {
  EventDate: Date | undefined;
}
interface RewardState {
  reward: { Rtype: "bonus" | "tier" ; value: string };
  Rewardstatus : boolean 
}
interface EventState extends EventWithState, RewardState , DateState {}
const initialState: EventState = {
  type: "",
  data: { X: "" },
  reward: { Rtype: "bonus", value: "" },
  triggerid: 0,
  EventDate : undefined,
  Rewardstatus : true
};

const EventSlice = createSlice({
  name: "Event",
  initialState,
  reducers: {
    setRewardEvent: (state, action: PayloadAction<EventWithState>) => {
      state.type = action.payload.type;
      state.data = action.payload.data;
      state.triggerid = action.payload.triggerid;
    },
    setRewardWith: (state, action: PayloadAction<RewardState["reward"]>) => {
      state.reward = action.payload;
    },
    setEventDate: (state, action: PayloadAction<DateState>) => {
      state.EventDate = action.payload.EventDate;
    },
    setRewardStatus : (state , action : PayloadAction<RewardState["Rewardstatus"]>)=>{
      state.Rewardstatus = action.payload

    }
  },
});

export const { setRewardEvent, setRewardWith , setEventDate , setRewardStatus } = EventSlice.actions;
export default EventSlice.reducer;
