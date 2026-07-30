"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Free",
    price: "Cho sài phờ ri",
    description: "Dành cho người mới.",
    features: [
      "Voice Translation",
      "Text Translation",
      "10 phút / ngày",
      "Community Support",
    ],
  },
  {
    name: "Pro",
    price: "5 Chục Ngàn ",
    description: "Dành cho cá nhân.",
    featured: true,
    features: [
      "Unlimited Translation",
      "Live Subtitle",
      "Screen Translation",
      "Priority AI",
      "Export Transcript",
    ],
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "Dành cho doanh nghiệp.",
    features: [
      "Unlimited Users",
      "Private AI",
      "API Access",
      "Dedicated Support",
      "Custom Integration",
    ],
  },
];

export default function Pricing() {
  return (
    <section className="bg-white py-7">
      <div className="mx-auto max-w-7xl px-6">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-sm uppercase tracking-[0.35em] text-zinc-500">
            Pricing
          </p>

          <h2 className="mt-5 text-5xl font-black text-zinc-900">
            Simple pricing.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-zinc-600">
            Nào cần thì banking.
          </p>
        </motion.div>

        <div className="mt-20 grid gap-8 lg:grid-cols-3">

          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * .15 }}
              viewport={{ once: true }}
              className={`rounded-3xl border p-10 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl ${
                plan.featured
                  ? "border-black bg-black text-white"
                  : "border-zinc-200 bg-white"
              }`}
            >
              <p className="text-sm uppercase tracking-widest opacity-70">
                {plan.name}
              </p>

              <h3 className="mt-5 text-3xl font-black">
                {plan.price}
                {plan.price !== "Custom" && (
                  <span className="text-lg font-medium">/VND</span>
                )}
              </h3>

              <p
                className={`mt-5 ${
                  plan.featured ? "text-zinc-300" : "text-zinc-500"
                }`}
              >
                {plan.description}
              </p>

              <button
                className={`mt-10 w-full rounded-2xl py-4 font-semibold transition ${
                  plan.featured
                    ? "bg-white text-black hover:bg-zinc-200"
                    : "bg-black text-white hover:bg-zinc-800"
                }`}
              >
                Get Started
              </button>

              <div className="mt-10 space-y-4">

                {plan.features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-center gap-3"
                  >
                    <Check size={18} />

                    <span
                      className={
                        plan.featured
                          ? "text-zinc-200"
                          : "text-zinc-600"
                      }
                    >
                      {feature}
                    </span>
                  </div>
                ))}

              </div>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}