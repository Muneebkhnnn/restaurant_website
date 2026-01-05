import { Star } from "lucide-react";

interface Review {
  name: string;
  rating: number;
  text: string;
  date: string;
  avatar?: string;
}

const reviews: Review[] = [
  {
    name: "Sarah Mitchell",
    rating: 5,
    text: "Absolutely incredible! The Golden Fork Burger is hands down the best burger I've ever had. The atmosphere is warm and inviting, and the staff made us feel right at home.",
    date: "2 weeks ago",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
  },
  {
    name: "James Rodriguez",
    rating: 5,
    text: "We come here every Friday night. The grain bowls are fresh, flavorful, and you can taste the quality in every bite. Fast casual dining at its finest!",
    date: "1 month ago",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
  },
  {
    name: "Emily Chen",
    rating: 4,
    text: "Love the vibe and the food is excellent. The molten chocolate cake is to die for! Only wish they had more vegan options, but what they have is amazing.",
    date: "3 weeks ago",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80",
  },
  {
    name: "Michael Thompson",
    rating: 5,
    text: "Perfect for a quick lunch or a relaxed dinner. The spicy tuna tartare is a must-try! Great service and reasonable prices for the quality you get.",
    date: "1 week ago",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80",
  },
];

const Reviews = () => {
  return (
    <section id="reviews" className="py-20 lg:py-32 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-primary text-sm uppercase tracking-[0.2em] mb-4 font-semibold">
            Testimonials
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-6">
            What Our Guests <span className="text-primary">Say</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Don't just take our word for it — hear from our happy diners.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {reviews.map((review, index) => (
            <ReviewCard key={index} review={review} />
          ))}
        </div>
      </div>
    </section>
  );
};

const ReviewCard = ({ review }: { review: Review }) => {
  return (
    <div className="bg-card p-6 md:p-8 rounded-lg border border-border hover:shadow-lg transition-shadow duration-300">
      {/* Stars */}
      <div className="flex gap-1 mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={18}
            className={
              i < review.rating
                ? "fill-primary text-primary"
                : "fill-muted text-muted"
            }
          />
        ))}
      </div>

      {/* Review Text */}
      <p className="text-foreground/90 leading-relaxed mb-6 italic">
        "{review.text}"
      </p>

      {/* Reviewer Info */}
      <div className="flex items-center gap-3">
        {review.avatar && (
          <img
            src={review.avatar}
            alt={review.name}
            className="w-12 h-12 rounded-full object-cover"
          />
        )}
        <div>
          <p className="font-semibold text-foreground">{review.name}</p>
          <p className="text-sm text-muted-foreground">{review.date}</p>
        </div>
      </div>
    </div>
  );
};

export default Reviews;
