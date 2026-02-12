import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Check } from "lucide-react"

import PayPalSubscriptionButton from "@/components/paypal-subscription-button"

export default function PricingPage() {
  return (
    <div className="container mx-auto py-16 px-4">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold tracking-tight text-foreground glow-text mb-4">
          Simple, Transparent Pricing
        </h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Choose the plan that fits your reef keeping needs. Upgrade anytime as your tank collection grows.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {/* Free Plan */}
        <Card className="bg-card border-border flex flex-col">
          <CardHeader>
            <CardTitle className="text-2xl">Free Hobbyist</CardTitle>
            <CardDescription>Perfect for single tank owners</CardDescription>
          </CardHeader>
          <CardContent className="flex-1">
            <div className="text-4xl font-bold mb-6">$0<span className="text-lg font-normal text-muted-foreground">/mo</span></div>
            <ul className="space-y-3">
              <li className="flex items-center text-muted-foreground">
                <Check className="h-4 w-4 text-primary mr-2" />
                1 Tank Limit
              </li>
              <li className="flex items-center text-muted-foreground">
                <Check className="h-4 w-4 text-primary mr-2" />
                Basic Equipment Tracking
              </li>
              <li className="flex items-center text-muted-foreground">
                <Check className="h-4 w-4 text-primary mr-2" />
                Manual Maintenance Logs
              </li>
              <li className="flex items-center text-muted-foreground">
                <Check className="h-4 w-4 text-primary mr-2" />
                Community Support
              </li>
            </ul>
          </CardContent>
          <CardFooter>
            <Button className="w-full" variant="outline">Get Started</Button>
          </CardFooter>
        </Card>

        {/* Pro Plan */}
        <Card className="glow-card bg-card border-primary/20 flex flex-col relative overflow-hidden">
          <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-bl-lg">
            POPULAR
          </div>
          <CardHeader>
            <CardTitle className="text-2xl text-primary">Pro Reef Master</CardTitle>
            <CardDescription>For serious collectors & fraggers</CardDescription>
          </CardHeader>
          <CardContent className="flex-1">
            <div className="text-4xl font-bold mb-6 text-foreground">$9.99<span className="text-lg font-normal text-muted-foreground">/mo</span></div>
            <ul className="space-y-3">
              <li className="flex items-center text-foreground">
                <Check className="h-4 w-4 text-primary mr-2" />
                Unlimited Tanks
              </li>
              <li className="flex items-center text-foreground">
                <Check className="h-4 w-4 text-primary mr-2" />
                Advanced Parameter Charting
              </li>
              <li className="flex items-center text-foreground">
                <Check className="h-4 w-4 text-primary mr-2" />
                Automated Maintenance Schedules
              </li>
              <li className="flex items-center text-foreground">
                <Check className="h-4 w-4 text-primary mr-2" />
                Equipment Lifetime Predictions
              </li>
              <li className="flex items-center text-foreground">
                <Check className="h-4 w-4 text-primary mr-2" />
                Priority Support
              </li>
            </ul>
          </CardContent>
          <CardFooter className="flex flex-col gap-4">
            <PayPalSubscriptionButton />
            <p className="text-xs text-center text-muted-foreground">
              Secure payment via PayPal. Cancel anytime.
            </p>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}
