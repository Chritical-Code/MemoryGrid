import { useRef, useState } from "react";
import Square from "./Square";
import type { SquareType } from "../types/types";

export default function Game(){
    const [squareValues, setSquareValues] = useState<SquareType[]>([]);
    const [message, setMessage] = useState("Press Start");
    const [startButtonText, setStartButtonText] = useState("Start");
    const [level, setLevel] = useState(1);
    const [best, setBest] = useState(0);
    const idCounter = useRef(0);
    const [nextEnabled, setNextEnabled] = useState(false);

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
            disableButtons();
            
            setNextEnabled(true);

            // show win text
            console.log("ROUND WON");
        }
    }

    function loseGame(){
        disableButtons();
        
        // show restart button and lose text
        console.log("game lose :(");
    }

    function disableButtons(){
        let newSquareValues = [...squareValues]

        newSquareValues.forEach((newSquareValue) => {
            newSquareValue.enabled = false;
        });

        setSquareValues(newSquareValues);
    }

    function startButtonClicked(){
        setSquareValues(randomSquares(1));
        setStartButtonText("Restart");
        setLevel(1);
        //edit text
    }

    function nextButtonClicked(){
        setNextEnabled(false);

        setLevel(level + 1);
        if (level > best){
            setBest(level);
            // save data
        }

        setSquareValues(randomSquares(level + 1));
    }

    function randomSquares(inLevel: number): SquareType[]{
        let genSquares: SquareType[] = [];
        const numSquares = 16;
        
        // init array as false
        let x = 0;
        while (x < numSquares){
            let tempSquare: SquareType = {good: false, revealed: false, enabled: false, id: idCounter.current++}
            genSquares.push(tempSquare);
            x++;
        }

        // randomly pick good squares (not optimized for enormous amounts)
        let numGood = Math.min(inLevel + 1, 9);
        let goodCount = 0;
        while (goodCount < numGood){
            const rando = Math.floor(Math.random() * numSquares);
            if(!genSquares[rando].good){
                genSquares[rando].good = true;
                goodCount++;
            }
        }

        return genSquares;
    }

    return(
        <div className="flex flex-col flex-1 items-center w-full min-h-0 h-full overflow-hidden">
            <div className="flex items-center justify-center mb-2 mt-2">
                <div className="flex flex-col items-center">
                    <p>Level: {level}</p>
                    <p>(Best: {best})</p>
                </div>

                <button className="btn ml-8" onClick={() => startButtonClicked()}>{startButtonText}</button>
                <button className="btn ml-8" onClick={() => nextButtonClicked()} disabled={!nextEnabled}>Next</button>
            </div>
            
            <div className="flex w-full h-full items-center justify-center">
                <div className="w-9/10 h-auto md:h-9/10 md:w-auto aspect-square">
                    <div className="grid grid-cols-4 gap-3 w-full h-full">
                        {squares}
                    </div>
                </div>
            </div>
        </div>
    );
}