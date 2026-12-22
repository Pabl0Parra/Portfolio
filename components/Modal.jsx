import { useEffect, useRef } from 'react';

// native <dialog>: Escape, focus trap and backdrop come for free
export default function Modal({ item, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    const d = ref.current;
    if (item && !d.open) d.showModal();
    if (!item && d.open) d.close();
  }, [item]);

  return (
    <dialog ref={ref} className="modal" onClose={onClose} onClick={(e) => e.target === ref.current && onClose()}>
      {item?.video && <video src={item.video} poster={item.poster} controls autoPlay playsInline />}
      {item?.image && <img src={item.image} alt={item.alt || ''} />}
      <button className="modal__x" onClick={onClose} aria-label="Close">
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
      </button>
    </dialog>
  );
}
