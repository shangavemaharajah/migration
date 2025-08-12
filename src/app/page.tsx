"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination, Autoplay } from "swiper/modules";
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
import Earth from "../../components/uilayouts/globe";
import { motion, useAnimation } from "framer-motion";
import { useEffect } from "react";
import { useInView } from "react-intersection-observer";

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
      "Getting a UK visa felt overwhelming, but Ravana's team made it easy with personal support at every step.",
    badge: "UK Student Visa • 2025",
  },
  {
    initials: "N",
    name: "Nimal R., Batticaloa",
    university: "Student at McGill University",
    quote:
      "I got approved for Canada PR track thanks to Ravana's long-term planning support. They're truly strategic!",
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

const AnimatedCard = ({
  index,
  children,
}: {
  index: number;
  children: React.ReactNode;
}) => {
  const controls = useAnimation();
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  useEffect(() => {
    if (inView) {
      controls.start({
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, delay: index * 0.15 },
      });
    }
  }, [controls, inView, index]);

  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={controls}>
      {children}
    </motion.div>
  );
};

export default function Home() {
  const controls = useAnimation();
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  useEffect(() => {
    if (inView) {
      controls.start("visible");
    }
  }, [controls, inView]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        when: "beforeChildren",
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />

      {/* Hero Section */}
<section className="relative py-16 md:py-24 bg-[#edeafd] overflow-hidden">        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="max-w-6xl mx-auto text-center"
        >
          {/* Background elements */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-0 left-0 w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiM2MTJlYmQiIGZpbGwtb3BhY2l0eT0iMC4yIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIwOTEzOSAxLjc5MDg2MS00IDQtNCBoMTZjMi4yMDkxMzkgMCA0IDEuNzkwODYxIDQgNHYxNmMwIDIuMjA5MTM5LTEuNzkwODYxIDQtNCA0SDQwYy0yLjIwOTEzOSAwLTQtMS43OTA4NjEtNC00VjM0eiIvPjwvZz48L2c+PC9zdmc+')]"></div>
          </div>

          {/* Floating animated elements */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.1 }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatType: "reverse",
            }}
            className="absolute top-10 left-10 w-20 h-20 bg-primary/10 rounded-full blur-xl"
          />
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1.2, opacity: 0.1 }}
            transition={{
              duration: 3,
              delay: 0.5,
              repeat: Infinity,
              repeatType: "reverse",
            }}
            className="absolute bottom-10 right-10 w-32 h-32 bg-primary/10 rounded-full blur-xl"
          />
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 20, opacity: 0.05 }}
            transition={{
              duration: 4,
              delay: 1,
              repeat: Infinity,
              repeatType: "mirror",
            }}
            className="absolute top-1/2 left-1/4 w-16 h-16 bg-primary/5 rounded-full blur-lg"
          />

          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-6xl mx-auto text-center">
              {/* Trust Badge */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="flex items-center justify-center space-x-2 mb-10"
              >
                <div className="inline-flex items-center px-6 py-3 border-2 rounded-full bg-[#edeafd] relative overflow-hidden mb-5">
                  <div className="relative w-4 h-4 mr-3 flex items-center justify-center">
                    <motion.div
                      animate={{ scale: [1, 1.5, 1], opacity: [0.7, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute w-full h-full bg-purple-950 rounded-full"
                    />
                    <div className="w-1.5 h-1.5 bg-purple-950 rounded-full z-10" />
                  </div>
                  <span className="text-purple-600 font-semibold text-sm z-10">
                    500+ Students Placed
                  </span>
                </div>
              </motion.div>

              <div className="flex flex-col lg:flex-row items-center justify-between gap-12 mb-10">
                {/* Left Side: Headline and CTA */}
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
                  className="w-full lg:w-1/2 text-center lg:text-left"
                >
                  <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-4xl md:text-5xl font-bold tracking-tight mb-6 leading-tight"
                  >
                    Transform Your Future With
                    <br />
                    <span className="bg-[#2f1362] bg-clip-text text-transparent">
                      Global Education
                    </span>
                  </motion.h1>

                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="text-lg md:text-xl text-muted-foreground mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed"
                  >
                    Expert guidance for student visas to Germany, Canada &
                    United Kingdom. Your dream education journey starts here
                    with 90% success rate.
                  </motion.p>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="flex justify-center lg:justify-start"
                  >
                    <Button
                      size="lg"
                      className="px-8 py-3 text-base font-semibold bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-primary/30"
                      asChild
                    >
                      <Link href="/Journey">
                        <motion.span
                          whileHover={{ x: 3 }}
                          className="flex items-center space-x-2"
                        >
                          <span>Get Free Assessment</span>
                          <motion.span
                            animate={{ x: [0, 5, 0] }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className="text-xl"
                          >
                            →
                          </motion.span>
                        </motion.span>
                      </Link>
                    </Button>
                  </motion.div>
                </motion.div>

                {/* Right Side: Animated Globe Card */}
                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="w-full h-full lg:-ml-10 max-w-[500px]"
                >
                  <article className="relative rounded-xl p-5 bg-[#edeafd] text-white w-full h-full">
                    <div className="absolute top-0 left-0 z-[1] h-full w-full bg-[radial-gradient(#ffffff26_1px,transparent_1px)] bg-[size:20px_20px]" />
                    <motion.div
                      initial={{ rotate: -10 }}
                      animate={{ rotate: 10 }}
                      transition={{
                        duration: 20,
                        repeat: Infinity,
                        repeatType: "mirror",
                      }}
                      className="relative z-10 w-full h-full flex items-center justify-center"
                    >
                      <Earth />
                    </motion.div>
                  </article>
                </motion.div>
              </div>

              {/* Quick Stats */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
              >
                <Card className="bg-[#f8f2ef] shadow-xl overflow-hidden">
                  <motion.div
                  />
                  <CardContent className="py-12 px-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
                      {[
                        { value: "90%", label: "Success Rate" },
                        { value: "500+", label: "Students Placed" },
                        { value: "3", label: "Countries" },
                        { value: "24/7", label: "Support" },
                      ].map((stat, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.6, delay: 1 + index * 0.2 }}
                          className="text-center"
                        >
                          <motion.div
                            whileHover={{ scale: 1.05 }}
                            className="text-3xl font-bold text-primary mb-2"
                          >
                            {stat.value}
                          </motion.div>
                          <div className="text-sm text-muted-foreground">
                            {stat.label}
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Key Value Propositions */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true, margin: "-100px" }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-[#2f1362]">
                Why Choose Ravana Migration?
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                We're not just consultants – we're your partners in global
                education success
              </p>
            </motion.div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              ref={ref}
              animate={controls}
              className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
            >
              {[
                {
                  title: "Dual-Country Expertise",
                  icon: <Star className="h-8 w-8 text-primary" />,
                  description:
                    "Unlike others, we specialize in both Germany and Canada visa processes with deep local knowledge",
                },
                {
                  title: "Financial Solutions",
                  icon: <Star className="h-8 w-8 text-primary" />,
                  description:
                    "Education loan partnerships for proof of funds (critical for Canada visas) with flexible terms",
                },
                {
                  title: "Local Presence",
                  icon: <MapPin className="h-8 w-8 text-primary" />,
                  description:
                    "Offices in Colombo (Sri Lanka) and Tamil Nadu (India) – personalized, face-to-face support",
                },
                {
                  title: "Proven Success",
                  icon: <CheckCircle className="h-8 w-8 text-primary" />,
                  description:
                    "90% visa approval rate with 500+ students successfully placed since 2024",
                },
              ].map((feature, index) => (
                <motion.div key={index} variants={itemVariants}>
                  <Card className="text-center border-0 transition-all duration-300 bg-[#edeafd] hover:bg-[#e0d9fc] h-full">
                    <CardHeader className="pb-6">
                      <motion.div
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6"
                      >
                        {feature.icon}
                      </motion.div>
                      <CardTitle className="text-xl font-bold">
                        {feature.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground leading-relaxed">
                        {feature.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Destination Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-[#2f1362]">
                Choose Your Dream Destination
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Expert visa services for three of the world's most sought-after
                education destinations
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="grid lg:grid-cols-3 gap-12"
            >
              {[
                {
                  country: "Germany",
                  emoji: "🇩🇪",
                  highlight: "Tuition-Free Education",
                  description:
                    "World-class universities with zero tuition fees. Engineering and technology excellence at its finest.",
                  features: [
                    "No tuition fees",
                    "18-month post-study work visa",
                    "Strong engineering programs",
                  ],
                },
                {
                  country: "Canada",
                  emoji: "🇨🇦",
                  highlight: "Pathway to Permanent Residency",
                  description:
                    "Multicultural society with excellent PR opportunities. Quality education with work-integrated learning.",
                  features: [
                    "3-year post-graduation work permit",
                    "Education loan support",
                    "Clear PR pathway",
                  ],
                },
                {
                  country: "United Kingdom",
                  emoji: "🇬🇧",
                  highlight: "World-Renowned Education",
                  description:
                    "Prestigious universities with rich academic heritage. Shorter courses with intensive, focused learning.",
                  features: [
                    "2-year post-study work visa",
                    "3-year undergraduate degrees",
                    "Global recognition",
                  ],
                },
              ].map((destination, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true }}
                >
                  <Card className="border-0 transition-all duration-300 bg-[#edeafd] group hover:shadow-lg h-full">
                    <CardHeader className="pb-8">
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        className="flex items-center space-x-4 mb-6"
                      >
                        <motion.div
                          animate={{ y: [0, -5, 0] }}
                          transition={{ duration: 3, repeat: Infinity }}
                          className="text-6xl"
                        >
                          {destination.emoji}
                        </motion.div>
                        <div>
                          <CardTitle className="text-3xl font-bold mb-2">
                            {destination.country}
                          </CardTitle>
                          <CardDescription className="text-xl font-semibold text-primary">
                            {destination.highlight}
                          </CardDescription>
                        </div>
                      </motion.div>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <motion.p
                        whileHover={{ x: 5 }}
                        className="text-lg text-muted-foreground leading-relaxed"
                      >
                        {destination.description}
                      </motion.p>
                      <div className="space-y-4">
                        {destination.features.map((feature, i) => (
                          <motion.div
                            key={i}
                            whileHover={{ x: 5 }}
                            className="flex items-center space-x-3"
                          >
                            <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                              <CheckCircle className="h-4 w-4 text-green-600" />
                            </div>
                            <span className="text-base font-medium">
                              {feature}
                            </span>
                          </motion.div>
                        ))}
                      </div>
                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="mt-8"
                      >
                        <Button
                          className="w-full py-3 text-lg font-semibold shadow-md hover:shadow-lg transition-shadow"
                          asChild
                        >
                          <Link
                            href={`/services/${destination.country.toLowerCase()}-student-visa`}
                          >
                            Explore {destination.country}
                          </Link>
                        </Button>
                      </motion.div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials Carousel */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true, margin: "-100px" }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-[#2f1362]">
                Student Success Stories
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Hear from students who've successfully started their global
                education journey with us
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Swiper
                spaceBetween={24}
                slidesPerView={1}
                pagination={{ clickable: true }}
                modules={[Pagination, Autoplay]}
                className="pb-16"
                loop={true}
                autoplay={{ delay: 5000, disableOnInteraction: false }}
              >
                {testimonials.map((t, index) => (
                  <SwiperSlide key={index}>
                    <AnimatedCard index={index}>
                      <Card className="bg-[#edeafd] border-none overflow-hidden relative">
                        <motion.div
                          initial={{ scaleX: 0 }}
                          whileInView={{ scaleX: 1 }}
                          transition={{ duration: 0.8 }}
                          viewport={{ once: true }}
                          className="absolute top-0 left-0 w-full h-1 bg-primary origin-left"
                        />
                        <CardContent className="pt-12 pb-8 px-8">
                          <div className="flex flex-col md:flex-row items-start space-y-6 md:space-y-0 md:space-x-6">
                            <motion.div
                              whileHover={{ rotate: 5 }}
                              className="w-16 h-16 bg-primary rounded-full flex items-center justify-center flex-shrink-0"
                            >
                              <span className="text-primary-foreground font-bold text-xl">
                                {t.initials}
                              </span>
                            </motion.div>
                            <div className="flex-1">
                              <div className="flex items-center space-x-1 mb-4">
                                {[...Array(5)].map((_, i) => (
                                  <motion.div
                                    key={i}
                                    whileHover={{ scale: 1.2 }}
                                  >
                                    <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                                  </motion.div>
                                ))}
                              </div>
                              <blockquote className="text-xl italic text-foreground mb-6 leading-relaxed">
                                "{t.quote}"
                              </blockquote>
                              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                                <div>
                                  <p className="font-semibold text-lg">
                                    {t.name}
                                  </p>
                                  <p className="text-muted-foreground">
                                    {t.university}
                                  </p>
                                </div>
                                <motion.div
                                  whileHover={{ scale: 1.05 }}
                                  whileTap={{ scale: 0.95 }}
                                >
                                  <Badge
                                    variant="secondary"
                                    className="px-4 py-2"
                                  >
                                    {t.badge}
                                  </Badge>
                                </motion.div>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </AnimatedCard>
                  </SwiperSlide>
                ))}
              </Swiper>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section
        className="py-24 bg-cover text-primary-foreground relative overflow-hidden"
        style={{
          backgroundImage: "url('/images/Screenshot 2025-08-07 141654.png')",
          backgroundColor: "rgba(47, 19, 98, 0.8)",
          backgroundBlendMode: "multiply",
          backgroundSize: "150%",
          backgroundPosition: "40% right",
        }}
      >
        <div className="absolute inset-0 bg-black/20"></div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
              Ready to Start Your Journey?
            </h2>
            <p className="text-xl md:text-2xl mb-12 opacity-95 leading-relaxed max-w-3xl mx-auto">
              Book a free consultation with our experts in Colombo or Chennai
              and take the first step toward your global education
            </p>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="flex flex-col sm:flex-row gap-6 justify-center items-center"
            >
              <Button
                size="lg"
                variant="secondary"
                className="px-10 py-4 text-lg font-semibold border-2 border-primary-foreground/30 text-black hover:text-white hover:bg-primary-foreground/10 transition-all duration-300"
                asChild
              >
                <Link href="/Journey" aria-label="Book a free consultation">
                  Book a Consultation
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="px-10 py-4 text-lg font-semibold border-2 border-primary-foreground/30 text-black hover:text-white hover:bg-primary-foreground/10 transition-all duration-300"
                asChild
              >
                <Link href="tel:+94112345678" aria-label="Call us now">
                  <span className="flex items-center">
                    <Phone className="h-5 w-5 mr-2" />
                    Call Us Now
                  </span>
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
