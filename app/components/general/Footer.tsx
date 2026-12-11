
"use client";

import { useEffect, useState } from "react";

export default function Footer() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="border-t border-slate-800 py-10">
      <div className="px-4 text-center text-gray-500 text-sm">
        &copy; {year ?? "2026"} Alireza - Developer Portfolio
      </div>
    </footer>
  );
}
