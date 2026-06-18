
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Check, X, Info, HelpCircle, BadgeCheck, IndianRupee, Star } from "lucide-react";
import { Link } from 'react-router-dom';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const PricingCard = ({ title, price, description, features, badge, buttonText, recommended }: {
  title: string;
  price: string;
  description: string;
  features: string[];
  badge?: string;
  buttonText: string;
  recommended?: boolean;
}) => (
  <Card className={`flex flex-col h-full transition-all duration-300 ${recommended ? 'ring-2 ring-primary shadow-lg scale-105 md:scale-110' : 'hover:shadow-md'}`}>
    <CardHeader>
      {badge && (
        <Badge variant="secondary" className="w-fit mb-2">
          {badge}
        </Badge>
      )}
      {recommended && (
        <div className="absolute -top-3 -right-3">
          <Badge variant="default" className="rounded-full px-3 py-1">
            <Star className="h-3 w-3 mr-1" />
            Recommended
          </Badge>
        </div>
      )}
      <CardTitle className="text-2xl">{title}</CardTitle>
      <CardDescription className="min-h-[50px]">{description}</CardDescription>
      <div className="mt-4 flex items-baseline gap-x-2">
        {price === "Free" ? (
          <span className="text-3xl font-bold tracking-tight">{price}</span>
        ) : price === "Custom" ? (
          <span className="text-3xl font-bold tracking-tight">{price}</span>
        ) : (
          <>
            <IndianRupee className="h-5 w-5 text-muted-foreground self-start mt-1" />
            <span className="text-3xl font-bold tracking-tight">{price.replace('₹', '')}</span>
            <span className="text-sm font-semibold text-muted-foreground">/month</span>
          </>
        )}
      </div>
    </CardHeader>
    <CardContent className="flex-grow">
      <Separator className="my-4" />
      <ul className="space-y-3">
        {features.map((feature, index) => (
          <li key={index} className="flex items-center gap-x-2">
            <Check className="h-4 w-4 text-primary flex-shrink-0" />
            <span className="text-sm text-muted-foreground">{feature}</span>
          </li>
        ))}
      </ul>
      <div className="mt-8">
        <Link to="/auth">
          <Button className={`w-full ${recommended ? 'bg-primary hover:bg-primary-dark' : ''}`}>
            {buttonText}
          </Button>
        </Link>
      </div>
    </CardContent>
  </Card>
);

const FeatureComparison = () => {
  const features = [
    { name: "Resume Uploads", free: "10/month", pro: "500/month", enterprise: "Unlimited" },
    { name: "AI Screening", free: "Basic", pro: "Advanced", enterprise: "Custom & Advanced" },
    { name: "Job Matching", free: "Manual", pro: "AI-powered", enterprise: "AI + Custom Rules" },
    { name: "Resume Parsing", free: "Limited", pro: "Full", enterprise: "Full + Custom Fields" },
    { name: "Analytics Dashboard", free: false, pro: true, enterprise: "Advanced" },
    { name: "ATS Integration", free: false, pro: true, enterprise: true },
    { name: "API Access", free: false, pro: false, enterprise: true },
    { name: "Team Collaboration", free: false, pro: "Up to 5 users", enterprise: "Unlimited" },
    { name: "Dedicated Support", free: "Email", pro: "Priority Email", enterprise: "Dedicated Manager" },
  ];

  return (
    <div className="overflow-x-auto w-full mt-16">
      <div className="inline-block min-w-full py-2 align-middle">
        <table className="min-w-full divide-y divide-border">
          <thead>
            <tr>
              <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-foreground sm:pl-0">
                Feature
              </th>
              <th scope="col" className="px-3 py-3.5 text-center text-sm font-semibold text-foreground">
                Free Plan
              </th>
              <th scope="col" className="px-3 py-3.5 text-center text-sm font-semibold text-foreground bg-secondary-light dark:bg-secondary-dark">
                Pro Plan
              </th>
              <th scope="col" className="px-3 py-3.5 text-center text-sm font-semibold text-foreground">
                Enterprise Plan
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {features.map((feature, idx) => (
              <tr key={idx} className={idx % 2 === 0 ? 'bg-muted/50' : 'bg-background'}>
                <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-foreground sm:pl-0">
                  {feature.name}
                </td>
                <td className="whitespace-nowrap px-3 py-4 text-sm text-center text-muted-foreground">
                  {typeof feature.free === 'boolean' 
                    ? (feature.free ? <Check className="h-5 w-5 text-primary mx-auto" /> : <X className="h-5 w-5 text-muted-foreground mx-auto" />) 
                    : feature.free}
                </td>
                <td className="whitespace-nowrap px-3 py-4 text-sm text-center text-muted-foreground bg-secondary-light dark:bg-secondary-dark">
                  {typeof feature.pro === 'boolean' 
                    ? (feature.pro ? <Check className="h-5 w-5 text-primary mx-auto" /> : <X className="h-5 w-5 text-muted-foreground mx-auto" />) 
                    : feature.pro}
                </td>
                <td className="whitespace-nowrap px-3 py-4 text-sm text-center text-muted-foreground">
                  {typeof feature.enterprise === 'boolean' 
                    ? (feature.enterprise ? <Check className="h-5 w-5 text-primary mx-auto" /> : <X className="h-5 w-5 text-muted-foreground mx-auto" />) 
                    : feature.enterprise}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const FAQ = () => {
  const faqs = [
    {
      question: "How does the AI-powered resume screening work?",
      answer: "Our AI uses advanced Natural Language Processing to analyze resumes, extract key information, and match them against job requirements. It evaluates skills, experience, education, and more to provide a compatibility score for each candidate."
    },
    {
      question: "Can I change plans later?",
      answer: "Yes! You can upgrade or downgrade your plan at any time. When upgrading, you'll get immediate access to the new features. When downgrading, the changes will take effect in your next billing cycle."
    },
    {
      question: "Is there a free trial for the Pro plan?",
      answer: "Yes, we offer a 14-day free trial of our Pro plan with full access to all features. No credit card required to start your trial."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards, UPI payments, and Net Banking options for our monthly and annual plans."
    },
    {
      question: "Can I integrate with my existing ATS?",
      answer: "Yes, Pro and Enterprise plans include ATS integration capabilities. We support popular platforms like Workday, Lever, Greenhouse, and more. Custom integrations are available for Enterprise customers."
    },
  ];

  return (
    <div className="mt-16">
      <h2 className="text-3xl font-bold text-center mb-8">Frequently Asked Questions</h2>
      <div className="grid gap-4 md:grid-cols-2">
        {faqs.map((faq, index) => (
          <Card key={index} className="hover:shadow-md transition-shadow duration-300">
            <CardHeader>
              <div className="flex items-start gap-2">
                <HelpCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <CardTitle className="text-lg">{faq.question}</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-sm">{faq.answer}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

const Pricing = () => {
  const plans = [
    {
      title: "Free Plan",
      price: "Free",
      description: "Perfect for trying out our services",
      features: [
        "10 Resume Uploads per Month",
        "Basic AI Screening",
        "Manual Job Matching",
        "Email Support"
      ],
      buttonText: "Start Free Trial"
    },
    {
      title: "Pro Plan",
      price: "₹1,999",
      description: "Ideal for growing businesses",
      badge: "Most Popular",
      recommended: true,
      features: [
        "500 Resume Uploads per Month",
        "AI-powered Resume Matching",
        "Skill Extraction & Parsing",
        "Candidate Analytics Dashboard",
        "Integration with ATS"
      ],
      buttonText: "Get Started"
    },
    {
      title: "Enterprise Plan",
      price: "Custom",
      description: "For large organizations with custom needs",
      features: [
        "Unlimited Resume Uploads",
        "Advanced AI Screening & Custom Filters",
        "API Access & Integration",
        "Team Collaboration Features",
        "Dedicated Account Manager"
      ],
      buttonText: "Contact Sales"
    }
  ];

  return (
    <div className="container py-16 md:py-24">
      <div className="text-center mb-16 animate-fade-in">
        <h1 className="text-4xl font-bold tracking-tight mb-4">
          Choose the Right Plan for Your Team
        </h1>
        <p className="text-xl text-muted-foreground">
          Get started with our AI-powered resume screening today
        </p>
      </div>
      
      <Tabs defaultValue="monthly" className="w-full mb-8">
        <div className="flex justify-center">
          <TabsList>
            <TabsTrigger value="monthly">Monthly Billing</TabsTrigger>
            <TabsTrigger value="annually">Annual Billing (Save 20%)</TabsTrigger>
          </TabsList>
        </div>
        
        <TabsContent value="monthly" className="mt-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <div key={index} className="animate-fade-in" style={{ animationDelay: `${index * 150}ms` }}>
                <PricingCard {...plan} />
              </div>
            ))}
          </div>
        </TabsContent>
        
        <TabsContent value="annually" className="mt-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {plans.map((plan, index) => {
              // Calculate annual price with 20% discount
              let annualPrice = plan.price;
              if (plan.price !== "Free" && plan.price !== "Custom") {
                const numericPrice = parseInt(plan.price.replace('₹', '').replace(',', ''));
                const discountedPrice = Math.round(numericPrice * 0.8);
                annualPrice = `₹${discountedPrice.toLocaleString('en-IN')}`;
              }
              
              return (
                <div key={index} className="animate-fade-in" style={{ animationDelay: `${index * 150}ms` }}>
                  <PricingCard 
                    {...plan} 
                    price={annualPrice}
                    description={plan.price !== "Free" && plan.price !== "Custom" 
                      ? plan.description + " (Billed annually)"
                      : plan.description
                    }
                  />
                </div>
              );
            })}
          </div>
        </TabsContent>
      </Tabs>

      <div className="mt-16 px-4 py-8 rounded-xl bg-secondary-light dark:bg-secondary-dark animate-fade-in" style={{ animationDelay: '300ms' }}>
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-bold mb-2 flex items-center">
              <BadgeCheck className="h-5 w-5 text-primary mr-2" />
              Special Offer
            </h3>
            <p className="text-muted-foreground">Get 1 Month Free on the Pro Plan when you sign up for annual billing!</p>
          </div>
          <Link to="/auth">
            <Button size="lg" className="whitespace-nowrap">
              Claim Offer
            </Button>
          </Link>
        </div>
      </div>
      
      <FeatureComparison />
      
      <FAQ />

      <div className="mt-16 text-center">
        <p className="text-muted-foreground">
          All plans include our core features. Need a custom solution?{" "}
          <Link to="/contact" className="text-primary hover:underline">
            Contact our sales team
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Pricing;
