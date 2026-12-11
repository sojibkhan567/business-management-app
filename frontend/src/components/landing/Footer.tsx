import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import React from "react";

// Replace placeholder links and contact details with your own
const footerLinks = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "/#features" },
      { label: "Pricing", href: "/#pricing" },
      { label: "View Demo", href: "/login" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
    ],
  },
];

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-gray-950 border-t border-gray-100 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          <div className="col-span-2">
            <Link href="/" className="text-2xl font-bold text-green-600">
              হিসাব খাতা
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-gray-600 dark:text-gray-400">
              Smart business management for Bangladesh SMBs. Attendance, payroll
              and finances in one place.
            </p>
            <ul className="mt-5 space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-green-600" />
                support@example.com
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-green-600" />
                +880 1XXX-XXXXXX
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-green-600" />
                Your office address, Bangladesh
              </li>
            </ul>
          </div>

          {footerLinks.map((group) => (
            <div key={group.title}>
              <h3 className="mb-4 text-sm font-semibold text-gray-900 dark:text-white">
                {group.title}
              </h3>
              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-600 dark:text-gray-400 hover:text-green-600 dark:hover:text-green-400 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-gray-100 dark:border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-gray-500">
          <p>© {new Date().getFullYear()} হিসাব খাতা. All rights reserved.</p>
          <p>Made in Bangladesh 🇧🇩</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
