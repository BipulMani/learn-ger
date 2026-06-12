import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-20 border-t bg-white">
      <div className="mx-auto max-w-6xl px-6 py-8">
        <div className="flex flex-wrap gap-5 text-sm text-gray-600">
          <Link href="/about" className="hover:text-black">About</Link>
          <Link href="/faq" className="hover:text-black">FAQ</Link>
          <Link href="/contact" className="hover:text-black">Contact</Link>
          <Link href="/terms" className="hover:text-black">Terms & Conditions</Link>
          <Link href="/privacy" className="hover:text-black">Privacy Policy</Link>
          <Link href="/impressum" className="hover:text-black">Impressum</Link>
        </div>

        <p className="mt-4 text-xs text-gray-500">
          © {new Date().getFullYear()} German Learning Platform. All rights reserved.
        </p>
      </div>
    </footer>
  );
}