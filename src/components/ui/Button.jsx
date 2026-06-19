import React from 'react';
import './ui.css';

/**
 * Reusable Button component.
 * 
 * @param {Object} props
 * @param {React.ReactNode} props.children - The contents/text of the button
 * @param {'primary'|'secondary'|'danger'} [props.variant='primary'] - Color style variant
 * @param {'sm'|'md'|'lg'} [props.size='md'] - The size of the button
 * @param {boolean} [props.isLoading=false] - Displays a loader spinner inside button
 * @param {boolean} [props.disabled=false] - Disables interaction and click events
 * @param {'button'|'submit'|'reset'} [props.type='button'] - The HTML button type
 * @param {function} [props.onClick] - Click event handler
 * @param {string} [props.className=''] - Additional CSS classes
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  disabled = false,
  type = 'button',
  onClick,
  className = ''
}) {
  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      onClick={onClick}
      className={`ui-btn ui-btn-${variant} ui-btn-${size} ${isLoading ? 'ui-btn-loading' : ''} ${className}`}
    >
      {isLoading ? (
        <span className="ui-btn-spinner"></span>
      ) : null}
      <span className="ui-btn-content">{children}</span>
    </button>
  );
}
