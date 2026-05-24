import { useRef, useState } from 'react';

export default function ImageUploader({ file, onChange }) {
  const inputRef = useRef();
  const [drag, setDrag] = useState(false);

  const handleDrop = (e) => {
    e.preventDefault();
    setDrag(false);
    const f = e.dataTransfer.files[0];
    if (f && f.type.startsWith('image/')) onChange(f);
  };

  const preview = file ? URL.createObjectURL(file) : null;

  return (
    <div
      onDragOver={e => { e.preventDefault(); setDrag(true); }}
      onDragLeave={() => setDrag(false)}
      onDrop={handleDrop}
      onClick={() => inputRef.current.click()}
      className={`relative cursor-pointer rounded-xl border-2 border-dashed transition-all duration-200 flex flex-col items-center justify-center p-6 min-h-[160px]
        ${drag ? 'border-orange-400 bg-orange-500/10' : 'border-white/20 hover:border-orange-400/50 hover:bg-white/5'}`}
    >
      <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={e => e.target.files[0] && onChange(e.target.files[0])} />
      {preview ? (
        <>
          <img src={preview} alt="preview" className="max-h-32 rounded-lg object-contain" />
          <p className="text-xs text-white/40 mt-2">{file.name}</p>
          <button type="button" onClick={e => { e.stopPropagation(); onChange(null); }}
            className="absolute top-2 right-2 bg-red-500/70 text-white rounded-full w-6 h-6 text-xs hover:bg-red-500">✕</button>
        </>
      ) : (
        <>
          <span className="text-3xl mb-2">📎</span>
          <p className="text-sm text-white/60">Drag & drop or <span className="text-orange-400">click to upload</span></p>
          <p className="text-xs text-white/30 mt-1">PNG, JPG, JPEG, GIF, WEBP · Max 16MB</p>
        </>
      )}
    </div>
  );
}
