import { NextResponse } from "next/server";
import { getBlogPostBySlug, saveBlogPost, deleteBlogPost, normalizeBlogSlug } from "@/lib/blog";
import { verifyAdminAuth } from "@/lib/adminAuth";

export async function GET(req, { params }) {
  const authError = verifyAdminAuth(req);
  if (authError) return authError;

  try {
    const { slug } = await params;
    const post = await getBlogPostBySlug(slug);

    if (!post) {
      return NextResponse.json({ success: false, error: "Blog post not found." }, { status: 404 });
    }

    return NextResponse.json({ success: true, post });
  } catch (error) {
    console.error(`Error in GET /api/admin/blog/[slug]:`, error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function PUT(req, { params }) {
  const authError = verifyAdminAuth(req);
  if (authError) return authError;

  try {
    const { slug: rawOldSlug } = await params;
    let oldSlug = rawOldSlug;
    try {
      oldSlug = decodeURIComponent(rawOldSlug);
    } catch {
      oldSlug = rawOldSlug;
    }

    const data = await req.json();
    const { slug: newSlug, title, description, date, focusKeyword, relatedToolSlug, image, imageAlt, imageTitle, author, status, content, editorHtml, content_blocks } = data;

    if (!title || !String(title).trim()) {
      return NextResponse.json({ success: false, error: "Title is required." }, { status: 400 });
    }

    const targetSlug = normalizeBlogSlug(newSlug, title) || normalizeBlogSlug(oldSlug, title);

    // If slug URL was changed by user during edit, delete old post entry & file
    if (oldSlug && targetSlug && oldSlug !== targetSlug) {
      await deleteBlogPost(oldSlug);
    }

    const saved = await saveBlogPost(targetSlug, {
      title: String(title).trim(),
      description: description || "",
      date: date || new Date().toISOString().split("T")[0],
      focusKeyword: focusKeyword || "",
      relatedToolSlug: relatedToolSlug || "",
      image: image || "",
      imageAlt: imageAlt || "",
      imageTitle: imageTitle || "",
      author: author || "Convert Galaxy Team",
      status: status || "Draft",
      content: content || "",
      editorHtml: editorHtml || "",
      content_blocks: content_blocks || null,
    });

    return NextResponse.json({
      success: true,
      message: "Blog post updated successfully.",
      slug: saved.slug,
      status: saved.status,
    });
  } catch (error) {
    console.error(`Error in PUT /api/admin/blog/[slug]:`, error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function DELETE(req, { params }) {
  const authError = verifyAdminAuth(req);
  if (authError) return authError;

  try {
    const { slug } = await params;
    const deleted = await deleteBlogPost(slug);

    if (!deleted) {
      return NextResponse.json({ success: false, error: "Blog post not found or could not be deleted." }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: "Blog post deleted successfully." });
  } catch (error) {
    console.error(`Error in DELETE /api/admin/blog/[slug]:`, error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
