import { auth } from "@/app/lib/auth";
import stripe from "@/app/lib/stripe";
import { getOrCreateCustomer } from "@/app/server/stripe/get-customer-id";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    const { testeId } = await req.json(); //Não passar informações sensíveis 

    const price = process.env.STRIPE_SUBSCRIPTION_PRICE_ID;

    if (!price) {
        return NextResponse.json({ error: "Preço não foi encontrado" }, { status: 500 });
    }

    const session = await auth();
    const userId = session?.user?.id;
    const userEmail = session?.user?.email;

    if (!userId || !userEmail)
        return NextResponse.json({ error: "Não autorizado" }, { status: 401 });

    const customerId = await getOrCreateCustomer(userId, userEmail);

    const metadata = {
        testeId,
    }

    try {
        const session = await stripe.checkout.sessions.create({
            line_items: [{price, quantity: 1}],
            mode: "subscription",
            payment_method_types: ["card"],
            success_url: `${req.headers.get("origin")}/success`,
            cancel_url: `${req.headers.get("origin")}/`,
            ...(userEmail && {customer_email: userEmail}),
            metadata,
            customer: customerId
        });

        if (!session.url)
            return NextResponse.json(
                { error: "URL da sessão não foi encontrada" },
                { status: 500 }
            );

        return  NextResponse.json({ sessionId: session.id }, { status: 200 });
    } catch (error) {
        console.error(error);
        return NextResponse.error();
    }

}