import { notFound } from "next/navigation";
import Link from "next/link";
import { Button } from "@/app/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Badge } from "@/app/components/ui/badge";
import { Calendar, Clock, User, ArrowLeft, Share2, Heart } from "lucide-react";
import Navigation from "@/app/components/navigation";
import Footer from "@/app/components/footer";
import BlogSchema from "@/app/components/blog-schema";

// Sample blog post data - in a real app, this would come from a database or CMS
const blogPosts: Record<string, any> = {
  "germany-vs-canada-study-guide": {
    title: "Germany vs. Canada: Which is Better for Sri Lankan Students?",
    excerpt: "Comprehensive comparison of costs, work opportunities, PR pathways, and visa processes for Sri Lankan students choosing between Germany and Canada.",
    category: "Comparison",
    readTime: "8 min read",
    date: "2024-01-15",
    author: "Ravana Migration Team",
    content: `
# Germany vs. Canada: Which is Better for Sri Lankan Students?

Choosing between Germany and Canada for your higher education is a significant decision that can shape your future career and life path. Both countries offer excellent education systems, but they cater to different needs, budgets, and career goals. This comprehensive guide will help Sri Lankan students make an informed choice.

## Education Quality & System

### Germany
- **World-Class Universities**: Home to TU9 universities and institutions like Technical University of Munich and Heidelberg University
- **Tuition-Free Education**: Most public universities charge no tuition fees, only semester contributions (€250-350)
- **Research Focus**: Strong emphasis on engineering, technology, and scientific research
- **Teaching Language**: Many programs offered in English, but German language skills are beneficial

### Canada
- **Globally Recognized**: Universities like University of Toronto, McGill, and UBC are internationally ranked
- **Diverse Programs**: Wide range of programs across various disciplines
- **Practical Approach**: Emphasis on practical skills and industry connections
- **Teaching Language**: Primarily English, with French options in Quebec

## Cost Comparison

### Germany
- **Tuition Fees**: €0 at public universities
- **Semester Contribution**: €250-350 per semester
- **Living Costs**: €850-1,100 per month
- **Blocked Account**: €11,208 per year (required for visa)
- **Health Insurance**: €80-160 per month

### Canada
- **Tuition Fees**: CAD $15,000-35,000 per year
- **Living Costs**: CAD $10,000-15,000 per year
- **Health Insurance**: CAD $600-800 per year (varies by province)
- **GIC Requirement**: CAD $10,000 for living expenses

## Work Opportunities

### Germany
- **Part-time Work**: 120 full days or 240 half days per year
- **Minimum Wage**: €12.41 per hour
- **Post-Graduation**: 18-month job seeker visa
- **PR Pathway**: Blue Card program after employment

### Canada
- **Part-time Work**: 20 hours per week during studies
- **Minimum Wage**: CAD $15-16 per hour (varies by province)
- **Post-Graduation**: 3-year PGWP (Post-Graduation Work Permit)
- **PR Pathway**: Canadian Experience Class, Provincial Nominee Programs

## Visa Process

### Germany Student Visa
- **Processing Time**: 4-8 weeks
- **Requirements**: University admission, blocked account, health insurance
- **Language Proof**: B1/B2 German or IELTS 6.0+
- **Interview**: Required at German embassy

### Canada Study Permit
- **Processing Time**: 4-12 weeks
- **Requirements**: DLI acceptance, proof of funds, GIC
- **Language Proof**: IELTS 6.0+ or equivalent
- **Biometrics**: Required

## Climate & Lifestyle

### Germany
- **Climate**: Temperate seasonal climate
- **Culture**: Rich cultural heritage, efficient public transport
- **Language**: German is essential for daily life
- **Safety**: Very safe with low crime rates

### Canada
- **Climate**: Varies by region, cold winters
- **Culture**: Multicultural society, friendly people
- **Language**: English/French bilingual
- **Safety**: Ranked among safest countries globally

## Which Should You Choose?

### Choose Germany if:
- You want tuition-free education
- You're interested in engineering/technology
- You're open to learning German
- You prefer European culture and travel opportunities

### Choose Canada if:
- You want easier immigration pathways
- You prefer English-speaking environment
- You're interested in diverse program options
- You want warmer climate options (British Columbia)

## Conclusion

Both Germany and Canada offer excellent opportunities for Sri Lankan students. Your choice should depend on your academic interests, budget, career goals, and personal preferences. Germany offers the advantage of tuition-free education, while Canada provides clearer pathways to permanent residency.

At Ravana Migration, we specialize in both destinations and can help you make the best choice based on your individual circumstances. Contact us for a personalized consultation.
    `
  },
  "fund-canadian-education-loans-scholarships": {
    title: "How to Fund Your Canadian Education: Loans, Scholarships & Proof of Funds",
    excerpt: "Complete guide to financing your Canadian education, including education loans, scholarships, and proof of funds requirements for Sri Lankan students.",
    category: "Financing",
    readTime: "10 min read",
    date: "2024-01-10",
    author: "Financial Aid Team",
    content: `
# How to Fund Your Canadian Education: Loans, Scholarships & Proof of Funds

Financing your Canadian education is a crucial aspect of your study abroad journey. With proper planning and knowledge of available options, you can make your dream of studying in Canada a reality. This comprehensive guide covers all aspects of funding your Canadian education.

## Understanding the Costs

### Tuition Fees
Canadian universities charge different tuition fees based on the program and institution. On average:
- **Undergraduate Programs**: CAD $15,000-35,000 per year
- **Postgraduate Programs**: CAD $18,000-40,000 per year
- **Professional Programs**: CAD $25,000-50,000 per year

### Living Expenses
- **Accommodation**: CAD $400-800 per month
- **Food**: CAD $300-500 per month
- **Transportation**: CAD $80-150 per month
- **Health Insurance**: CAD $50-70 per month
- **Miscellaneous**: CAD $200-300 per month

## Education Loans for Sri Lankan Students

### Bank Loans in Sri Lanka
Several banks in Sri Lanka offer education loans for studying abroad:

#### Bank of Ceylon
- **Loan Amount**: Up to Rs. 5 million
- **Interest Rate**: 14-16% per annum
- **Repayment**: Starts 6-12 months after course completion
- **Collateral**: Required (property or fixed deposits)

#### People's Bank
- **Loan Amount**: Up to Rs. 4 million
- **Interest Rate**: 15-17% per annum
- **Repayment**: Flexible repayment options
- **Features**: Covers tuition, living expenses, and travel

#### Hatton National Bank (HNB)
- **Loan Amount**: Up to Rs. 6 million
- **Interest Rate**: 13-15% per annum
- **Special Features**: Preferential rates for top universities

### Indian Bank Loans (for Tamil Nadu Students)
Students from Tamil Nadu can access loans from Indian banks:

#### State Bank of India
- **Loan Amount**: Up to ₹1.5 crore
- **Interest Rate**: 9.5-11.5% per annum
- **Coverage**: Up to 100% of expenses
- **Moratorium**: Course period + 6 months

#### ICICI Bank
- **Loan Amount**: Up to ₹1 crore
- **Interest Rate**: 10.5-12.5% per annum
- **Features**: Quick processing, online application

## Scholarships and Grants

### Canadian Scholarships
#### Vanier Canada Graduate Scholarships
- **Amount**: CAD $50,000 per year
- **Duration**: 3 years
- **Eligibility**: PhD students with academic excellence

#### Ontario Graduate Scholarship
- **Amount**: CAD $5,000-15,000 per year
- **Eligibility**: Graduate students in Ontario universities

#### University-Specific Scholarships
Most Canadian universities offer merit-based scholarships:
- **University of Toronto**: Lester B. Pearson Scholarship
- **UBC**: International Major Entrance Scholarship
- **McGill University**: Entrance Scholarship Program

### External Scholarships
#### Commonwealth Scholarships
- **Coverage**: Full tuition, living expenses, airfare
- **Eligibility**: Students from Commonwealth countries

#### Sri Lankan Government Scholarships
- **Types**: Merit-based and need-based scholarships
- **Application**: Through Ministry of Higher Education

## Proof of Funds Requirements

### GIC (Guaranteed Investment Certificate)
- **Amount**: CAD $10,000
- **Purpose**: Living expenses for first year
- **Process**: Invest in Canadian bank account
- **Release**: Monthly installments in Canada

### Additional Proof Required
- **Tuition Payment**: First year tuition fee receipt
- **Bank Statements**: 6 months of transaction history
- **Loan Approval**: Education loan sanction letter
- **Affidavit of Support**: If sponsored by family

## Financial Planning Tips

### Start Early
- Begin financial planning 12-18 months before departure
- Research all funding options thoroughly
- Apply for scholarships well in advance

### Create a Budget
- List all expected expenses
- Include emergency funds
- Plan for currency fluctuations

### Explore Part-time Work
- **Work Hours**: 20 hours per week during studies
- **Earnings**: CAD $15-20 per hour
- **Jobs**: On-campus, retail, hospitality

### Save Money
- Look for student discounts
- Consider shared accommodation
- Use public transportation
- Cook meals at home

## Ravana Migration's Financial Assistance

At Ravana Migration, we provide comprehensive financial support:

### Loan Assistance
- **Bank Partnerships**: Tie-ups with major banks
- **Application Support**: Complete documentation help
- **Negotiation**: Better terms and conditions
- **Processing**: Fast-track loan approval

### Scholarship Guidance
- **Database Access**: Comprehensive scholarship listings
- **Application Support**: Essay writing and documentation
- **Recommendation**: Strong endorsement letters

### Financial Planning
- **Cost Analysis**: Detailed breakdown of expenses
- **Budget Planning**: Personalized financial plans
- **Risk Assessment**: Emergency fund planning

## Success Story: Kavitha from Jaffna

"Ravana Migration helped me secure a CAD $45,000 education loan from Bank of Ceylon. They assisted with all documentation and even helped me get a CAD $5,000 scholarship. Now I'm studying Computer Science at University of Toronto without financial stress."

## Next Steps

1. **Assess Your Finances**: Calculate total costs and available funds
2. **Research Loans**: Compare terms from different banks
3. **Apply for Scholarships**: Start applications early
4. **Contact Ravana Migration**: Get expert financial guidance
5. **Plan Your Budget**: Create a detailed financial plan

## Conclusion

Funding your Canadian education is achievable with proper planning and the right guidance. At Ravana Migration, we're committed to making Canadian education accessible to Sri Lankan students through our comprehensive financial assistance programs.

Contact us today for a personalized financial consultation and take the first step toward your Canadian education dream.
    `
  }
};

export default function BlogPost({ params }: { params: { slug: string } }) {
  const post = blogPosts[params.slug];

  if (!post) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-background">
      <head>
        <BlogSchema 
          title={post.title}
          description={post.excerpt}
          url={`https://ravanamigration.com/blog/${params.slug}`}
          datePublished={post.date}
          author={post.author}
        />
      </head>
      <Navigation />
      
      {/* Article Header */}
      <article className="py-16 bg-gradient-to-br from-primary/5 to-primary/10">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8">
              <Button variant="ghost" asChild>
                <Link href="/blog" className="flex items-center space-x-2">
                  <ArrowLeft className="h-4 w-4" />
                  <span>Back to Blog</span>
                </Link>
              </Button>
            </div>
            
            <div className="flex items-center space-x-4 mb-6">
              <Badge variant="secondary">{post.category}</Badge>
              <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                <Calendar className="h-4 w-4" />
                <span>{new Date(post.date).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                <Clock className="h-4 w-4" />
                <span>{post.readTime}</span>
              </div>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
              {post.title}
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl">
              {post.excerpt}
            </p>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <User className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold">{post.author}</p>
                  <p className="text-sm text-muted-foreground">Author</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <Button variant="ghost" size="sm">
                  <Heart className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm">
                  <Share2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Article Content */}
      <article className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="prose prose-lg max-w-none">
              <div dangerouslySetInnerHTML={{ __html: post.content.replace(/\n/g, '<br />').replace(/#{1,6} /g, '').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\*(.*?)\*/g, '<em>$1</em>') }} />
            </div>
          </div>
        </div>
      </article>

      {/* Related Articles */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-8">Related Articles</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Object.entries(blogPosts)
                .filter(([slug]) => slug !== params.slug)
                .slice(0, 3)
                .map(([slug, post]) => (
                  <Card key={slug} className="hover:shadow-md transition-shadow">
                    <CardHeader>
                      <Badge variant="secondary" className="w-fit mb-2">
                        {post.category}
                      </Badge>
                      <CardTitle className="text-lg line-clamp-2">
                        <Link 
                          href={`/blog/${slug}`}
                          className="hover:text-primary transition-colors"
                        >
                          {post.title}
                        </Link>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground text-sm line-clamp-2 mb-4">
                        {post.excerpt}
                      </p>
                      <Button variant="outline" size="sm" asChild>
                        <Link href={`/blog/${slug}`}>Read More</Link>
                      </Button>
                    </CardContent>
                  </Card>
                ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Start Your Journey?</h2>
            <p className="text-xl mb-8 opacity-90">
              Get expert guidance for your study abroad plans
            </p>
            <Button size="lg" variant="secondary" asChild>
              <Link href="/contact">Book Free Consultation</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}