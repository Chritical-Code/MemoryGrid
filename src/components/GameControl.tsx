import { useState } from "react";
import GameBoard from "./GameBoard";
import InfoPanel from "./InfoPanel";

export default function GameControl(){
    const [level, setLevel] = useState(1);
    const [best, setBest] = useState(0);

    return(
        <div className="flex flex-col flex-1 items-center w-full min-h-0 h-full overflow-hidden">
            <InfoPanel level={level} best={best}></InfoPanel>
            <GameBoard level={level} setLevel={setLevel}></GameBoard>
        </div>
    );
}