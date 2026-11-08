import React from 'react';
import { createRoot } from 'react-dom/client';
import CircuitIntro from './CircuitIntro.jsx';
import './effects.css';
import './style.css';

function PortfolioPreview() {
    return (
        <>
            <CircuitIntro openingId="opening" />
            <main>
                <section id="opening" className="opening" aria-labelledby="name">
                    <div className="intro-copy">
                        <p className="eyebrow">Portfolio intro prototype</p>
                        <h1 id="name">Michael Hess</h1>
                        <p className="subtitle">Web development <span>·</span> Software engineering <span>·</span> Content creation</p>
                    </div>
                    <a className="scroll-link" href="#about">Explore the preview <span aria-hidden="true">↓</span></a>
                </section>
                <section id="about" className="about" aria-labelledby="about-title">
                    <div className="about-card">
                        <p className="eyebrow">About me</p>
                        <h2 id="about-title">Operations, technology, and creative work</h2>
                        <p>I lead facilities and technical operations at Subaru of Fort Myers and study software engineering at Florida Gulf Coast University. I like building tools that make everyday work simpler.</p>
                        <a href="#opening">Back to the opening ↑</a>
                    </div>
                </section>
            </main>
        </>
    );
}

createRoot(document.getElementById('root')).render(<PortfolioPreview />);
