import React from 'react';
import { createRoot } from 'react-dom/client';
import CircuitIntro from './CircuitIntro.jsx';

const layer = document.getElementById('circuit-intro');
if (layer) {
    createRoot(layer).render(<CircuitIntro openingId="home" />);
}
