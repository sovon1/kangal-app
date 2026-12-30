'use client';

import { useState, useSyncExternalStore } from 'react';
import { Download, MonitorSmartphone } from 'lucide-react';

interface InstallEvent extends Event {
    prompt(): Promise<void>;
    userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

declare global {
    interface Window {
        deferredPrompt?: InstallEvent;
        kangalInstalled?: boolean;
    }
}

function subscribe(update: () => void) {
    window.addEventListener('pwa-install-prompt-received', update);
    window.addEventListener('appinstalled', update);
    return () => {
        window.removeEventListener('pwa-install-prompt-received', update);
        window.removeEventListener('appinstalled', update);
    };
}

function getPlatform() {
    if (window.kangalInstalled || window.matchMedia('(display-mode: standalone)').matches) return 'installed';
    if (window.deferredPrompt) return /Windows NT/.test(navigator.userAgent) ? 'windows' : 'install';
    return /iPad|iPhone|iPod/.test(navigator.userAgent) ? 'ios' : 'browser';
}

export function InstallAppSection() {
    const platform = useSyncExternalStore(subscribe, getPlatform, () => 'browser');
    const [installing, setInstalling] = useState(false);

    const [showGuide, setShowGuide] = useState(false);

    async function install() {
        const prompt = window.deferredPrompt;
        if (!prompt) return;
        setInstalling(true);
        try {
            await prompt.prompt();
            await prompt.userChoice;
        } catch {
            // The browser can withdraw a prompt. Keep manual installation available.
        } finally {
            if (window.deferredPrompt === prompt) delete window.deferredPrompt;
            window.dispatchEvent(new Event('pwa-install-prompt-received'));
            setInstalling(false);
        }
    }

    return (
        <section id="install" className="site-width install">
            <div className="install-intro">
                <MonitorSmartphone size={32} aria-hidden />
                <div>
                    <h2>{platform === 'installed' ? 'Kangal is installed' : 'Get Kangal on your devices'}</h2>
                    {platform === 'ios' && <p>In Safari, tap Share, then Add to Home Screen.</p>}
                    {platform === 'install' && <button className="install-link" disabled={installing} onClick={install}>
                        {installing ? 'Installing…' : 'Install web app on this device'}
                    </button>}
                </div>
                <svg className="install-arrow" viewBox="0 0 210 48" fill="none" stroke="currentColor"
                    strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 29C40 5 108 3 107 25C106 44 76 42 84 25C96 1 154 9 202 29M185 12Q193 23 204 30Q191 30 180 37" />
                </svg>
            </div>
            <div className="install-platforms">
                <a className="platform android" href="/kangal.apk" download="kangal.apk">
                    <svg viewBox="0 0 32 32" aria-hidden="true">
                        <path d="m8 6 4 7m12-7-4 7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                        <path fillRule="evenodd" d="M1 24a15 14 0 0 1 30 0H1Zm8-6a1.4 1.4 0 1 0 2.8 0A1.4 1.4 0 1 0 9 18Zm11.2 0a1.4 1.4 0 1 0 2.8 0 1.4 1.4 0 1 0-2.8 0Z" />
                    </svg>
                    <span>Android<small>Download APK</small></span>
                    <Download size={16} aria-hidden />
                </a>
                <button className="platform windows" disabled={installing}
                    onClick={platform === 'windows' ? install : () => setShowGuide(!showGuide)}
                    aria-expanded={platform === 'windows' ? undefined : showGuide}>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M1 1h10.3v10.3H1zm11.7 0H23v10.3H12.7zM1 12.7h10.3V23H1zm11.7 0H23V23H12.7z" />
                    </svg>
                    <span>Windows<small>{platform === 'windows' ? (installing ? 'Installing…' : 'Install web app') : (showGuide ? 'Hide guide' : 'Install guide')}</small></span>
                </button>
                <div className="platform apple">
                    <svg viewBox="2 1 20 22" aria-hidden="true">
                        <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.3.74 3.1.8 1.2-.24 2.35-.93 3.63-.84 1.54.12 2.7.73 3.47 1.83-3.18 1.91-2.43 6.1.49 7.27-.58 1.53-1.33 3.05-2.69 3.91zM12.03 7.25c-.15-2.27 1.69-4.14 3.81-4.32.29 2.62-2.38 4.58-3.81 4.32z" />
                    </svg>
                    <span>Apple<small>Coming soon</small></span>
                </div>
            </div>
            {showGuide && platform !== 'windows' && <p className="install-guide">
                On Windows, open Kangal in Edge. In the ⋯ menu, choose Apps → Install this site as an app.
            </p>}
        </section>
    );
}
