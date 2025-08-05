import Link from "next/link";
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-muted/50 to-background border-t">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <div className="h-12 w-12 rounded-full bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center shadow-lg">
                <span className="text-primary-foreground font-bold text-xl">R</span>
              </div>
              <span className="font-bold text-2xl">Ravana Migration</span>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              Sri Lanka's trusted visa consultants for Germany and Canada. 99% success rate with personalized support for your global education journey.
            </p>
            <div className="flex space-x-6">
              <Facebook className="h-6 w-6 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
              <Instagram className="h-6 w-6 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
              <Linkedin className="h-6 w-6 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h3 className="font-semibold text-xl text-foreground">Quick Links</h3>
            <ul className="space-y-4">
              <li>
                <Link href="/services" className="text-muted-foreground hover:text-primary transition-colors text-base">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/services/german-student-visa" className="text-muted-foreground hover:text-primary transition-colors text-base">
                  German Student Visa
                </Link>
              </li>
              <li>
                <Link href="/services/canada-student-visa" className="text-muted-foreground hover:text-primary transition-colors text-base">
                  Canada Student Visa
                </Link>
              </li>
              <li>
                <Link href="/services/uk-student-visa" className="text-muted-foreground hover:text-primary transition-colors text-base">
                  UK Student Visa
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-muted-foreground hover:text-primary transition-colors text-base">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-primary transition-colors text-base">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h3 className="font-semibold text-xl text-foreground">Contact Us</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-muted-foreground mt-1 flex-shrink-0" />
                <span className="text-muted-foreground text-base leading-relaxed">
                  No.10/30/1/1 Pamankada Lane, Wellawatta, Colombo 06
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                <span className="text-muted-foreground text-base">+94 11 234 5678</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                <span className="text-muted-foreground text-base">info@ravanamigration.com</span>
              </div>
            </div>
          </div>

          {/* Tamil Support */}
          <div className="space-y-6">
            <h3 className="font-semibold text-xl text-foreground">தமிழ் ஆதரவு</h3>
            <p className="text-muted-foreground leading-relaxed text-base">
              இலங்கை மற்றும் தமிழ்நாடு மாணவர்களுக்கான ஜெர்மனி & கனடா விசா சேவைகள்
            </p>
            <p className="text-muted-foreground leading-relaxed text-base">
              உங்கள் கல்வி கனவுகளை நனவாக்க உதவுவோம்
            </p>
          </div>
        </div>

        <div className="border-t mt-12 pt-8 text-center text-sm text-muted-foreground">
          <div className="flex flex-col md:flex-row items-center justify-center space-y-2 md:space-y-0 md:space-x-6">
            <p>&copy; 2024 Ravana Migration. All rights reserved.</p>
            <div className="flex items-center space-x-6">
              <Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-primary transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}