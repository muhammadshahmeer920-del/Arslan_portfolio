import HeroCanvas from './components/HeroCanvas.jsx';
import ImageGallery from './components/ImageGallery.jsx';
import ContactSection from './components/ContactSection.jsx';

function App() {
  return (
    <div className="app">
      <header className="site-header">
        <span className="eyebrow">Mechanical Engineering & CAD Showcase</span>
        <h1>Muhammad Arslan</h1>
        <p className="tagline">Mechanical Engineer · CAD/CAM · Product Design · FEA</p>
        <div className="handles">
          <a href="https://linkedin.com/in/muhammad-arslan" target="_blank" rel="noreferrer">LinkedIn</a>
          <span>·</span>
          <span>@asmenutech</span>
          <span>·</span>
          <span>@thecampuscrew3</span>
        </div>
      </header>

      <HeroCanvas />
      <ImageGallery />
      <ContactSection />

      <footer className="site-footer">
        <p>© {new Date().getFullYear()} Muhammad Arslan · Rawalpindi, Punjab, Pakistan</p>
        <a href="mailto:muhammadarslanpro08@gmail.com">muhammadarslanpro08@gmail.com</a>
      </footer>
    </div>
  );
}

export default App;
