import Image from 'next/image';
import { Brand } from '@/components/brand';
import { SiteHeader } from '@/components/landing/site-header';
import { FeatureCards } from '@/components/landing/feature-cards';
import { PricingSection } from '@/components/landing/pricing-section';
import { Brush, headline, HeroSection } from '@/components/landing/hero-section';
import { FeedbackSection } from '@/components/landing/feedback-section';
import { InstallAppSection } from '@/components/landing/install-app-section';
import { LandingAuthButtons, LandingSession } from '@/components/landing/auth-buttons';
import './landing.css';

export default function LandingPage() {
    return (
        <LandingSession>
            <div className="landing" id="top">
                <SiteHeader />
                <main>
                    <HeroSection />
                    <FeatureCards />
                    <InstallAppSection />
                    <PricingSection />
                </main>
                <footer className="landing-footer">
                    <Image src="/footer-meal.avif" alt="" fill unoptimized loading="lazy"
                        fetchPriority="low" className="footer-art" />
                    <FeedbackSection />
                    <section id="get-started" className="site-width closing">
                        <h2 className={headline.className} lang="bn">
                            আজই শুরু করুন, <span>একদম ফ্রি!<Brush /></span>
                        </h2>
                        <div className="hero-actions"><LandingAuthButtons location="cta" /></div>
                    </section>
                    <div className="site-width footer-row">
                        <Brand href="#top" />
                        <span>© {new Date().getFullYear()} CSTE18, NSTU</span>
                        <a href="https://github.com/sovon1" target="_blank" rel="noopener noreferrer">Made by Sovon <span aria-hidden="true">↗</span></a>
                    </div>
                </footer>
            </div>
        </LandingSession>
    );
}
