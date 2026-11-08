import React, { useEffect, useState } from 'react';

const framePath = 'M22 22 H1158 L1178 42 V758 L1158 778 H42 L22 758 V22 Z';
const traces = [
    { path: 'M22 22 L64 64 H154 L200 110 H292 L350 168 V230', end: [350, 230] },
    { path: 'M1200 80 H1078 L1036 122 H948 L894 176 V232', end: [894, 232] },
    { path: 'M0 686 H126 L182 630 H257 L302 585 V522', end: [302, 522] },
    { path: 'M1200 728 H1062 L998 664 H917 L872 619 V560', end: [872, 560] },
    { path: 'M0 124 H132 L188 180 H268 L315 227 V282', end: [315, 282] },
    { path: 'M1200 138 H1104 L1054 188 H995 L947 236 V297', end: [947, 297] },
    { path: 'M0 181 H96 L142 227 H209 L252 270', end: [252, 270] },
    { path: 'M1200 194 H1140 L1086 248 V358 L1036 408 H990', end: [990, 408] },
    { path: 'M0 730 H146 L202 674 H302 L360 616', end: [360, 616] },
    { path: 'M1200 674 H1092 L1038 620 H978 L934 576', end: [934, 576] },
    { path: 'M0 635 H96 L151 580 V475 L200 426 H244', end: [244, 426] },
];

export default function CircuitIntro({ openingId }) {
    const [frameDrawn, setFrameDrawn] = useState(false);
    const [pulse, setPulse] = useState(0);
    const [frameOpacity, setFrameOpacity] = useState(1);

    useEffect(() => {
        if (!frameDrawn) return;
        const interval = window.setInterval(() => setPulse((previous) => previous + 1), 8500);
        return () => window.clearInterval(interval);
    }, [frameDrawn]);

    useEffect(() => {
        const opening = document.getElementById(openingId);
        if (!opening) return;

        let nextFrame = 0;
        const updateOpacity = () => {
            nextFrame = 0;
            const openingBottom = opening.getBoundingClientRect().bottom;
            const fadeDistance = Math.min(240, window.innerHeight * 0.35);
            setFrameOpacity(Math.max(0, Math.min(1, openingBottom / fadeDistance)));
        };
        const onScroll = () => {
            if (!nextFrame) nextFrame = window.requestAnimationFrame(updateOpacity);
        };

        updateOpacity();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        return () => {
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
            window.cancelAnimationFrame(nextFrame);
        };
    }, [openingId]);

    const litTrace = traces[pulse % traces.length];

    return (
        <div className="circuit-effects" aria-hidden="true">
            <svg className="circuit-board" viewBox="0 0 1200 800" preserveAspectRatio="none">
                <g className="quiet-traces">
                    {traces.map(({ path, end }) => (
                        <g key={path}>
                            <path d={path} />
                            <circle cx={end[0]} cy={end[1]} r="4" />
                        </g>
                    ))}
                </g>
                {frameDrawn && (
                    <g key={pulse}>
                        <path className="circuit-pulse" d={litTrace.path} pathLength="100" />
                        <circle className="contact-flash" cx={litTrace.end[0]} cy={litTrace.end[1]} r="4" />
                    </g>
                )}
            </svg>
            <svg className="viewport-frame" viewBox="0 0 1200 800" preserveAspectRatio="none" style={{ opacity: frameOpacity }}>
                <path
                    className="frame-line"
                    d={framePath}
                    pathLength="100"
                    data-drawn={frameDrawn}
                    onAnimationEnd={() => setFrameDrawn(true)}
                />
                <path className="frame-spark" d={framePath} pathLength="100" />
            </svg>
        </div>
    );
}
