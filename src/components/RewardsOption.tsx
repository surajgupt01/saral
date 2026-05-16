import AmbassadorIcon from "@/Icons/Rewards/Ambassador";
import IncentiveIcon from "@/Icons/Rewards/Incentive";
import MileStoneIcon from "@/Icons/Rewards/MileStone";

// 1. FIXED: Moved interface outside and fixed spelling
interface CampaignFeature {
  icon: React.ReactNode;
  id: string;
  title: string;
  desc: string;
}

export default function RewardsOption() {
  const campaignFeatures: CampaignFeature[] = [
    {
      icon: <AmbassadorIcon />, 
      id: "gift", 
      title: "Reward Your Ambassadors",
      desc: "Boost campaign performance by setting up rewards for ambassadors",
    },
    {
      icon: <MileStoneIcon />, 
      id: "crown", 
      title: "Set Milestones",
      desc: "Set up custom goals for sales, posts, or time-based achievements",
    },
    {
      icon: <IncentiveIcon />, 
      id: "ticket", 
      title: "Customise Incentives",
      desc: "Create custom incentives like flat fees, free products, or special commissions.",
    },
  ];

  return (
    <div className="flex items-center justify-between w-full h-50 absolute top-[80%] px-4 left-0">
      {campaignFeatures.map((e) => (
        <div
          key={e.id}
          className="w-73 h-full rounded-lg flex flex-col items-center justify-center border border-[#FEE7FE] shadow-md bg-white gap-2"
        >
          {e.icon}

          <div className="w-full flex flex-col items-center px-6 gap-1">
            <h2 className="text-[16px] font-semibold">{e.title}</h2>
            <p className="text-center text-[14px] text-[#616161]">{e.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
}