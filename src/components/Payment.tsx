    import { useEffect, useState } from "react";
    import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "./ui/card";
    import type { PaymentInterface } from "@/models/payment";
    import QRCodeModule from "react-qr-code";
import { useCart } from "@/context/CartContext";

    const QRCode = (QRCodeModule as any).default || QRCodeModule;

    const Payment = ({orderId, isNewQr=false}:{orderId: string, isNewQr: boolean}) => {
        const [count, setCount] = useState(300);
        const [paymentData, setPaymentData] = useState<PaymentInterface>({} as PaymentInterface);
        const minutes = String(Math.floor(count / 60)).padStart(2, '0');
        const seconds = String(count % 60).padStart(2, '0');

        const [isPaid, setPaid] = useState<boolean>(false);

        const { clearCart } = useCart();

        useEffect(() => {
            if (!orderId) return;

            if (isNewQr) {
                setCount(300);
            }
            requestPayment();
        }, [orderId, isNewQr]);

        useEffect(() => {
            if (!paymentData || !paymentData._id || isPaid) return;

            const statusInterval = setInterval(() => {
                checkPaymentStatus(paymentData._id);
            }, 3000);

            return () => clearInterval(statusInterval);
        }, [paymentData, isPaid]);

        useEffect(() => {
            if (isPaid || count <= 0) return;

            const timer = setTimeout(() => {
                setCount(prevCount => prevCount - 1);
            }, 1000);

            return () => clearTimeout(timer);
        }, [count, isPaid]);

        const requestPayment = async () => {
            if (!orderId) return;

            const response = await fetch("http://localhost:4000/api/v1/payments", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    orderId: orderId,
                })
            });

            const data: any = response.ok ? await response.json() : await response.text();
            setPaymentData(data?.data ?? ({} as PaymentInterface));
        }

        const checkPaymentStatus = async (paymentId: string) => {
            const response = await fetch(`http://localhost:4000/api/v1/payments/${paymentId}/status`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json"
                }
            });

            const data: any = response.ok ? await response.json() : await response.text();

            if (data?.data?.status === "PAID") {
                
                setPaid(true);
                setTimeout(() => clearCart(), 5000);
            }
        }

        if (!orderId) {
            return (
                <Card size="sm" className="mx-auto w-full max-w-sm">
                    <CardHeader className="space-y-1 flex flex-col items-center">
                        <CardTitle>No order selected</CardTitle>
                        <CardDescription>Please click checkout to generate an order before payment.</CardDescription>
                    </CardHeader>
                </Card>
            );
        }

        return (
        <Card size="sm" className="mx-auto w-full max-w-sm">
            <CardHeader className="space-y-1 flex flex-col items-center">
                <img className="rounded-sm"
                src="https://www.sbilhbank.com.kh/wp-content/uploads/2022/10/Bakong-Banner.png" alt="" />
                <CardTitle>Bakong Payment</CardTitle>
                <CardTitle>{paymentData ? (paymentData.currency+' '+paymentData.amount):'00'}</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center">
                {!isPaid ?    
                    <div>
                    {paymentData.qr && count > 0 ? 
                    <div className="bg-white h-55 w-55 rounded-sm flex items-center justify-center">
                        <QRCode value={paymentData.qr} size={200} />
                    </div>
                    : <p className="h-55 w-55 text-center text-red-400">QrCode expired, Please request new Qr code</p>
                    }
                    <CardDescription className="mt-2">
                        {`This QR code will expire in ${minutes}:${seconds}`}
                    </CardDescription>
                    </div>
                : <p className="text-green-500 text-center font-bold h-55 w-55">Payment Successful! Thank you for your purchase.</p>
                }
            </CardContent>
        </Card>
        )
    };

    export default Payment;