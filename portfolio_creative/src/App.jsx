import ShowreelHero from './components/ShowreelHero.jsx';
import VideoDrawer from './components/VideoDrawer.jsx';
import MediaGallery from './components/MediaGallery.jsx';
import ContactCreative from './components/ContactCreative.jsx';

function App() {
  return (
    <div className="app">
      <header className="site-header">
        <span className="eyebrow">Video Editing & Creative Media</span>
        <h1>Muhammad Arslan</h1>
        <p className="tagline">Editor · Motion Graphics · Showreels · Short-form</p>
        <div className="handles">
          <a href="https://linkedin.com/in/muhammad-arslan" target="_blank" rel="noreferrer">LinkedIn</a>
          <span>·</span>
          <span>@asmenutech</span>
          <span>·</span>
          <span>@thecampuscrew3</span>
        </div>
      </header>

      <ShowreelHero />
      <VideoDrawer />
      <MediaGallery />
      <ContactCreative />

      <footer className="site-footer">
        <p>© {new Date().getFullYear()} Muhammad Arslan · Rawalpindi, Punjab, Pakistan</p>
        <a href="mailto:muhammadarslanpro08@gmail.com">muhammadarslanpro08@gmail.com</a>
      </footer>
    </div>
  );
}

export default App;
