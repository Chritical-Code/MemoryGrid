import { useState } from "react";
import Square from "./Square";

export default function Game(){
    const [squareValues, setSquareValues] = useState<boolean[]>([true, false, false, false, true, false, true, 
        true, false, true, false, false, true, true, true, false]);
    const level = 1;
    const best = 0;

    const squares = squareValues.map((squareValue) => {
        return(
            <Square lit={squareValue}></Square>
        );
    });

    return(
        <div className="flex flex-col flex-1 items-center min-h-0 mt-10 overflow-hidden">
            <p className="text-2xl">Level: {level}</p>
            <p className="">(Best: {best})</p>

            <div className="flex w-4/10 items-center justify-center flex-wrap">
                {squares}
            </div>
        </div>
    );
}