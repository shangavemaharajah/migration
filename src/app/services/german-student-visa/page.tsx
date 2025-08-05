import Link from "next/link";
import { Button } from "@/app/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Badge } from "@/app/components/ui/badge";
import { CheckCircle, GraduationCap, FileText, Users, Euro, Calendar, Shield } from "lucide-react";
import Navigation from "@/app/components/navigation";
import Footer from "@/app/components/footer";
import { metadata } from "./metadata";
import ServiceSchema from "@/app/components/service-schema";

export { metadata };

export default function GermanStudentVisaPage() {
  return (
    <div className="min-h-screen bg-background">
      <head>
        <ServiceSchema 
          serviceName="German Student Visa Services"
          description="Complete assistance for German student visa applications including blocked account setup, university admissions, and post-arrival support"
          url="https://ravanamigration.com/services/german-student-visa"
        />
      </head>
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-primary/5 to-primary/10">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <span className="text-4xl">🇩🇪</span>
              <Badge variant="secondary" className="mb-4">
                German Student Visa
              </Badge>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
              German Student Visa:{" "}
              <span className="text-primary">
                Your Gateway to Free Education
              </span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Study at world-class German universities with zero tuition fees. 
              Complete visa support with 99% success rate for Sri Lankan students.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="/contact">Get Free Assessment</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/services">View All Services</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Why Study in Germany */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Study in Germany?</h2>
              <p className="text-xl text-muted-foreground">
                Discover the benefits of studying at Germany's world-renowned universities
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <Card className="text-center">
                <CardHeader>
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Euro className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="text-xl">No Tuition Fees</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Most public universities in Germany charge no tuition fees, even for international students.
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardHeader>
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <GraduationCap className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="text-xl">World-Class Education</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    German universities are ranked among the best in the world, especially in engineering and technology.
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardHeader>
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="text-xl">Work Opportunities</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Students can work part-time (120 full days/year) and have excellent post-graduation job prospects.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Visa Requirements */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Visa Requirements</h2>
              <p className="text-xl text-muted-foreground">
                Everything you need to know about German student visa requirements
              </p>
            </div>

            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl flex items-center space-x-2">
                    <FileText className="h-5 w-5" />
                    <span>Academic Requirements</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Valid higher education entrance qualification</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>University admission letter (Zulassungsbescheid)</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Language proficiency (German or English)</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-xl flex items-center space-x-2">
                    <Euro className="h-5 w-5" />
                    <span>Financial Requirements</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Blocked account with €11,208 per year (as of 2024)</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Proof of financial resources for living expenses</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Health insurance coverage</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-xl flex items-center space-x-2">
                    <Shield className="h-5 w-5" />
                    <span>Documentation</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Valid passport (issued within last 10 years)</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Completed visa application form</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Biometric photos and fingerprints</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Motivation letter and academic CV</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Our Services */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Our German Visa Services</h2>
              <p className="text-xl text-muted-foreground">
                Comprehensive support throughout your German education journey
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">Pre-Application Support</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    <li className="flex items-start space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-600 mt-1" />
                      <div>
                        <strong>University Selection:</strong> Guidance on choosing the right university and program
                      </div>
                    </li>
                    <li className="flex items-start space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-600 mt-1" />
                      <div>
                        <strong>Application Assistance:</strong> Help with university applications and document preparation
                      </div>
                    </li>
                    <li className="flex items-start space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-600 mt-1" />
                      <div>
                        <strong>Language Requirements:</strong> IELTS/Goethe-Zertifikat preparation guidance
                      </div>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">Visa Processing</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    <li className="flex items-start space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-600 mt-1" />
                      <div>
                        <strong>Document Preparation:</strong> Complete visa application documentation
                      </div>
                    </li>
                    <li className="flex items-start space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-600 mt-1" />
                      <div>
                        <strong>Blocked Account:</strong> Assistance with opening a German blocked account
                      </div>
                    </li>
                    <li className="flex items-start space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-600 mt-1" />
                      <div>
                        <strong>Interview Prep:</strong> Comprehensive embassy interview preparation
                      </div>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">Post-Approval Support</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    <li className="flex items-start space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-600 mt-1" />
                      <div>
                        <strong>Pre-Departure:</strong> Flight booking, insurance, and travel arrangements
                      </div>
                    </li>
                    <li className="flex items-start space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-600 mt-1" />
                      <div>
                        <strong>Accommodation:</strong> Help finding student housing in Germany
                      </div>
                    </li>
                    <li className="flex items-start space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-600 mt-1" />
                      <div>
                        <strong>Bank Account:</strong> Assistance opening a German bank account
                      </div>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">Ongoing Support</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    <li className="flex items-start space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-600 mt-1" />
                      <div>
                        <strong>Part-time Jobs:</strong> Guidance on finding student employment
                      </div>
                    </li>
                    <li className="flex items-start space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-600 mt-1" />
                      <div>
                        <strong>Extension Support:</strong> Help with visa renewals and extensions
                      </div>
                    </li>
                    <li className="flex items-start space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-600 mt-1" />
                      <div>
                        <strong>Post-Graduation:</strong> Job seeker visa and work permit assistance
                      </div>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Process Timeline */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Process Timeline</h2>
              <p className="text-xl text-muted-foreground">
                Typical timeline for German student visa processing
              </p>
            </div>

            <div className="space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl flex items-center space-x-2">
                    <Calendar className="h-5 w-5" />
                    <span>6-12 Months Before</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p>University research, application preparation, and language test booking</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-xl flex items-center space-x-2">
                    <Calendar className="h-5 w-5" />
                    <span>3-6 Months Before</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p>University applications, admission letter receipt, and blocked account setup</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-xl flex items-center space-x-2">
                    <Calendar className="h-5 w-5" />
                    <span>2-3 Months Before</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Visa application submission, biometric data collection, and interview preparation</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-xl flex items-center space-x-2">
                    <Calendar className="h-5 w-5" />
                    <span>4-8 Weeks Processing</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Visa processing time at German embassy, approval, and passport collection</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Start Your German Education Journey</h2>
            <p className="text-xl mb-8 opacity-90">
              Get expert guidance for your German student visa application
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/contact">Book Free Consultation</Link>
              </Button>
              <Button size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary" asChild>
                <Link href="tel:+94112345678">Call Us Now</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}