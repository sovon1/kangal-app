'use client';

import { useState, type FormEvent } from 'react';
import { Send } from 'lucide-react';
import { submitFeedback } from '@/lib/actions/feedback';

export function FeedbackSection() {
    const [pending, setPending] = useState(false);
    const [status, setStatus] = useState('');

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const form = event.currentTarget;
        setPending(true);
        setStatus('');
        try {
            const result = await submitFeedback(new FormData(form));
            if (result.success) {
                form.reset();
                setStatus('Thank you for your feedback!');
            } else {
                setStatus(result.error || 'Please try again later.');
            }
        } catch {
            setStatus('Could not send your message. Please try again.');
        } finally {
            setPending(false);
        }
    }

    return (
        <section id="feedback" className="site-width page-block">
            <div>
                <h2>Feedback</h2>
                <p lang="bn">হিসাব রাখতে কোথাও আটকে গেছেন? কী বদলালে সুবিধা হবে, সরাসরি ডেভেলপারকে জানান।</p>
            </div>
            <form onSubmit={handleSubmit}>
                <label>Name <span>(optional)</span><input name="name" autoComplete="name" /></label>
                <label>Email <span>(optional)</span><input name="email" type="email" autoComplete="email" /></label>
                <label className="col-span-full">Message<textarea name="message" rows={3} required /></label>
                <div className="col-span-full flex flex-wrap items-center gap-4">
                    <button className="site-button" disabled={pending}>{pending ? 'Sending…' : 'Send Message'} <Send size={16} /></button>
                    <p role="status">{status}</p>
                </div>
            </form>
        </section>
    );
}
