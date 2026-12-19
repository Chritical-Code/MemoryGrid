import { useEffect, useState } from "react";
import type { SquareType } from "../types/types";

type SquareProps = {
    square: SquareType,
    winCheck: Function,
    loseGame: Function,
}

export default function Square({square, winCheck, loseGame}: SquareProps){
    // define colors
    const green = "bg-green-500 hover:bg-green-500";
    const red = "bg-red-500 hover:bg-red-500";
    const noColor = "";

    const [color, setColor] = useState((square.good ? green : ""));

    // timer for color preview
    useEffect(() => {
        const timer = setTimeout(() => {
            setColor(noColor);
            //enable clicking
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
    }

    return(
        <button className={"w-30 h-30 m-5 border hover:cursor-pointer hover:bg-gray-200 " + color} onClick={() => handleClick()}>
        </button>
    );
}