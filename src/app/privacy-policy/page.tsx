import Link from "next/link";

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-[#020617] text-white px-6 py-24">
      <div className="max-w-3xl mx-auto">
        <p className="text-green-500 font-bold tracking-[0.35em] text-[10px] uppercase mb-4">
          GODCUSBO
        </p>
        <h1 className="text-4xl md:text-5xl font-light tracking-tight mb-8">
          Privacy <span className="font-serif italic text-green-500">Policy</span>
        </h1>
        <div className="space-y-6 text-neutral-300 leading-8">
          <p>
            This page is a placeholder privacy policy route for GODCUSBO. It will
            be updated with the cooperative&apos;s final data
            collection, use, retention, and contact policies.
          </p>
          <p>
            For now, contact information submitted through the website should be
            used only to respond to business, partnership, and service inquiries.
          </p>
          <Link href="/#contact" className="inline-flex text-green-400 font-bold hover:text-green-300">
            Return to contact
          </Link>
        </div>
      </div>
    </main>
  );
}
