import "server-only"
import { db } from '@/app/lib/firebase';
import Stripe from "stripe";

export async function handleStripeCancelSubscription(event: Stripe.CustomerSubscriptionDeletedEvent) {
    console.log("Cancelou assinatura. IMPLEMENTAR: Enviar e-mail sobre cancelamento e pedindo feedback");

    const customerId = event.data.object.customer;

    const userRef = await db.collection("users").where("stripeCustomerId", "==", customerId).get();

    if (userRef.empty){
        console.error("Usuário não encontrado");
        return;
    }

    const userId = userRef.docs[0].id;

    await db.collection("users").doc(userId).update({
        subscriptionStatus: "inactive"
    })
}