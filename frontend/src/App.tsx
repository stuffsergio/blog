import Home from "./pages/Home";
import Buscador from "./pages/Buscador";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "motion/react";
import { PageTransition } from "./components/PageTransition";
import Detalles from "./pages/Detalles";

function App() {
  // Lógica de detección de teclas
  // En un futuro...

  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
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
        <Route
          path={"/detalles/:id"}
          element={
            <PageTransition>
              <Detalles />
            </PageTransition>
          }
        />
      </Routes>
    </AnimatePresence>
  );
}

export default App;
