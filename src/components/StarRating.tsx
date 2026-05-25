import { Star } from 'lucide-react';

interface StarRatingProps {
  rating: number;
  count?: number;
}

export default function StarRating({ rating, count }: StarRatingProps) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`w-3.5 h-3.5 ${
            star <= rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300 fill-gray-200'
          }`}
        />
      ))}
      {count !== undefined && (
        <span className="text-xs text-gray-400 ml-1">({count})</span>
      )}
    </div>
  );
}
