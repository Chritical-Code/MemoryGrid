import { useState } from "react";
import Square from "./Square";
import type { SquareType } from "../types/types";

export default function Game(){
    const [squareValues, setSquareValues] = useState<SquareType[]>(randomSquares());
    const level = 1;
    const best = 0;

    // fill with random squares

    const squares = squareValues.map((squareValue) => {
        return(
            <Square square={squareValue} winCheck={winCheck} loseGame={loseGame}></Square>
        );
    });

    function winCheck(){
        // check if all greens are revealed
    }

    function loseGame(){
        //
    }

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

function randomSquares(): SquareType[]{
    let squares: SquareType[] = []

    let x = 0;
    while (x < 16){
        // randomize goodness (whether we want to click the square)
        let tempGood = false;
        const rando = Math.floor(Math.random() * 10);
        if (rando <= 3) {tempGood = true;}

        let tempSquare: SquareType = {good: tempGood, revealed: false}
        squares.push(tempSquare);
        x++;
    }
    
    return squares;
}