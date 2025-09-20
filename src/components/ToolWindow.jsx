import React from 'react';
import SettingsSidebar from './SettingsSidebar';

function ToolWindow({ activeCategory = 'images', children, sidebarSettings, onUpdateSettings, footer }) {
  const titles = {
    images: 'Image Tools',
    pdf: 'PDF Tools',
    video: 'Video Tools',
    audio: 'Audio Tools',
    links: 'Links / QR Tools'
  };

  return (
    <section className="mt-10 w-full px-4">
      <div className="mx-auto" style={{ width: 'min(80vw, 1620px)' }}>
        {/* Header removed per request to keep the area minimal */}
        <div className="grid items-stretch gap-8 lg:gap-12 min-h-[336px]" style={{ gridTemplateColumns: '3fr 7fr', gridTemplateRows: '1fr', columnGap: '2.75rem' }}>
          <div className="h-full w-full overflow-hidden rounded-[16px] border-2 border-white/20 bg-white/8 p-6 backdrop-blur-xl shadow-[0_25px_80px_-20px_rgba(0,0,0,0.55)]">
            <div className="h-full overflow-y-auto px-4 pt-[10%] pb-2">
              <SettingsSidebar category={activeCategory} settings={sidebarSettings} onChange={onUpdateSettings} />
            </div>
          </div>
          <div className="h-full w-full overflow-hidden rounded-[16px] border-2 border-white/20 bg-white/8 p-6 backdrop-blur-xl flex flex-col shadow-[0_25px_80px_-20px_rgba(0,0,0,0.55)]">
            <div className="flex-1">
              {children}
            </div>
            {footer ? (
              <div className="mt-6 flex justify-center">
                {footer}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ToolWindow;


