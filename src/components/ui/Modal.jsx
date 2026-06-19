import React, { useEffect } from 'react';
import './ui.css';

/**
 * Reusable Modal component.
 * 
 * @param {Object} props
 * @param {boolean} props.isOpen - Dictates whether the modal is visible
 * @param {function} props.onClose - Action triggered when overlay or 'X' is clicked
 * @param {string} [props.title] - Optional header title text
 * @param {React.ReactNode} props.children - Content rendered in the modal body
 * @param {React.ReactNode} [props.footer] - Optional buttons rendered at the bottom
 * @param {'sm'|'md'|'lg'} [props.size='md'] - Max width layout size of the modal
 */
export default function Modal({
  isOpen,
  onClose,
  title,
  children,
  footer,
  size = 'md'
}) {
  // Prevent body scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="ui-modal-overlay" onClick={onClose}>
      <div className={`ui-modal-container ui-modal-${size}`} onClick={(e) => e.stopPropagation()}>
        <div className="ui-modal-header">
          {title && <h3 className="ui-modal-title">{title}</h3>}
          <button className="ui-modal-close-btn" onClick={onClose} aria-label="Close Modal">
            &times;
          </button>
        </div>
        
        <div className="ui-modal-body">
          {children}
        </div>

        {footer && (
          <div className="ui-modal-footer">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}
