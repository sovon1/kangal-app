import Image from 'next/image';
import Link from 'next/link';

export function Brand({ href = '/' }: { href?: string }) {
    return (
        <Link href={href} className="inline-flex shrink-0 items-center gap-2 font-extrabold tracking-[-.045em] text-[#103e32] dark:text-[#c6f7d9]" aria-label="Kangal home">
            <span className="relative w-[1.65em] shrink-0">
                <Image src="/icons/kangal.svg" alt="" width={44} height={44} className="dark:rounded-full dark:bg-[#ffcc58] w-full" unoptimized loading="eager" />
                {href === '#top' && (
                    <svg viewBox="0 0 30 14" className="bowl-steam absolute bottom-full right-0 w-1/2" fill="none"
                        stroke="#f4a51d" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
                        <path d="M5 12c4-4-4-6 0-10" />
                        <path d="M15 10c5-5-4-6 0-10" />
                        <path d="M25 12c4-4-4-6 0-10" />
                    </svg>
                )}
            </span>
            KANGAL
        </Link>
    );
}
