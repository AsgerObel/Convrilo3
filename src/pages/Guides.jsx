import React, { useEffect } from 'react';
import './Guides.css';

function Guides() {
  useEffect(() => {
    const faq = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      'mainEntity': [
        {
          '@type': 'Question',
          'name': 'How do I convert images to WebP?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'Choose Images in the dock, upload your files, then set Format to WEBP in the left panel and click Convert All.'
          }
        },
        {
          '@type': 'Question',
          'name': 'Can I merge PDF files?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'Switch to PDFs in the dock and enable Merge PDFs in the left panel. Upload the files in the order you want and process.'
          }
        },
        {
          '@type': 'Question',
          'name': 'What is the max upload size?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'Free users can upload up to 100MB per file. See Pricing for higher limits.'
          }
        }
      ]
    };
    const el = document.createElement('script');
    el.type = 'application/ld+json';
    el.text = JSON.stringify(faq);
    document.head.appendChild(el);
    return () => { document.head.removeChild(el); };
  }, []);

  return (
    <main className="guides-page">
      <section className="guides-hero">
        <h1>File Conversion Guides</h1>
        <h2>Best practices for images, PDFs, video, audio and QR</h2>
        <p className="hero-sub">Practical, SEO-friendly tutorials that map directly to Convrilo tools.</p>
      </section>

      <section className="guides-layout">
        <aside className="guides-toc">
          <h3>Contents</h3>
          <nav>
            <a href="#images">Images</a>
            <a href="#pdfs">PDFs</a>
            <a href="#video">Video</a>
            <a href="#audio">Audio</a>
            <a href="#links">Links & QR</a>
            <a href="#faq">FAQs</a>
          </nav>
        </aside>

        <article className="guides-content">
          <section id="images" className="guide-card">
            <h2>Images: convert, compress, resize</h2>
            <p>
              Convrilo supports PNG, JPG, WEBP, HEIC and more. For web delivery, WEBP usually provides
              the smallest size at similar quality. Use the left panel in the app to set Format = WEBP
              and tune Compression between 70–85 for a strong balance of size and fidelity.
            </p>
            <h3>Recommended settings</h3>
            <ul>
              <li>PNG/JPG → WEBP with Compression 75–85 for marketing sites</li>
              <li>HEIC → JPG for broad compatibility</li>
              <li>Resize large photos to the exact render size to avoid wasting bytes</li>
            </ul>
            <p className="tip">Tip: Use the Templates page (coming soon) for one‑click presets.</p>
          </section>

          <section id="pdfs" className="guide-card">
            <h2>PDFs: merge, split, compress and extract</h2>
            <p>
              Combine multiple PDFs into one document by enabling Merge PDFs in the left panel. To reduce size,
              choose Compression = Medium or High. You can also extract specific pages or rotate page ranges.
            </p>
            <h3>Common workflows</h3>
            <ul>
              <li>Merge PDFs in order, then compress for email</li>
              <li>Convert scans to JPG/PNG for use on the web</li>
              <li>Extract a page range (e.g. 2–5) to share chapters</li>
            </ul>
          </section>

          <section id="video" className="guide-card">
            <h2>Video: resize, bitrate and GIFs</h2>
            <p>
              Choose Resolution (e.g. 1080p) and set Bitrate 6–10 Mbps for general web use. For short loops,
              enable MP4 → GIF and keep the duration under 8s for small file sizes.
            </p>
          </section>

          <section id="audio" className="guide-card">
            <h2>Audio: trim, normalize and convert</h2>
            <p>
              Trim intros/outros with start/end times, normalize loudness for consistent playback, and convert
              to MP3 192–320 kbps depending on your quality target.
            </p>
          </section>

          <section id="links" className="guide-card">
            <h2>Links & QR: branded codes and short URLs</h2>
            <p>
              Generate QR codes with brand colors, optional logo, and error correction. Use short links with
              expiry dates for campaigns and analytics.
            </p>
          </section>

          <section id="faq" className="guide-card">
            <h2>FAQs</h2>
            <h3>How do I stay within size limits?</h3>
            <p>Compress assets and resize to target dimensions. For video, reduce bitrate and resolution.</p>
            <h3>Which format should I use for images?</h3>
            <p>Use WEBP for web, PNG for transparency, JPG for photos when WEBP isn’t supported.</p>
          </section>
        </article>
      </section>
    </main>
  );
}

export default Guides;


