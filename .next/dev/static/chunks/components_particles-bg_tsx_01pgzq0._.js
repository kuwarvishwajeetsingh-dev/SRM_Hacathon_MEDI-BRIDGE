(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/components/particles-bg.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ParticlesBg
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$0_react$2d$dom$40$19$2e$2$2e$4_react$40$19$2e$2$2e$4_$5f$react$40$19$2e$2$2e$4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.2.0_react-dom@19.2.4_react@19.2.4__react@19.2.4/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$0_react$2d$dom$40$19$2e$2$2e$4_react$40$19$2e$2$2e$4_$5f$react$40$19$2e$2$2e$4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.2.0_react-dom@19.2.4_react@19.2.4__react@19.2.4/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
const COLORS = [
    'rgba(91, 163, 160, 0.55)',
    'rgba(122, 181, 212, 0.50)',
    'rgba(200, 216, 192, 0.60)',
    'rgba(201, 169, 110, 0.40)',
    'rgba(168, 213, 210, 0.55)'
];
function ParticlesBg() {
    _s();
    const canvasRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$0_react$2d$dom$40$19$2e$2$2e$4_react$40$19$2e$2$2e$4_$5f$react$40$19$2e$2$2e$4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$0_react$2d$dom$40$19$2e$2$2e$4_react$40$19$2e$2$2e$4_$5f$react$40$19$2e$2$2e$4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ParticlesBg.useEffect": ()=>{
            const canvas = canvasRef.current;
            if (!canvas) return;
            const ctx = canvas.getContext('2d');
            if (!ctx) return;
            let animId;
            let particles = [];
            let mouse = {
                x: -1000,
                y: -1000
            };
            const resize = {
                "ParticlesBg.useEffect.resize": ()=>{
                    canvas.width = window.innerWidth;
                    canvas.height = window.innerHeight;
                }
            }["ParticlesBg.useEffect.resize"];
            const createParticles = {
                "ParticlesBg.useEffect.createParticles": ()=>{
                    const count = Math.min(Math.floor(window.innerWidth / 14), 75);
                    particles = Array.from({
                        length: count
                    }, {
                        "ParticlesBg.useEffect.createParticles": ()=>({
                                x: Math.random() * canvas.width,
                                y: Math.random() * canvas.height,
                                vx: (Math.random() - 0.5) * 0.35,
                                vy: (Math.random() - 0.5) * 0.35,
                                radius: Math.random() * 2.5 + 1,
                                opacity: Math.random() * 0.5 + 0.2,
                                opacityDir: Math.random() > 0.5 ? 1 : -1,
                                color: COLORS[Math.floor(Math.random() * COLORS.length)]
                            })
                    }["ParticlesBg.useEffect.createParticles"]);
                }
            }["ParticlesBg.useEffect.createParticles"];
            const drawConnections = {
                "ParticlesBg.useEffect.drawConnections": (p)=>{
                    particles.forEach({
                        "ParticlesBg.useEffect.drawConnections": (q)=>{
                            const dx = p.x - q.x;
                            const dy = p.y - q.y;
                            const dist = Math.sqrt(dx * dx + dy * dy);
                            const maxDist = 110;
                            if (dist < maxDist && dist > 0) {
                                ctx.beginPath();
                                ctx.strokeStyle = `rgba(91, 163, 160, ${0.08 * (1 - dist / maxDist)})`;
                                ctx.lineWidth = 0.8;
                                ctx.moveTo(p.x, p.y);
                                ctx.lineTo(q.x, q.y);
                                ctx.stroke();
                            }
                        }
                    }["ParticlesBg.useEffect.drawConnections"]);
                }
            }["ParticlesBg.useEffect.drawConnections"];
            const animate = {
                "ParticlesBg.useEffect.animate": ()=>{
                    ctx.clearRect(0, 0, canvas.width, canvas.height);
                    particles.forEach({
                        "ParticlesBg.useEffect.animate": (p)=>{
                            // Move
                            p.x += p.vx;
                            p.y += p.vy;
                            // Wrap
                            if (p.x < -10) p.x = canvas.width + 10;
                            if (p.x > canvas.width + 10) p.x = -10;
                            if (p.y < -10) p.y = canvas.height + 10;
                            if (p.y > canvas.height + 10) p.y = -10;
                            // Breathe opacity
                            p.opacity += 0.003 * p.opacityDir;
                            if (p.opacity > 0.70) p.opacityDir = -1;
                            if (p.opacity < 0.15) p.opacityDir = 1;
                            // Mouse repulsion (subtle)
                            const mdx = p.x - mouse.x;
                            const mdy = p.y - mouse.y;
                            const mdist = Math.sqrt(mdx * mdx + mdy * mdy);
                            if (mdist < 80) {
                                const force = (80 - mdist) / 80 * 0.5;
                                p.vx += mdx / mdist * force * 0.04;
                                p.vy += mdy / mdist * force * 0.04;
                                // speed cap
                                const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
                                if (speed > 1.2) {
                                    p.vx /= speed;
                                    p.vy /= speed;
                                }
                            }
                            // Draw connections
                            drawConnections(p);
                            // Draw particle
                            ctx.beginPath();
                            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                            ctx.fillStyle = p.color.replace(/[\d.]+\)$/, `${p.opacity})`);
                            ctx.fill();
                        }
                    }["ParticlesBg.useEffect.animate"]);
                    animId = requestAnimationFrame(animate);
                }
            }["ParticlesBg.useEffect.animate"];
            const onMouseMove = {
                "ParticlesBg.useEffect.onMouseMove": (e)=>{
                    mouse.x = e.clientX;
                    mouse.y = e.clientY;
                }
            }["ParticlesBg.useEffect.onMouseMove"];
            const onTouchMove = {
                "ParticlesBg.useEffect.onTouchMove": (e)=>{
                    if (e.touches[0]) {
                        mouse.x = e.touches[0].clientX;
                        mouse.y = e.touches[0].clientY;
                    }
                }
            }["ParticlesBg.useEffect.onTouchMove"];
            resize();
            createParticles();
            animate();
            window.addEventListener('resize', {
                "ParticlesBg.useEffect": ()=>{
                    resize();
                    createParticles();
                }
            }["ParticlesBg.useEffect"]);
            window.addEventListener('mousemove', onMouseMove);
            window.addEventListener('touchmove', onTouchMove, {
                passive: true
            });
            return ({
                "ParticlesBg.useEffect": ()=>{
                    cancelAnimationFrame(animId);
                    window.removeEventListener('resize', resize);
                    window.removeEventListener('mousemove', onMouseMove);
                    window.removeEventListener('touchmove', onTouchMove);
                }
            })["ParticlesBg.useEffect"];
        }
    }["ParticlesBg.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$0_react$2d$dom$40$19$2e$2$2e$4_react$40$19$2e$2$2e$4_$5f$react$40$19$2e$2$2e$4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
        ref: canvasRef,
        className: "fixed inset-0 w-full h-full pointer-events-none",
        style: {
            zIndex: 0
        },
        "aria-hidden": "true"
    }, void 0, false, {
        fileName: "[project]/components/particles-bg.tsx",
        lineNumber: 146,
        columnNumber: 5
    }, this);
}
_s(ParticlesBg, "UJgi7ynoup7eqypjnwyX/s32POg=");
_c = ParticlesBg;
var _c;
__turbopack_context__.k.register(_c, "ParticlesBg");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/particles-bg.tsx [app-client] (ecmascript, next/dynamic entry)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/components/particles-bg.tsx [app-client] (ecmascript)"));
}),
]);

//# sourceMappingURL=components_particles-bg_tsx_01pgzq0._.js.map