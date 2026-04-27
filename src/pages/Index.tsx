import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroCarousel from "@/components/HeroCarousel";
import ProductCard from "@/components/ProductCard";
import WhatsAppFAB from "@/components/WhatsAppFAB";
import { products, categories, getWhatsAppLink } from "@/data/products";
import { Link } from "react-router-dom";
import { ArrowRight, Star, Leaf, Shield, Heart } from "lucide-react";

const featuredProducts = products.filter((p) => p.isFeatured).slice(0, 4);
const bestSellers = products.filter((p) => p.isBestSeller).slice(0, 4);

const Index = () => (
  <div className="min-h-screen flex flex-col">
    <Header />

    <main className="flex-1">
      <HeroCarousel />

      {/* Categories */}
      <section className="container py-12 md:py-20">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-4xl font-heading font-bold text-foreground mb-3">Shop by Category</h2>
          <p className="text-muted-foreground max-w-lg mx-auto">Explore our range of 100% natural, handmade products</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.name}
              to={cat.name === "Courses" ? "/courses" : `/products?category=${cat.name}`}
              className="flex flex-col items-center gap-3 p-6 bg-card rounded-xl border border-border hover:shadow-elegant hover:-translate-y-1 transition-all duration-300"
            >
              <img src={cat.image} alt={cat.name} className="w-16 h-16 object-contain" loading="lazy" />
              <span className="font-semibold text-foreground text-sm">{cat.name}</span>
              <span className="text-xs text-muted-foreground">{cat.count} items</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-secondary/50 py-12 md:py-20">
        <div className="container">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-2xl md:text-4xl font-heading font-bold text-foreground mb-2">Featured Products</h2>
              <p className="text-muted-foreground">Handpicked favorites from our collection</p>
            </div>
            <Link to="/products" className="hidden md:flex items-center gap-1 text-primary font-semibold text-sm hover:underline">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6">
            {featuredProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
          <Link to="/products" className="md:hidden flex items-center justify-center gap-1 text-primary font-semibold text-sm mt-6 hover:underline">
            View All Products <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="container py-12 md:py-20">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-2xl md:text-4xl font-heading font-bold text-foreground mb-2">Best Sellers</h2>
            <p className="text-muted-foreground">Most loved by our customers</p>
          </div>
          <Link to="/products" className="hidden md:flex items-center gap-1 text-primary font-semibold text-sm hover:underline">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6">
          {bestSellers.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-primary py-12 md:py-20">
        <div className="container">
          <h2 className="text-2xl md:text-4xl font-heading font-bold text-primary-foreground text-center mb-10">
            Why Choose Shudh Organix?
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Leaf, title: "100% Natural", desc: "Chemical-free, preservative-free formulations" },
              { icon: Heart, title: "Handmade with Love", desc: "Every product crafted with care" },
              { icon: Shield, title: "Safe for All", desc: "Gentle on sensitive and baby skin" },
              { icon: Star, title: "Premium Quality", desc: "Only the finest natural ingredients" },
            ].map((item, i) => (
              <div key={i} className="text-center text-primary-foreground">
                <item.icon className="w-10 h-10 mx-auto mb-3 opacity-90" />
                <h3 className="font-heading font-semibold text-lg mb-1">{item.title}</h3>
                <p className="text-sm opacity-80">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container py-12 md:py-20 text-center">
        <h2 className="text-2xl md:text-4xl font-heading font-bold text-foreground mb-4">
          Want to Start Your Own Beauty Brand?
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto mb-8">
          Join our Cosmetics Masterclass — learn soap making, skincare formulation, and more. From beginner to advanced!
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/courses" className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition">
            Explore Courses
          </Link>
          <a
            href={getWhatsAppLink("Hi! I'm interested in the Cosmetics Masterclass courses.")}
            target="_blank"
            rel="noopener noreferrer"
            className="border-2 border-primary text-primary px-8 py-3 rounded-lg font-semibold hover:bg-primary/5 transition"
          >
            Enquire on WhatsApp
          </a>
        </div>
      </section>
    </main>

    <Footer />
    <WhatsAppFAB />
  </div>
);

export default Index;
