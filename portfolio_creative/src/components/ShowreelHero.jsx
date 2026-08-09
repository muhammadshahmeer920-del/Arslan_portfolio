import React, { useEffect, useState } from 'react';

export default function ShowreelHero() {
  const [showreel, setShowreel] = useState(null);

  useEffect(() => {
    const modules = import.meta.glob(
      '/public/assets/showreel/*.{mp4,webm,mov,mkv,MP4,WEBM,MOV,MKV}',
      { eager: true, query: '?url', import: 'default' }
    );
    const urls = Object.values(modules);
    if (urls.length) setShowreel(urls[0]);
  }, []);

  return (
    <section className="showreel-hero" id="showreel">
      <div className="showreel-bg">
        {showreel ? (
          <video autoPlay muted loop playsInline poster="/assets/thumbnails/project_01_reel.png">
            <source src={showreel} type="video/mp4" />
          </video>
        ) : (
          <img src="/assets/thumbnails/project_01_reel.png" alt="Showreel poster" />
        )}
      </div>
      <div className="showreel-overlay">
        <h2>Showreel 2026</h2>
        <p>
          Commercial edits, motion graphics, short-form content, and color-graded storytelling
          for brands and creators.
        </p>
        <a className="btn-primary" href="#projects">View Projects</a>
      </div>
    </section>
  );
}
