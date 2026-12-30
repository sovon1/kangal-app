import Image from 'next/image';
import { Noto_Serif_Bengali } from 'next/font/google';
import { GraduationCap } from 'lucide-react';
import { AppManualModal } from './app-manual-modal';
import { LandingAuthButtons } from './auth-buttons';

export const headline = Noto_Serif_Bengali({ weight: '700', subsets: ['bengali'] });

export function HeroSection() {
    return (
        <section className="site-width hero" aria-labelledby="hero-title">
            <div className="hero-copy">
                <p className="hero-tag"><GraduationCap size={19} /> For students who eat together</p>
                <h1 className={headline.className} id="hero-title" lang="bn">
                    মেসের হিসাব করুন<br />
                    <span>ঝামেলা ছাড়া
                        <Brush />
                        <svg className="rays" viewBox="0 0 44 46" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="5" aria-hidden>
                            <path d="m5 19 7-15m5 24 19-15m-12 26 15-2" />
                        </svg>
                    </span>
                </h1>
                <p className="hero-intro" lang="bn">মিল থেকে বাজার, জমা থেকে বকেয়া —<br /> পুরো মেসের হিসাব এক অ্যাপে।</p>
                <div className="hero-actions">
                    <LandingAuthButtons location="hero" />
                    <AppManualModal />
                </div>
            </div>
            <div className="hero-scene">
                <svg viewBox="0 0 600 420" fill="none" aria-hidden="true" className="hero-sky">
                    <circle cx="310" cy="210" r="190" fill="#FFCF61" />
                    <g stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M384 135q12-5 21 4 2-13 17-16m-8-16q10-5 15 2 3-9 12-11m-70-7q8-3 13 2 2-8 12-10" />
                        <path d="M125 109q13-24 37-16c8-43 71-46 77-2q23-4 34 18Z" fill="var(--paper)" strokeWidth="2.3" />
                        <path d="M151 120h35m-44 0h-4" strokeWidth="2.2" />
                    </g>
                    <g stroke="#e89c14" strokeLinecap="round" strokeWidth="5">
                        <path d="m73 177 22 14m-39 16 31 5m21-45-9-18M508 85l17-20m-1 42 28-12m-61-27 5-19" />
                    </g>
                    <ellipse cx="304" cy="367" rx="235" ry="17" fill="#573805" opacity=".12" />
                </svg>
                <Image className="hero-art" src="/hero.avif" width={2220} height={716} priority unoptimized
                    alt="Kangal’s goat peeking out from three cauliflowers" />
            </div>
        </section>
    );
}

export function Brush() {
    return (
        <svg className="brush" viewBox="0 0 340 21" fill="currentColor" aria-hidden>
                <path d="M1 17Q89 -6 215 3q74 4 122 14c6 3 0 4-6 3Q165 1 7 21q7-3 36-8L1 19Z" />
            </svg>
    );
}
