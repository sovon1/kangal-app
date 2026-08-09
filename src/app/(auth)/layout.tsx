import type { ReactNode } from 'react';
import Image from 'next/image';

export default function AuthLayout({ children }: { children: ReactNode }) {
    return (
        <div className="relative min-h-screen flex items-center justify-center">
            {/* Doodle background */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                <Image
                    src="/auth-bg.webp"
                    alt=""
                    fill
                    sizes="100vw"
                    quality={65}
                    className="object-cover opacity-[0.08]"
                />
            </div>
            {/* Content on top */}
            <div className="relative z-10 w-full">
                {children}
            </div>
        </div>
    );
}
