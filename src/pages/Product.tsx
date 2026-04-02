import { CardImage } from "@/components/Card";
import { useEffect, useState } from "react";
import type { ProductInterface } from "@/models/product";
import { environment } from "../../environment/environment";

const Product = () => {
    const [products, setProducts] = useState<ProductInterface[]>([]);

    useEffect(() => {
        fetchProduct();
    }, []);

    const fetchProduct = async () => {
        try {
            const response = await fetch(`${environment.apiUrl}/products`);
            const data = await response.json();
            setProducts(data.data || []);
        } catch (error) {
            console.error("Failed to fetch products", error);
        }
    }
    
    return (
        <div className="flex flex-col gap-12 animate-fade-in-up">
            <section className="relative w-full rounded-3xl overflow-hidden glass-panel border-white/5 p-8 md:p-16 flex flex-col items-center justify-center text-center">
                <div className="absolute inset-0 bg-primary/5 pointer-events-none" />
                <h1 className="text-4xl md:text-6xl font-black tracking-tight text-white mb-4 relative z-10">
                    Discover Premium <span className="text-primary italic">Goods.</span>
                </h1>
                <p className="text-lg md:text-xl text-zinc-400 max-w-2xl relative z-10">
                    A curated selection of high-end items, exclusively on Bakong Payment.
                </p>
            </section>
            
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 pb-20">
                {products.length === 0 ? (
                    Array.from({length: 6}).map((_, i) => (
                        <div key={i} className="animate-pulse bg-white/5 rounded-[2rem] aspect-[3/4] w-full" />
                    ))
                ) : (
                    products.map((product, index) => (
                        <div key={product._id} className={`delay-${(index % 5 + 1) * 100} animate-fade-in-up`} style={{ animationFillMode: 'both' }}>
                            <CardImage product={product} />
                        </div>
                    ))
                )}
            </section>
        </div>
    )
}

export default Product;