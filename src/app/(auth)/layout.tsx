import type { ReactNode } from 'react';
import { Brand } from '@/components/brand';

export default function AuthLayout({ children }: { children: ReactNode }) {
    return (
        <main className="[--primary:#086342] dark:[--primary:#8cdeaf] min-h-svh bg-[#fef9ef] dark:bg-background flex flex-col items-center justify-center gap-6 py-7">
            <div className="text-2xl"><Brand /></div>
            {children}
        </main>
    );
}
