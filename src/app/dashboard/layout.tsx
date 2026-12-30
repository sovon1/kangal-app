import type { ReactNode } from 'react';
import { DashboardQueries } from '@/components/dashboard/query-provider';
import { Navbar } from '@/components/navbar';
import { BottomTabs } from '@/components/bottom-tabs';
import { MessProvider } from '@/components/mess-context';
import { getDashboardSession } from './session';

export default async function DashboardLayout({ children }: { children: ReactNode }) {
    const { userName, userRole, messCtx } = await getDashboardSession();

    return (
        <DashboardQueries>
            <div className="min-h-screen bg-background">
                <Navbar userName={userName} userRole={userRole} hasMess={!!messCtx} />
                <main className="max-w-7xl mx-auto px-4 py-6 pb-24 lg:pb-6">
                    <MessProvider value={messCtx}>
                        {children}
                    </MessProvider>
                </main>
                <BottomTabs hasMess={!!messCtx} isManager={userRole === 'manager'} />
            </div>
        </DashboardQueries>
    );
}
