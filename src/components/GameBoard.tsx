import { useEffect, useRef, useState } from "react";
import Square from "./Square";
import type { SquareType } from "../types/types";

type GameBoardProps = {
    level: number,
    setLevel: Function,
}

export default function GameBoard({level, setLevel}: GameBoardProps){
    const [squareValues, setSquareValues] = useState<SquareType[]>([]);
    const idCounter = useRef(0);

    useEffect(() => {
        startGame();
    }, []);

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

            // show win text
            console.log("ROUND WON");
            setLevel(level + 1);

            //delay here to provide feedback
            // set next baord
            setSquareValues(randomSquares(level + 1));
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

    function startGame(){
        setSquareValues(randomSquares(1));
        setLevel(1);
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
                </div>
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