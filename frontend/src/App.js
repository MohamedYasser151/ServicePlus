import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Home from "./pages/Home";
import Services from "./pages/Services";
import Workers from "./pages/Workers";


function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/services"
          element={<Services />}
        />

        <Route
          path="/workers/:job"
          element={<Workers />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;