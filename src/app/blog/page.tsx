import Link from "next/link";
import { Button } from "@/app/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Badge } from "@/app/components/ui/badge";
import { Calendar, Clock, ArrowRight, User } from "lucide-react";
import Navigation from "@/app/components/navigation";
import Footer from "@/app/components/footer";
import { metadata } from "./metadata";

export { metadata };

const blogPosts = [
  {
    id: 1,
    title: "Germany vs. Canada: Which is Better for Sri Lankan Students?",
    excerpt: "Comprehensive comparison of costs, work opportunities, PR pathways, and visa processes for Sri Lankan students choosing between Germany and Canada.",
    category: "Comparison",
    readTime: "8 min read",
    date: "2024-01-15",
    author: "Ravana Migration Team",
    slug: "germany-vs-canada-study-guide",
    featured: true
  },
  {
    id: 2,
    title: "How to Fund Your Canadian Education: Loans, Scholarships & Proof of Funds",
    excerpt: "Complete guide to financing your Canadian education, including education loans, scholarships, and proof of funds requirements for Sri Lankan students.",
    category: "Financing",
    readTime: "10 min read",
    date: "2024-01-10",
    author: "Financial Aid Team",
    slug: "fund-canadian-education-loans-scholarships"
  },
  {
    id: 3,
    title: "Step-by-Step Guide: German Student Visa for Sri Lankans (2024 Update)",
    excerpt: "Detailed walkthrough of the German student visa application process, requirements, and timeline for Sri Lankan students.",
    category: "Visa Guide",
    readTime: "12 min read",
    date: "2024-01-05",
    author: "Visa Experts",
    slug: "german-student-visa-guide-sri-lanka"
  },
  {
    id: 4,
    title: "Tamil Nadu Students' Guide to Studying in Germany: IELTS, Loans & Deadlines",
    excerpt: "Specialized guide for Tamil Nadu students covering language requirements, education loans, and important application deadlines for German universities.",
    category: "Regional Guide",
    readTime: "9 min read",
    date: "2023-12-28",
    author: "Regional Team",
    slug: "tamil-nadu-students-germany-guide"
  },
  {
    id: 5,
    title: "Why 99% of Our Students Get Their Canada Visa: Our Proven Process",
    excerpt: "Behind the scenes of our successful Canada visa application process and the strategies that ensure high approval rates.",
    category: "Success Stories",
    readTime: "6 min read",
    date: "2023-12-20",
    author: "Success Team",
    slug: "canada-visa-success-process"
  },
  {
    id: 6,
    title: "Top 10 Universities in Germany for Engineering Students",
    excerpt: "Explore the best German universities for engineering programs, including TU9 universities and their specializations.",
    category: "University Guide",
    readTime: "7 min read",
    date: "2023-12-15",
    author: "Education Experts",
    slug: "top-german-engineering-universities"
  }
];

export default function BlogPage() {
  const featuredPost = blogPosts.find(post => post.featured);
  const regularPosts = blogPosts.filter(post => !post.featured);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-primary/5 to-primary/10">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="secondary" className="mb-4">
              Blog & Resources
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
              Latest Insights on{" "}
              <span className="text-primary">
                Study Abroad Opportunities
              </span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Expert advice, guides, and success stories to help you navigate your journey to studying in Germany or Canada
            </p>
          </div>
        </div>
      </section>

      {/* Featured Post */}
      {featuredPost && (
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center space-x-2 mb-4">
                <Badge variant="default">Featured</Badge>
                <span className="text-sm text-muted-foreground">Most Popular</span>
              </div>
              <Card className="border-2 border-primary/20 hover:border-primary/40 transition-colors">
                <CardHeader>
                  <div className="flex items-center justify-between mb-4">
                    <Badge variant="secondary">{featuredPost.category}</Badge>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4" />
                        <span>{new Date(featuredPost.date).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4" />
                        <span>{featuredPost.readTime}</span>
                      </div>
                    </div>
                  </div>
                  <CardTitle className="text-2xl md:text-3xl mb-4">
                    <Link 
                      href={`/blog/${featuredPost.slug}`}
                      className="hover:text-primary transition-colors"
                    >
                      {featuredPost.title}
                    </Link>
                  </CardTitle>
                  <CardDescription className="text-lg">
                    {featuredPost.excerpt}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <User className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">{featuredPost.author}</span>
                    </div>
                    <Button variant="outline" asChild>
                      <Link href={`/blog/${featuredPost.slug}`}>
                        Read More <ArrowRight className="h-4 w-4 ml-2" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      )}

      {/* Blog Grid */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Latest Articles</h2>
              <p className="text-xl text-muted-foreground">
                Stay updated with the latest information on studying abroad
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {regularPosts.map((post) => (
                <Card key={post.id} className="h-full flex flex-col hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-4">
                      <Badge variant="secondary">{post.category}</Badge>
                      <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        <span>{new Date(post.date).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <CardTitle className="text-xl mb-3">
                      <Link 
                        href={`/blog/${post.slug}`}
                        className="hover:text-primary transition-colors line-clamp-2"
                      >
                        {post.title}
                      </Link>
                    </CardTitle>
                    <CardDescription className="line-clamp-3">
                      {post.excerpt}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex-1 flex flex-col justify-between">
                    <div className="mb-4">
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-3">
                        <div className="flex items-center space-x-1">
                          <Clock className="h-4 w-4" />
                          <span>{post.readTime}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <User className="h-4 w-4" />
                          <span>{post.author}</span>
                        </div>
                      </div>
                    </div>
                    <Button variant="outline" className="w-full" asChild>
                      <Link href={`/blog/${post.slug}`}>
                        Read Article <ArrowRight className="h-4 w-4 ml-2" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Browse by Category</h2>
              <p className="text-xl text-muted-foreground">
                Find articles specific to your interests
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {["Comparison", "Financing", "Visa Guide", "Regional Guide", "Success Stories", "University Guide"].map((category) => (
                <Card key={category} className="text-center hover:shadow-md transition-shadow cursor-pointer">
                  <CardContent className="pt-6">
                    <h3 className="font-semibold text-sm mb-2">{category}</h3>
                    <p className="text-xs text-muted-foreground">
                      {blogPosts.filter(post => post.category === category).length} articles
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Stay Updated</h2>
            <p className="text-xl mb-8 opacity-90">
              Get the latest insights on studying in Germany and Canada delivered to your inbox
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-1 px-4 py-2 rounded-md bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/60"
              />
              <Button variant="secondary" size="lg">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}