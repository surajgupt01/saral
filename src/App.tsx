import { Routes , Route } from "react-router-dom";
import Gamification from "./components/Gamification";
import "./index.css"
import RewardData from "./components/RewardData";

function App() {


  return (
   <Routes>
    <Route path="/" element={<Gamification/>}></Route>
    <Route path="/EventsData" element={<RewardData/>}></Route>
   </Routes>
  );
}

export default App;
