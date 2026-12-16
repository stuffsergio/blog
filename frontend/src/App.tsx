import Home from "./pages/Home";
import Buscador from "./pages/Buscador";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "motion/react";
import { PageTransition } from "./components/PageTransition.";

function App() {
  // Lógica de detección de teclas
  // En un futuro...

  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route>
          <Route
            index
            element={
              <PageTransition>
                <Home />
              </PageTransition>
            }
          />
          <Route
            path={"/buscar"}
            element={
              <PageTransition>
                <Buscador />
              </PageTransition>
            }
          />
        </Route>
      </Routes>
    </AnimatePresence>
  );
}

export default App;
