import { setRewardEvent } from "@/store/Modal/EventSlice";
import type { AppDispatch, RootState } from "@/store/store";
import { useState, useRef, useEffect } from "react";

import { useDispatch, useSelector } from "react-redux";

export default function CustomDropdown() {
  const [value, onChange] = useState("");

  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Input states
  const [salesAmount, setSalesAmount] = useState(0);
  const [postCount, setPostCount] = useState("");
  const [postDuration, setPostDuration] = useState("1 month");

  // Handle clicking outside the dropdown to close it
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Dynamically generate the trigger text
  // const displayValue = useMemo(() => {
  //   if (value === "sales") {
  //     return salesAmount
  //       ? `Cross $${salesAmount} in sales`
  //       : "Cross $X in sales";
  //   }
  //   if (value === "posts") {
  //     const x = postCount || "X";
  //     const y = postDuration || "Y period";
  //     return `Posts ${x} times every ${y}`;
  //   }
  //   if (value === "onboarded") return "Is Onboarded";
  //   return "Select an event";
  // }, [value, salesAmount, postCount, postDuration]);

  // Shared styling
  const activePink = "#D122C1"; // Matches your Figma mockup
  const isSelected = !!value;

  const dispatch = useDispatch<AppDispatch>();
  const { type, data } = useSelector((state: RootState) => state.event);

  const rewardOptions: Record<string, string> = {
    sales: `Cross $${data?.X} in sales`,
    posts: `Posts ${data?.X} times every ${data?.Y} period`,
    onboarded: "Is Onboarded",
  };

  return (
    <div className="relative w-full text-sm " ref={dropdownRef}>
      {/* TRIGGER BUTTON */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full flex justify-between items-center px-3 py-2.5 bg-white cursor-pointer hover:bg-gray-100 border rounded-lg transition-colors ${
          isSelected || isOpen
            ? `border-[${activePink}] text-black`
            : "border-gray-300 text-gray-500"
        }`}
      >
        <span>{type != "" ? rewardOptions[type] : "Select an event"}</span>
        <svg
          className={`w-4 h-4 transition-transform ${isOpen ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {/* DROPDOWN MENU */}
      {isOpen && (
        <div className="absolute top-[calc(100%+8px)] left-0 w-full bg-white border border-gray-100 shadow-xl rounded-lg z-50 overflow-hidden">
          <div className="flex flex-col py-1">
            {/* OPTION 1: SALES */}
            <div
              className={`flex flex-col hover:bg-gray-100 ${value == "sales" && "bg-pink-100 hover:bg-pink-100"} `}
            >
              <button
                type="button"
                onClick={() => onChange("sales")}
                className={`flex justify-between cursor-pointer duration-300 ease-in-out items-center w-full px-4 py-2.5 text-left  transition-colors ${
                  value === "sales" ? `text-[${activePink}]` : "text-gray-700"
                }`}
              >
                <span className={`${value && "text-pink-500"}`}>
                  Cross ${salesAmount == 0 ? "X" : salesAmount} in sales
                </span>
                {value === "sales" && <CheckIcon color={activePink} />}
              </button>

              {/* Sales Expanded Input */}
              {value === "sales" && (
                <div className="px-4 pb-3  ">
                  <div
                    className={`flex items-center bg-white  rounded-md px-3 py-2 w-full border border-pink-500`}
                  >
                    <span className="text-gray-500 mr-2">$</span>
                    <input
                      type="text"
                      placeholder="e.g. 100"
                      value={salesAmount}
                      inputMode="numeric"
                      pattern="[0-9]*"
                      onChange={(e) => {
                        setSalesAmount(Number(e.target.value));
                      }}
                      className={`outline-none w-full text-sm bg-transparent placeholder-gray-300 `}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* OPTION 2: POSTS */}
            <div
              className={`flex flex-col hover:bg-gray-100 cursor-pointer duration-300 ease-in-out ${value == "posts" && "bg-pink-100   hover:bg-pink-100"} `}
            >
              <button
                type="button"
                onClick={() => onChange("posts")}
                className={`flex justify-between cursor-pointer items-center w-full px-4 py-2.5 text-left  transition-colors ${
                  value === "posts" ? `text-[${activePink}]` : "text-gray-700"
                }`}
              >
                Posts X times every Y period
                {value === "posts" && <CheckIcon color={activePink} />}
              </button>

              {/* Posts Expanded Inputs */}
              {value === "posts" && (
                <div className="px-4 pb-3 flex gap-2">
                  <div className="flex items-center rounded-md px-3 py-2 w-[35%] bg-white border border-transparent focus-within:border-pink-500">
                    <input
                      inputMode="numeric"
                      placeholder="e.g. 4"
                      pattern="[0-9]*"
                      value={postCount}
                      onChange={(e) => setPostCount(e.target.value)}
                      className="outline-none w-full text-sm placeholder-gray-300 bg-white"
                    />
                  </div>

                  <div
                    className={`flex items-center bg-white border border-transparent focus-within:border-pink-500  rounded-md px-2 py-2 w-[65%]`}
                  >
                    <select
                      value={postDuration}
                      onChange={(e) => setPostDuration(e.target.value)}
                      className="w-full outline-none text-sm bg-white cursor-pointer text-gray-700"
                    >
                      <option value="14 days">14 days</option>
                      <option value="1 month">1 month</option>
                      <option value="2 months">2 months</option>
                      <option value="3 months">3 months</option>
                      <option value="1 year">1 year</option>
                    </select>
                  </div>
                </div>
              )}
            </div>

            {/* OPTION 3: ONBOARDED */}
            <button
              type="button"
              onClick={() => {
                onChange("onboarded");
              }}
              className={`flex justify-between items-center w-full px-4 py-2.5 text-left hover:bg-gray-100 ${value == "onboarded" && "bg-pink-100 hover:bg-pink-100"}  transition-colors ${
                value === "onboarded" ? `text-[${activePink}]` : "text-gray-700"
              }`}
            >
              Is Onboarded
              {value === "onboarded" && <CheckIcon color={activePink} />}
            </button>
          </div>

          {isOpen && value != "" && (
            <div className="flex items-center gap-2 justify-around">
              <button className="px-4 py-2 border border-[#E3E3E3] hover:border-[#c5c5c5] duration-300 ease-in-out rounded-xl w-42 h-10 flex justify-center items-center cursor-pointer ">
                {"Cancel"}
              </button>
              <button
                className="px-4 py-2 border border-[#F68DF6] hover:bg-[#cf71cf] bg-[#C530C5] text-white duration-300 ease-in-out rounded-xl w-42 h-10 flex justify-center items-center cursor-pointer "
                onClick={() => {
                  if (value == "sales") {
                    dispatch(
                      setRewardEvent({
                        type: "sales",
                        data: { X: salesAmount.toString() },
                        triggerid: Date.now(),
                      }),
                    );
                  } else if (value == "posts") {
                    dispatch(
                      setRewardEvent({
                        type: "posts",
                        data: { X: postCount, Y: postDuration },
                        triggerid: Date.now(),
                      }),
                    );
                  } else {
                    dispatch(
                      setRewardEvent({
                        type: "onboarded",
                        data: { X: rewardOptions[type] },
                        triggerid: Date.now(),
                      }),
                    );
                  }

                  setIsOpen(!isOpen);
                }}
              >
                {"Save"}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// Simple Check Icon Component
function CheckIcon({ color }: { color: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
  );
}
