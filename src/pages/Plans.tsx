
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, CreditCard } from "lucide-react";
import { useState } from "react";

interface PlanFeature {
  text: string;
  available: boolean;
}

interface PricingPlan {
  name: string;
  description: string;
  monthlyPrice: number;
  yearlyPrice: number;
  features: PlanFeature[];
  popular?: boolean;
}

const plans: PricingPlan[] = [
  {
    name: "স্মল",
    description: "ছোট ব্যবসায় বা ব্যক্তিগত ব্যবহারের জন্য উপযুক্ত",
    monthlyPrice: 999,
    yearlyPrice: 9999,
    features: [
      { text: "১০০টি অনুসন্ধান / মাস", available: true },
      { text: "৫ জন ব্যবহারকারী", available: true },
      { text: "বেসিক রিপোর্টিং", available: true },
      { text: "আপি অ্যাকসেস", available: false },
      { text: "ডেটা এক্সপোর্ট", available: false },
      { text: "২৪/৭ সাপোর্ট", available: false },
    ],
  },
  {
    name: "বিজনেস",
    description: "উন্নত পরিসেবা সহ বড় ব্যবসার জন্য উপযুক্ত",
    monthlyPrice: 2999,
    yearlyPrice: 29999,
    popular: true,
    features: [
      { text: "৫০০টি অনুসন্ধান / মাস", available: true },
      { text: "২০ জন ব্যবহারকারী", available: true },
      { text: "অ্যাডভান্সড রিপোর্টিং", available: true },
      { text: "আপি অ্যাকসেস", available: true },
      { text: "ডেটা এক্সপোর্ট", available: true },
      { text: "২৪/৭ সাপোর্ট", available: false },
    ],
  },
  {
    name: "এন্টারপ্রাইজ",
    description: "বড় প্রতিষ্ঠান এবং সংস্থার জন্য কাস্টম সমাধান",
    monthlyPrice: 4999,
    yearlyPrice: 49999,
    features: [
      { text: "অসীম অনুসন্ধান", available: true },
      { text: "অসীম ব্যবহারকারী", available: true },
      { text: "কাস্টম রিপোর্টিং", available: true },
      { text: "আপি অ্যাকসেস", available: true },
      { text: "ডেটা এক্সপোর্ট", available: true },
      { text: "২৪/৭ প্রিমিয়াম সাপোর্ট", available: true },
    ],
  },
];

const Plans = () => {
  const [billing, setBilling] = useState<"monthly" | "yearly">("monthly");

  return (
    <div className="space-y-6">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <h1 className="text-3xl font-bold font-heading">আমাদের মূল্য পরিকল্পনা</h1>
        <p className="text-muted-foreground">
          আপনার ব্যবসার আকার অনুযায়ী উপযুক্ত প্ল্যান বেছে নিন। যেকোন সময় আপগ্রেড বা ডাউনগ্রেড করতে পারবেন।
        </p>
        
        <div className="flex items-center justify-center space-x-4 mt-6">
          <Button
            variant={billing === "monthly" ? "default" : "outline"}
            onClick={() => setBilling("monthly")}
            className="font-medium"
          >
            মাসিক
          </Button>
          <Button
            variant={billing === "yearly" ? "default" : "outline"}
            onClick={() => setBilling("yearly")}
            className="font-medium"
          >
            বার্ষিক <span className="ml-1 text-xs bg-primary/20 px-2 py-0.5 rounded-full">২০% ছাড়</span>
          </Button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <Card 
            key={plan.name}
            className={`relative flex flex-col border-2 ${
              plan.popular 
                ? "border-primary shadow-lg shadow-primary/10" 
                : "border-border"
            }`}
          >
            {plan.popular && (
              <div className="absolute top-0 right-0 -translate-y-1/2 px-3 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-full">
                সর্বাধিক জনপ্রিয়
              </div>
            )}
            <CardHeader>
              <CardTitle className="font-heading">{plan.name}</CardTitle>
              <CardDescription className="mt-2">{plan.description}</CardDescription>
              <div className="mt-4">
                <span className="text-3xl font-bold font-heading">
                  ৳{billing === "monthly" ? plan.monthlyPrice : plan.yearlyPrice}
                </span>
                <span className="text-muted-foreground ml-1">
                  /{billing === "monthly" ? "মাস" : "বছর"}
                </span>
              </div>
            </CardHeader>
            <CardContent className="flex-1">
              <ul className="space-y-2">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <div className={`h-5 w-5 rounded-full flex items-center justify-center ${feature.available ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"}`}>
                      <Check className="h-3 w-3" />
                    </div>
                    <span className={`ml-2 text-sm ${!feature.available && "text-muted-foreground"}`}>
                      {feature.text}
                    </span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter className="flex flex-col space-y-3 mt-auto">
              <Button 
                className="w-full gap-2 font-medium" 
                variant={plan.popular ? "default" : "outline"}
              >
                <CreditCard className="h-4 w-4" />
                {billing === "monthly" ? "মাসিক কিনুন" : "বার্ষিক কিনুন"}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
      
      <div className="text-center text-sm text-muted-foreground mt-8">
        <p>
          সকল মূল্য বাংলাদেশি টাকায় প্রদর্শিত হচ্ছে। সকল প্ল্যানে ১৫% ভ্যাট প্রযোজ্য।
        </p>
      </div>
    </div>
  );
};

export default Plans;
