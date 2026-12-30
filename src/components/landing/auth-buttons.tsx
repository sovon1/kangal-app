'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { ArrowRight, LayoutDashboard } from 'lucide-react';
import { getSupabaseBrowserClient } from '@/lib/supabase/client';

const SignedIn = createContext(false);

export function LandingSession({ children }: { children: ReactNode }) {
    const [signedIn, setSignedIn] = useState(false);
    useEffect(() => {
        // Includes INITIAL_SESSION and subsequent changes in other tabs.
        const { data: { subscription } } = getSupabaseBrowserClient().auth.onAuthStateChange(
            (_, session) => setSignedIn(!!session)
        );
        return () => subscription.unsubscribe();
    }, []);
    return <SignedIn.Provider value={signedIn}>{children}</SignedIn.Provider>;
}

export function LandingAuthButtons({ location }: { location: 'header' | 'hero' | 'cta' | 'basic' | 'pro' }) {
    const signedIn = useContext(SignedIn);
    const header = location === 'header';
    const plan = location === 'basic' || location === 'pro';
    const label = {
        header: 'Get Started', hero: 'Start Your Mess', cta: 'Sign Up',
        basic: 'Start Free', pro: 'Get Pro Free',
    }[location];

    return (
        <>
            {header && !signedIn && <Link href="/login" className="login-link">Log in</Link>}
            <Link href={signedIn ? '/dashboard' : '/signup'} className={location === 'basic' ? 'site-button secondary' : 'site-button'}>
                {signedIn && <LayoutDashboard size={17} />}
                {signedIn ? 'Dashboard' : label}
                {!plan && <ArrowRight size={18} aria-hidden />}
            </Link>
            {location === 'cta' && !signedIn && <Link href="/login" className="site-button secondary">Log in</Link>}
        </>
    );
}
