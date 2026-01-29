import Header from './components/Header';
import Hero from './components/Hero';
import EmailSignup from './components/EmailSignup';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <Header />
      <main>
        <Hero />
        <EmailSignup />
      </main>
      <Footer />
    </div>
  );
}

export default App;