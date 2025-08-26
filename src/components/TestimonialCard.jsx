import React from 'react';
import Card from './Card'; // Assuming Card component exists
import { Star } from 'lucide-react';

/**
 * @typedef {object} TestimonialCardProps
 * @property {string} quote - The testimonial quote.
 * @property {string} author - The name of the person giving the testimonial.
 * @property {string} [role=''] - The role or title of the author.
 * @property {number} [rating=5] - Star rating (1-5).
 */
function TestimonialCard({ quote, author, role = '', rating = 5 }) {
  const stars = Array.from({ length: 5 }, (_, i) => (
    <Star
      key={i}
      size={20}
      fill={i < rating ? 'gold' : 'none'}
      stroke={i < rating ? 'gold' : 'currentColor'}
      className={i < rating ? 'text-yellow-500' : 'text-gray-400'}
    />
  ));

  return (
    <Card className="text-center">
      <div className="flex justify-center mb-4">
        {stars}
      </div>
      <p className="text-gray-700 italic mb-4">"{quote}"</p>
      <p className="font-semibold text-dark">{author}</p>
      {role && <p className="text-sm text-gray-500">{role}</p>}
    </Card>
  );
}

export default TestimonialCard;