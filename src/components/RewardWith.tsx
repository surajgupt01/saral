import type { AppDispatch, RootState } from "@/store/store";
import { useState, useRef, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setRewardStatus , setRewardWith } from "@/store/Modal/EventSlice";



export default function RewardWith() {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const [bonus, setBonus] = useState(0);
  // const [tier, setTier] = useState("");

  const activePink = "#D122C1";
  
  const [value , onChange] = useState('')

  const dispatch = useDispatch<AppDispatch>();
  // const { data } = useSelector((state: RootState) => state.event);

  const {type  , triggerid , reward} = useSelector((state : RootState) => state.event)


  const isSelected = value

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

const [prevTrigger, setPrevTrigger] = useState(triggerid);

  if (triggerid !== prevTrigger) {
    setPrevTrigger(triggerid); 
    if (type && type !== "") {
      setIsOpen(true); 
    }
  }

  return (
    <div className="relative w-full text-sm" ref={dropdownRef}>
      {/* TRIGGER BUTTON */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full flex justify-between items-center px-3 py-2.5 bg-white cursor-pointer hover:bg-gray-100 border rounded-lg transition-colors ${
          isSelected || isOpen ? "text-black" : "border-gray-300 text-gray-500"
        }`}
        style={{ borderColor: isSelected || isOpen ? activePink : undefined }}
      >
        <span>{reward.Rtype=='bonus' ? `Flat $${reward.value} bonus` : `Upgraded to ${reward.value}`}</span>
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
      { isOpen  && (
        <div className="absolute top-[calc(100%+8px)] duration-300 delay-100 ease-in-out left-0 w-full bg-white border border-gray-100 shadow-xl rounded-lg z-50 overflow-hidden">
          <div className="flex flex-col py-1">
            {/* OPTION 1: SALES */}
            <div
              className={`flex flex-col hover:bg-gray-100 ${
                value === "bonus" ? "bg-pink-100 hover:bg-pink-100" : ""
              }`}
            >
              <button
                type="button"
                onClick={() => onChange("bonus")}
                className="flex justify-between cursor-pointer duration-300 ease-in-out items-center w-full px-4 py-2.5 text-left transition-colors text-gray-700"
                style={{ color: value === "bonus" ? activePink : undefined }}
              >
                <span className={value === "bonus" ? "text-pink-500" : ""}>
                  Flat {bonus === 0 ? "$X" : '$'+bonus} bonus
                </span>
                {value === "bonus" && <CheckIcon color={activePink} />}
              </button>

              {/* Sales Expanded Input */}
              {value === "bonus" && (
                <div className="px-4 pb-3">
                  <div className="flex items-center bg-white rounded-md px-3 py-2 w-full border border-pink-500">
                    <span className="text-gray-500 mr-2">$</span>
                    <input
                      type="text"
                      placeholder="e.g. 100"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      onChange={(e) => {
                        setBonus(Number(e.target.value));
                      }}
                      className="outline-none w-full text-sm bg-transparent placeholder-gray-300"
                    />
                  </div>
                </div>
              )}
            </div>

           
            <div
              className={`flex flex-col hover:bg-gray-100 cursor-pointer duration-300 ease-in-out ${
                value === "tier" ? "bg-pink-100 hover:bg-pink-100" : ""
                
              } ${type!='sales' ? 'pointer-events-none opacity-70' : ''}`}
            >
              <button
                type="button"
                onClick={() => {
                  onChange("tier");
                 
                  dispatch(setRewardStatus(false));
                }}
                className={`flex justify-between cursor-pointer items-center w-full px-4 py-2.5 text-left transition-colors text-gray-700 `}
                style={{ color: value === "tier" ? activePink : undefined }}
              >
                <span className={value === "tier" ? "text-pink-500" : ""}>
                  Upgrade Commission Tier
                </span>
                {value === "tier" && <CheckIcon color={activePink} />}
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2 justify-around pb-2">
            <button 
              onClick={() => setIsOpen(false)}
              className="px-4 py-2 border border-[#E3E3E3] hover:border-[#c5c5c5] duration-300 ease-in-out rounded-xl w-42 h-10 flex justify-center items-center cursor-pointer"
            >
              Cancel
            </button>
            <button 
              onClick={() =>{ 
                setIsOpen(false)
                dispatch(setRewardWith({Rtype: 'bonus' , value : bonus.toString()}))
              }}
              className="px-4 py-2 border border-[#F68DF6] hover:bg-[#cf71cf] bg-[#C530C5] text-white duration-300 ease-in-out rounded-xl w-42 h-10 flex justify-center items-center cursor-pointer"
            >
              Save
            </button>
          </div>
        </div>
      )}
    </div>
  );
}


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