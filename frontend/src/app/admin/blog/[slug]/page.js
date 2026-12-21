import BlogEditor from "@/sections/AdminBlogPage/BlogEditor";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return {
    title: `Edit Post: ${slug} | ConvertGalaxy Blog Admin`,
  };
}

export default async function EditPostPage({ params }) {
  const { slug } = await params;
  let decodedSlug = slug;
  try {
    decodedSlug = decodeURIComponent(slug);
  } catch {
    decodedSlug = slug;
  }
  return <BlogEditor initialSlug={decodedSlug} />;
}
