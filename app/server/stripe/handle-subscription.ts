import { db } from '@/app/lib/firebase';
import resend from "@/app/lib/resend";
import "server-only"
import Stripe from "stripe";

export async function handleStripeSubscription(event: Stripe.CheckoutSessionCompletedEvent) {
    if (event.data.object.payment_status === "paid") {
        console.log("Pagamento realizado com sucesso. IMPLEMENTAR: Liberar acesso do usuário");

        const metadata = event.data.object.metadata;

        const userId = metadata?.userId;
        const userEmail = event.data.object.customer_email || event.data.object.customer_details?.email;

        if (!userId || !userEmail){
            console.error("userId ou userEmail não encontrado");
            return;
        }

        await db.collection("users").doc(userId).update({
            stripeSubscriptionId: event.data.object.subscription,
            subscriptionStatus: "active"
        });

        const { data, error } = await resend.emails.send({
            from: 'Acme <me@example.com>',
            to: [userEmail],
            subject: 'Assinatura ativada com sucesso - Subject',
            text: 'Assinatura ativada com sucesso - Text'
          })
      
          if (error) {
            console.error(error);
          }
      
          console.log(data)
    }

    
}