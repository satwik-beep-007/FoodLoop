import { Quote } from 'lucide-react';
import StarRating from './StarRating';

const allTestimonials = {
  chicken: [
    {
      id: 1,
      name: 'Arjun R.',
      role: 'Fitness Enthusiast',
      review: 'The chicken breast cuts were extremely fresh and cleanly packed. Perfect for my gym diet and tasted amazing after grilling. Will definitely order again!',
      rating: 5,
      avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100',
    },
    {
      id: 2,
      name: 'Sneha K.',
      role: 'Home Cook',
      review: 'I ordered drumsticks and wings for a family BBQ and everyone loved the quality. Delivery was quick and hygienic. The packaging was excellent — no leaks!',
      rating: 5,
      avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100',
    },
    {
      id: 3,
      name: 'Rahul V.',
      role: 'Food Blogger',
      review: 'Fresh cuts, excellent packaging, and great prices. The chicken curry cut was juicy and very flavorful. Best meat delivery service I\'ve tried so far.',
      rating: 5,
      avatar: 'https://images.pexels.com/photos/1065084/pexels-photo-1065084.jpeg?auto=compress&cs=tinysrgb&w=100',
    },
  ],
  fruits: [
    {
      id: 4,
      name: 'Priya M.',
      role: 'Daily Shopper',
      review: 'The Alphonso mangoes were absolutely divine — sweet, pulpy, and perfectly ripe. Delivered in a well-cushioned box. I have been ordering every week this season!',
      rating: 5,
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100',
    },
    {
      id: 5,
      name: 'Kiran T.',
      role: 'Health Coach',
      review: 'Dragon fruit and strawberries were so fresh they looked freshly plucked. Great for my smoothie bowls. Zero artificial ripening — you can taste the difference!',
      rating: 5,
      avatar: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=100',
    },
    {
      id: 6,
      name: 'Divya S.',
      role: 'Working Mom',
      review: 'Ordered a 5kg watermelon and it was crisp and super sweet. The kids loved it. Packaging was tight and the delivery was right on time. Highly recommend!',
      rating: 4,
      avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=100',
    },
  ],
  vegetables: [
    {
      id: 7,
      name: 'Meera N.',
      role: 'Home Chef',
      review: 'The baby spinach was tender and clean — no grit, no yellowing. Cherry tomatoes were bursting with flavor. This is the freshest produce I have ever had delivered.',
      rating: 5,
      avatar: 'https://images.pexels.com/photos/1587009/pexels-photo-1587009.jpeg?auto=compress&cs=tinysrgb&w=100',
    },
    {
      id: 8,
      name: 'Suresh P.',
      role: 'Restaurant Owner',
      review: 'We use FoodLoop for our restaurant\'s daily vegetables. Broccoli, capsicum, zucchini — everything arrives farm-fresh every morning. No cold storage smell at all!',
      rating: 5,
      avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100',
    },
    {
      id: 9,
      name: 'Ananya R.',
      role: 'Nutritionist',
      review: 'Impressed by the organic certification and freshness. The tri-color capsicum mix was beautiful and crisp. My clients have noticed the difference in taste when I use FoodLoop veggies!',
      rating: 5,
      avatar: 'https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg?auto=compress&cs=tinysrgb&w=100',
    },
  ],
};

// Mixed testimonials for the landing page (one from each category)
const mixedTestimonials = [allTestimonials.chicken[0], allTestimonials.fruits[0], allTestimonials.vegetables[0]];

const accentColors: Record<string, string> = {
  chicken: 'text-emerald-600',
  fruits: 'text-green-500',
  vegetables: 'text-teal-500',
};

const ringColors: Record<string, string> = {
  chicken: 'ring-red-100',
  fruits: 'ring-green-100',
  vegetables: 'ring-teal-100',
};

interface Props {
  category?: 'chicken' | 'fruits' | 'vegetables';
}

export default function Testimonials({ category }: Props) {
  const testimonials = category ? allTestimonials[category] : mixedTestimonials;
  const accent = category ? accentColors[category] : 'text-emerald-600';
  const ring = category ? ringColors[category] : 'ring-red-100';

  const headings: Record<string, string> = {
    chicken: 'Real experiences from customers who trust our fresh chicken daily.',
    fruits: 'What our customers say about our seasonal fruits.',
    vegetables: 'Hear from customers who switched to our farm-fresh vegetables.',
  };

  return (
    <section className="py-12 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <p className={`${accent} text-xs font-semibold tracking-widest uppercase mb-1`}>Testimonials</p>
            <h2 className="font-playfair text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
              Our Customers Love Us
            </h2>
            <p className="text-gray-500 text-sm max-w-md">
              {category ? headings[category] : 'Real people, real freshness — across chicken, fruits and vegetables.'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-lg transition-shadow duration-300 relative"
            >
              <Quote className="w-8 h-8 text-gray-100 absolute top-5 right-5" />
              <div className="flex items-center gap-3 mb-4">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className={`w-12 h-12 rounded-full object-cover ring-2 ${ring}`}
                />
                <div>
                  <div className="font-semibold text-gray-900 text-sm">{t.name}</div>
                  <div className={`${accent} text-xs font-medium`}>{t.role}</div>
                </div>
              </div>
              <StarRating rating={t.rating} />
              <p className="text-gray-600 text-sm leading-relaxed mt-3">"{t.review}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
