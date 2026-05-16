import { setOpen } from "../store/Modal/CloseSlice";
import { useDispatch } from "react-redux";
import { type AppDispatch } from "@/store/store";

export default function Pattern() {
  const dispatch = useDispatch<AppDispatch>();

  return (
    <div
      className="
        relative overflow-hidden rounded-3xl border border-pink-100 bg-white
        w-full h-full
      "
    >
      {/* Grid Background */}
      <div
        className="
          absolute inset-0 opacity-70
          bg-[linear-gradient(to_right,#f7d7f7_1px,transparent_1px),linear-gradient(to_bottom,#f7d7f7_1px,transparent_1px)]
          bg-[size:100px_100px]
        "
      />

      {/* Optional highlighted blocks */}
      <div className="absolute top-14 left-52 h-[100px] w-[100px] bg-pink-100/40" />
      <div className="absolute top-0 left-1/2 h-[100px] w-[100px] bg-pink-100/20" />
      <div className="absolute top-40 right-0 h-[100px] w-[100px] bg-pink-100/30" />
      <div className="absolute top-60 right-24 h-[100px] w-[100px] bg-pink-100/20" />

      {/* Content */}
      <div className="relative z-10 p-10 flex justify-center items-center h-full">
        <div className="flex flex-col items-center w-[354px]">
          <div className="text-center flex flex-col gap-1 w-full h-full mb-6">
            <h2 className="font-semibold text-[28px] text-[#561056]">
              Gamify your Campaign
            </h2>
            <p className="text-[16px] text-center text-[#616161] px-4 leading-5">
              {`Enable gamification to start crafting your custom reward system.`}
            </p>
          </div>
          <button
            className="w-[310px] h-10 rounded-xl text-white bg-[#C530C5] cursor-pointer duration-300 ease-in-out hover:bg-[#872287] px-4 py-2"
            onClick={() => dispatch(setOpen())}
          >
            {`Enable Gamification`}
          </button>
        </div>
      </div>
    </div>
  );
}