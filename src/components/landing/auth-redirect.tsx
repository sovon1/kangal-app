'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getSupabaseBrowserClient } from '@/lib/supabase/client';

export function LandingAuthRedirect() {
    const router = useRouter();

    useEffect(() => {
        const supabase = getSupabaseBrowserClient();
        supabase.auth.getSession().then(({ data }) => {
            if (data.session) {
                router.replace('/dashboard');
            }
        });
    }, [router]);

    return null;
}
