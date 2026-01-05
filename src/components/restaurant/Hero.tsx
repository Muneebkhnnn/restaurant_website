import { Button } from "@/components/ui/button";

const Hero = () => {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&q=80')",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/60 via-foreground/40 to-foreground/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-3xl mx-auto animate-fade-in-up">
          {/* Tagline */}
          <p className="text-gold-light text-sm md:text-base uppercase tracking-[0.3em] mb-4 font-medium">
            Fast Casual Dining
          </p>

          {/* Restaurant Name */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-cream mb-6 leading-tight">
            The{" "}
            <span className="text-gold-gradient bg-clip-text text-transparent bg-gradient-to-r from-primary to-gold-light">
              Golden
            </span>{" "}
            Fork
          </h1>

          {/* Subtitle */}
          <p className="text-cream-dark text-lg md:text-xl mb-10 max-w-xl mx-auto leading-relaxed">
            Where fresh ingredients meet artisan craftsmanship. Experience fast
            casual dining elevated to an art form.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => scrollToSection("#menu")}
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-gold-dark font-semibold px-8 py-6 text-lg"
            >
              View Menu
            </Button>
            <Button
              onClick={() => scrollToSection("#contact")}
              size="lg"
              variant="outline"
              className="border-2 border-cream text-cream hover:bg-cream hover:text-foreground font-semibold px-8 py-6 text-lg"
            >
              Reserve a Table
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <button
          onClick={() => scrollToSection("#about")}
          className="text-cream/60 hover:text-cream transition-colors"
          aria-label="Scroll down"
        >
          <svg
            className="w-8 h-8"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </button>
      </div>
    </section>
  );
};

export default Hero;
