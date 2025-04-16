import { db } from '@/app/lib/firebase';
import "server-only"
import Stripe from "stripe";

export async function handleStripeSubscription(event: Stripe.CheckoutSessionCompletedEvent) {
    if (event.data.object.payment_status === "paid") {
        console.log("Pagamento realizado com sucesso. IMPLEMENTAR: Liberar acesso do usuário");

        const metadata = event.data.object.metadata;

        const userId = metadata?.userId;

        if (!userId){
            console.error("userId não encontrado");
            return;
        }

        await db.collection("users").doc(userId).update({
            stripeSubscriptionId: event.data.object.subscription,
            subscriptionStatus: "active"
        });
    }

    
}