import React from 'react';
import './ImageCard.css';

type Props = {
  uri: string;
  onDelete: () => void;
};

export default function ImageCard({ uri, onDelete }: Props) {
  return (
    <div className="card">
      <img src={uri} alt="Uploaded image" />
      <button className="delete" onClick={onDelete}>✕</button>
    </div>
  );
}