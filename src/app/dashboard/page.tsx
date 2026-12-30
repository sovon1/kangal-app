import { getDashboardData, getMessOverview } from '@/lib/actions/finance';
import { DashboardContent } from './dashboard-content';
import { getDashboardSession } from './session';

export default async function DashboardPage() {
    const { messCtx } = await getDashboardSession();
    if (!messCtx) return <DashboardContent />;

    // Only the overview needs these queries. Meals, bazaar and other routes
    // can render as soon as the shared membership lookup completes.
    const { memberId, messId, cycleId } = messCtx;
    const [data, overview] = await Promise.all([
        getDashboardData({ memberId, messId, cycleId }),
        getMessOverview(messId, cycleId),
    ]);
    return <DashboardContent initialData={'error' in data ? undefined : data} initialOverview={overview} />;
}
