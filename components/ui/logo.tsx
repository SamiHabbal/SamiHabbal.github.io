import Link from "next/link";
import Image from 'next/image';

export default function Logo() {
  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-2"
      aria-label="Sami Habbal — home"
    >
 {/*     <Image
        src="/images/Portfolio_photo.png"
        alt="Sami Habbal Logo"
        width={256}
        height={256}
        className="w-full h-64 object-cover rounded-lg shadow-md"
      />*/}
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-600 font-mono text-sm font-bold text-white shadow-[0_0_20px_-4px] shadow-red-600/70 transition group-hover:bg-red-500">
        SH
      </span>
      <span className="hidden font-semibold text-white sm:inline">
        Sami Habbal
      </span>
    </Link>
  );
}
