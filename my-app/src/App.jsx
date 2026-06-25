import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import { MovieProvider } from "./context/MovieContext";

function App() {
  return (
    <BrowserRouter>
      <MovieProvider>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </MovieProvider>
    </BrowserRouter>
  );
}

export default App;