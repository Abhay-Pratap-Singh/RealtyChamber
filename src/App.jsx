import { Route, Routes, Navigate } from "react-router-dom";
import "./App.css";
import './index.css';

import HomePage from "./pages/HomePage";



function App() {
  return (
    <>
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          {/* Redirect unknown routes to home */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
    </>
  );
}

export default App;