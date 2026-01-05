const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80",
    alt: "Beautifully plated gourmet dish",
  },
  {
    src: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80",
    alt: "Fresh wood-fired pizza",
  },
  {
    src: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80",
    alt: "Colorful healthy salad bowl",
  },
  {
    src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&q=80",
    alt: "Restaurant interior ambience",
  },
  {
    src: "https://images.unsplash.com/photo-1482049016gy?w=600&q=80",
    alt: "Delicious burger with fries",
    fallback: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80",
  },
  {
    src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80",
    alt: "Fine dining experience",
  },
  {
    src: "https://images.unsplash.com/photo-1529543544277-750e0a17f5c4?w=600&q=80",
    alt: "Craft cocktails",
    fallback: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=600&q=80",
  },
  {
    src: "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=600&q=80",
    alt: "Artisan dessert presentation",
  },
];

const Gallery = () => {
  return (
    <section id="gallery" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-primary text-sm uppercase tracking-[0.2em] mb-4 font-semibold">
            Gallery
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-6">
            A Feast for the <span className="text-primary">Eyes</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Get a glimpse of our dishes, drinks, and the warm atmosphere that
            awaits you.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className={`relative overflow-hidden rounded-lg group cursor-pointer ${
                index === 0 || index === 5
                  ? "md:col-span-2 md:row-span-2"
                  : ""
              }`}
            >
              <div className="aspect-square w-full h-full">
                <img
                  src={image.fallback || image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
              </div>
              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-foreground/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <p className="text-cream text-sm md:text-base font-medium px-4 text-center">
                  {image.alt}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
