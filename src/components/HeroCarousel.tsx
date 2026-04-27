import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import hero1 from "@/assets/hero-1.jpg";
import hero2 from "@/assets/hero-2.jpg";
import hero3 from "@/assets/hero-3.jpg";
import hero4 from "@/assets/hero-4.jpg";
import { getWhatsAppLink } from "@/data/products";
import { Link } from "react-router-dom";

const slides = [
  { image: hero1, title: "Luxury Handmade Soaps", subtitle: "Pure, Gentle & Handmade with Love" },
  { image: hero2, title: "Natural Skincare Collection", subtitle: "100% Natural, Chemical-Free Products" },
  { image: hero3, title: "Cosmetics Masterclass", subtitle: "Learn to Start Your Own Beauty Brand" },
  { image: hero4, title: "Herbal Hair Care", subtitle: "Traditional Herbs for Healthy Hair" },
];

const HeroCarousel = () => {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => setCurrent((p) => (p + 1) % slides.length), []);
  const prev = useCallback(() => setCurrent((p) => (p - 1 + slides.length) % slides.length), []);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section className="relative w-full overflow-hidden">
      {/* Fixed height hero - taller on mobile so content fits well */}
      <div className="relative w-full h-[70vh] min-h-[400px] md:h-[75vh] md:min-h-[500px] lg:min-h-[550px]">
        {slides.map((slide, i) => (
          <div
            key={i}
            className={`absolute inset-0 transition-opacity duration-700 ${
              i === current ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
          >
            {/* Full image background - object-cover ensures no cropping issues */}
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
              width={1920}
              height={800}
            />
            {/* Overlay - semi-transparent gradient so product images show through */}
            <div className="absolute inset-0 bg-gradient-to-b from-foreground/60 via-foreground/40 to-foreground/70 flex items-center justify-center">
              <div className="text-center px-6 sm:px-8 max-w-3xl w-full">
                <h2 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-heading font-bold text-primary-foreground mb-3 md:mb-4 drop-shadow-lg">
                  {slide.title}
                </h2>
                <p className="text-sm sm:text-base md:text-xl text-primary-foreground/90 mb-6 md:mb-8 font-light drop-shadow-md">
                  {slide.subtitle}
                </p>
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
                  <Link
                    to="/products"
                    className="bg-accent text-accent-foreground px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg font-semibold hover:opacity-90 transition text-sm md:text-base"
                  >
                    Shop Now
                  </Link>
                  <a
                    href={getWhatsAppLink("Hi! I'd like to know more about Shudh Organix products.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border-2 border-primary-foreground/80 text-primary-foreground px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg font-semibold hover:bg-primary-foreground/10 transition text-sm md:text-base"
                  >
                    Order on WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button onClick={prev} className="absolute left-3 top-1/2 -translate-y-1/2 bg-background/30 backdrop-blur-sm text-primary-foreground p-2 rounded-full hover:bg-background/50 transition">
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button onClick={next} className="absolute right-3 top-1/2 -translate-y-1/2 bg-background/30 backdrop-blur-sm text-primary-foreground p-2 rounded-full hover:bg-background/50 transition">
        <ChevronRight className="w-5 h-5" />
      </button>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-2.5 h-2.5 md:w-3 md:h-3 rounded-full transition-all ${
              i === current ? "bg-accent w-7 md:w-8" : "bg-primary-foreground/50"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroCarousel;
