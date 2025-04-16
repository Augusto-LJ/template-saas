import "server-only"
import { db } from '@/app/lib/firebase';
import resend from "@/app/lib/resend";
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
    const userEmail = userRef.docs[0].data().email;

    await db.collection("users").doc(userId).update({
        subscriptionStatus: "inactive"
    });

    const { data, error } = await resend.emails.send({
        from: 'Acme <me@example.com>',
        to: [userEmail],
        subject: 'Assinatura cancelada com sucesso - Subject',
        text: 'Assinatura cancelada com sucesso - Text'
      })
    
    
      if (error) {
        console.error(error);
      }
    
      console.log(data)
}