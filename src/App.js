import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AILedgerUploadPage from "./pages/AILedgerUploadPage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<AILedgerUploadPage />} />
      </Routes>
    </Router>
  );
}

export default App;
