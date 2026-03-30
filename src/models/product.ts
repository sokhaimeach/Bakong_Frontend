export interface ProductInterface {
    _id: string;
    name: string;
    price: number;
    description: string;
    currency: 'USD' | 'KHR';
    images: string[];
    stock: number;
}