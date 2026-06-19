import React from 'react';
import './ui.css';

/**
 * Reusable Input component.
 * 
 * @param {Object} props
 * @param {string} props.id - The unique HTML id for the input
 * @param {string} [props.label] - Optional label header text
 * @param {string} [props.type='text'] - HTML input type (e.g. text, password, email, tel)
 * @param {string} [props.placeholder] - Helper text displayed inside input
 * @param {string} [props.value] - The controlled value of the input
 * @param {string} [props.error] - Displays validation error message below input
 * @param {string} [props.helperText] - Displays supporting instruction text below input
 * @param {boolean} [props.required=false] - If true, marks input as required
 * @param {boolean} [props.disabled=false] - If true, disables input typing
 * @param {function} [props.onChange] - Typing/change event handler
 * @param {string} [props.className=''] - Additional custom CSS classes
 */
export default function Input({
  id,
  label,
  type = 'text',
  placeholder,
  value,
  error,
  helperText,
  required = false,
  disabled = false,
  onChange,
  className = ''
}) {
  return (
    <div className={`ui-input-wrapper ${error ? 'ui-input-has-error' : ''} ${disabled ? 'ui-input-disabled' : ''} ${className}`}>
      {label && (
        <label htmlFor={id} className="ui-input-label">
          {label} {required && <span className="ui-input-required-star">*</span>}
        </label>
      )}
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        value={value}
        disabled={disabled}
        required={required}
        onChange={onChange}
        className="ui-input-field"
      />
      {error ? (
        <span className="ui-input-error-msg">⚠️ {error}</span>
      ) : helperText ? (
        <span className="ui-input-helper-msg">{helperText}</span>
      ) : null}
    </div>
  );
}
