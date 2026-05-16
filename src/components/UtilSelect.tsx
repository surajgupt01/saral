import type { AppDispatch } from "@/store/store";
import { useState, useRef, useEffect } from "react";
import { useDispatch } from "react-redux";
import { setRewardWith } from "@/store/Modal/EventSlice";

export default function UtilSelect({ options }: { options: string[] }) {
  const [value, onChange] = useState("");

  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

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

  const activePink = "#D122C1";
  const isSelected = !!value;

  const dispatch = useDispatch<AppDispatch>()

  return (
    <div className="relative w-full text-sm my-2 " ref={dropdownRef}>
     
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full flex justify-between items-center px-3 py-2.5 bg-white cursor-pointer hover:bg-gray-100 border rounded-lg transition-colors ${
          isSelected || isOpen
            ? `border-[${activePink}] text-black`
            : "border-gray-300 text-gray-500"
        }`}
      >
        <span>{value == '' ? 'select tier options' : value}</span>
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
          {options.map((e) => (
            <div className="flex flex-col py-1">
              <button
                type="button"
                onClick={() => {
                  onChange(e)
                  dispatch(setRewardWith({ Rtype: "tier", value: e }));
                  

                }}
                className={`flex justify-between items-center w-full px-4 py-2.5 text-left hover:bg-gray-100 ${value == e && "bg-pink-100 hover:bg-pink-100"}  transition-colors ${
                  value === "onboarded"
                    ? `text-[${activePink}]`
                    : "text-gray-700"
                }`}
              >
                {e}
                {value === e && <CheckIcon color={activePink} />}
              </button>
            </div>
          ))}

          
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
