import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Importación de componentes
import RegistroInventario from "./components/RegistroInventario.jsx";

function App() {
  return (
    <Router>
      <Routes>
       

        {/* Inventario */}
        <Route path="/registroinventario" element={<RegistroInventario />} /> 
      </Routes>
    </Router>
  );
}

export default App;