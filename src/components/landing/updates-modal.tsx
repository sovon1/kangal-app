'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { ArrowUpRight, LayoutDashboard, MonitorSmartphone, ShoppingBasket, Smartphone, X } from 'lucide-react';
import './updates.css';

const releases = [
    {
        date: 'Latest · 30 December 2026',
        items: [
            {
                icon: LayoutDashboard,
                title: 'ড্যাশবোর্ডে হিসাব এখন আরও স্পষ্ট',
                text: 'জমা, খরচ আর ব্যালেন্স এখন এক নজরে দেখুন। ফোনে মাসিক রিপোর্ট দেখা ও পিডিএফ নামানোর বোতামও বড় হয়েছে।',
            },
        ],
    },
    {
        date: '10 July 2026',
        items: [
            {
                icon: Smartphone,
                title: 'অ্যান্ড্রয়েডে কাঙাল',
                text: 'ফোনে অ্যাপ ইনস্টল করে সরাসরি মিল দিন আর মেসের হিসাব দেখুন।',
                install: true,
            },
            {
                icon: ShoppingBasket,
                title: 'বাজার খরচ থেকেই ডিপোজিট',
                text: 'নিজের পকেট থেকে বাজার করেছেন? খরচ লেখার সময়ই টাকাটা নিজের বা অন্য সদস্যের নামে জমা করুন।',
            },
        ],
    },
    {
        date: '9 July 2026',
        items: [
            {
                icon: MonitorSmartphone,
                title: 'অফলাইনেও বাজারের হিসাব',
                text: 'ব্রাউজার থেকে ফোন বা কম্পিউটারে ওয়েব অ্যাপ ইনস্টল করুন। ইন্টারনেট না থাকলেও বাজারের খরচ লিখে রাখতে পারবেন।',
            },
        ],
    },
];

export function UpdatesModal() {
    const dialog = useRef<HTMLDialogElement>(null);
    const close = () => dialog.current?.close();

    return (
        <>
            <button className="updates-link" aria-haspopup="dialog" onClick={() => {
                dialog.current?.showModal();
                dialog.current?.scrollTo(0, 0);
            }}>
                What’s New
            </button>
            <dialog ref={dialog} className="updates" aria-labelledby="updates-title"
                onClick={event => { if (event.target === event.currentTarget) close(); }}>
                <div className="updates-banner">
                    <h2 id="updates-title">What’s New
                        <svg viewBox="0 0 200 12" aria-hidden="true">
                            <path d="M1 10Q82 -6 198 8Q201 11 195 10Q100 2 3 12Z" fill="currentColor" />
                        </svg>
                    </h2>
                    <div className="updates-art" aria-hidden="true">
                        <svg viewBox="0 0 200 120" fill="none">
                            <circle cx="100" cy="86" r="66" fill="#ffce62" />
                            <path d="m34 41-9-9m4 21-15-3m28-18-3-13m123 23 8-9m-1 21 14-2"
                                stroke="#ffce62" strokeWidth="3" strokeLinecap="round" />
                        </svg>
                        <Image src="/hero.avif" width={2220} height={716} unoptimized alt="" />
                    </div>
                    <button type="button" aria-label="Close updates" onClick={close}><X size={19} /></button>
                </div>
                <div className="updates-body">
                    {releases.map(({ date, items }) => (
                        <section key={date}>
                            <h3>{date}</h3>
                            {items.map(item => (
                                <article key={item.title} lang="bn">
                                    <div className="updates-icon"><item.icon size={21} aria-hidden /></div>
                                    <div>
                                        <h4>{item.title}</h4>
                                        <p>{item.text}</p>
                                        {'install' in item && (
                                            <a href="#install" onClick={close}>
                                                অ্যাপ ডাউনলোড করুন <ArrowUpRight size={16} aria-hidden />
                                            </a>
                                        )}
                                    </div>
                                </article>
                            ))}
                        </section>
                    ))}
                </div>
            </dialog>
        </>
    );
}
