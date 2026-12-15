import { useState } from "react";
import Square from "./Square";

export default function Game(){
    const [squares, setSquares] = useState<boolean[]>([true, true, false, false]);
    const level = 1;
    const best = 0;

    const madeSquares = squares.map(() => {
        return(
            <Square></Square>
        );
    });

    return(
        <div className="flex flex-col flex-1 items-center min-h-0 mt-10">
            <p className="text-2xl">Level: {level}</p>
            <p className="">(Best: {best})</p>

            <div className="flex items-center justify-center">
                {madeSquares}
            </div>
        </div>
    );
}