import React from 'react';
import { saveImages, loadImages } from '../storage';
import { useNavigate } from 'react-router-dom';

export default function Upload() {
  const navigate = useNavigate();

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const url = URL.createObjectURL(file);
    const images = loadImages();
    images.push(url);
    saveImages(images);
    navigate('/');
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '100px' }}>
      <input type="file" onChange={handleUpload} />
    </div>
  );
}