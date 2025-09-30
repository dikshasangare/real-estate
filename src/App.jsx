// import "./App.css";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import PropertyList from "./pages/PropertyList";
import PropertyDetails from "./pages/PropertyDetail";

function App() {
  return (
    <>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/properties" element={<PropertyList />} />
            <Route path="/property/:id" element={<PropertyDetails />} />
          </Routes>
        </Layout>
      </Router>
    </>
  );
}

export default App;
