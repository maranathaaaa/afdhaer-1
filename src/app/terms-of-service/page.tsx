import Link from "next/link";

export default function TermsOfServicePage() {
  return (
    <main className="min-h-screen bg-[#020617] text-white px-6 py-24">
      <div className="max-w-3xl mx-auto">
        <p className="text-green-500 font-bold tracking-[0.35em] text-[10px] uppercase mb-4">
          GODCUSBO
        </p>
        <h1 className="text-4xl md:text-5xl font-light tracking-tight mb-8">
          Terms of <span className="font-serif italic text-green-500">Service</span>
        </h1>
        <div className="space-y-6 text-neutral-300 leading-8">
          <p>
            This page is a placeholder terms of service route for GODCUSBO. It
            will be updated with final website use,
            partnership inquiry, and service communication terms.
          </p>
          <p>
            The current website content is provided for general cooperative
            information and should be confirmed directly with GODCUSBO before any
            formal business decision.
          </p>
          <Link href="/#contact" className="inline-flex text-green-400 font-bold hover:text-green-300">
            Return to contact
          </Link>
        </div>
      </div>
    </main>
  );
}
