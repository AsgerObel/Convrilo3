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

// Glass pill variants (used for Images only)
function SectionPill({ children }) {
  return (
    <div className="px-6 pb-6">
      <div className="flex flex-col gap-[2.6rem]">{children}</div>
    </div>
  );
}

function RowPill({ label, children, hint, className = '', innerClassName = '' }) {
  return (
    <div className={['w-[70%] mx-auto rounded-[12px] border-[2px] border-white/25 bg-white/8 px-8 py-6 text-[13px] text-white/90 font-[\'Bebas_Neue\'] font-medium tracking-wide transition hover:bg-white/10 first:mt-5 last:mb-3 overflow-hidden shadow-[0_12px_40px_-18px_rgba(0,0,0,0.5)]', className].join(' ')}>
      <div className={["mx-auto w-[96%]", innerClassName].join(' ')}>
        <div className="flex items-center justify-between gap-2">
          <span className="mb-1 text-[13px] font-medium tracking-wide text-white/80">{label}</span>
          {hint ? <span className="text-[11px] text-white/60">{hint}</span> : null}
        </div>
        <div className="mt-3 flex items-center gap-3">
          {children}
        </div>
      </div>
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
      <div className="flex h-full min-h-[620px] flex-col gap-4 overflow-y-auto overflow-x-hidden px-4 pt-16 pb-2">
        <SectionPill>
          <h2 className="text-white/95 text-2xl font-semibold mb-6 text-center mt-48">Image Tools</h2>
          <RowPill label="Convert">
            <div className="w-full">
              <Select
                value={settings?.format ?? 'webp'}
                onChange={set('format')}
                options={[
                  { value: 'jpg', label: 'JPG' },
                  { value: 'png', label: 'PNG' },
                  { value: 'webp', label: 'WEBP' },
                ]}
              />
            </div>
          </RowPill>
          {/* Compression: plain label + slider (no container) */}
          <div className="mx-auto w-[70%]">
            <div className="mx-auto w-[96%] flex items-center justify-between">
              <span className="text-[13px] font-medium tracking-wide text-white/80">Compression</span>
              <span className="text-[11px] text-white/60">{`${settings?.quality ?? 80}%`}</span>
            </div>
            <div className="mx-auto w-[96%] mt-2">
              <Slider value={settings?.quality ?? 80} min={1} max={100} onChange={set('quality')} />
            </div>
          </div>
          <RowPill label="Resize (px)">
            <div className="grid w-full grid-cols-2 gap-2.5">
              <Input placeholder="W" value={settings?.width ?? ''} onChange={set('width')} />
              <Input placeholder="H" value={settings?.height ?? ''} onChange={set('height')} />
            </div>
          </RowPill>
          <RowPill label="Crop preset" innerClassName="rounded-lg bg-white/5 p-4">
            <div className="w-full">
              <Select
                value={settings?.crop ?? 'none'}
                onChange={set('crop')}
                options={[
                  { value: 'none', label: 'None' },
                  { value: '1:1', label: 'Square 1:1' },
                  { value: '4:5', label: 'Portrait 4:5' },
                  { value: '16:9', label: '16:9' },
                ]}
              />
            </div>
          </RowPill>
          <RowPill label="Remove background">
            <input type="checkbox" checked={!!settings?.bgRemove} onChange={set('bgRemove')} className="accent-white/90" />
          </RowPill>
          <RowPill label="SVG → PNG/JPG">
            <input type="checkbox" checked={!!settings?.svgConvert} onChange={set('svgConvert')} className="accent-white/90" />
          </RowPill>
        </SectionPill>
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


