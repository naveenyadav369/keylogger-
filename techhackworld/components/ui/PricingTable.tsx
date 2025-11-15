"use client";

import Link from "next/link";

const PricingTable = () => {
  const plans = [
    {
      name: "Free",
      price: 0,
      period: "forever",
      description: "Perfect for getting started with cybersecurity",
      features: [
        "Access to 5 beginner courses",
        "Basic lab environments",
        "Community forum access",
        "Monthly webinars",
        "Course completion certificates",
      ],
      cta: "Get Started",
      href: "/auth/signup",
      popular: false,
    },
    {
      name: "Pro",
      price: 49,
      period: "month",
      description: "For serious learners building security careers",
      features: [
        "Access to all 50+ courses",
        "Unlimited lab access",
        "Live classes (4 per month)",
        "1-on-1 mentor sessions",
        "Priority support",
        "Career guidance",
        "Industry certifications prep",
        "Private Discord community",
      ],
      cta: "Start Free Trial",
      href: "/auth/signup?plan=pro",
      popular: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "",
      description: "Tailored training for your security team",
      features: [
        "Everything in Pro",
        "Custom course development",
        "Dedicated account manager",
        "Team analytics dashboard",
        "SSO integration",
        "Compliance reporting",
        "On-site training options",
        "Volume discounts",
      ],
      cta: "Contact Sales",
      href: "/contact",
      popular: false,
    },
  ];

  return (
    <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
      {plans.map((plan) => (
        <div
          key={plan.name}
          className={`relative bg-surface rounded-2xl p-8 border ${
            plan.popular
              ? "border-accent-cyan shadow-xl shadow-accent-cyan/20 scale-105"
              : "border-accent-cyan/10"
          } card-hover`}
        >
          {plan.popular && (
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
              <span className="bg-gradient-cyber text-white px-4 py-1 rounded-full text-sm font-semibold">
                Most Popular
              </span>
            </div>
          )}

          <div className="text-center mb-6">
            <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
            <p className="text-muted text-sm mb-4">{plan.description}</p>
            <div className="flex items-baseline justify-center">
              {typeof plan.price === "number" ? (
                <>
                  <span className="text-5xl font-bold text-white">
                    ${plan.price}
                  </span>
                  <span className="text-muted ml-2">/{plan.period}</span>
                </>
              ) : (
                <span className="text-5xl font-bold text-white">
                  {plan.price}
                </span>
              )}
            </div>
          </div>

          <ul className="space-y-4 mb-8">
            {plan.features.map((feature) => (
              <li key={feature} className="flex items-start space-x-3">
                <svg
                  className="w-5 h-5 text-success flex-shrink-0 mt-0.5"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="text-muted text-sm">{feature}</span>
              </li>
            ))}
          </ul>

          <Link href={plan.href}>
            <button
              className={`w-full py-3 rounded-lg font-semibold transition-all duration-300 ${
                plan.popular
                  ? "bg-gradient-cyber text-white hover:shadow-lg hover:shadow-accent-cyan/30 transform hover:scale-105"
                  : "bg-primary border-2 border-accent-cyan text-accent-cyan hover:bg-accent-cyan/10"
              }`}
            >
              {plan.cta}
            </button>
          </Link>
        </div>
      ))}
    </div>
  );
};

export default PricingTable;
