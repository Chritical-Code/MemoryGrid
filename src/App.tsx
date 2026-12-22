import Footer from "./components/Footer";
import Game from "./components/Game";
import Header from "./components/Header";

export default function App(){
    return(
        <div className="flex flex-col w-dvw h-dvh overflow-hidden">
            <Header></Header>
            <Game></Game>
            <Footer></Footer>
        </div>
    );
}