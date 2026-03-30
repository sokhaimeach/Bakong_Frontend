import { useCart } from "@/context/CartContext";
import type { ProductInterface } from "@/models/product";
import { ShoppingBag } from "lucide-react";

export function CardImage({ product }: { product: ProductInterface }) {
  const { addToCart } = useCart();

  return (
    <div className="group relative w-full aspect-[4/5] rounded-[2rem] overflow-hidden bg-[#0a0a0f] border border-white/5 transition-all duration-500 hover:shadow-[0_0_40px_-10px_rgba(229,62,62,0.2)] hover:-translate-y-2">
      {/* Image Background */}
      <img
        src={product.images[0]}
        alt={product.name}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100"
      />
      
      {/* Gradient Overlay for Text Readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#050508] via-[#050508]/60 to-transparent opacity-90 transition-opacity duration-300" />
      
      {/* Base Gradient Highlight */}
      <div className="absolute -bottom-10 left-0 right-0 h-40 bg-primary/20 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Price Badge - Top Right */}
      <div className="absolute top-5 right-5 glass-panel px-4 py-1.5 rounded-full z-20 border border-white/10 shadow-lg">
        <span className="font-bold text-white tracking-wider">
          {product.currency === 'USD' ? '$' : '៛'}{product.price}
        </span>
      </div>

      {/* Content Bottom */}
      <div className="absolute bottom-0 left-0 right-0 p-6 z-20 flex flex-col gap-3 translate-y-6 group-hover:translate-y-0 transition-transform duration-500">
        <div>
          <h3 className="text-2xl font-black text-white leading-tight mb-1">{product.name}</h3>
          <p className="text-zinc-400 text-sm line-clamp-2 h-0 opacity-0 group-hover:h-auto group-hover:opacity-100 transition-all duration-500">
            {product.description}
          </p>
        </div>
        
        <button 
          onClick={() => addToCart(product)}
          className="w-full mt-2 bg-primary/90 backdrop-blur-md hover:bg-white hover:text-black text-white font-bold py-3.5 px-6 rounded-xl flex items-center justify-center gap-2 transition-all duration-300 shadow-lg active:scale-95 opacity-0 group-hover:opacity-100 border border-white/10"
        >
          <ShoppingBag className="w-5 h-5" />
          Add to Cart
        </button>
      </div>
    </div>
  )
}
