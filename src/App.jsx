import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import Solutions from './components/Solutions';
import Footer from './components/Footer';
import Catalogo from './pages/Catalogo';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={
            <>
              <Hero />
              <Solutions />
              <Link to="/catalogo">Ver catálogo</Link>
            </>
          } />
          <Route path="/catalogo" element={
            <>
              <Catalogo />
              <Link to="/">Volver al inicio</Link>
            </>
          } />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}

export default App;