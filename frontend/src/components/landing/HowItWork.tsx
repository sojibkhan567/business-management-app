import { QrCode, UserPlus, Wallet } from "lucide-react";
import React from "react";

const steps = [
  {
    icon: UserPlus,
    title: "Add your team",
    text: "Create your account and add employees with their shifts and salaries.",
  },
  {
    icon: QrCode,
    title: "Track attendance",
    text: "Staff check in by QR code, or you enter attendance manually.",
  },
  {
    icon: Wallet,
    title: "Run payroll",
    text: "Overtime is calculated automatically and payslips take one click.",
  },
];

const HowItWorks = () => {
  return (
    <section className="py-24 bg-white dark:bg-gray-950">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-16">
          Get started in 3 easy steps
        </h2>
        <div className="grid md:grid-cols-3 gap-10">
          {steps.map(({ icon: Icon, title, text }, index) => (
            <div key={title} className="group">
              <div className="relative mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800 transition-transform group-hover:-translate-y-1">
                <Icon className="h-7 w-7 text-green-600" />
                <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-green-600 text-xs font-bold text-white">
                  {index + 1}
                </span>
              </div>
              <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">
                {title}
              </h3>
              <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                {text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
