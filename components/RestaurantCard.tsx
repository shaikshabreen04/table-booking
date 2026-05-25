import React from "react";

type Restaurant = {
  id: number;
  name: string;
  location: string;
  rating: number;
  description: string;
  tableTypes: Record<string, number>;
};

interface RestaurantCardProps {
  restaurant: Restaurant;
}

export const RestaurantCard: React.FC<RestaurantCardProps> = ({ restaurant }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      {/* Placeholder image */}
      <div className="bg-gray-200 h-48 flex items-center justify-center text-gray-500">
        Image
      </div>
      <div className="p-4">
        <h2 className="text-xl font-semibold mb-1">{restaurant.name}</h2>
        <p className="text-sm text-gray-600 mb-2">{restaurant.location}</p>
        <div className="flex items-center mb-2">
          <span className="text-yellow-500 mr-1">⭐</span>
          <span className="font-medium">{restaurant.rating.toFixed(1)}</span>
        </div>
        <p className="text-gray-700 text-sm line-clamp-3">{restaurant.description}</p>
      </div>
    </div>
  );
};

export default RestaurantCard;
