import GodcusboSite from "@/components/GodcusboSite";

export default async function RoutePage({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  return <GodcusboSite path={`/${slug.join("/")}`} />;
}
