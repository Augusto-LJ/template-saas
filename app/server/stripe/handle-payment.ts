import "server-only"
import { db } from '@/app/lib/firebase';
import Stripe from "stripe";
import resend from "@/app/lib/resend";

export async function handleStripePayment(event: Stripe.CheckoutSessionCompletedEvent) {
    if (event.data.object.payment_status === "paid") {
        console.log("Pagamento realizado com sucesso. IMPLEMENTAR: Enviar e-mail sobre compra");

        const metadata = event.data.object.metadata;
        const userEmail = event.data.object.customer_email || event.data.object.customer_details?.email;

        const userId = metadata?.userId;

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
            subject: 'Pagamento realizado com sucesso - Subject',
            text: 'Pagamento realizado com sucesso - Text'
          })
      
          if (error) {
            console.error(error);
          }
      
          console.log(data)
        
    }
}