import CartItem from "@/components/CartItem";
import Payment from "@/components/Payment";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogFooter, DialogHeader, DialogTrigger, DialogTitle } from "@/components/ui/dialog";
import { useCart } from "@/context/CartContext";
import { ShoppingBag, ArrowRight } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

const AddToCart = () => {
    const { cartItems } = useCart();
    const [orderId, setOrderId] = useState<string>("");

    const [newQr, setNewQr] = useState<boolean>(false);

    async function handleCheckout() {
        const response = await fetch("http://localhost:4000/api/v1/orders", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                items: cartItems.map(item => ({
                    productId: item.id, quantity: item.quantity
                }))
            })
        });

        const data: any = response.ok ? await response.json() : await response.text();
        setOrderId(data.data._id);
    }
    
    // Compute total based on the first item's currency (assuming all are same for this specific small app)
    const totalAmount = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const currency = cartItems.length > 0 ? (cartItems[0].currency === 'USD' ? 'USD' : 'KHR') : 'USD';

    return (
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 animate-fade-in-up">
            <section className="flex-1 flex flex-col gap-6">
                <div>
                    <h1 className="text-3xl font-black text-white mb-2">Shopping Cart</h1>
                    <p className="text-zinc-400">Review your selected items.</p>
                </div>

                {cartItems.length === 0 ? (
                    <div className="glass-panel rounded-3xl p-12 flex flex-col items-center justify-center text-center gap-6 mt-4">
                        <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center">
                            <ShoppingBag className="w-10 h-10 text-zinc-500" />
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold text-white mb-2">Your cart is empty</h2>
                            <p className="text-zinc-500 max-w-sm">Looks like you haven't added anything to your cart yet. Let's find some great products!</p>
                        </div>
                        <Link to="/" className="mt-4 bg-primary hover:bg-white hover:text-black text-white font-bold py-3.5 px-8 rounded-xl transition-all duration-300">
                            Start Shopping
                        </Link>
                    </div>
                ) : (
                    <div className="flex flex-col gap-4">
                        {cartItems.map((item, index) => (
                            <div key={item.id} className={`delay-${(index % 5 + 1) * 100} animate-fade-in-up`} style={{ animationFillMode: 'both' }}>
                                <CartItem item={item} />
                            </div>
                        ))}
                    </div>
                )}
            </section>

            {cartItems.length > 0 && (
                <section className="w-full lg:w-[400px] flex-shrink-0 animate-fade-in-up delay-300" style={{ animationFillMode: 'both' }}>
                    <div className="glass-panel p-8 rounded-3xl sticky top-[100px]">
                        <h2 className="text-xl font-bold text-white mb-6">Order Summary</h2>
                        
                        <div className="flex flex-col gap-4 mb-6">
                            <div className="flex justify-between text-zinc-400">
                                <span>Subtotal</span>
                                <span className="text-white">{currency} {totalAmount.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between text-zinc-400">
                                <span>Shipping</span>
                                <span className="text-green-500">Free</span>
                            </div>
                            <div className="flex justify-between text-zinc-400">
                                <span>Tax</span>
                                <span>Calculated at checkout</span>
                            </div>
                        </div>

                        <div className="border-t border-white/10 pt-4 mb-8">
                            <div className="flex justify-between items-end">
                                <span className="text-zinc-300">Total</span>
                                <span className="text-3xl font-black text-white tracking-tight">{currency} {totalAmount.toLocaleString()}</span>
                            </div>
                        </div>

                        <Dialog>
                            <DialogTrigger asChild>
                                <Button 
                                variant="outline" 
                                className="w-full bg-white hover:bg-primary text-black hover:text-white font-bold py-4 px-6 rounded-xl flex items-center justify-center gap-2 transition-all duration-300 group"
                                onClick={handleCheckout}>
                                    Proceed to Checkout
                                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </Button>
                            </DialogTrigger>
                            <DialogHeader>
                                <DialogTitle className="text-lg">Complete Your Payment</DialogTitle>
                                {/* <CardDescription>Scan QR code to finish payment or wait for status update.</CardDescription> */}
                            </DialogHeader>
                            <DialogContent>
                                <div className="-mx-4 no-scrollbar overflow-y-auto px-4 py-5">
                                  <Payment orderId={orderId} isNewQr={newQr} />    
                                </div>
                                <DialogFooter className="flex gap-2">
                                <Button variant="outline" onClick={() => setNewQr(prev => !prev)}>New Qr Code</Button>
                                <DialogClose asChild>
                                    <Button variant="outline">Close</Button>
                                </DialogClose>
                            </DialogFooter>
                            </DialogContent>
                        </Dialog>
                    </div>
                </section>
            )}
        </div>
    )
}

export default AddToCart;