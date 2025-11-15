"use client";

import { useState } from "react";

interface FAQItem {
  question: string;
  answer: string;
}

const FAQAccordion = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs: FAQItem[] = [
    {
      question: "What prerequisites do I need to start learning?",
      answer:
        "Most beginner courses require only basic computer literacy and an interest in cybersecurity. For intermediate and advanced courses, we recommend foundational knowledge in networking, operating systems, and command-line basics. Each course page lists specific prerequisites.",
    },
    {
      question: "Are the labs hands-on and practical?",
      answer:
        "Absolutely! All our labs provide real-world, hands-on experience in isolated environments. You'll work with actual security tools like Splunk, Burp Suite, Metasploit, and Wireshark. Labs include guided exercises and challenge scenarios to test your skills.",
    },
    {
      question: "Do you offer certifications?",
      answer:
        "Yes, you'll receive a TechHackWorld certificate upon completing each course. Additionally, many of our courses prepare you for industry-recognized certifications like CISSP, CEH, OSCP, and cloud security certifications (AWS Security Specialty, CCSP).",
    },
    {
      question: "Can I access courses on mobile devices?",
      answer:
        "Yes, our platform is fully responsive and works on tablets and smartphones. However, for the best lab experience, we recommend using a desktop or laptop with at least 8GB RAM and a modern browser.",
    },
    {
      question: "What's included in the live classes?",
      answer:
        "Live classes are instructor-led sessions covering advanced topics, real-world case studies, and Q&A. Pro members get 4 live classes per month, plus access to recorded sessions. Classes are limited to 30 students for personalized attention.",
    },
    {
      question: "Do you offer corporate training?",
      answer:
        "Yes! We provide customized training programs for organizations, including SOC team upskilling, incident response workshops, and secure coding training. Contact our sales team for a tailored proposal and volume pricing.",
    },
    {
      question: "What's your refund policy?",
      answer:
        "We offer a 14-day money-back guarantee on all paid plans. If you're not satisfied with the content or platform, contact support within 14 days of purchase for a full refund, no questions asked.",
    },
    {
      question: "How do I get help if I'm stuck?",
      answer:
        "Pro members have access to 1-on-1 mentor sessions, priority support, and our private Discord community. Free members can use the community forum. All students can access course discussion boards and instructor Q&A.",
    },
  ];

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      {faqs.map((faq, index) => (
        <div
          key={index}
          className="bg-surface rounded-xl border border-accent-cyan/10 overflow-hidden"
        >
          <button
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
            className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-primary/50 transition-colors"
            aria-expanded={openIndex === index}
          >
            <span className="text-white font-semibold pr-8">{faq.question}</span>
            <svg
              className={`w-5 h-5 text-accent-cyan flex-shrink-0 transition-transform ${
                openIndex === index ? "transform rotate-180" : ""
              }`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
          {openIndex === index && (
            <div className="px-6 pb-4">
              <p className="text-muted leading-relaxed">{faq.answer}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default FAQAccordion;
