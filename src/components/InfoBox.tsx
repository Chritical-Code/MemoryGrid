type InfoBoxProps = {
    label: string,
    text: string,
}

export default function InfoBox({label, text}: InfoBoxProps){
    return(
        <div className="flex flex-col items-center justify-center w-20 h-15 border m-1">
            <p>{label}</p>
            <p>{text}</p>
        </div>
    );
}