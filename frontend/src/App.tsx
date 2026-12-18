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
          path={"/crear"}
          element={
            <PageTransition>
              <Home />
            </PageTransition>
          }
        />
        <Route
          index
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
