import type { RootState } from "@/store/store";
import { useSelector } from "react-redux";

export default function RewardData() {
  const { type, data, reward , EventDate } = useSelector((state: RootState) => state.event);

  const event = useSelector((state: RootState) => state.event);

console.log(event);

 
  return (
    <div className="w-full h-screen flex justify-center items-center">
      <div className="flex flex-col items-center justify-center p-2 min-w-70 min-h-50 border border-gray-200 rounded-xl shadow-md ">
        <div className="flex items-center justify-between p-2 text-sm w-full">
          <span>Reward Type : </span>
          <span>{type}</span>
        </div>

        <div className="flex items-center justify-between p-2 text-sm w-full">
          <span>Reward Data: </span>
          <span>{data?.X}</span>
          <span>{data?.Y}</span>
        </div>
        <div className="flex items-center justify-between p-2 text-sm w-full">
          <span>Reward : </span>
          <span>{reward.Rtype}</span>
          <span>{reward.value}</span>
        </div>
        <div className="flex items-center justify-between p-2 text-sm w-full">
          <span>Event Date : </span>
          <span>{EventDate?.toString()}</span>
        </div>
      </div>
    </div>
  );
}
