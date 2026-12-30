'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import {
    Wallet,
    Banknote,
    UtensilsCrossed,
    Receipt,
    Calculator,
    Users2,
    DollarSign,
    FileText,
    FileDown,
    Eye
} from 'lucide-react';

interface MessOverviewData {
    messName: string;
    cycleName: string;
    cycleStatus: string;
    monthLabel: string;
    messBalance: number;
    totalDeposits: number;
    totalMeals: number;
    totalMealCost: number;
    mealRate: number;
    totalIndividualCost: number;
    totalSharedCost: number;
    inviteCode?: string;
}

interface MessOverviewProps {
    data: MessOverviewData | null;
    loading?: boolean;
    onExport?: () => void;
    exporting?: boolean;
}

function formatCurrency(amount: number): string {
    if (isNaN(amount)) return '____';
    const prefix = amount < 0 ? '-' : '';
    return `${prefix}৳${Math.abs(amount).toLocaleString('en-BD', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function MessOverview({ data, loading, onExport, exporting }: MessOverviewProps) {
    if (loading) {
        return (
            <Card className="border-border/50">
                <CardContent className="p-5 space-y-3">
                    <Skeleton className="h-6 w-3/4" />
                    <div className="space-y-2.5">
                        {[...Array(7)].map((_, i) => (
                            <Skeleton key={i} className="h-4 w-full" />
                        ))}
                    </div>
                </CardContent>
            </Card>
        );
    }

    if (!data) return null;

    const statusText = data.cycleStatus === 'open' ? 'Running' : data.cycleStatus === 'closed' ? 'Closed' : data.cycleStatus;

    const rows = [
        { icon: Wallet, label: 'Mess Balance', value: formatCurrency(data.messBalance), isNegative: data.messBalance < 0 },
        { icon: Banknote, label: 'Total Deposits', value: formatCurrency(data.totalDeposits) },
        { icon: UtensilsCrossed, label: 'Total Meals', value: data.totalMeals.toFixed(2) },
        { icon: Receipt, label: 'Total Meal Cost', value: formatCurrency(data.totalMealCost) },
        { icon: Calculator, label: 'Meal Rate', value: data.mealRate > 0 ? `${formatCurrency(data.mealRate)}` : '____ ৳' },
        { icon: Users2, label: 'Individual Costs', value: formatCurrency(data.totalIndividualCost) },
        { icon: DollarSign, label: 'Shared Costs', value: formatCurrency(data.totalSharedCost) },
    ];

    return (
        <Card className="border-border/80 h-full">
            <CardContent className="px-4 sm:px-6">
                {/* Header */}
                <div className="mb-4 min-h-7">
                    <h3 className="font-bold text-lg text-foreground flex items-center flex-wrap gap-2">
                        {data.messName}, {data.monthLabel}
                        <div className="flex items-center gap-2 flex-wrap">
                            <Badge variant="outline" className="text-[11px] font-semibold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/20">
                                {statusText}
                            </Badge>
                            {data.inviteCode && (
                                <Badge variant="secondary" className="text-xs font-mono bg-primary/5 text-primary border-primary/20">
                                    Code: {data.inviteCode}
                                </Badge>
                            )}
                        </div>
                    </h3>
                </div>

                {/* Stats Rows */}
                <div className="space-y-2.5">
                    {rows.map((row) => {
                        const Icon = row.icon;
                        return (
                            <div key={row.label} className="flex items-center gap-2.5 text-sm">
                                <Icon className="h-4 w-4 text-muted-foreground shrink-0" />
                                <span className="text-foreground/75">{row.label}</span>
                                <span className={`font-semibold ml-auto tabular-nums ${row.isNegative ? 'text-destructive' : 'text-foreground'}`}>
                                    {row.value}
                                </span>
                            </div>
                        );
                    })}

                    {/* Full Details Link */}
                    <div className="flex items-center gap-2 text-sm pt-3 mt-4 border-t">
                        <FileText className="hidden min-[390px]:block h-4 w-4 text-muted-foreground shrink-0" />
                        <span className="font-medium text-xs sm:text-sm">Monthly report</span>
                        <div className="flex items-center gap-2 ml-auto">
                            <button
                                onClick={onExport}
                                disabled={exporting}
                                className="px-2.5 sm:px-3 min-h-10 sm:min-h-9 rounded-lg border border-border bg-card shadow-xs text-primary text-xs font-semibold cursor-pointer hover:bg-muted/50 hover:shadow-sm transition-all flex items-center gap-1 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <FileDown className="size-4" />
                                {exporting ? '...' : 'PDF'}
                            </button>
                            <a
                                href="#all-member-info"
                                onClick={(e) => {
                                    e.preventDefault();
                                    document.getElementById('all-member-info')?.scrollIntoView({ behavior: 'smooth' });
                                }}
                                className="px-2.5 sm:px-3 min-h-10 sm:min-h-9 rounded-lg border border-border bg-card shadow-xs text-primary text-xs font-semibold cursor-pointer hover:bg-muted/50 hover:shadow-sm transition-all flex items-center gap-1"
                            >
                                <Eye className="size-4" />
                                View
                            </a>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
