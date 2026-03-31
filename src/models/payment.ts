export interface PaymentInterface {
    _id: string;
    orderId: string;
    qr: string;
    expiration: number;
    currency: "KHR" | "USD";
    amount: number;
    status: "PENDING";
    createdAt: "2026-03-31T05:33:26.642Z";
}
