import { useEffect, useState } from "react";
import type { SquareType } from "../types/types";

type SquareProps = {
    square: SquareType,
    index: number,
    winCheck: Function,
    loseGame: Function,
    editEnabled: Function,
}

export default function Square({square, index, winCheck, loseGame, editEnabled}: SquareProps){
    // define colors
    const green = "bg-green-500 hover:bg-green-500";
    const red = "bg-red-500 hover:bg-red-500";
    const noColor = "";

    const [color, setColor] = useState((square.good ? green : ""));

    // timer for color preview
    useEffect(() => {
        const timer = setTimeout(() => {
            setColor(noColor);
            editEnabled(index, true);
        }, 2000);

        return () => {clearTimeout(timer)}
    }, []);

    function handleClick (){
        setColor(square.good ? green : red);
        square.revealed = true;

        if (!square.good){
            loseGame();
        }
        else {
            winCheck();
        }

        editEnabled(index, false);
    }

    return(
        <button className={"w-[20dvw] m-2 md:w-30 md:m-4 aspect-square border enabled:hover:cursor-pointer enabled:hover:bg-gray-200 " + color} onClick={() => handleClick()}
        disabled={!square.enabled}></button>
    );
}