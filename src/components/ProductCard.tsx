import { Link } from "react-router-dom";
import type { Product } from "@/data/products";
import { getWhatsAppLink } from "@/data/products";
import { ShoppingCart } from "lucide-react";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const whatsappMsg = `Hi! I'd like to order:\n\n*${product.name}*\nPrice: ₹${product.price}\n\nPlease share payment and delivery details.`;

  return (
    <div className="group bg-card rounded-xl overflow-hidden shadow-elegant hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 border border-border flex flex-col h-full min-w-0">
      <Link to={`/product/${product.id}`} className="block relative aspect-square overflow-hidden shrink-0">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          width={600}
          height={600}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {product.isBestSeller && (
          <span className="absolute top-2 left-2 bg-accent text-accent-foreground text-[10px] md:text-xs font-bold px-2 md:px-3 py-0.5 md:py-1 rounded-full">
            Best Seller
          </span>
        )}
        {product.isFeatured && !product.isBestSeller && (
          <span className="absolute top-2 left-2 bg-primary text-primary-foreground text-[10px] md:text-xs font-bold px-2 md:px-3 py-0.5 md:py-1 rounded-full">
            Featured
          </span>
        )}
      </Link>
      <div className="p-2 md:p-4 flex flex-col flex-1 min-w-0">
        <Link to={`/product/${product.id}`} className="flex-1 min-w-0">
          <h3 className="font-heading font-semibold text-foreground text-xs md:text-lg leading-snug mb-0.5 md:mb-1 line-clamp-2 hover:text-primary transition">
            {product.name}
          </h3>
          <p className="text-[10px] md:text-xs text-muted-foreground mb-1.5 md:mb-2 line-clamp-2">{product.description}</p>
        </Link>
        <div className="flex items-center justify-between mt-auto pt-1 gap-1">
          <span className="text-sm md:text-xl font-bold text-primary shrink-0">₹{product.price}</span>
          <a
            href={getWhatsAppLink(whatsappMsg)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 bg-primary text-primary-foreground px-2 md:px-4 py-1 md:py-2 rounded-md md:rounded-lg text-[10px] md:text-sm font-semibold hover:opacity-90 transition shrink-0"
          >
            <ShoppingCart className="w-3 h-3 md:w-4 md:h-4" />
            Order
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
