import Image from "next/image";
import { notFound } from "next/navigation";

// This would eventually come from your Node.js backend or a CMS
async function getPost(slug: string) {
  const posts: any = {
    'ramadan-edit-2026': {
      title: "The Ramadan Edit: Fluidity & Grace",
      content: "Exploring the intersection of traditional silhouettes and modern emerald silk...",
      image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?q=80&w=2000",
    }
  };
  return posts[slug];
}

export default async function JournalPost({ params }: { params: { slug: string } }) {
  const post = await getPost(params.slug);
  if (!post) notFound();

  return (
    <article className="bg-brand-ivory min-h-screen pb-20">
      <div className="relative h-[70vh] w-full">
        <Image 
          src={post.image} 
          alt={post.title} 
          fill 
          className="object-cover" 
          priority 
        />
      </div>
      <div className="max-w-3xl mx-auto mt-12 px-6">
        <h1 className="font-serif text-4xl md:text-6xl text-brand-emerald mb-8">
          {post.title}
        </h1>
        <div className="prose prose-lg font-sans text-brand-onyx leading-relaxed">
          {post.content}
        </div>
      </div>
    </article>
  );
}