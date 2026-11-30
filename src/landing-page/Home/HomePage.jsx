import Pricing from "./Pricing";
import Hero from "./hero";
import Trust from "./Trust";
import Award from "./Award";
import Education from "./Education";
import OpenAccount from "../OpenAccount";
import Navber from "../Navber";
import Footer from "../Footer";

function HomePage() {
    return ( 
        <>
            <Hero />
            <Award/>
            <Trust/>
            <Pricing/>
            <Education/>
            <OpenAccount/>
        </>
    );
}

export default HomePage;