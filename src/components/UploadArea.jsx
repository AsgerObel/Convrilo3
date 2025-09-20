import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  UploadCloud,
  FileImage,
  FileVideo,
  FileAudio,
  FileText,
  X,
  Trash2,
  Edit2,
  Settings2,
  GripVertical,
  Check
} from 'lucide-react';

// Glassy, Mac-style upload area with staging, rename, reorder and previews
// Props: allowedTypes, multiple, maxFiles, maxSizeBytes, onFilesSelected

const bytesToHuman = (bytes) => {
  if (!bytes) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(1024));
  return `${(bytes / Math.pow(1024, i)).toFixed(2)} ${units[i]}`;
};

const detectKind = (type) => {
  if (type?.startsWith('image/')) return 'image';
  if (type === 'application/pdf') return 'pdf';
  if (type?.startsWith('video/')) return 'video';
  if (type?.startsWith('audio/')) return 'audio';
  return 'other';
};

const estimatePdfPages = async (file) => {
  try {
    const buffer = await file.arrayBuffer();
    const text = new TextDecoder('utf-8').decode(new Uint8Array(buffer));
    const matches = [...text.matchAll(/\/Count\s+(\d+)/g)];
    if (!matches.length) return null;
    const maxCount = matches
      .map((m) => parseInt(m[1], 10))
      .filter((n) => Number.isFinite(n))
      .reduce((a, b) => Math.max(a, b), 0);
    return maxCount || null;
  } catch {
    return null;
  }
};

const buildAcceptAttr = (allowedTypes) => {
  if (!allowedTypes?.length) return undefined;
  return allowedTypes.join(',');
};

const isAllowedByTypes = (file, allowedTypes) => {
  if (!allowedTypes?.length) return true;
  const ext = file.name.split('.').pop()?.toLowerCase() || '';
  return allowedTypes.some((rule) => {
    if (rule.endsWith('/*')) {
      const prefix = rule.replace('/*', '');
      return file.type.startsWith(`${prefix}/`);
    }
    if (rule.startsWith('.')) {
      return `.${ext}` === rule.toLowerCase();
    }
    return file.type === rule;
  });
};

const uuid = () => Math.random().toString(36).slice(2, 10);

function UploadArea({
  allowedTypes = ['image/*', 'application/pdf', 'video/*', 'audio/*'],
  multiple = true,
  maxFiles = 100,
  maxSizeBytes = 500 * 1024 * 1024,
  onFilesSelected,
  className = ''
}) {
  const [isDragOver, setIsDragOver] = useState(false);
  const [errors, setErrors] = useState([]);
  const [staged, setStaged] = useState([]);
  const inputRef = useRef(null);
  const draggingId = useRef(null);

  const acceptAttr = useMemo(() => buildAcceptAttr(allowedTypes), [allowedTypes]);

  const addError = useCallback((msg) => {
    setErrors((prev) => [...prev, msg].slice(-4));
    setTimeout(() => setErrors((prev) => prev.slice(1)), 4000);
  }, []);

  const validateAndStage = useCallback(
    async (files) => {
      const list = Array.from(files);
      if (staged.length + list.length > maxFiles) {
        addError(`You can stage up to ${maxFiles} files.`);
        return;
      }

      const toAdd = [];
      for (const file of list) {
        if (!isAllowedByTypes(file, allowedTypes)) {
          addError(`"${file.name}" is not an allowed type.`);
          continue;
        }
        if (file.size > maxSizeBytes) {
          addError(`"${file.name}" exceeds ${bytesToHuman(maxSizeBytes)}.`);
          continue;
        }

        const kind = detectKind(file.type);
        const base = {
          id: uuid(),
          file,
          name: file.name,
          size: file.size,
          type: file.type,
          kind,
          previewUrl: (kind === 'image' || kind === 'video') ? URL.createObjectURL(file) : undefined,
          progress: 0,
          pdfPageCount: kind === 'pdf' ? null : undefined
        };

        if (kind === 'pdf') {
          estimatePdfPages(file).then((pages) => {
            setStaged((prev) => prev.map((f) => (f.id === base.id ? { ...f, pdfPageCount: pages } : f)));
          });
        }

        toAdd.push(base);
      }

      if (toAdd.length) {
        setStaged((prev) => [...prev, ...toAdd]);
        toAdd.forEach((item) => {
          const interval = setInterval(() => {
            setStaged((prev) => prev.map((f) => (f.id === item.id ? { ...f, progress: Math.min(f.progress + 8, 100) } : f)));
          }, 60);
          setTimeout(() => clearInterval(interval), 1200);
        });
      }
    },
    [allowedTypes, maxFiles, maxSizeBytes, staged.length, addError]
  );

  const onDrop = useCallback(async (e) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer?.files?.length) {
      await validateAndStage(e.dataTransfer.files);
    }
  }, [validateAndStage]);

  const onInputChange = useCallback(async (e) => {
    if (e.target.files?.length) {
      await validateAndStage(e.target.files);
      e.target.value = '';
    }
  }, [validateAndStage]);

  const removeItem = useCallback((id) => {
    setStaged((prev) => {
      const target = prev.find((f) => f.id === id);
      if (target?.previewUrl) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((f) => f.id !== id);
    });
  }, []);

  useEffect(() => {
    return () => {
      staged.forEach((f) => f.previewUrl && URL.revokeObjectURL(f.previewUrl));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Reorder handlers
  const onDragStartItem = (id) => (e) => {
    draggingId.current = id;
    e.dataTransfer.effectAllowed = 'move';
  };

  const onDragOverItem = (overId) => (e) => {
    e.preventDefault();
    const dragId = draggingId.current;
    if (!dragId || dragId === overId) return;
    setStaged((prev) => {
      const from = prev.findIndex((f) => f.id === dragId);
      const to = prev.findIndex((f) => f.id === overId);
      if (from === -1 || to === -1) return prev;
      const next = [...prev];
      const [moved] = next.splice(from, 1);
      next.splice(to, 0, moved);
      return next;
    });
  };

  const onDragEndItem = () => {
    draggingId.current = null;
  };

  const toggleRename = (id) => {
    setStaged((prev) => prev.map((f) => (f.id === id ? { ...f, renaming: !f.renaming } : f)));
  };

  const setName = (id, name) => {
    const safe = (name || '').trim() || 'untitled';
    setStaged((prev) => prev.map((f) => (f.id === id ? { ...f, name: safe } : f)));
  };

  const confirmAdd = async () => {
    if (!staged.length) return;
    const out = await Promise.all(
      staged.map(async (s) => {
        if (s.name === s.file.name) return s.file;
        const extFromOriginal = s.file.name.includes('.') ? s.file.name.split('.').pop() : '';
        const newNameHasExt = s.name.includes('.');
        const finalName = newNameHasExt ? s.name : (extFromOriginal ? `${s.name}.${extFromOriginal}` : s.name);
        const data = await s.file.arrayBuffer();
        return new File([data], finalName, { type: s.file.type, lastModified: s.file.lastModified });
      })
    );
    onFilesSelected(out);
    setStaged([]);
  };

  const clearAll = () => {
    setStaged((prev) => {
      prev.forEach((f) => f.previewUrl && URL.revokeObjectURL(f.previewUrl));
      return [];
    });
  };

  const openFilePicker = () => inputRef.current?.click();

  const emptyState = (
    <div
      className={[
        'relative mx-auto flex w-full max-w-7xl items-center justify-center',
        'p-10',
      ].join(' ')}
      onDragEnter={(e) => { e.preventDefault(); setIsDragOver(true); }}
      onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
      onDragLeave={(e) => { e.preventDefault(); setIsDragOver(false); }}
      onDrop={onDrop}
      role="button"
      tabIndex={0}
      aria-label="Upload files by dropping or pressing Enter to browse"
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') openFilePicker(); }}
      onClick={openFilePicker}
      style={{ minHeight: 560 }}
    >
      {/* soft glow only, no box */}
      <div className="pointer-events-none absolute -inset-10 -z-10 rounded-[40px] bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.14),rgba(255,255,255,0)_60%)] blur-2xl" />

      <div className="flex h-full w-full items-center justify-center" style={{ transform: 'translateY(-10%)' }}>
        <div className="flex flex-col items-center text-center">
          <div className={[ 'mb-8 inline-flex items-center justify-center rounded-2xl bg-white/10 shadow-inner', isDragOver ? 'scale-105' : '' ].join(' ')} style={{ width: 150, height: 150 }}>
            <UploadCloud size={58} className="text-white/85" />
          </div>
          <h3 className="font-semibold tracking-wide text-white/95" style={{ fontSize: '36px' }}>Drop files here or click to browse</h3>
          <h4 className="mt-2 text-white/80" style={{ fontSize: '26px' }}>10 daily free uploads • 100MB max</h4>

          <input
            ref={inputRef}
            type="file"
            multiple={multiple}
            accept={acceptAttr}
            className="hidden"
            aria-label="Choose files to upload"
            onChange={onInputChange}
          />
        </div>
      </div>
    </div>
  );

  const listState = (
    <div className="w-full max-w-5xl">
      <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-4 sm:p-6">
        <div className="mb-4 flex items-center justify-between">
          <div className="text-white/80">
            <span className="text-sm">Staged files</span>
            <span className="ml-2 rounded-full bg-white/10 px-2 py-0.5 text-xs text-white/70">{staged.length}</span>
          </div>
          <div className="flex items-center gap-2">
            <button className="rounded-lg border border-white/10 bg-white/10 px-3 py-1.5 text-sm text-white/80 hover:bg-white/15 transition" onClick={openFilePicker} aria-label="Add more files">Add more</button>
            <button className="rounded-lg border border-white/10 bg-white/10 px-3 py-1.5 text-sm text-white/80 hover:bg-white/15 transition" onClick={clearAll} aria-label="Clear all staged files">Clear</button>
            <button className="rounded-lg bg-white text-gray-900 px-3 py-1.5 text-sm font-medium hover:bg-white/90 transition" onClick={confirmAdd} aria-label="Add staged files to queue">Add {staged.length} {staged.length === 1 ? 'file' : 'files'}</button>
          </div>
        </div>

        <ul className="grid grid-cols-1 gap-3 sm:gap-4">
          {staged.map((item) => (
            <li
              key={item.id}
              className={[
                'group relative flex items-center gap-3 rounded-xl',
                'border border-white/10 bg-black/20 p-3 sm:p-4',
                'hover:bg-black/25 transition-colors',
              ].join(' ')}
              draggable
              onDragStart={onDragStartItem(item.id)}
              onDragOver={onDragOverItem(item.id)}
              onDragEnd={onDragEndItem}
              aria-label={`Staged file ${item.name}`}
            >
              <div className="cursor-grab text-white/40 hover:text-white/60 active:cursor-grabbing">
                <GripVertical className="h-5 w-5" />
              </div>

              <div className="relative h-12 w-12 overflow-hidden rounded-lg border border-white/10 bg-white/5 flex items-center justify-center">
                {item.kind === 'image' && item.previewUrl ? (
                  <img src={item.previewUrl} alt="" className="h-full w-full object-cover" />
                ) : item.kind === 'video' && item.previewUrl ? (
                  <video src={item.previewUrl} className="h-full w-full object-cover" muted />
                ) : item.kind === 'audio' ? (
                  <FileAudio className="h-6 w-6 text-white/70" />
                ) : item.kind === 'pdf' ? (
                  <FileText className="h-6 w-6 text-white/70" />
                ) : (
                  <FileText className="h-6 w-6 text-white/70" />
                )}
              </div>

              <div className="min-w-0 flex-1">
                {item.renaming ? (
                  <div className="flex items-center gap-2">
                    <input
                      autoFocus
                      defaultValue={item.name.replace(/\.[^/.]+$/, '')}
                      onBlur={(e) => {
                        const base = e.target.value.trim();
                        const ext = item.file.name.match(/\.[^/.]+$/)?.[0] ?? '';
                        setName(item.id, base ? `${base}${ext}` : item.file.name);
                        toggleRename(item.id);
                      }}
                      onKeyDown={(e) => { if (e.key === 'Enter') e.target.blur(); if (e.key === 'Escape') toggleRename(item.id); }}
                      className="w-full rounded-md border border-white/15 bg-white/5 px-2 py-1 text-sm text-white/90 outline-none focus:border-white/30"
                    />
                    <button className="rounded-md border border-white/10 bg-white/10 p-1 hover:bg-white/15" onClick={() => toggleRename(item.id)} aria-label="Confirm rename">
                      <Check className="h-4 w-4 text-white/70" />
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center gap-2">
                      <p className="truncate text-sm text-white/90">{item.name}</p>
                      {item.kind === 'pdf' && (
                        <span className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] text-white/70">{item.pdfPageCount != null ? `${item.pdfPageCount}p` : 'PDF'}</span>
                      )}
                    </div>
                    <p className="mt-0.5 text-xs text-white/50">{item.type || 'unknown'} • {bytesToHuman(item.size)}</p>
                  </>
                )}

                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  <div className="h-full rounded-full bg-white/70 transition-all" style={{ width: `${item.progress}%` }} />
                </div>
              </div>

              <div className="ml-auto flex items-center gap-1">
                <button className="rounded-md border border-white/10 bg-white/10 p-2 text-white/70 hover:bg-white/15 hover:text-white/90 transition" aria-label="Rename file" onClick={() => toggleRename(item.id)} title="Rename">
                  <Edit2 className="h-4 w-4" />
                </button>
                <button className="rounded-md border border-white/10 bg-white/10 p-2 text-white/70 hover:bg-white/15 hover:text-white/90 transition" aria-label="File settings" title="Settings">
                  <Settings2 className="h-4 w-4" />
                </button>
                <button className="rounded-md border border-white/10 bg-white/10 p-2 text-red-300/80 hover:bg-red-400/10 hover:text-red-200 transition" aria-label="Remove file" onClick={() => removeItem(item.id)} title="Remove">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs text-white/50">
            <FileImage className="h-4 w-4" />
            <FileText className="h-4 w-4" />
            <FileVideo className="h-4 w-4" />
            <FileAudio className="h-4 w-4" />
            <span>Drag to reorder • Double-check names before adding</span>
          </div>
          <div className="flex items-center gap-2">
            <button className="rounded-lg border border-white/10 bg-white/10 px-3 py-1.5 text-sm text-white/80 hover:bg-white/15 transition" onClick={openFilePicker} aria-label="Add more files">Add more</button>
            <button className="rounded-lg bg-white text-gray-900 px-3 py-1.5 text-sm font-medium hover:bg-white/90 transition" onClick={confirmAdd} aria-label="Add staged files to queue">Add {staged.length} {staged.length === 1 ? 'file' : 'files'}</button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <section className={[ 'w-full px-4', className ].join(' ')}>
      {/* ephemeral error toasts */}
      <div className="pointer-events-none fixed inset-x-0 top-20 z-50 mx-auto flex max-w-xl flex-col gap-2 px-4">
        {errors.map((err, idx) => (
          <div key={`${err}-${idx}`} className="flex items-center justify-between rounded-lg border border-red-300/20 bg-red-500/10 px-3 py-2 text-sm text-red-100 shadow">
            <span>{err}</span>
            <X className="h-4 w-4 opacity-60" />
          </div>
        ))}
      </div>

      {staged.length === 0 ? emptyState : listState}
    </section>
  );
}

export default UploadArea;


