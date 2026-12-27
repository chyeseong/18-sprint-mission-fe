import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import "../css/reset.css";
import "../css/main.css";
import MarketPage from "./pages/MarketPage";

function App() {
  return (
    <>
      <Navbar />
      <MarketPage />
      <Footer />
    </>
  );
}

export default App;
