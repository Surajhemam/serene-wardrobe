import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import './App.css';

function App() {
  return (
    <div id="top" className="serene-app">
      <Header />
      <main className="serene-main">
        <HeroSection />
      </main>
    </div>
  );
}

export default App;
