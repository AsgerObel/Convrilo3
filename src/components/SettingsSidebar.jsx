import React from 'react';

function Section({ title, children }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/8 p-5">
      <div className="flex flex-col gap-4">{children}</div>
    </div>
  );
}

function Row({ label, children, hint }) {
  return (
    <div className="rounded-lg border border-white/10 bg-white/10 px-3 py-2.5 text-[13px] text-white/90">
      <div className="flex items-center justify-between gap-2">
        <span className="truncate">{label}</span>
        {hint ? <span className="text-[11px] text-white/50">{hint}</span> : null}
      </div>
      <div className="mt-2.5 flex items-center gap-3">{children}</div>
    </div>
  );
}


const Select = ({ value, onChange, options, className = '' }) => (
  <select
    className={[
      'w-full rounded-lg border border-white/20 bg-white/10 px-3 py-2 text-[12px] text-white/95 font-[\'Bebas_Neue\'] font-medium tracking-wide appearance-none outline-none focus:ring-2 focus:ring-white/30 focus:border-white/30',
      className,
    ].join(' ')}
    value={value}
    onChange={onChange}
  >
    {options.map((o) => (
      <option key={o.value} value={o.value}>
        {o.label}
      </option>
    ))}
  </select>
);

const Input = ({ className = '', ...props }) => (
  <input
    {...props}
    className={[
      'w-full rounded-lg border border-white/20 bg-white/10 px-3 py-2 text-[12px] text-white/95 font-[\'Bebas_Neue\'] font-medium tracking-wide outline-none focus:ring-2 focus:ring-white/30 focus:border-white/30',
      className,
    ].join(' ')}
  />
);

const Slider = ({ value, min = 0, max = 100, step = 1, onChange }) => (
  <input
    type="range"
    min={min}
    max={max}
    step={step}
    value={value}
    onChange={onChange}
    className="w-full accent-white/90"
  />
);

function SettingsSidebar({ category = 'images', settings, onChange }) {
  // helper
  const set = (k) => (e) => onChange?.(k, e?.target?.type === 'checkbox' ? e.target.checked : e?.target?.value ?? e);

  if (category === 'images') {
    return (
      <div className="flex h-full min-h-[620px] flex-col overflow-y-auto overflow-x-hidden p-6">
        {/* Modern card container */}
        <div className="rounded-2xl border border-white/8 bg-white/5 p-6 backdrop-blur-sm shadow-[0_4px_6px_rgba(0,0,0,0.1)]">
          <h2 className="text-[28px] font-bold text-white/95 mb-7 text-left">Image Tools</h2>

          <div className="flex flex-col gap-5">
            {/* Convert Section */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-white/80">Convert</label>
              <select
                className="w-full h-11 rounded-lg border border-white/10 bg-white/8 px-3 text-sm text-white/95 outline-none transition-all duration-200 hover:bg-white/10 focus:ring-2 focus:ring-pink-500/40 focus:border-pink-500/40 appearance-none cursor-pointer"
                value={settings?.format ?? 'webp'}
                onChange={set('format')}
              >
                <option value="jpg">JPG</option>
                <option value="png">PNG</option>
                <option value="webp">WEBP</option>
              </select>
            </div>

            {/* Compression Section */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-white/80">Compression</label>
                <span className="text-sm font-semibold text-pink-400">{settings?.quality ?? 80}%</span>
              </div>
              <input
                type="range"
                min={1}
                max={100}
                value={settings?.quality ?? 80}
                onChange={set('quality')}
                className="w-full h-1.5 rounded-full bg-white/10 appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-gradient-to-r [&::-webkit-slider-thumb]:from-pink-500 [&::-webkit-slider-thumb]:to-purple-500 [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:transition-transform [&::-webkit-slider-thumb]:hover:scale-110"
              />
            </div>

            {/* Resize Section */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-white/80">Resize (px)</label>
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Width"
                  value={settings?.width ?? ''}
                  onChange={set('width')}
                  className="w-full h-11 rounded-lg border border-white/10 bg-white/8 px-3 text-sm text-white/95 placeholder-white/40 outline-none transition-all duration-200 hover:bg-white/10 focus:ring-2 focus:ring-pink-500/40 focus:border-pink-500/40"
                />
                <input
                  type="text"
                  placeholder="Height"
                  value={settings?.height ?? ''}
                  onChange={set('height')}
                  className="w-full h-11 rounded-lg border border-white/10 bg-white/8 px-3 text-sm text-white/95 placeholder-white/40 outline-none transition-all duration-200 hover:bg-white/10 focus:ring-2 focus:ring-pink-500/40 focus:border-pink-500/40"
                />
              </div>
            </div>

            {/* Crop Preset Section */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-white/80">Crop preset</label>
              <select
                className="w-full h-11 rounded-lg border border-white/10 bg-white/8 px-3 text-sm text-white/95 outline-none transition-all duration-200 hover:bg-white/10 focus:ring-2 focus:ring-pink-500/40 focus:border-pink-500/40 appearance-none cursor-pointer"
                value={settings?.crop ?? 'none'}
                onChange={set('crop')}
              >
                <option value="none">None</option>
                <option value="1:1">Square 1:1</option>
                <option value="4:5">Portrait 4:5</option>
                <option value="16:9">16:9</option>
              </select>
            </div>

            {/* Toggle Options */}
            <div className="flex flex-col gap-4 pt-2">
              {/* Remove Background Toggle */}
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-white/80">Remove background</label>
                <label className="relative inline-flex cursor-pointer items-center">
                  <input
                    type="checkbox"
                    checked={!!settings?.bgRemove}
                    onChange={set('bgRemove')}
                    className="peer sr-only"
                  />
                  <div className="peer h-7 w-[52px] rounded-full bg-white/10 after:absolute after:start-[3px] after:top-[3px] after:h-5 after:w-5 after:rounded-full after:bg-white/60 after:transition-all after:duration-200 peer-checked:bg-gradient-to-r peer-checked:from-pink-500 peer-checked:to-purple-500 peer-checked:after:translate-x-[26px] peer-checked:after:bg-white"></div>
                </label>
              </div>

              {/* SVG Convert Toggle */}
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-white/80">SVG → PNG/JPG</label>
                <label className="relative inline-flex cursor-pointer items-center">
                  <input
                    type="checkbox"
                    checked={!!settings?.svgConvert}
                    onChange={set('svgConvert')}
                    className="peer sr-only"
                  />
                  <div className="peer h-7 w-[52px] rounded-full bg-white/10 after:absolute after:start-[3px] after:top-[3px] after:h-5 after:w-5 after:rounded-full after:bg-white/60 after:transition-all after:duration-200 peer-checked:bg-gradient-to-r peer-checked:from-pink-500 peer-checked:to-purple-500 peer-checked:after:translate-x-[26px] peer-checked:after:bg-white"></div>
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (category === 'pdf') {
    return (
      <div className="flex h-full min-h-[620px] flex-col gap-4 overflow-y-auto overflow-x-hidden pr-1">
        <Section title="PDF Actions">
          <Row label="Merge PDFs">
            <input type="checkbox" checked={!!settings?.merge} onChange={set('merge')} className="accent-white/90" />
          </Row>
          <Row label="Split PDF">
            <input type="checkbox" checked={!!settings?.split} onChange={set('split')} className="accent-white/90" />
          </Row>
          <Row label="Compression" hint={`${settings?.pdfCompression ?? 'medium'}`}>
            <Select
              value={settings?.pdfCompression ?? 'medium'}
              onChange={set('pdfCompression')}
              options={[{ value: 'low', label: 'Low' }, { value: 'medium', label: 'Medium' }, { value: 'high', label: 'High' }]}
            />
          </Row>
          <Row label="Extract pages (e.g. 1-3,8)">
            <Input placeholder="Range" value={settings?.range ?? ''} onChange={set('range')} />
          </Row>
          <Row label="Rotate pages">
            <Select
              value={settings?.rotate ?? '0'}
              onChange={set('rotate')}
              options={[{ value: '0', label: '0°' }, { value: '90', label: '90°' }, { value: '180', label: '180°' }, { value: '270', label: '270°' }]}
            />
          </Row>
          <Row label="Password protect">
            <Input type="password" placeholder="Password" value={settings?.password ?? ''} onChange={set('password')} />
          </Row>
          <Row label="Unlock PDF">
            <input type="checkbox" checked={!!settings?.unlock} onChange={set('unlock')} className="accent-white/90" />
          </Row>
          <Row label="PDF ⇄ Images">
            <Select
              value={settings?.pdfImageMode ?? 'pdf->jpg'}
              onChange={set('pdfImageMode')}
              options={[{ value: 'pdf->jpg', label: 'PDF → JPG' }, { value: 'pdf->png', label: 'PDF → PNG' }, { value: 'images->pdf', label: 'JPG/PNG → PDF' }]}
            />
          </Row>
        </Section>
      </div>
    );
  }

  if (category === 'video') {
    return (
      <div className="flex h-full min-h-[620px] flex-col gap-4 overflow-y-auto overflow-x-hidden pr-1">
        <Section title="Video Actions">
          <Row label="Resolution">
            <Select
              value={settings?.resolution ?? 'source'}
              onChange={set('resolution')}
              options={[{ value: 'source', label: 'Source' }, { value: '2160p', label: '4K' }, { value: '1440p', label: '1440p' }, { value: '1080p', label: '1080p' }, { value: '720p', label: '720p' }]}
            />
          </Row>
          <Row label="Bitrate (Mbps)" hint={`${settings?.bitrate ?? 8}`}>
            <Slider value={settings?.bitrate ?? 8} min={1} max={40} onChange={set('bitrate')} />
          </Row>
          <Row label="Trim start / end (s)">
            <div className="grid w-full grid-cols-2 gap-2">
              <Input placeholder="Start" value={settings?.trimStart ?? ''} onChange={set('trimStart')} />
              <Input placeholder="End" value={settings?.trimEnd ?? ''} onChange={set('trimEnd')} />
            </div>
          </Row>
          <Row label="MP4 → GIF">
            <input type="checkbox" checked={!!settings?.gif} onChange={set('gif')} className="accent-white/90" />
          </Row>
          <Row label="Extract audio (MP4 → MP3)">
            <input type="checkbox" checked={!!settings?.extractAudio} onChange={set('extractAudio')} className="accent-white/90" />
          </Row>
        </Section>
      </div>
    );
  }

  if (category === 'audio') {
    return (
      <div className="flex h-full min-h-[620px] flex-col gap-4 overflow-y-auto overflow-x-hidden pr-1">
        <Section title="Audio Actions">
          <Row label="Trim start / end (s)">
            <div className="grid w-full grid-cols-2 gap-2">
              <Input placeholder="Start" value={settings?.aTrimStart ?? ''} onChange={set('aTrimStart')} />
              <Input placeholder="End" value={settings?.aTrimEnd ?? ''} onChange={set('aTrimEnd')} />
            </div>
          </Row>
          <Row label="Volume (%)" hint={`${settings?.volume ?? 100}%`}>
            <Slider value={settings?.volume ?? 100} min={0} max={200} onChange={set('volume')} />
          </Row>
          <Row label="Bitrate">
            <Select value={settings?.aBitrate ?? '320'} onChange={set('aBitrate')} options={[{ value: '128', label: '128' }, { value: '192', label: '192' }, { value: '256', label: '256' }, { value: '320', label: '320' }]} />
          </Row>
          <Row label="Normalize">
            <input type="checkbox" checked={!!settings?.normalize} onChange={set('normalize')} className="accent-white/90" />
          </Row>
        </Section>
      </div>
    );
  }

  // links
  return (
    <div className="flex h-full min-h-[620px] flex-col gap-4 overflow-y-auto overflow-x-hidden pr-1">
      <Section title="QR / Link Actions">
        <Row label="Text / URL">
          <Input placeholder="Enter text or URL" value={settings?.text ?? ''} onChange={set('text')} />
        </Row>
        <Row label="Foreground color">
          <input type="color" defaultValue={settings?.fg ?? '#ffffff'} onChange={set('fg')} />
        </Row>
        <Row label="Background color">
          <input type="color" defaultValue={settings?.bg ?? '#0d0f1f'} onChange={set('bg')} />
        </Row>
        <Row label="Expiry (ISO)">
          <Input placeholder="YYYY-MM-DDTHH:mm" value={settings?.expiry ?? ''} onChange={set('expiry')} />
        </Row>
      </Section>
    </div>
  );
}

export default SettingsSidebar;


