import React, { useEffect, useState } from 'react';
import { loadImages, saveImages } from '../storage';
import ImageCard from '../components/ImageCard';
import { useNavigate } from 'react-router-dom';
import './Home.css';

export default function Home() {
  const [images, setImages] = useState<string[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    setImages(loadImages());
  }, []);

  const deleteImage = (index: number) => {
    const updated = images.filter((_, i) => i !== index);
    setImages(updated);
    saveImages(updated);
  };

  return (
    <div className="container">
      {images.length === 0 ? (
        <p className="empty">Загрузите первое изображение</p>
      ) : (
        <div className="grid">
          {images.map((img, i) => (
            <ImageCard key={i} uri={img} onDelete={() => deleteImage(i)} />
          ))}
        </div>
      )}

      <button className="uploadBtn" onClick={() => navigate('/upload')}>
        Загрузить
      </button>
    </div>
  );
}