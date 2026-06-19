import React from 'react';
import './ui.css';

/**
 * Reusable Loader spinner component.
 * 
 * @param {Object} props
 * @param {'sm'|'md'|'lg'} [props.size='md'] - Sizing size of the spinner circle
 * @param {string} [props.color] - Custom CSS color property (e.g. #ef4444)
 * @param {string} [props.label] - Optional helper text displayed below the loader
 */
export default function Loader({
  size = 'md',
  color,
  label
}) {
  const customStyle = color ? { borderTopColor: color } : {};

  return (
    <div className="ui-loader-wrapper">
      <div 
        className={`ui-loader-spinner ui-loader-${size}`} 
        style={customStyle}
      ></div>
      {label && <span className="ui-loader-label">{label}</span>}
    </div>
  );
}
