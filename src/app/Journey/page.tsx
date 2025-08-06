// app/services/page.tsx
"use client";

import { Phone, Info, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/app/components/ui/button";

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <section className="py-20 px-4 container mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-12">Start Your Journey Today</h1>

        {/* Notice Box */}
        <div className="max-w-2xl mx-auto mb-16 p-6 bg-muted/20 border rounded-lg text-left">
          <div className="flex items-start gap-4 mb-4">
            <Info className="text-blue-600 mt-1" />
            <div>
              <p className="font-medium text-lg">Important Notice</p>
              <p className="text-sm opacity-80">
                These links will take you to our parent company’s website for application.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 mt-2 text-sm">
            <Phone className="text-primary" />
            <span className="font-medium text-base">Technical Support: +94 77 797 1219</span>
          </div>
          <p className="text-sm text-muted-foreground mt-1">Working Hours: 9:30 AM to 5:30 PM</p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {services.map((service) => (
            <div
              key={service.title}
              className="bg-white/90 dark:bg-muted border rounded-xl p-6 shadow-md text-left hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="text-2xl">{service.icon}</div>
                <h3 className="text-lg font-semibold">{service.title}</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-4">{service.description}</p>
              <Button asChild className="mt-auto">
                <Link href={service.link}>
                  Apply Now <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

const services = [
  {
    title: "Student Visa Application",
    description: "Start your academic journey in Germany or other countries. Complete application support for all levels of study.",
    icon: "📘",
    link: "https://ravanamigration.com/apply/student",
  },
  {
    title: "Chancenkarte / Job Seeker Visa",
    description: "Apply for the German opportunity card and explore professional opportunities in Germany.",
    icon: "💼",
    link: "https://ravanamigration.com/apply/chancenkarte",
  },
  {
    title: "Portugal Job Seeker Visa",
    description: "Explore career opportunities in Portugal with our comprehensive visa consultation.",
    icon: "🇵🇹",
    link: "https://ravanamigration.com/apply/portugal",
  },
  {
    title: "Rejected Visa Appeal",
    description: "Get expert assistance for rejected visa appeals or new applications. We'll help you succeed.",
    icon: "📄",
    link: "https://ravanamigration.com/apply/appeal",
  },
];
