import InfoBox from "./InfoBox";

type InfoPanelProps = {
    level: number,
    best: number,
}

export default function InfoPanel({level, best}: InfoPanelProps){
    return(
        <div className="flex flex-col items-center w-full">
            {/* Current level,  */}
            <div className="flex flex-row m-1">
                <InfoBox label="Level" text={level.toString()}></InfoBox>
                <InfoBox label="Best" text={best.toString()}></InfoBox>
                <InfoBox label="Timer" text="0"></InfoBox>
            </div>

            {/* Qick instruction segment */}
            <p className="m-1">Memorize the green squares!</p>

            {/* Show timer bar */}
            <div className="w-100 h-2 border m-1"></div>
        </div>
    );
}