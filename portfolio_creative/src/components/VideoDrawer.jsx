import React, { useEffect, useState } from 'react';

const base = import.meta.env.BASE_URL;
const getAssetUrl = (src) => {
  if (!src) return src;
  if (src.startsWith('http')) return src;
  return src.startsWith('/') ? base + src.slice(1) : base + src;
};

const DEFAULT_PROJECTS = [
  { id: 1, title: 'Brand Launch — 4K Commercial', category: '4K', type: 'video' },
  { id: 2, title: 'Product Reel — Social Media', category: 'Shorts/Reels', type: 'video' },
  { id: 3, title: 'Event Highlights — Campus Crew', category: '4K', type: 'video' },
  { id: 4, title: 'Motion Graphics Opener', category: 'Motion Graphics', type: 'video' },
];

export default function VideoDrawer() {
  const [projects, setProjects] = useState([]);
  const [activeId, setActiveId] = useState(null);

  useEffect(() => {
    const modules = import.meta.glob(
      '/public/assets/projects/*.{mp4,webm,mov,mkv,MP4,WEBM,MOV,MKV}',
      { eager: true, query: '?url', import: 'default' }
    );
    const urls = Object.values(modules).map(getAssetUrl);

    if (urls.length === 0) {
      setProjects(DEFAULT_PROJECTS);
      return;
    }

    setProjects(
      urls.map((url, i) => {
        const name = url.split('/').pop().split('.')[0].replace(/[-_]/g, ' ');
        return {
          id: i + 1,
          title: name,
          category: 'Project',
          type: 'video',
          src: url,
          poster: `${getAssetUrl('assets/thumbnails/project_01_reel.png')}`,
        };
      })
    );
  }, []);

  return (
    <section className="video-drawer" id="projects">
      <h2 className="section-title">Video Project Drawers</h2>
      <div className="drawer-list">
        {projects.map((p) => (
          <div
            key={p.id}
            className="drawer-item"
            onMouseEnter={() => setActiveId(p.id)}
            onMouseLeave={() => setActiveId(null)}
          >
            <div className="drawer-summary">
              <div>
                <div className="drawer-title">{p.title}</div>
                <div className="drawer-meta">{p.category}</div>
              </div>
              <span className="drawer-meta">{activeId === p.id ? '▲' : '▼'}</span>
            </div>
            {activeId === p.id && p.src && (
              <div className="drawer-preview">
                <video controls autoPlay muted loop playsInline src={p.src} />
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
