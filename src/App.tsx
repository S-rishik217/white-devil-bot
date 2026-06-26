import MatrixBackground from './components/MatrixBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Chat from './components/Chat';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-cyber-black text-gray-100 relative overflow-x-hidden">
      <MatrixBackground />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <Features />
        <Chat />
      </main>
      <Footer />
    </div>
  );
}

export default App;
