import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./Header";
import { HeroSection } from "./Header";
import AboutUs from "./AboutUs";
import SearchBar from "./SearchBar";

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<HeroSection />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/search" element={<SearchBar />} />
      </Routes>
    </Router>
  );
}

export default App;
