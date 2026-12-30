const features = [
    ['Meal Tracking', 'সকাল, দুপুর ও রাতের মিল চালু বা বন্ধ করুন।'],
    ['Bazaar Logs', 'কে কত টাকার বাজার করল, লিখে রাখুন।'],
    ['Auto Calculation', 'মিল রেট আর বকেয়া দেখুন এক নজরে।'],
    ['PDF Reports', 'মাসের হিসাব ডাউনলোড করে সবাইকে পাঠান।'],
];

export function FeatureCards() {
    return (
        <section id="features" aria-label="Features" className="site-width features">
            {features.map(([title, description]) => (
                <article key={title}>
                    <div className="tool-art" aria-hidden />
                    <div>
                        <h2>{title}</h2>
                        <p lang="bn">{description}</p>
                    </div>
                </article>
            ))}
        </section>
    );
}
