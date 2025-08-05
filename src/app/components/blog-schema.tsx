interface BlogSchemaProps {
  title: string;
  description: string;
  url: string;
  datePublished: string;
  author: string;
  imageUrl?: string;
}

export default function BlogSchema({ 
  title, 
  description, 
  url, 
  datePublished, 
  author,
  imageUrl = "https://ravanamigration.com/og-image.jpg"
}: BlogSchemaProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": title,
    "description": description,
    "url": url,
    "image": imageUrl,
    "datePublished": datePublished,
    "dateModified": datePublished,
    "author": {
      "@type": "Organization",
      "name": author,
      "url": "https://ravanamigration.com"
    },
    "publisher": {
      "@type": "Organization",
      "name": "Ravana Migration",
      "logo": {
        "@type": "ImageObject",
        "url": "https://ravanamigration.com/logo.png"
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": url
    },
    "articleSection": "Education",
    "wordCount": 1000,
    "inLanguage": "en",
    "isAccessibleForFree": true,
    "articleBody": description
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema, null, 2) }}
    />
  );
}