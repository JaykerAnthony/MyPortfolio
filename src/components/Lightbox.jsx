import { useEffect } from 'react';
import { X } from 'lucide-react';

export function Lightbox({ image, onClose }) {
  useEffect(() => {
    if (!image) return undefined;
    const close = (event) => event.key === 'Escape' && onClose();
    document.documentElement.classList.add('lightbox-open');
    document.addEventListener('keydown', close);
    return () => {
      document.documentElement.classList.remove('lightbox-open');
      document.removeEventListener('keydown', close);
    };
  }, [image, onClose]);

  if (!image) return null;
  return (
    <div className="lightbox" role="presentation" onMouseDown={onClose} data-cursor-light>
      <figure onMouseDown={(event) => event.stopPropagation()}>
        <img src={image.src} alt={image.alt} />
        <figcaption>{image.caption}</figcaption>
      </figure>
      <button type="button" onClick={onClose} aria-label="Close image"><X /></button>
    </div>
  );
}
