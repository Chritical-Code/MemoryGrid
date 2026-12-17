import { useEffect, useState } from "react";

type SquareProps = {
    lit: boolean,
}

export default function Square({lit}: SquareProps){
    // define colors
    const green = "bg-green-500 hover:bg-green-500";
    const red = "bg-red-500 hover:bg-red-500";
    const nocolor = "";

    const [color, setColor] = useState((lit ? green : ""));

    // timer for color preview
    useEffect(() => {
        const timer = setTimeout(() => {
            setColor("");
            // enable clicking
        }, 2000);

        return () => {clearTimeout(timer)}
    }, []);

    function handleClick (){
        setColor(lit ? green : red);
        // end game if red
    }

    return(
        <button className={"w-30 h-30 m-5 border hover:cursor-pointer hover:bg-gray-200 " + color} onClick={() => handleClick()}>
        </button>
    );
}