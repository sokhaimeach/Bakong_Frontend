import type { ItemInterface } from "@/models/itemInterface";
import { useCart } from "@/context/CartContext";
import { Minus, Plus, Trash2 } from "lucide-react";

const CartItem = ({ item }: { item: ItemInterface }) => {
    const { decreaseQuantity, increaseQuantity, removeFromCart } = useCart();
    const currency = item.currency === 'USD' ? 'USD' : 'KHR';
    
    return (
        <div className="glass-panel p-4 pr-6 rounded-2xl flex flex-col sm:flex-row items-center gap-6 group hover:bg-white/5 transition-colors duration-300 border border-white/5 hover:border-white/10">
            <div className="w-full sm:w-28 h-28 flex-shrink-0 rounded-xl overflow-hidden bg-[#050508]">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            </div>
            
            <div className="flex-1 flex flex-col justify-between h-full w-full">
                <div className="flex justify-between items-start mb-4 sm:mb-0">
                    <div>
                        <h2 className="text-xl font-bold text-white mb-1">{item.name}</h2>
                        <p className="text-primary font-medium">{currency} {item.price}</p>
                    </div>
                    
                    <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-zinc-500 hover:text-destructive hover:bg-destructive/10 p-2 rounded-lg transition-colors cursor-pointer"
                        title="Remove item"
                    >
                        <Trash2 className="w-5 h-5" />
                    </button>
                </div>
                
                <div className="flex justify-between items-center mt-auto">
                    <p className="text-sm text-zinc-400">Total <span className="text-white font-semibold">{currency} {item.price * item.quantity}</span></p>
                    
                    <div className="flex items-center gap-3 bg-black/40 rounded-full px-2 py-1 border border-white/5">
                        <button 
                            onClick={() => decreaseQuantity(item.id)}
                            className="bg-white/5 hover:bg-white/15 text-white w-8 h-8 rounded-full flex items-center justify-center transition-colors disabled:opacity-50"
                        >
                            <Minus className="w-4 h-4" />
                        </button>
                        
                        <span className="text-white font-bold w-6 text-center">{item.quantity}</span>
                        
                        <button 
                            onClick={() => increaseQuantity(item.id)}
                            className="bg-white/5 hover:bg-white/15 text-white w-8 h-8 rounded-full flex items-center justify-center transition-colors"
                        >
                            <Plus className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CartItem;