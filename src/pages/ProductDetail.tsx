import { useParams, Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFAB from "@/components/WhatsAppFAB";
import { products, getWhatsAppLink } from "@/data/products";
import { MessageCircle, ArrowLeft, ShoppingCart } from "lucide-react";
import ProductCard from "@/components/ProductCard";

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 container py-20 text-center">
          <h1 className="text-2xl font-heading font-bold text-foreground mb-4">Product Not Found</h1>
          <Link to="/products" className="text-primary font-semibold hover:underline">← Back to Products</Link>
        </main>
        <Footer />
      </div>
    );
  }

  const whatsappMsg = `Hi! I'd like to order:\n\n*${product.name}*\nPrice: ₹${product.price}\n\nPlease share payment and delivery details.`;
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Breadcrumb */}
        <div className="container py-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-primary transition">Home</Link>
            <span>/</span>
            <Link to="/products" className="hover:text-primary transition">Products</Link>
            <span>/</span>
            <span className="text-foreground font-medium truncate">{product.name}</span>
          </div>
        </div>

        {/* Product Detail */}
        <section className="container pb-12 md:pb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12">
            {/* Image */}
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-card border border-border">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
                width={600}
                height={600}
              />
              {product.isBestSeller && (
                <span className="absolute top-4 left-4 bg-accent text-accent-foreground text-xs font-bold px-4 py-1.5 rounded-full">
                  Best Seller
                </span>
              )}
              {product.isFeatured && !product.isBestSeller && (
                <span className="absolute top-4 left-4 bg-primary text-primary-foreground text-xs font-bold px-4 py-1.5 rounded-full">
                  Featured
                </span>
              )}
            </div>

            {/* Info */}
            <div className="flex flex-col">
              <span className="text-sm text-accent font-semibold uppercase tracking-wide mb-2">{product.category}</span>
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-foreground mb-3">
                {product.name}
              </h1>
              <p className="text-muted-foreground mb-4 leading-relaxed">{product.description}</p>

              <div className="text-3xl md:text-4xl font-bold text-primary mb-6">₹{product.price}</div>

              {/* Order Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 mb-8">
                <a
                  href={getWhatsAppLink(whatsappMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3.5 rounded-xl font-semibold hover:opacity-90 transition text-base flex-1"
                >
                  <ShoppingCart className="w-5 h-5" />
                  Order on WhatsApp
                </a>
                <a
                  href={`tel:+919346896536`}
                  className="flex items-center justify-center gap-2 border-2 border-primary text-primary px-6 py-3.5 rounded-xl font-semibold hover:bg-primary/5 transition text-base"
                >
                  <MessageCircle className="w-5 h-5" />
                  Call to Order
                </a>
              </div>

              {/* Benefits */}
              <div className="mb-6">
                <h3 className="font-heading font-semibold text-lg text-foreground mb-3">Benefits</h3>
                <ul className="space-y-2">
                  {product.benefits.map((b, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="text-accent mt-0.5 shrink-0">✦</span> {b}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Best For */}
              <div>
                <h3 className="font-heading font-semibold text-lg text-foreground mb-3">Best For</h3>
                <div className="flex flex-wrap gap-2">
                  {product.bestFor.map((b, i) => (
                    <span key={i} className="text-xs bg-secondary text-secondary-foreground px-3 py-1.5 rounded-full font-medium">
                      {b}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Related Products */}
        {related.length > 0 && (
          <section className="bg-secondary/50 py-12 md:py-16">
            <div className="container">
              <h2 className="text-xl md:text-3xl font-heading font-bold text-foreground mb-8">You May Also Like</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                {related.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
      <WhatsAppFAB />
    </div>
  );
};

export default ProductDetail;
