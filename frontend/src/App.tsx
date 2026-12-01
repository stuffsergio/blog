import Home from "./pages/Home";
import Buscador from "./pages/Buscador";
import { Routes, Route } from "react-router-dom";

function App() {
  // Lógica de detección de teclas
  // En un futuro...

  return (
    <Routes>
      <Route>
        <Route index element={<Home />} />
        <Route path={"/buscar"} element={<Buscador />} />
      </Route>
    </Routes>
  );
}

export default App;
