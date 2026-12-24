import Footer from "./components/Footer";
import GameControl from "./components/GameControl";
import Header from "./components/Header";

export default function App(){
    return(
        <div className="flex flex-col w-dvw h-dvh overflow-hidden">
            <Header></Header>
            <GameControl></GameControl>
            <Footer></Footer>
        </div>
    );
}