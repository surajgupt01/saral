import AppIcon from "../Icons/AppIcon";
import GameIcon from "../Icons/GameIcon";
import HomeIcon from "../Icons/HomeIcon";
import InsightsIcon from "../Icons/InsightsIcon";
import Logo from "../Icons/Logo";
import NotificationIcon from "../Icons/NotificationIcon";
import PayIcon from "../Icons/PayIcon";
import ProfileIcon from "../Icons/ProfileIcon";
import "../index.css";
import { RewardModal } from "../components/Modal";
import { useSelector } from "react-redux";
import { type RootState } from "../store/store";
import Pattern from "../components/Pattern";
import RewardsOption from "../components/RewardsOption";

function Gamification() {
  const open = useSelector((state: RootState) => state.modal.open);


  interface MenuType {
    name: string;
    Icon: React.FC;
  }
  const menuItems: MenuType[] = [
    { name: "Home", Icon: HomeIcon },
    { name: "Insights", Icon: InsightsIcon },
    { name: "Gamification", Icon: GameIcon },
    { name: "Application", Icon: AppIcon },
    { name: "Payments", Icon: PayIcon },
  ];

  return (
    <div className="w-full h-screen flex flex-row relative">
      {open && <RewardModal />}
      <div className="w-50 h-full bg-[#FDEFFD]  p-4 flex flex-col gap-10">
        <div className=" ">
          <Logo />
        </div>

        <div className="text-[14px] h-full">
          <ul className="flex flex-col justify-center items-start gap-1 text-sm">
            {menuItems.map((e: MenuType, idx) => (
              <li
                key={idx}
                className="flex items-center gap-1 p-2 hover:bg-white hover:text-[#C530C5] duration-300 ease-in-out cursor-pointer w-full rounded-xl"
              >
                <e.Icon />
                {e.name}
              </li>
            ))}
          </ul>
        </div>

        <div className="">
          <div className="flex items-center gap-1 p-2 hover:bg-white hover:text-[#C530C5] duration-300 ease-in-out cursor-pointer w-full rounded-xl">
            <ProfileIcon />
            Settings
          </div>
        </div>
      </div>
      <div className="h-full bg-white flex flex-col items-center w-full">
        <div className="w-full flex flex-row items-center h-16 justify-between px-30 ">
          <div className="flex items-center w-50% justify-around gap-4"><div className="hover:text-gray-400 cursor-pointer ease-in duration-300">General</div>
          <div className="hover:text-gray-400 ease-in duration-300 cursor-pointer">Preferences</div>
          <div className="hover:text-gray-400 ease-in duration-300 underline decoration-pink-600 decoration-2 cursor-pointer">Gamification</div>
          </div>
          <div className="flex flex-row items-center gap-3">
            <NotificationIcon />
            <div className="w-8 h-8 p-2 rounded-full border border-pink-500"></div>
          </div>
        </div>

        <div className="p-2 w-[72%] h-auto relative ">
          <div className=" w-full h-80.5 flex justify-center items-center">
            <Pattern/>
            
          </div>
          <RewardsOption/>
        </div>
      </div>

      
    </div>
  );
}

export default Gamification;
