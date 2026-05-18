
import { useEffect } from "react";
import Contact from "./Contact";
import Home from "./Home";
import Intro from "./Intro";
import Lenis from "lenis";

function App() {

  useEffect(()=>{
    const lenis = new Lenis();

    function raf(time){
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)
  },[])

  return (
   <div>
   <Intro/>
   <Contact/>
   <Home />
   <div className="h-screen"></div>
   </div>
  );
}

export default App;
