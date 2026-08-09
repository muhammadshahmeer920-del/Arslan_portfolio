import React, { useEffect, useState } from 'react';

const base = import.meta.env.BASE_URL;
const getAssetUrl = (src) => {
  if (!src) return src;
  if (src.startsWith('http')) return src;
  return src.startsWith('/') ? base + src.slice(1) : base + src;
};

const CATEGORIES = ['All', '4K', 'Shorts/Reels', 'Motion Graphics'];

const formatTitle = (name) =>
  name
    .replace(/[-_]/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());

export default function MediaGallery() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [media, setMedia] = useState([]);

  useEffect(() => {
    const projectModules = import.meta.glob(
      '/public/assets/projects/*.{mp4,webm,mov,mkv,MP4,WEBM,MOV,MKV}',
      { eager: true, query: '?url', import: 'default' }
    );
    const thumbModules = import.meta.glob(
      '/public/assets/thumbnails/*.{png,jpg,jpeg,webp,PNG,JPG,JPEG,WEBP}',
      { eager: true, query: '?url', import: 'default' }
    );

    const projectUrls = Object.values(projectModules).map(getAssetUrl);
    const thumbUrls = Object.values(thumbModules).map(getAssetUrl);

    // Pair a project video with its thumbnail where possible; otherwise show thumbnails only.
    const allMedia = thumbUrls.length
      ? thumbUrls.map((src, i) => {
          const file = src.split('/').pop();
          const name = file.split('.')[0];
          const category = name.toLowerCase().includes('reel')
            ? 'Shorts/Reels'
            : name.toLowerCase().includes('motion')
            ? 'Motion Graphics'
            : '4K';
          return {
            id: i,
            title: formatTitle(name),
            category,
            poster: src,
            src: projectUrls[i] || null,
          };
        })
      : projectUrls.map((src, i) => {
          const file = src.split('/').pop();
          const name = file.split('.')[0];
          return {
            id: i,
            title: formatTitle(name),
            category: 'Project',
            src,
          };
        });

    setMedia(allMedia);
  }, []);

  const filtered =
    activeFilter === 'All' ? media : media.filter((m) => m.category === activeFilter);

  return (
    <section className="media-gallery" id="media">
      <h2 className="section-title">Media Gallery</h2>
      <div className="media-filters">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            className={activeFilter === c ? 'active' : ''}
            onClick={() => setActiveFilter(c)}
          >
            {c}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="drawer-meta">
          Add project videos to <code>/public/assets/projects/</code> and thumbnails to{' '}
          <code>/public/assets/thumbnails/</code>.
        </p>
      ) : (
        <div className="media-grid">
          {filtered.map((m) => (
            <figure key={m.id} className="media-card">
              {m.src ? (
                <video poster={m.poster} controls preload="metadata">
                  <source src={m.src} />
                </video>
              ) : (
                <img src={m.poster} alt={m.title} loading="lazy" />
              )}
              <figcaption>
                <div className="badge">{m.category}</div>
                <div>{m.title}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      )}
    </section>
  );
}
