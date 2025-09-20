import React from 'react';

function Section({ title, children }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/8 p-5 backdrop-blur-xl">
      <div className="mb-3 flex items-center justify-between">
        <h4 className="text-sm font-medium tracking-wide text-white/90">{title}</h4>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {children}
      </div>
    </div>
  );
}

function Row({ label, children }) {
  return (
    <label className="flex items-center justify-between gap-3 rounded-lg border border-white/10 bg-white/10 px-3 py-2 text-sm text-white/90">
      <span>{label}</span>
      <div className="flex items-center gap-2">{children}</div>
    </label>
  );
}

function Select({ value, onChange, options }) {
  return (
    <select className="rounded-md border border-white/15 bg-white/15 px-2 py-1 text-xs text-white/95" value={value} onChange={onChange}>
      {options.map((o) => (
        <option key={o.value} value={o.value}>{o.label}</option>
      ))}
    </select>
  );
}

function Slider({ value, min=0, max=100, step=1, onChange }) {
  return (
    <input type="range" min={min} max={max} step={step} value={value} onChange={onChange} className="w-44 accent-white/90" />
  );
}

function SettingsPanel({ category='images' }) {
  if (category === 'images') {
    return (
      <div className="grid gap-4">
        <Section title="Image Settings">
          <Row label="Format">
            <Select value={'webp'} onChange={() => {}} options={[{value:'jpg',label:'JPG'},{value:'png',label:'PNG'},{value:'webp',label:'WEBP'}]} />
          </Row>
          <Row label="Compression">
            <Slider value={80} onChange={() => {}} />
          </Row>
          <Row label="Width x Height">
            <input className="w-20 rounded-md border border-white/15 bg-white/10 px-2 py-1 text-xs text-white/90" placeholder="W" />
            <span className="text-white/40">×</span>
            <input className="w-20 rounded-md border border-white/15 bg-white/10 px-2 py-1 text-xs text-white/90" placeholder="H" />
          </Row>
        </Section>
      </div>
    );
  }

  if (category === 'pdf') {
    return (
      <div className="grid gap-4">
        <Section title="PDF Settings">
          <Row label="Page range">
            <input className="w-32 rounded-md border border-white/15 bg-white/10 px-2 py-1 text-xs text-white/90" placeholder="e.g. 1-3,6" />
          </Row>
          <Row label="Compression">
            <Select value={'medium'} onChange={() => {}} options={[{value:'low',label:'Low'},{value:'medium',label:'Medium'},{value:'high',label:'High'}]} />
          </Row>
        </Section>
      </div>
    );
  }

  if (category === 'video') {
    return (
      <div className="grid gap-4">
        <Section title="Video Settings">
          <Row label="Resolution">
            <Select value={'1080p'} onChange={() => {}} options={[{value:'source',label:'Source'},{value:'2160p',label:'4K'},{value:'1440p',label:'1440p'},{value:'1080p',label:'1080p'},{value:'720p',label:'720p'}]} />
          </Row>
          <Row label="Bitrate (Mbps)">
            <Slider value={8} min={1} max={40} onChange={() => {}} />
          </Row>
        </Section>
      </div>
    );
  }

  if (category === 'audio') {
    return (
      <div className="grid gap-4">
        <Section title="Audio Settings">
          <Row label="Bitrate">
            <Select value={'320'} onChange={() => {}} options={[{value:'128',label:'128'},{value:'192',label:'192'},{value:'256',label:'256'},{value:'320',label:'320'}]} />
          </Row>
          <Row label="Normalize">
            <input type="checkbox" defaultChecked className="accent-white/90" />
          </Row>
        </Section>
      </div>
    );
  }

  // links
  return (
    <div className="grid gap-4">
      <Section title="QR / Link Settings">
        <Row label="Text">
          <input className="w-56 rounded-md border border-white/15 bg-white/10 px-2 py-1 text-xs text-white/90" placeholder="Enter text or URL" />
        </Row>
        <Row label="Foreground">
          <input type="color" defaultValue="#ffffff" />
        </Row>
        <Row label="Background">
          <input type="color" defaultValue="#0d0f1f" />
        </Row>
      </Section>
    </div>
  );
}

export default SettingsPanel;


