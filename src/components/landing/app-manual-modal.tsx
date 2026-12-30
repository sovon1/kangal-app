'use client';

import { useRef, useState } from 'react';
import { BookOpen, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { LandingAuthButtons } from './auth-buttons';

const steps = [
    ['Create or join a mess', 'মেস তৈরি করুন বা জয়েন করুন', 'ম্যানেজার মেস তৈরি করলে একটি ইনভাইট কোড পাবেন। বাকি সবাই সেই কোড দিয়ে মেসে জয়েন করতে পারবেন।'],
    ['Deposit money', 'টাকা জমা দিন', 'সদস্যরা টাকা দিলে ম্যানেজার ডিপোজিটে তাঁদের নাম ও টাকার পরিমাণ লিখবেন। প্রত্যেকের ব্যালেন্স সঙ্গে সঙ্গে আপডেট হবে।'],
    ['Daily bazaar', 'বাজারের খরচ লিখুন', 'কে বাজার করেছেন আর কত খরচ হয়েছে লিখুন। চাইলে প্রতিটি পণ্যের দাম আলাদা করে রাখতে পারেন। নিজের পকেট থেকে দিলে ওই টাকাও জমা হিসেবে দেখাতে পারবেন।'],
    ['Log your meals', 'মিল দিন', 'সকাল, দুপুর আর রাতের মিল আলাদা করে চালু বা বন্ধ করুন। অতিথি এলে তাঁর মিলও যোগ করতে পারবেন।'],
    ['Monthly report', 'মাসের হিসাব দেখুন', 'মোট বাজার খরচ আর মিলের সংখ্যা থেকে মিল রেট বের হবে। ড্যাশবোর্ড থেকে সবার জমা, খরচ আর বকেয়ার হিসাব পিডিএফ হিসেবে ডাউনলোড করুন।'],
];

export function AppManualModal({ compact = false }: { compact?: boolean }) {
    const dialog = useRef<HTMLDialogElement>(null);
    const [index, setIndex] = useState(0);
    const [label, title, description] = steps[index];
    return (
        <>
            <button onClick={() => { setIndex(0); dialog.current?.showModal(); }}
                aria-haspopup="dialog" className={compact ? undefined : 'site-button secondary'}>
                {compact ? 'User Manual' : <><BookOpen size={19} /> How it Works</>}
            </button>
            <dialog ref={dialog} aria-label="Kangal user manual">
                <button aria-label="Close" className="close-guide" onClick={() => dialog.current?.close()}><X /></button>
                <div aria-live="polite">
                    <small>{index + 1} / {steps.length} &nbsp; · &nbsp; {label}</small>
                    <h2 lang="bn">{title}</h2>
                    <p lang="bn">{description}</p>
                </div>
                <div className="flex items-center justify-between gap-2 mt-7">
                    <button className="site-button secondary" disabled={!index} onClick={() => setIndex(index - 1)}>
                        <ChevronLeft size={16} /> Back
                    </button>
                    {index < steps.length - 1 ?
                        <button className="site-button" onClick={() => setIndex(index + 1)}>Next <ChevronRight size={16} /></button> :
                        <LandingAuthButtons location="hero" />}
                </div>
            </dialog>
        </>
    );
}
