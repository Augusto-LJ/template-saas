import stripe from "@/app/lib/stripe"
import { NextRequest, NextResponse } from "next/server"
import { headers } from "next/headers"
import { handleStripeCancelSubscription } from "@/app/server/stripe/handle-cancel";
import { handleStripePayment } from "@/app/server/stripe/handle-payment";
import { handleStripeSubscription } from "@/app/server/stripe/handle-subscription";

const secret = process.env.STRIPE_WEBHOOK_SECRET;

export async function POST(req: NextRequest) {
    try {
        const body = await req.text();
        const headerList = await headers();
        const signature = headerList.get("stripe-signature");

        if (!signature || !secret) {
            return NextResponse.json({ error: "Assinatura ou segredo não são válidos" }, { status: 400 });
        }

        const event = stripe.webhooks.constructEvent(body, signature, secret);

        switch (event.type){
            case 'checkout.session.completed': // Pagamento realizado se status = paid
                const metadata = event.data.object.metadata;
 
                if (metadata?.price === process.env.STRIPE_PRODUCT_PRICE_ID)
                    await handleStripePayment(event);
                
                if (metadata?.price === process.env.STRIPE_SUBSCRIPTION_PRICE_ID)
                    await handleStripeSubscription(event);
                break;
            case 'checkout.session.expired': // Expirou o tempo de pagamento
                console.log('IMPLEMENTAR: Enviar um email para o usuário avisando que o pagamento expirou.');
                break;
            case 'checkout.session.async_payment_succeeded': // Boleto pago
                console.log('IMPLEMENTAR: Enviar um email para o usuário avisando que o pagamento foi realizado');
                break;
            case 'checkout.session.async_payment_failed': // Boleto falhou
                console.log('IMPLEMENTAR: Enviar um email para o usuário avisando que o pagamento falhou.');
                break;
            case 'customer.subscription.created': // Criou assinatura
                console.log('IMPLEMENTAR: Mensagem de boas vindas porque acabou de assinar');
                break;
            case 'customer.subscription.deleted': // Cancelou a assinatura
                await handleStripeCancelSubscription(event);
                break;
            default:
                console.log(`Tipo de evento não tratado: ${event.type}`);
        }

        return NextResponse.json({ message: "Webhook recebido"}, { status: 200 });
    } catch (error) {        
        console.error(error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}

