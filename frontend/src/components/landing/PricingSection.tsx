import { Check } from "lucide-react";
import Link from "next/link";
import React from "react";

// Sample prices and limits: replace with your real plans
const plans = [
  {
    name: "Free",
    price: "৳0",
    period: "forever",
    description: "For small shops getting started",
    features: [
      "Up to 5 employees",
      "QR code & manual attendance",
      "Basic finance tracking",
      "Mobile friendly access",
    ],
    cta: "Get Started",
    popular: false,
  },
  {
    name: "Business",
    price: "৳999",
    period: "per month",
    description: "For growing restaurants and schools",
    features: [
      "Up to 50 employees",
      "Everything in Free",
      "Automatic overtime calculation",
      "One-click PDF payslips",
      "Visual finance reports",
    ],
    cta: "Start 14-Day Free Trial",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "৳2,999",
    period: "per month",
    description: "For garment factories and large teams",
    features: [
      "Unlimited employees",
      "Everything in Business",
      "Custom overtime rules",
      "Priority support",
      "Onboarding assistance",
    ],
    cta: "Start 14-Day Free Trial",
    popular: false,
  },
];

const PricingSection = () => {
  return (
    <section id="pricing" className="py-24 bg-gray-50 dark:bg-gray-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-flex w-fit items-center rounded-full border px-2 py-0.5 text-xs font-medium mb-4 border-green-200 dark:border-green-800 text-green-700 dark:text-green-400 bg-green-50 dark:bg-green-950">
            Pricing
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Simple, transparent pricing
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            Start free and upgrade as your team grows
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col rounded-2xl p-6 bg-white dark:bg-gray-900 transition-all duration-200 hover:shadow-lg ${
                plan.popular
                  ? "border-2 border-green-600 shadow-lg shadow-green-100 dark:shadow-green-950"
                  : "border border-gray-100 dark:border-gray-800 hover:border-green-200 dark:hover:border-green-800"
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-green-600 px-3 py-1 text-xs font-semibold text-white">
                  Most Popular
                </span>
              )}

              <h3 className="font-semibold text-lg text-gray-900 dark:text-white">
                {plan.name}
              </h3>
              <p className="text-sm text-gray-500 mt-1">{plan.description}</p>

              <div className="my-6">
                <span className="text-4xl font-bold text-gray-900 dark:text-white">
                  {plan.price}
                </span>
                <span className="text-sm text-gray-500 ml-2">
                  {plan.period}
                </span>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400"
                  >
                    <Check className="w-4 h-4 mt-0.5 shrink-0 text-green-600" />
                    {feature}
                  </li>
                ))}
              </ul>

              <Link
                href="/en/register"
                className={`inline-flex h-10 items-center justify-center rounded-md text-sm font-semibold transition-colors ${
                  plan.popular
                    ? "bg-green-600 hover:bg-green-700 text-white"
                    : "border-2 border-gray-300 dark:border-gray-500 text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-950"
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
