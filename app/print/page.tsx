"use client";

import BusinessCard from "@/components/print/BusinessCard";
import Letterhead from "@/components/print/Letterhead";

export default function PrintPage() {
  return (
    <div className="min-h-screen bg-gray-100 py-10 px-6">
      {/* Screen-only controls */}
      <div className="print:hidden max-w-4xl mx-auto mb-10">
        <h1 className="text-2xl font-bold text-gray-900 mb-1">Print Assets</h1>
        <p className="text-gray-500 mb-5">
          Click <strong>Print</strong> and set Paper Size to match the asset.
          Use &ldquo;Save as PDF&rdquo; in the print dialog to export.
        </p>
        <div className="flex gap-3 flex-wrap">
          <button
            onClick={() => window.print()}
            className="px-5 py-2.5 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition text-sm"
          >
            🖨️ Print / Save as PDF
          </button>
        </div>
        <p className="mt-3 text-xs text-gray-400">
          Tip: In the print dialog → More settings → enable <strong>&ldquo;Background graphics&rdquo;</strong> to keep colors. Set margins to <strong>None</strong> and disable headers/footers.
        </p>
      </div>

      {/* Business Card section */}
      <div className="print:hidden max-w-4xl mx-auto mb-4">
        <h2 className="text-lg font-semibold text-gray-700 border-b pb-2">
          Business Card — 3.5&quot; × 2&quot; (front &amp; back)
        </h2>
      </div>

      <BusinessCard />

      {/* Letterhead section */}
      <div className="print:hidden max-w-4xl mx-auto mt-12 mb-4">
        <h2 className="text-lg font-semibold text-gray-700 border-b pb-2">
          Company Letterhead — A4
        </h2>
      </div>

      <Letterhead />
    </div>
  );
}
