import type { ItemInterface } from "./itemInterface";
import type { ProductInterface } from "./product";

export interface CartContextInterface {
    cartItems: ItemInterface[];
    addToCart: (product: ProductInterface) => void;
    decreaseQuantity: (id: string) => void;
    increaseQuantity: (id: string) => void;
    removeFromCart: (id: string) => void;
    totalItems: number;
    clearCart: () => void;
}