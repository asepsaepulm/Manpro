'use client';

import { useState, useRef } from 'react';
import { CloudUpload, X, FileImage } from 'lucide-react';

interface DropZoneProps {
  label?: string;
}

export default function DropZone({ label = 'Attachments (Optional)' }: DropZoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const dropped = Array.from(e.dataTransfer.files);
    setFiles((prev) => [...prev, ...dropped]);
  };

  const handleFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles((prev) => [...prev, ...Array.from(e.target.files!)]);
    }
  };

  const removeFile = (idx: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== idx));
  };

  return (
    <div className="flex flex-col gap-2">
      <label style={{ fontSize: 13, fontWeight: 500, color: '#374151' }}>{label}</label>
      <div
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className="flex flex-col items-center justify-center gap-2 rounded-xl cursor-pointer"
        style={{
          border: `2px dashed ${isDragging ? '#6366f1' : '#d1d5db'}`,
          background: isDragging ? '#eef2ff' : '#fafafa',
          padding: '32px 20px',
          transition: 'all 0.2s',
        }}
      >
        <CloudUpload size={36} style={{ color: isDragging ? '#6366f1' : '#94a3b8' }} />
        <p style={{ fontSize: 13, color: '#64748b', textAlign: 'center' }}>
          Drag and drop files here, or{' '}
          <span style={{ color: '#6366f1', fontWeight: 600 }}>browse</span>
        </p>
        <p style={{ fontSize: 11.5, color: '#94a3b8' }}>Supports JPG, PNG, PDF up to 10MB</p>
        <input ref={inputRef} type="file" multiple className="hidden" onChange={handleFiles} />
      </div>

      {files.length > 0 && (
        <ul className="flex flex-col gap-2 mt-1">
          {files.map((file, idx) => (
            <li
              key={idx}
              className="flex items-center gap-3 rounded-lg px-3 py-2"
              style={{ background: '#f8fafc', border: '1px solid #e2e8f0' }}
            >
              <FileImage size={16} style={{ color: '#6366f1', flexShrink: 0 }} />
              <span className="flex-1 truncate" style={{ fontSize: 12.5, color: '#374151' }}>
                {file.name}
              </span>
              <button onClick={(e) => { e.stopPropagation(); removeFile(idx); }}>
                <X size={14} style={{ color: '#94a3b8' }} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
