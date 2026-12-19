import { useState } from "react";
import Square from "./Square";
import type { SquareType } from "../types/types";

export default function Game(){
    const [squareValues, setSquareValues] = useState<SquareType[]>(randomSquares());
    const level = 1;
    const best = 0;

    // fill with random squares

    const squares = squareValues.map((squareValue, index) => {
        return(
            <Square key={index} square={squareValue} index={index} winCheck={winCheck} loseGame={loseGame} editEnabled={editEnabled}></Square>
        );
    });

    // disable a square
    function editEnabled(index: number, value: boolean){
        let newSquareValues = [...squareValues]
        newSquareValues[index].enabled = value;
        setSquareValues(newSquareValues);
    }

    function winCheck(){
        let win = true;

        // check if all greens are revealed
        squareValues.forEach((squareValue) => {
            if (squareValue.good && !squareValue.revealed){win = false}
        });

        if (win){
            disableButtons(squareValues, setSquareValues);

            // show next level button and win text
            console.log("ROUND WON");
        }
    }

    function loseGame(){
        // disable buttons
        disableButtons(squareValues, setSquareValues);
        
        // show restart button and lose text
        console.log("game lose :(");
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

        let tempSquare: SquareType = {good: tempGood, revealed: false, enabled: false}
        squares.push(tempSquare);
        x++;
    }
    
    return squares;
}

function disableButtons(squareValues: SquareType[], setSquareValues: Function){
    let newSquareValues = [...squareValues]

    newSquareValues.forEach((newSquareValue) => {
        newSquareValue.enabled = false;
    });

    setSquareValues(newSquareValues);
}