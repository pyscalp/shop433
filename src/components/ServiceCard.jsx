import React from 'react';
import Card from './Card'; // Assuming Card component exists
import { Package, ShoppingCart, Truck } from 'lucide-react'; // Example icons

/**
 * @typedef {object} ServiceCardProps
 * @property {string} title - The title of the service.
 * @property {string} description - A brief description of the service.
 * @property {string} iconName - The name of the Lucide icon to display (e.g., 'Package', 'ShoppingCart').
 */
function ServiceCard({ title, description, iconName }) {
  const IconComponent = {
    Package: Package,
    ShoppingCart: ShoppingCart,
    Truck: Truck,
    // Add more icons as needed for services
  }[iconName];

  return (
    <Card className="text-center">
      {IconComponent && (
        <div className="mb-4 flex justify-center">
          <IconComponent size={48} className="text-primary" />
        </div>
      )}
      <h3 className="text-xl font-semibold text-dark mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </Card>
  );
}

export default ServiceCard;