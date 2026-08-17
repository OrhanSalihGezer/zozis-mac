import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/layouts/Navbar";
import Footer from "./components/layouts/Footer";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import NotesPath from "./pages/NotesPath";

const MainLayout = ({ children }) => (
  <div className="min-h-screen flex flex-col justify-between bg-emerald-50/20">
    <Navbar />
    <main className="flex-grow w-full">{children}</main>
    <Footer />
  </div>
);

function App() {
  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            <MainLayout>
              <Home />
            </MainLayout>
          }
        />
        <Route
          path="/home"
          element={
            <MainLayout>
              <Home />
            </MainLayout>
          }
        />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/NotesPath"
          element={
            <MainLayout>
              <NotesPath />
            </MainLayout>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
