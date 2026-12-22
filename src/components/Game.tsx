import { useRef, useState } from "react";
import Square from "./Square";
import type { SquareType } from "../types/types";

export default function Game(){
    const [squareValues, setSquareValues] = useState<SquareType[]>([]);
    const [message, setMessage] = useState("Press Start");
    const [button, setButton] = useState("Start");
    const level = useRef(1);
    const best = useRef(0);
    const idCounter = useRef(0);

    const squares = squareValues.map((squareValue) => {
        return(
            <Square key={squareValue.id} square={squareValue} winCheck={winCheck} loseGame={loseGame} editEnabled={editEnabled}></Square>
        );
    });

    // change if a square is enabled
    function editEnabled(inId: number, value: boolean){
        let newSquareValues = [...squareValues]

        // look for id
        newSquareValues.forEach(inSquare => {
            if(inSquare.id == inId){
                inSquare.enabled = value
            }
        });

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

    // press start
    function handleButton(){
        // start the game
        setSquareValues(randomSquares());
    }

    function randomSquares(): SquareType[]{
    let squares: SquareType[] = []

    let x = 0;
    while (x < 16){
        // randomize goodness (whether we want to click the square)
        let tempGood = false;
        const rando = Math.floor(Math.random() * 10);
        if (rando <= 3) {tempGood = true;}

        let tempSquare: SquareType = {good: tempGood, revealed: false, enabled: false, id: idCounter.current++}
        squares.push(tempSquare);
        x++;
    }
    
    return squares;
}

    return(
        <div className="flex flex-col flex-1 items-center w-full min-h-0 h-full overflow-hidden">
            <p className="text-xl m-2">{message}</p>

            <div className="flex items-center justify-center">
                <div className="flex flex-col items-center">
                    <p>Level: {level.current}</p>
                    <p>(Best: {best.current})</p>
                </div>

                <button className="w-20 h-10 border ml-20 bg-gray-100 hover:cursor-pointer hover:bg-gray-200 active:bg-gray-300"
                onClick={() => handleButton()}>{button}</button>
            </div>
            
            <div className="w-9/10 h-auto md:h-9/10 md:w-auto aspect-square">
                <div className="grid grid-cols-4 gap-3 w-full h-full">
                    {squares}
                </div>
            </div>


        </div>
    );
}

function disableButtons(squareValues: SquareType[], setSquareValues: Function){
    let newSquareValues = [...squareValues]

    newSquareValues.forEach((newSquareValue) => {
        newSquareValue.enabled = false;
    });

    setSquareValues(newSquareValues);
}