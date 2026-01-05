const About = () => {
  return (
    <section id="about" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className="relative">
            <div className="aspect-[4/5] rounded-lg overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1600891964092-4316c288032e?w=800&q=80"
                alt="Chef preparing fresh ingredients"
                className="w-full h-full object-cover hover-scale"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 border-4 border-primary rounded-lg -z-10" />
          </div>

          {/* Content */}
          <div className="lg:pl-8">
            <p className="text-primary text-sm uppercase tracking-[0.2em] mb-4 font-semibold">
              Our Story
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-6 leading-tight">
              Fresh Ingredients,{" "}
              <span className="text-primary">Crafted with Passion</span>
            </h2>
            <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
              <p>
                At The Golden Fork, we believe that fast casual dining doesn't
                mean compromising on quality. Every dish is crafted with care
                using the freshest locally-sourced ingredients.
              </p>
              <p>
                Our chefs bring decades of culinary experience to create
                flavors that are both familiar and exciting. From our
                signature grain bowls to our artisan sandwiches, each bite
                tells a story of passion and precision.
              </p>
              <p>
                We're more than just a restaurant — we're a community gathering
                place where great food brings people together. Whether you're
                grabbing a quick lunch or enjoying a leisurely dinner with
                friends, you'll always feel at home here.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-10">
              <div className="text-center">
                <p className="text-3xl md:text-4xl font-serif font-bold text-primary">
                  15+
                </p>
                <p className="text-muted-foreground text-sm mt-1">
                  Years Experience
                </p>
              </div>
              <div className="text-center">
                <p className="text-3xl md:text-4xl font-serif font-bold text-primary">
                  50+
                </p>
                <p className="text-muted-foreground text-sm mt-1">
                  Menu Items
                </p>
              </div>
              <div className="text-center">
                <p className="text-3xl md:text-4xl font-serif font-bold text-primary">
                  10K+
                </p>
                <p className="text-muted-foreground text-sm mt-1">
                  Happy Guests
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
