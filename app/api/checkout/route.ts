
import { NextResponse } from "next/server";

const PRODUCT_IDS = {
  complete: "prod_4VjciAVLgZixHtkADeN0ed",
  audio: "prod_5Os7OB7hPaTzOgGRMNCHUh",
  ebook: "prod_3kVXk8r6qwIApymQHjABCh",
} as const;

type Edition = keyof typeof PRODUCT_IDS;

export async function POST(request: Request) {
  try {
    const apiKey = process.env.CREEM_API_KEY;

    if (!apiKey) {
      console.error("CREEM_API_KEY is missing.");

      return NextResponse.json(
        { error: "Payment service is not configured." },
        { status: 500 }
      );
    }

    const body = await request.json();
    const edition = body.edition;

    if (
      typeof edition !== "string" ||
      !Object.prototype.hasOwnProperty.call(PRODUCT_IDS, edition)
    ) {
      return NextResponse.json(
        { error: "Invalid product edition." },
        { status: 400 }
      );
    }

    const productId = PRODUCT_IDS[edition as Edition];

    const creemResponse = await fetch(
      "https://api.creem.io/v1/checkouts",
      {
        method: "POST",
        headers: {
          "x-api-key": apiKey,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          product_id: productId,
          units: 1,
          request_id: crypto.randomUUID(),
        }),
        cache: "no-store",
      }
    );

    const data = await creemResponse.json();

    if (!creemResponse.ok) {
      console.error("Creem API error:", data);

      return NextResponse.json(
        { error: "Unable to create checkout session." },
        { status: 502 }
      );
    }

    if (typeof data.checkout_url !== "string") {
      console.error("Invalid Creem checkout response:", data);

      return NextResponse.json(
        { error: "Invalid checkout response." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      checkoutUrl: data.checkout_url,
    });
  } catch (error) {
    console.error("Checkout route error:", error);

    return NextResponse.json(
      { error: "Something went wrong while creating checkout." },
      { status: 500 }
    );
  }
}
