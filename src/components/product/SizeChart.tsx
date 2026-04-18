"use client";

import { useState } from "react";
import { ChevronDownIcon } from "@heroicons/react/24/outline";

const sizeData = [
  { size: "XS", chest: "32\"", waist: "26\"", hip: "34\"", length: "44\"" },
  { size: "S", chest: "34\"", waist: "28\"", hip: "36\"", length: "44\"" },
  { size: "M", chest: "36\"", waist: "30\"", hip: "38\"", length: "45\"" },
  { size: "L", chest: "38\"", waist: "32\"", hip: "40\"", length: "46\"" },
  { size: "XL", chest: "40\"", waist: "34\"", hip: "42\"", length: "46\"" },
  { size: "XXL", chest: "42\"", waist: "36\"", hip: "44\"", length: "47\"" },
];

export default function SizeChart() {
  const [open, setOpen] = useState(false);

  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden">
      <button
        className="w-full flex items-center justify-between px-4 py-3 bg-brand-light-rose text-brand-deep-rose font-semibold text-sm"
        onClick={() => setOpen(!open)}
      >
        Size Chart
        <ChevronDownIcon className={`w-4 h-4 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-center">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                {["Size", "Chest", "Waist", "Hip", "Length"].map((h) => (
                  <th key={h} className="px-3 py-2 font-semibold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sizeData.map((row) => (
                <tr key={row.size} className="border-t border-gray-100 hover:bg-brand-light-rose/30">
                  <td className="px-3 py-2 font-bold text-brand-deep-rose">{row.size}</td>
                  <td className="px-3 py-2 text-gray-600">{row.chest}</td>
                  <td className="px-3 py-2 text-gray-600">{row.waist}</td>
                  <td className="px-3 py-2 text-gray-600">{row.hip}</td>
                  <td className="px-3 py-2 text-gray-600">{row.length}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
