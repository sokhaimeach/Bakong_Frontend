import { createContext, useContext, useState } from "react";
import type { ItemInterface } from "@/models/itemInterface";
import type { ProductInterface } from "@/models/product";
import type { CartContextInterface } from "@/models/cartContextInterface";

const CartContext = createContext<CartContextInterface>({} as CartContextInterface);

const CartProvider = ({ children }: { children: React.ReactNode }) => {
    const [cartItems, setCartItems] = useState<ItemInterface[]>([]);

    const addToCart = (product: ProductInterface) => {
        setCartItems(prev => {
            const existingItem = prev.find((item) => item.id === product._id);
            if(existingItem) {
                return prev.map((item) => item.id==product._id? 
                    {...item, quantity: item.quantity + 1}: item);
            }

            return [...prev, {id: product._id, name: product.name, price: product.price, currency: product.currency, image: product.images[0], quantity: 1}];
        });
    };

    const decreaseQuantity = (id: string) => {
        setCartItems(prev => {
            const existingItem = prev.find(item => item.id === id);
            if(existingItem?.quantity === 1) {
                return prev.filter(item => item.id !== id);
            }

            return prev.map(item => item.id === id ?
                {...item, quantity: item.quantity - 1} 
                : item
            );
        });
    };

    const increaseQuantity = (id: string) => {
        setCartItems(prev => (
            prev.map(item => item.id === id ?
                {...item, quantity: item.quantity + 1}
                : item
            )
        ));  
    }

    const removeFromCart = (id: string) => {
        setCartItems(prev => prev.filter(item => item.id !== id));
    }

    const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);

    const clearCart = () => {
        setCartItems([]);
    }

    return (
        <CartContext.Provider value={{
            cartItems,
            addToCart,
            decreaseQuantity,
            increaseQuantity,
            removeFromCart,
            totalItems,
            clearCart
        }}>
            {children}
        </CartContext.Provider>
    )
}

export default CartProvider;

export function useCart() {
    return useContext(CartContext);
}