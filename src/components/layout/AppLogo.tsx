import Link from "next/link";

interface AppLogoProps {
  href: string;
}

export default function AppLogo({ href }: AppLogoProps) {
  return (
    <Link
      href={href}
      className="flex items-center gap-2 font-bold text-lg"
    >
      <span className="text-2xl">🇩🇪</span>
      <span>German Learning</span>
    </Link>
  );
}