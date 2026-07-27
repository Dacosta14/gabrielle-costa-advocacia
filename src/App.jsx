import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Hero from "./components/Inicio";
import SobreMim from "./components/SobreMim";
import Especialidades from "./components/Especialidades";
import Artigos from "./components/Artigos";
import ArtigoDetalhe from "./components/ArtigoDetalhe";

function Home() {
  return (
    <>
      <Hero />
      <SobreMim />
      <Especialidades />
      <Artigos />
    </>
  );
}

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/artigos/:slug" element={<ArtigoDetalhe />} />
      </Routes>
    </>
  );
}

export default App;
