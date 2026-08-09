import React, { useEffect, useState } from 'react';

const formatTitle = (name) =>
  name
    .replace(/[-_]/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());

const base = import.meta.env.BASE_URL;
const getAssetUrl = (src) => {
  if (!src) return src;
  if (src.startsWith('http')) return src;
  return src.startsWith('/') ? base + src.slice(1) : base + src;
};

export default function ImageGallery() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    const loadManifest = async () => {
      try {
        // The predev/prebuild script produces /engineering-images.json from
        // /public/assets/engineering-pics/, so the gallery works without a
        // server-side directory listing.
        const res = await fetch('engineering-images.json');
        if (!res.ok) throw new Error('manifest missing');
        const entries = await res.json();
        if (!cancelled) setImages(entries);
      } catch {
        // Fallback: Vite exposes static assets via import.meta.glob at build time.
        const modules = import.meta.glob(
          '/public/assets/engineering-pics/*.{png,jpg,jpeg,webp,gif,PNG,JPG,JPEG,WEBP,GIF}',
          { eager: true, query: '?url', import: 'default' }
        );
        const urls = Object.values(modules).map(getAssetUrl);
        if (!cancelled) {
          setImages(
            urls.map((src, i) => {
              const name = src.split('/').pop().split('.')[0];
              return { id: i, src, title: formatTitle(name) };
            })
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    loadManifest();
    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) {
    return (
      <section className="gallery">
        <h2 className="section-title">Engineering Gallery</h2>
        <p className="gallery-empty">Loading images…</p>
      </section>
    );
  }

  if (images.length === 0) {
    return (
      <section className="gallery">
        <h2 className="section-title">Engineering Gallery</h2>
        <p className="gallery-empty">
          Add images to <code>/public/assets/engineering-pics/</code>, then restart the dev server
          or run <code>npm run generate-images</code>.
        </p>
      </section>
    );
  }

  return (
    <section className="gallery" id="gallery">
      <h2 className="section-title">Engineering Gallery</h2>
      <div className="gallery-grid">
        {images.map((img) => (
          <figure key={img.id} className="gallery-card">
            <img src={img.src} alt={img.title} loading="lazy" />
            <figcaption>{img.title}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
