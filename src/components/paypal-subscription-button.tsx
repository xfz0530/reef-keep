"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { PayPalScriptProvider, PayPalButtons, ReactPayPalScriptOptions } from "@paypal/react-paypal-js";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

// IMPORTANT: Replace with your actual PayPal Client ID
const PAYPAL_CLIENT_ID = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID || "test";

const paypalOptions: ReactPayPalScriptOptions = {
  clientId: PAYPAL_CLIENT_ID,
  currency: "USD",
  intent: "capture",
};

export default function PayPalSubscriptionButton() {
  const router = useRouter();
  const [isProcessing, setIsProcessing] = useState(false);

  return (
    <Card className="w-full max-w-md bg-card border-border glow-card mx-auto">
      <CardHeader>
        <CardTitle className="text-xl text-primary">Pro Subscription</CardTitle>
        <CardDescription>
          Unlock unlimited tanks and advanced features.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-baseline justify-center">
          <span className="text-3xl font-bold text-foreground">$4.99</span>
          <span className="text-muted-foreground ml-1">/ month</span>
        </div>

        <div className="relative min-h-[150px] flex items-center justify-center">
          {isProcessing && (
            <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-background/80 backdrop-blur-sm rounded-md">
              <Loader2 className="h-8 w-8 animate-spin text-primary mb-2" />
              <p className="text-sm font-medium text-foreground">Processing payment...</p>
            </div>
          )}

          <PayPalScriptProvider options={paypalOptions}>
            <PayPalButtons
              style={{
                shape: "rect",
                color: "gold",
                layout: "vertical",
                label: "subscribe",
              }}
              createOrder={(data, actions) => {
                return actions.order.create({
                  intent: "CAPTURE",
                  purchase_units: [
                    {
                      description: "Reef Keep Pro Subscription",
                      amount: {
                        currency_code: "USD",
                        value: "4.99",
                      },
                    },
                  ],
                });
              }}
              onApprove={async (data, actions) => {
                if (!actions.order) return;
                
                try {
                  setIsProcessing(true);
                  const details = await actions.order.capture();
                  
                  if (details.status === "COMPLETED") {
                    // Payment successful, update database
                    const { data: { user } } = await supabase.auth.getUser();

                    if (user) {
                      const { error } = await supabase
                        .from("profiles")
                        .update({
                          is_pro: true,
                          updated_at: new Date().toISOString(),
                          // store subscription_id if available from details
                          subscription_id: details.id 
                        })
                        .eq("id", user.id);

                      if (error) throw error;

                      toast.success("Welcome to Pro!", {
                        description: "Your subscription has been activated successfully.",
                        duration: 3000,
                      });

                      // Redirect after delay
                      setTimeout(() => {
                        router.push("/dashboard");
                      }, 2000);
                    } else {
                      toast.error("User not found", {
                        description: "Please log in to activate your subscription.",
                      });
                    }
                  }
                } catch (error) {
                  console.error("Payment Error:", error);
                  toast.error("Payment Failed", {
                    description: "Something went wrong while processing your subscription.",
                  });
                } finally {
                  setIsProcessing(false);
                }
              }}
              onError={(err) => {
                console.error("PayPal Error:", err);
                toast.error("Payment Error", {
                  description: "There was an issue connecting to PayPal.",
                });
              }}
              onCancel={() => {
                toast.info("Payment Cancelled", {
                  description: "You have cancelled the subscription process.",
                });
              }}
            />
          </PayPalScriptProvider>
        </div>
      </CardContent>
    </Card>
  );
}
