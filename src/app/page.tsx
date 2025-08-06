"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination } from "swiper/modules";
import Link from "next/link";
import { Button } from "@/app/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/app/components/ui/card";
import { Badge } from "@/app/components/ui/badge";
import { CheckCircle, Star, MapPin, Phone } from "lucide-react";
import Navigation from "@/app/components/navigation";
import Footer from "@/app/components/footer";
import { GradientCard } from "./components/ui/gradient";

const testimonials = [
  {
    initials: "K",
    name: "Kavitha R., Jaffna",
    university: "Student at University of Toronto",
    quote:
      "Ravana Migration made my Canada visa process seamless, especially the loan documentation. Their team guided me through every step, and now I'm living my dream studying in Toronto!",
    badge: "Canada Student Visa • 2024",
  },
  {
    initials: "S",
    name: "Sanjay T., Colombo",
    university: "Student at TU Berlin",
    quote:
      "Thanks to Ravana Migration, I secured admission in Germany with zero tuition. Their blocked account guidance was perfect!",
    badge: "Germany Student Visa • 2024",
  },
  {
    initials: "A",
    name: "Aarthi M., Vavuniya",
    university: "Student at University of Manchester",
    quote:
      "Getting a UK visa felt overwhelming, but Ravana’s team made it easy with personal support at every step.",
    badge: "UK Student Visa • 2025",
  },
  {
    initials: "N",
    name: "Nimal R., Batticaloa",
    university: "Student at McGill University",
    quote:
      "I got approved for Canada PR track thanks to Ravana's long-term planning support. They’re truly strategic!",
    badge: "Canada Student Visa • 2025",
  },
  {
    initials: "J",
    name: "Janani S., Trincomalee",
    university: "Student at RWTH Aachen",
    quote:
      "Ravana helped me open my blocked account, prepare SOPs, and even train for interviews. Super supportive!",
    badge: "Germany Student Visa • 2025",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-background body-">
      <Navigation />

      {/* Hero Section */}
      <section className="relative py-24 md:py-36 bg-gradient-to-br from-primary/15 via-primary/10 to-background overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiM2MTJlYmQiIGZpbGwtb3BhY2l0eT0iMC4yIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIwOTEzOSAxLjc5MDg2MS00IDQtNCBoMTZjMi4yMDkxMzkgMCA0IDEuNzkwODYxIDQgNHYxNmMwIDIuMjA5MTM5LTEuNzkwODYxIDQtNCA0SDQwYy0yLjIwOTEzOSAwLTQtMS43OTA4NjEtNC00VjM0eiIvPjwvZz48L2c+PC9zdmc+')]"></div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-10 left-10 w-20 h-20 bg-primary/10 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-primary/10 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-primary/5 rounded-full blur-lg animate-bounce"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-6xl mx-auto text-center">
            {/* Trust Badge */}
            <div className="flex items-center justify-center space-x-2 mb-8">
              <Badge
                variant="secondary"
                className="px-6 py-3 text-sm font-semibold shadow-lg"
              >
                <span className="flex items-center space-x-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                  <span>99% Success Rate</span>
                </span>
              </Badge>
              <Badge
                variant="outline"
                className="px-6 py-3 text-sm font-semibold border-2"
              >
                500+ Students Placed
              </Badge>
            </div>

            {/* Main Headline */}
            <h1 className="text-7xl md:text-7xl font-bold tracking-tight mb-8 leading-tight">
              Transform Your Future
              <br />
              <span className="bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">
                Global Education
              </span>
            </h1>

            {/* Subheading */}
            <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-4xl mx-auto leading-relaxed">
              Expert guidance for student visas to Germany, Canada & United
              Kingdom. Your dream education journey starts here with 99% success
              rate.
            </p>

            {/* Country Flags */}
            <div className="flex justify-center space-x-8 mb-12 ">
              {/* Germany */}
              <div className="text-center group cursor-pointer transform hover:scale-110 transition-transform">
                <div className="mb-2 group-hover:animate-bounce">
                  <img
                    src="/images/german-flag.png"
                    alt="Germany Flag"
                    className="w-20 h-20 mx-auto object-cover rounded-2xl"
                  />
                </div>
                <p className="text-sm font-medium text-muted-foreground">
                  Germany
                </p>
              </div>

              {/* Canada */}
              <div className="text-center group cursor-pointer transform hover:scale-110 transition-transform">
                <div className="mb-2 group-hover:animate-bounce">
                  <img
                    src="/images/canada.png"
                    alt="Canada Flag"
                    className="w-20 h-20 mx-auto object-cover"
                  />
                </div>
                <p className="text-sm font-medium text-muted-foreground">
                  Canada
                </p>
              </div>

              {/* UK */}
              <div className="text-center group cursor-pointer transform hover:scale-110 transition-transform">
                <div className="mb-2 group-hover:animate-bounce">
                  <img
                    src="/images/united-kingdom.png"
                    alt="UK Flag"
                    className="w-20 h-20 mx-auto object-cover"
                  />
                </div>
                <p className="text-sm font-medium text-muted-foreground">
                  United Kingdom
                </p>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
              <Button
                size="lg"
                className="px-10 py-4 text-lg font-semibold shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 bg-gradient-to-r from-primary to-primary/90"
                asChild
              >
                <Link href="/Journey">
                  <span className="flex items-center space-x-2">
                    <span>Get Free Assessment</span>
                    <span className="text-xl">→</span>
                  </span>
                </Link>
              </Button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">99%</div>
                <div className="text-sm text-muted-foreground">
                  Success Rate
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">500+</div>
                <div className="text-sm text-muted-foreground">
                  Students Placed
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">3</div>
                <div className="text-sm text-muted-foreground">Countries</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">24/7</div>
                <div className="text-sm text-muted-foreground">Support</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Value Propositions */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-purple-900">
                Choose Your Dream Destination
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Expert visa services for three of the world's most sought-after
                education destinations
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-12">
              {/* Germany Section */}
              <div className="flex items-center space-x-4 mb-6">
                <div className="group-hover:scale-110 transition-transform duration-300">
                  <img
                    src="/images/german-flag.png"
                    alt="Germany Flag"
                    className="w-14 h-14 object-cover"
                  />
                </div>
                <div>
                  <CardTitle className="text-3xl font-bold mb-2">
                    Germany
                  </CardTitle>
                  <CardDescription className="text-xl font-semibold text-primary">
                    Tuition-Free Education
                  </CardDescription>
                </div>
              </div>

              {/* Canada Section */}
              <div className="flex items-center space-x-4 mb-6">
                <div className="group-hover:scale-110 transition-transform duration-300">
                  <img
                    src="/images/canada.png"
                    alt="Canada Flag"
                    className="w-14 h-14 object-cover"
                  />
                </div>
                <div>
                  <CardTitle className="text-3xl font-bold mb-2">
                    Canada
                  </CardTitle>
                  <CardDescription className="text-xl font-semibold text-primary">
                    Pathway to Permanent Residency
                  </CardDescription>
                </div>
              </div>

              {/* United Kingdom Section */}
              <div className="flex items-center space-x-4 mb-6">
                <div className="group-hover:scale-110 transition-transform duration-300">
                  <img
                    src="/images/united-kingdom.png"
                    alt="UK Flag"
                    className="w-14 h-14 object-cover"
                  />
                </div>
                <div>
                  <CardTitle className="text-3xl font-bold mb-2">
                    United Kingdom
                  </CardTitle>
                  <CardDescription className="text-xl font-semibold text-primary">
                    World-Renowned Education
                  </CardDescription>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-gradient-to-br from-primary/5 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-purple-900">
                Why Choose Ravana Migration?
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                We're not just consultants – we're your partners in global
                education success
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <Card className="text-center border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-background">
              
                <CardHeader className="pb-6">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Star className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="text-xl font-bold">
                    Dual-Country Expertise
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    Unlike others, we specialize in both Germany and Canada visa
                    processes with deep local knowledge
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-background">
                <CardHeader className="pb-6">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Star className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="text-xl font-bold">
                    Financial Solutions
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    Education loan partnerships for proof of funds (critical for
                    Canada visas) with flexible terms
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-background">
                <CardHeader className="pb-6">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <MapPin className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="text-xl font-bold">
                    Local Presence
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    Offices in Colombo (Sri Lanka) and Tamil Nadu (India) –
                    personalized, face-to-face support
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-background">
                <CardHeader className="pb-6">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="text-xl font-bold">
                    Proven Success
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    99% visa approval rate with 500+ students successfully
                    placed since 2024
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Carousel */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-purple-900">
                Student Success Stories
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Hear from students who've successfully started their global
                education journey with us
              </p>
            </div>

            <Swiper
              spaceBetween={24}
              slidesPerView={1}
              pagination={{ clickable: true }}
              modules={[Pagination]}
              className="pb-12"
            >
              {testimonials.map((t, index) => (
                <SwiperSlide key={index}>
                  <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20 shadow-xl">
                    <CardContent className="pt-12 pb-8 px-8">
                      <div className="flex items-start space-x-6">
                        <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center flex-shrink-0 shadow-lg">
                          <span className="text-primary-foreground font-bold text-xl">
                            {t.initials}
                          </span>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-1 mb-4">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className="h-5 w-5 fill-yellow-400 text-yellow-400"
                              />
                            ))}
                          </div>
                          <blockquote className="text-xl italic text-foreground mb-6 leading-relaxed">
                            "{t.quote}"
                          </blockquote>
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-semibold text-lg">{t.name}</p>
                              <p className="text-muted-foreground">
                                {t.university}
                              </p>
                            </div>
                            <Badge variant="secondary" className="px-4 py-2">
                              {t.badge}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-gradient-to-r from-primary to-primary/90 text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
              Ready to Start Your Journey?
            </h2>
            <p className="text-xl md:text-2xl mb-12 opacity-95 leading-relaxed max-w-3xl mx-auto">
              Book a free consultation with our experts in Colombo or Chennai
              and take the first step toward your global education
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Button
                size="lg"
                variant="secondary"
                className="px-10 py-4 text-lg font-semibold shadow-xl hover:shadow-2xl transition-all duration-300"
                asChild
              >
                <Link href="/contact" aria-label="Book a free consultation">
                  Book a Consultation (Colombo/Chennai)
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="px-10 py-4 text-lg font-semibold border-2 border-primary-foreground/30 hover:bg-primary-foreground/10 transition-all duration-300"
                asChild
              >
                <Link href="tel:+94112345678" aria-label="Call us now">
                  <span className="flex items-center">
                    <Phone className="h-5 w-5 mr-2" />
                    Call Us Now
                  </span>
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
