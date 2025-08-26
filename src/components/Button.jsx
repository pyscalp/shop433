import React from 'react';

/**
 * @typedef {object} ButtonProps
 * @property {React.ReactNode} children - The content of the button.
 * @property {string} [variant='primary'] - The visual style of the button ('primary', 'secondary', 'outline').
 * @property {string} [className=''] - Additional CSS classes to apply.
 * @property {function} [onClick] - Click handler for the button.
 * @property {string} [type='button'] - The type of the button ('button', 'submit', 'reset').
 */
function Button({ children, variant = 'primary', className = '', onClick, type = 'button' }) {
  const baseClasses = 'px-6 py-3 rounded-lg font-semibold transition-all duration-300 ease-in-out';
  let variantClasses = '';

  switch (variant) {
    case 'primary':
      variantClasses = 'btn-primary';
      break;
    case 'secondary':
      variantClasses = 'btn-secondary';
      break;
    case 'outline':
      variantClasses = 'btn-outline';
      break;
    default:
      variantClasses = 'btn-primary';
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseClasses} ${variantClasses} ${className}`}
    >
      {children}
    </button>
  );
}

export default Button;