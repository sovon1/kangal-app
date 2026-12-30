import Image from 'next/image';
import { Check } from 'lucide-react';
import { LandingAuthButtons } from './auth-buttons';

const plans = [
    {
        id: 'basic', mascot: '/avatars/miki2.svg', name: 'Basic Friend', term: 'Free forever',
        features: ['Daily meal tracking', 'Shared bazaar expenses', 'Member management', 'Standard PDF reports', 'Community support'],
    },
    {
        id: 'pro', mascot: '/avatars/haru.svg', name: 'Pro Magic', term: 'Free for 2 years',
        features: ['100× PDF exports', 'No ads', 'Advanced charts and analytics', 'Early access to features', 'Pro profile badge'],
    },
] as const;

export function PricingSection() {
    return (
        <section id="pricing" className="site-width page-block">
            <div>
                <h2>Pricing</h2>
                <p lang="bn">মেসের দৈনন্দিন হিসাব রাখতে বেসিক প্ল্যান সবসময় ফ্রি। এখন প্রো প্ল্যানও প্রথম দুই বছর ফ্রি পাবেন।</p>
            </div>
            <div className="plans">
                {plans.map(plan => (
                    <article key={plan.id} data-plan={plan.id}>
                        <Image src={plan.mascot} alt="" width={112} height={112} unoptimized className="plan-mascot" />
                        <h3>{plan.name}</h3>
                        <div className="price"><strong>৳০</strong> {plan.id === 'pro' && <s>৳২৫</s>} / month</div>
                        <p>{plan.term}</p>
                        <ul>
                            {plan.features.map(item => <li key={item}><Check size={16} aria-hidden />{item}</li>)}
                        </ul>
                        <LandingAuthButtons location={plan.id} />
                    </article>
                ))}
            </div>
        </section>
    );
}
