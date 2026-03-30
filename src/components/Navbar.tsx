import { ShoppingCart, Compass } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useCart } from "@/context/CartContext";

const Navbar = () => {
    const { totalItems } = useCart();
    const location = useLocation();

    return (
        <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 lg:px-8 pt-4">
            <nav className="mx-auto max-w-7xl glass-nav rounded-2xl h-[70px] px-6 flex justify-between items-center transition-all duration-300">
                <Link to="/" className="flex items-center gap-2 group">
                    <div className="bg-primary/20 p-2 rounded-xl group-hover:bg-primary/30 transition-colors">
                        <Compass className="w-6 h-6 text-primary" />
                    </div>
                    <span className="text-xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60">
                        BAKONG<span className="text-primary">.</span>
                    </span>
                </Link>

                <ul className="hidden md:flex items-center gap-8">
                    <li>
                        <Link 
                            to="/" 
                            className={`text-sm font-medium transition-colors hover:text-white ${location.pathname === '/' ? 'text-white' : 'text-zinc-400'}`}
                        >
                            Explore
                        </Link>
                    </li>
                </ul>

                <div className="flex items-center">
                    <Link to="/cart" className="relative group">
                        <div className="flex items-center justify-center bg-white/5 hover:bg-white/10 border border-white/10 rounded-full w-12 h-12 transition-all duration-300 group-hover:scale-105">
                            <ShoppingCart className={`w-5 h-5 transition-colors ${totalItems > 0 ? 'text-white' : 'text-zinc-400 group-hover:text-white'}`} />
                        </div>
                        {totalItems > 0 && (
                            <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-[10px] font-bold rounded-full min-w-[20px] h-[20px] px-1 flex items-center justify-center ring-4 ring-[#0d0d12] animate-in zoom-in">
                                {totalItems}
                            </span>
                        )}
                    </Link>
                </div>
            </nav>
        </header>
    )
}

export default Navbar;