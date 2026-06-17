import { BrowserRouter, Routes, Route } from "react-router-dom";

import ProtectedRoute from "./components/ProtectedRoute";
import UploadResource from "./pages/UploadResource";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Events from "./pages/Events";
import Resources from "./pages/Resources";
import CreateEvent from "./pages/CreateEvent";
import TrustCenter from "./pages/TrustCenter";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/events"
          element={<Events />}
        />

        <Route
          path="/create-event"
          element={
            <ProtectedRoute>
              <CreateEvent />
            </ProtectedRoute>
          }
        />

        <Route
          path="/resources"
          element={<Resources />}
        />

        <Route
  path="/upload-resource"
  element={
    <ProtectedRoute>
      <UploadResource />
    </ProtectedRoute>
  }
/>
        <Route
          path="/trust-center"
          element={<TrustCenter />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;
