import CloseIcon from "../Icons/Close";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../store/store";
import { setOpen } from "../store/Modal/CloseSlice";
import CustomSelect from "./Selector";
import RewardWith from "./RewardWith";
import { setEventDate, setRewardStatus } from "@/store/Modal/EventSlice";
import UtilSelect from "./UtilSelect";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { Calendar } from "@/components/ui/calendar";

import { format } from "date-fns";

import { CalendarIcon } from "lucide-react";

import { Switch } from "@/components/ui/switch";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

export function RewardModal() {
  const dispatch = useDispatch<AppDispatch>();
  const {  Rewardstatus  } = useSelector((state: RootState) => state.event);

  const tierOptions = ["Tier 1", "Tier 2", "Tier 3", "Tier 4", "Tier 5"];

  const event = useSelector((state: RootState) => state.event);

  console.log(event);

  const navigate = useNavigate();

  const [isTimeBound, setIsTimeBound] = useState(false);

  const [date, setDate] = useState<Date | undefined>();

  useEffect(()=>{
    dispatch(setEventDate({EventDate : date}))
  } , [date , dispatch])

  return (
    <div className="w-full h-full bg-black/10 backdrop-blur-xs flex justify-center items-center absolute z-40">
      <div className="bg-white w-100 max-h-93 h-auto rounded-xl p-4 flex flex-col gap-4">
        {Rewardstatus   ? (
          <div>
            <div className="flex flex-row justify-between items-center p-2 ">
              <h2 className="text-[20px] font-nomral">{`Create your reward system`}</h2>
              <button
                className="hover:cursor-pointer hover:text-gray-500"
                onClick={() => dispatch(setOpen())}
              >
                <CloseIcon />
              </button>
            </div>

            <div className="flex flex-col items-center p-2 gap-3">
              <div className="w-full flex flex-col gap-1">
                <label className="w-full text-left text-sm text-gray-500 tracking-wide">
                  Reward event <span className="text-red-500">*</span>
                </label>
                <CustomSelect />
              </div>

              <div className="w-full flex flex-col gap-1">
                <label className="w-full text-left text-sm text-gray-500 tracking-wide">
                  Reward with <span className="text-red-500">*</span>
                </label>
                <RewardWith />
              </div>
              <div className="w-full flex flex-col gap-3">
                <div className="flex items-center justify-between w-full">
                  <div>
                    <label className="w-full text-left text-md tracking-wide">
                      Make the reward time bound
                    </label>

                    <p className="text-xs text-gray-500 w-full text-left">
                      Choose an end date to stop this reward automatically.
                    </p>
                  </div>

                  <Switch
                    checked={isTimeBound}
                    onCheckedChange={setIsTimeBound}
                  />
                </div>

                {isTimeBound && (
                  <Popover>
                    <PopoverTrigger>
                      <button className="w-full border border-gray-300 rounded-lg px-3 py-2 flex items-center gap-2 text-sm hover:border-pink-400 transition">
                        <CalendarIcon className="w-4 h-4" />

                        {date ? (
                          format(date, "PPP")
                        ) : (
                          <span className="text-gray-400">Select End Date</span>
                        )}
                      </button>
                    </PopoverTrigger>

                    <PopoverContent
                      side="bottom"
                      align="start"
                      sideOffset={8}
                      // avoidCollisions={false}
                      className="w-auto p-0 bg-white border border-gray-200 shadow-xl rounded-xl"
                    >
                      <Calendar
                        className="bg-white rounded-xl border-0 p-3"
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        modifiersClassNames={{
                          selected:
                            "bg-pink-500 text-white hover:bg-pink-500 hover:text-white rounded-md",
                        }}
                        disabled={(date) => {
                          const today = new Date();
                          today.setHours(0, 0, 0, 0);

                          return date <= today;
                        }}
                      />
                    </PopoverContent>
                  </Popover>
                )}
              </div>
            </div>

            <div className="flex items-center justify-around">
              <button className="px-4 py-2 border border-[#E3E3E3] hover:border-[#c5c5c5] duration-300 ease-in-out rounded-xl w-42 h-10 flex justify-center items-center cursor-pointer ">
                {"Cancel"}
              </button>
              <button
                className="px-4 py-2 border border-[#F68DF6] hover:bg-[#cf71cf] bg-[#F68DF6] text-white duration-300 ease-in-out rounded-xl w-42 h-10 flex justify-center items-center cursor-pointer "
                onClick={() => navigate("/EventsData")}
              >
                {"Create Reward"}
              </button>
            </div>
          </div>
        ) : (
          <div className="flex w-full h-full flex-col ">
            <div className="flex flex-row justify-between items-center p-2 ">
              <h2 className="text-[20px] font-nomral">{`Select a commission tier`}</h2>
              <button
                className="hover:cursor-pointer hover:text-gray-500"
                onClick={() => dispatch(setOpen())}
              >
                <CloseIcon />
              </button>
            </div>

            <div>
              <UtilSelect options={tierOptions} />
            </div>

            <div className="flex items-center justify-around">
              <button
                className="px-4 py-2 border border-[#E3E3E3] hover:border-[#c5c5c5] duration-300 ease-in-out rounded-xl w-42 h-10 flex justify-center items-center cursor-pointer "
                onClick={() => {
                  dispatch(setRewardStatus(true));
                }}
              >
                {"Go Back"}
              </button>
              <button className="px-4 py-2 border border-[#F68DF6] hover:bg-[#cf71cf] bg-[#F68DF6] text-white duration-300 ease-in-out rounded-xl w-42 h-10 flex justify-center items-center cursor-pointer "
               onClick={()=>{
                  dispatch(setRewardStatus(true));
                
               }}
              >
                {"Save"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
