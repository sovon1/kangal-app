'use client';

import { useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Brand } from '@/components/brand';
import { UpdatesModal } from './updates-modal';
import { AppManualModal } from './app-manual-modal';
import { LandingAuthButtons } from './auth-buttons';

export function SiteHeader() {
    const [open, setOpen] = useState(false);
    const toggle = useRef<HTMLButtonElement>(null);

    return (
        <header className="site-header" onKeyDown={event => {
            if (open && event.key === 'Escape') {
                setOpen(false);
                toggle.current?.focus();
            }
        }}>
            <div className="site-width header-row">
                <Brand />
                <div className="header-actions">
                    <LandingAuthButtons location="header" />
                    <button className="nav-toggle" ref={toggle} onClick={() => setOpen(!open)}
                        aria-label={open ? 'Close navigation' : 'Open navigation'}
                        aria-controls="landing-nav" aria-expanded={open}>
                        {open ? <X /> : <Menu />}
                    </button>
                </div>
                <nav id="landing-nav" aria-label="Main" data-open={open}
                    onClick={event => { if ((event.target as Element).closest('a')) setOpen(false); }}>
                    <a href="#features">Features</a>
                    <a href="#pricing">Pricing</a>
                    <AppManualModal compact />
                    <UpdatesModal />
                    <a href="#feedback">Feedback</a>
                    <a className="mobile-install-link" href="#install">Get the app</a>
                </nav>
            </div>
        </header>
    );
}
