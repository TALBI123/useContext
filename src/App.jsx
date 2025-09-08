import { createContext, useState } from "react";
import "./App.css";
import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./AppRoutes";
import Header from "./components/Header";
import Unauth from "./components/Unauth";
export const myContext = createContext();
function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <myContext.Provider value={{ count, setCount }}>
        <BrowserRouter>
          <Header cartCount={count} />
          <AppRoutes setCount={setCount} />
        </BrowserRouter>
      <section>
        <Unauth/>
      </section>
      </myContext.Provider>
    </>
  );
}

export default App;
