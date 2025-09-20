import React from 'react';
import { motion } from 'framer-motion';
import { Image as ImageIcon, FileText, Video, Music, QrCode } from 'lucide-react';
import pictureIcon from '/src/assets/picture.svg';
import videoIcon from '/src/assets/video1.png';
import pdfIcon from '/src/assets/pdf.png';
import audioIcon from '/src/assets/audio1.png';
import qrIcon from '/src/assets/qr1.png';

const CATEGORIES = [
  { id: 'images', label: 'Picture', iconSrc: pictureIcon },
  { id: 'pdf', label: 'PDF', iconSrc: pdfIcon },
  { id: 'video', label: 'Video', iconSrc: videoIcon },
  { id: 'audio', label: 'Audio', iconSrc: audioIcon },
  { id: 'links', label: 'QR', iconSrc: qrIcon }
];

function Dock({ active, onChange, className = '' }) {
  return (
    <div className={[ 'mt-8 flex w-full justify-center', className ].join(' ')}>
      <div className="relative flex items-center gap-28 overflow-visible rounded-[30px] border border-white/25 bg-white/90 px-8 py-5 text-gray-900 backdrop-blur-xl shadow-[0_25px_80px_-20px_rgba(0,0,0,0.45)] dark:bg-white/10 dark:text-white" style={{ transform: 'scale(1.2)', transformOrigin: 'bottom center', gap: '0.74rem' }}>
        <div className="pointer-events-none absolute inset-x-3 top-0 h-px rounded-full bg-gradient-to-r from-white/60 via-white/30 to-white/60 opacity-70" />
        {CATEGORIES.map((cat, idx) => {
          const selected = active === cat.id;
          const Icon = cat.Icon;
          return (
            <React.Fragment key={cat.id}>
              <motion.button
                whileHover={{ scale: 1.15, y: -6 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onChange?.(cat.id)}
                aria-pressed={selected}
                title={cat.id === 'images' || cat.id === 'pdf' || cat.id === 'video' || cat.id === 'audio' || cat.id === 'links' ? undefined : cat.label}
                className={[
                  'grid h-28 w-32 place-items-center rounded-3xl transition-colors outline-none ring-0 border-0 shadow-none relative group',
                  cat.id === 'images' || cat.id === 'pdf' || cat.id === 'video' || cat.id === 'audio' || cat.id === 'links'
                    ? 'bg-transparent hover:bg-transparent focus:outline-none focus:ring-0 focus:shadow-none'
                    : (selected
                        ? 'bg-gray-900 text-white dark:bg-white dark:text-gray-900'
                        : 'hover:bg-black/5 dark:hover:bg-white/10')
                ].join(' ')}
                type="button"
              >
                {cat.id === 'images' && (
                  <div
                    className="pointer-events-none absolute left-1/2 bottom-full mb-2 -translate-x-1/2 text-xs font-medium opacity-0 transition-opacity group-hover:opacity-100 group-focus:opacity-100 z-50"
                    style={{ color: '#ffffff' }}
                  >
                    Picture
                  </div>
                )}
                {cat.id === 'pdf' && (
                  <div
                    className="pointer-events-none absolute left-1/2 bottom-full mb-2 -translate-x-1/2 text-xs font-medium opacity-0 transition-opacity group-hover:opacity-100 group-focus:opacity-100 z-50"
                    style={{ color: '#ffffff' }}
                  >
                    PDF
                  </div>
                )}
                {cat.id === 'video' && (
                  <div
                    className="pointer-events-none absolute left-1/2 bottom-full mb-2 -translate-x-1/2 text-xs font-medium opacity-0 transition-opacity group-hover:opacity-100 group-focus:opacity-100 z-50"
                    style={{ color: '#ffffff' }}
                  >
                    Video
                  </div>
                )}
                {cat.id === 'audio' && (
                  <div
                    className="pointer-events-none absolute left-1/2 bottom-full mb-2 -translate-x-1/2 text-xs font-medium opacity-0 transition-opacity group-hover:opacity-100 group-focus:opacity-100 z-50"
                    style={{ color: '#ffffff' }}
                  >
                    Audio
                  </div>
                )}
                {cat.id === 'links' && (
                  <div
                    className="pointer-events-none absolute left-1/2 bottom-full mb-2 -translate-x-1/2 text-xs font-medium opacity-0 transition-opacity group-hover:opacity-100 group-focus:opacity-100 z-50"
                    style={{ color: '#ffffff' }}
                  >
                    QR
                  </div>
                )}
                {cat.iconSrc ? (
                  (cat.id === 'images' || cat.id === 'pdf' || cat.id === 'video' || cat.id === 'audio' || cat.id === 'links') ? (
                    <div className="pointer-events-none inline-flex h-16 w-16 items-center justify-center rounded-full border-0 shadow-none" style={{ backgroundColor: '#E9ECF1' }}>
                      <img
                        src={cat.iconSrc}
                        alt={cat.label}
                        className="pointer-events-none object-contain"
                        style={{ width: 32, height: 32 }}
                      />
                    </div>
                  ) : (
                    <img src={cat.iconSrc} alt="" className="h-[85px] w-[85px] object-contain pointer-events-none" />
                  )
                ) : (
                  <Icon className="h-[74px] w-[74px]" />
                )}
              </motion.button>
              {/* separators removed to ensure equal spacing */}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}

export default Dock;


