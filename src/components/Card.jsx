import React from 'react';

/**
 * @typedef {object} CardProps
 * @property {React.ReactNode} children - The content of the card.
 * @property {string} [className=''] - Additional CSS classes to apply.
 */
function Card({ children, className = '' }) {
  return (
    <div className={`bg-white rounded-lg shadow-md p-6 ${className}`}>
      {children}
    </div>
  );
}

export default Card;