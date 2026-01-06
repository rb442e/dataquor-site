import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { stripe, getPlanById, BillingInterval } from "@/lib/stripe";
import { authOptions } from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    const body = await request.json();
    const { planId, interval } = body as {
      planId: string;
      interval: BillingInterval;
    };

    // Get the plan
    const plan = getPlanById(planId as any);
    if (!plan) {
      return NextResponse.json({ error: "Invalid plan" }, { status: 400 });
    }

    // Enterprise plan - redirect to contact
    if (!plan.priceId[interval]) {
      return NextResponse.json(
        { error: "Please contact sales for enterprise pricing" },
        { status: 400 }
      );
    }

    // Create checkout session
    const checkoutSession = await stripe.checkout.sessions.create({
      mode: "subscription",
      payment_method_types: ["card"],
      line_items: [
        {
          price: plan.priceId[interval],
          quantity: 1,
        },
      ],
      success_url: `${process.env.NEXTAUTH_URL}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXTAUTH_URL}/checkout/cancel`,
      customer_email: session?.user?.email || undefined,
      metadata: {
        planId,
        interval,
        userId: (session?.user as { id?: string })?.id || "anonymous",
      },
      subscription_data: {
        metadata: {
          planId,
          interval,
        },
      },
      allow_promotion_codes: true,
      billing_address_collection: "required",
    });

    return NextResponse.json({ sessionId: checkoutSession.id, url: checkoutSession.url });
  } catch (error) {
    console.error("Stripe checkout error:", error);
    return NextResponse.json(
      { error: "Failed to create checkout session" },
      { status: 500 }
    );
  }
}

