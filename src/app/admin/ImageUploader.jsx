'use client';

import { useState } from 'react';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { storage, isFirebaseStorageConfigured } from '@/lib/firebaseClient';

export default function ImageUploader({ value, onChange, label, hint }) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  async function handleFileChange(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError('');
    try {
      const path = `uploads/${Date.now()}-${file.name}`;
      const storageRef = ref(storage, path);
      await uploadBytes(storageRef, file);
      const url = await getDownloadURL(storageRef);
      onChange(url);
    } catch (err) {
      console.error('Falha no upload:', err);
      setError(err.message || 'Falha ao enviar imagem.');
    } finally {
      setUploading(false);
    }
  }

  if (!isFirebaseStorageConfigured) {
    return (
      <label className="admin-field">
        <span>{label} (URL)</span>
        {hint && <span className="admin-hint">{hint}</span>}
        <input value={value} onChange={(event) => onChange(event.target.value)} placeholder="https://..." />
      </label>
    );
  }

  return (
    <div className="admin-field">
      <span>{label}</span>
      {hint && <span className="admin-hint">{hint}</span>}
      {value && <img src={value} alt="" className="admin-image-preview" />}
      <input type="file" accept="image/*" onChange={handleFileChange} disabled={uploading} />
      {uploading && <span className="admin-status">Enviando...</span>}
      {error && <span className="admin-status admin-status-error">{error}</span>}
    </div>
  );
}
