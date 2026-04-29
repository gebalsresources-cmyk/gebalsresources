import { useState, useEffect } from 'react';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Products from './components/Products';
import Featured from './components/Featured';
import About from './components/About';
import Footer from './components/Footer';
import Cart from './components/Cart';
import Loading from './components/Loading';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time for assets
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000); // 2 second loading screen

    // Also listen for window load event
    const handleLoad = () => {
      setTimeout(() => setIsLoading(false), 500);
    };

    if (document.readyState === 'complete') {
      handleLoad();
    } else {
      window.addEventListener('load', handleLoad);
    }

    return () => {
      clearTimeout(timer);
      window.removeEventListener('load', handleLoad);
    };
  }, []);

  return (
    <CartProvider>
      <Loading isLoading={isLoading} />
      <div className="min-h-screen bg-white">
        <Navbar />
        <main>
          <Hero />
          <Products />
          <Featured />
          <About />
        </main>
        <Footer />
        <Cart />
      </div>
    </CartProvider>
  );
}

export default App;