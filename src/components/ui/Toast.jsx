import React, { useEffect } from 'react';
import './ui.css';

/**
 * Reusable Toast notification banner component.
 * 
 * @param {Object} props
 * @param {string} props.message - The text message to display in the alert
 * @param {'success'|'error'|'warning'|'info'} [props.type='info'] - The visual state and icon variant
 * @param {function} [props.onClose] - Callback function triggered when toast is dismissed
 * @param {number} [props.duration=4000] - Duration in ms before auto-closing (set 0 to disable)
 */
export default function Toast({
  message,
  type = 'info',
  onClose,
  duration = 4000
}) {
  useEffect(() => {
    if (duration > 0 && onClose) {
      const timer = setTimeout(() => {
        onClose();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [duration, onClose]);

  if (!message) return null;

  const getIcon = () => {
    switch (type) {
      case 'success': return '✓';
      case 'error': return '✗';
      case 'warning': return '⚠';
      default: return 'ℹ';
    }
  };

  return (
    <div className={`ui-toast ui-toast-${type}`}>
      <span className="ui-toast-icon-badge">{getIcon()}</span>
      <span className="ui-toast-msg-text">{message}</span>
      {onClose && (
        <button className="ui-toast-close-btn" onClick={onClose} aria-label="Dismiss Toast">
          &times;
        </button>
      )}
    </div>
  );
}
