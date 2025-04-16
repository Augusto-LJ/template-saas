"use client";

import { useStripe } from "@/app/hooks/useStripe"

export default function Pagamentos() {
    const { createPaymentStripeCheckout, createSubscriptionStripeCheckout, handleCreateStripePortal } = useStripe()

    return (
        <div>
            <h1>Pagamentos</h1>
            <button className="border rounded-md px-1" onClick={() => createPaymentStripeCheckout({testeId: 123})}>Criar pagamento Stripe</button>
            <button className="border rounded-md px-1" onClick={() => createSubscriptionStripeCheckout({testeId: 123})}>Criar assinatura Stripe</button>
            <button className="border rounded-md px-1" onClick={handleCreateStripePortal}>Criar portal de pagamentos</button>
        </div>
    )
}