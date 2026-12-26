import React from 'react';
import {AbsoluteFill, Audio, Img, interpolate, staticFile, useCurrentFrame, Easing} from 'remotion';
import SIZES from './moy_sizes.json';
import '@fontsource/playfair-display/vietnamese-400.css';
import '@fontsource/playfair-display/latin-400.css';
import '@fontsource/playfair-display/vietnamese-700-italic.css';
import '@fontsource/playfair-display/latin-700-italic.css';
import '@fontsource/jetbrains-mono/vietnamese-400.css';
import '@fontsource/jetbrains-mono/latin-400.css';
import '@fontsource/jetbrains-mono/vietnamese-700.css';
import '@fontsource/jetbrains-mono/latin-700.css';

// 90+ · Tập 13: Trận 600 bi kịch của David Moyes — Bị chính fan Everton đòi sa thải ngày Boxing Day!
// Khung #4 "Tiểu sử vòng tròn" (Spiderum) — không lặp 3–4 tập gần nhất (#8 Chelsea-Villa, #10 Real Madrid, #5 Liverpool, #7 Hull City)
// Thumbnail: bignum (Con Số Khổng Lồ) + bigStat "600" + accent #2563EB (Everton Royal Blue sáng)
// QUY TẮC TỐC ĐỘ: KHÓA CỨNG PLAYBACK = 1.0 (SPD = 1.15x từ tts_build.py)
const PLAYBACK = 1.0;
const SPD = 1.15 * PLAYBACK;
const T0: [number, number][] = [
	[0.0, 7.172], [7.492, 12.793], [13.113, 20.593], [20.913, 26.87],
	[27.19, 34.791], [35.111, 41.211], [41.531, 52.241], [52.561, 60.41],
	[60.73, 70.169], [70.489, 77.747], [78.067, 85.736], [86.056, 93.354],
	[93.674, 101.4], [101.72, 108.008], [108.328, 114.768], [115.088, 123.63],
	[123.95, 128.857], [129.177, 136.085], [136.405, 143.97], [144.29, 148.711],
	[149.031, 155.51], [155.83, 166.027], [166.347, 173.248], [173.568, 181.096],
	[181.416, 189.097], [189.417, 198.56],
];
const T = T0.map(([a, b]) => [a / SPD, b / SPD]);
export const MOY_DUR = Math.round((198.56 / SPD + 3.29) * 30) / 30; // ~175.95s (160-180s Shorts, PLAYBACK=1.0!)

const W = 1080, H = 1920;
const SERIF = 'Playfair Display', MONO = 'JetBrains Mono';
const INK = '#141414';
const EFC = '#003399';
const EFC_LT = '#2563EB';
const SUN = '#C62828';
const AMBER = '#D97706';
const CLARET = '#7C2D12';
const GREEN = '#2E7D32';
const GOLD = '#F59E0B';
const NAVY = '#182756';
const cl = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const E = (t: number, a: number, b: number, e = Easing.out(Easing.cubic)) => interpolate(t, [a, b], [0, 1], {...cl, easing: e});
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const SIZE: Record<string, [number, number]> = SIZES as unknown as Record<string, [number, number]>;
const s = (i: number, f = 0) => T[i][0] + (T[i][1] - T[i][0]) * f;

const Paper: React.FC<{children?: React.ReactNode}> = ({children}) => (
	<AbsoluteFill style={{background: '#e9e9e7'}}>
		<Img src={staticFile('mz/paper.jpg')} style={{position: 'absolute', width: '100%', height: '100%', objectFit: 'cover', opacity: 0.55, mixBlendMode: 'multiply'}} />
		{children}
	</AbsoluteFill>
);

const EvertonCrest: React.FC<{size?: number}> = ({size = 38}) => (
	<svg width={size} height={size} viewBox="0 0 100 100" style={{display: 'inline-block', verticalAlign: 'middle', flexShrink: 0}}>
		<path d="M50 6 L84 18 L80 62 C76 80 62 90 50 96 C38 90 24 80 20 62 L16 18 Z" fill={EFC} stroke="#fff" strokeWidth="4.5" />
		<path d="M40 72 L40 42 L50 30 L60 42 L60 72 Z" fill="none" stroke="#fff" strokeWidth="4" />
		<line x1="34" y1="72" x2="66" y2="72" stroke="#fff" strokeWidth="4" />
		<text x="50" y="61" textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize="14" fill="#fff">1878</text>
	</svg>
);

const ClubBadge: React.FC<{x: number; y: number; t: number; a: number; name: string; c: string; tc?: string; rot?: number; size?: number; crest?: boolean}> = ({x, y, t, a, name, c, tc = '#f5f1e8', rot = -2.2, size = 20, crest = false}) => {
	const u = E(Math.floor(t * 12) / 12, a, a + 0.3, Easing.out(Easing.back(2.2)));
	return (
		<div style={{position: 'absolute', left: x, top: y, transform: `rotate(${rot}deg) scale(${u})`, transformOrigin: '0 50%', opacity: Math.min(1, u), zIndex: 5, background: c, padding: `${size * 0.28}px ${size * 0.56}px`, boxShadow: '7px 9px 0 rgba(0,0,0,.26)', overflow: 'hidden', display: 'flex', alignItems: 'center', gap: 10}}>
			<div style={{position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(0,0,0,.18) 1.2px, transparent 1.5px)', backgroundSize: '6px 6px'}} />
			{crest && <span style={{position: 'relative'}}><EvertonCrest size={size * 1.45} /></span>}
			<span style={{position: 'relative', fontFamily: MONO, fontWeight: 700, fontSize: size, letterSpacing: size * 0.08, color: tc, whiteSpace: 'nowrap'}}>{name}</span>
		</div>
	);
};

const Circle: React.FC<{x: number; y: number; r: number; c: string; t: number; a: number}> = ({x, y, r: rr, c, t, a}) => {
	const u = E(t, a, a + 0.5, Easing.out(Easing.back(1.35)));
	return <div style={{position: 'absolute', left: x - rr, top: y - rr, width: 2 * rr, height: 2 * rr, borderRadius: '50%', background: c, transform: `scale(${u})`, filter: 'url(#rough)', zIndex: 1}} />;
};

const Ground: React.FC<{y: number; t: number; a: number}> = ({y, t, a}) => (
	<div style={{position: 'absolute', left: 70, top: y, height: 4, width: 940 * E(t, a, a + 0.45), background: INK, zIndex: 2}} />
);

const BigNum: React.FC<{t: number; a: number; txt: string; y?: number; x?: number; w?: number; size?: number; c?: string; op?: number}> = ({t, a, txt, y = 390, x = 0, w = W, size = 300, c = EFC_LT, op = 0.94}) => {
	const u = E(t, a, a + 0.45, Easing.out(Easing.back(1.2)));
	const drift = Math.sin(t * 0.9) * 8;
	const scale = lerp(1.12, 1.0, u) * (1 + Math.min(0.05, Math.max(0, t - a) * 0.005));
	return (
		<div style={{position: 'absolute', left: x, top: y, width: w, textAlign: 'center', zIndex: 1, opacity: u * op, transform: `translateY(${drift}px) scale(${scale})`, fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: size, lineHeight: 0.92, color: c, WebkitTextStroke: `4px ${INK}`, textShadow: '12px 16px 0 rgba(0,0,0,.14)'}}>
			{txt}
		</div>
	);
};

const Fig: React.FC<{src: string; sizeKey: string; x: number; y: number; h: number; t: number; a: number; from?: 'left' | 'right' | 'up' | 'none'; ghost?: boolean; dim?: number}> = ({src, sizeKey, x, y, h, t, a, from = 'none', ghost = true, dim = 1}) => {
	const [w0, h0] = SIZE[sizeKey] ?? [480, 1200];
	const w = (w0 / h0) * h;
	const u = E(t, a, a + 0.55, Easing.out(Easing.back(1.25)));
	const dx = (from === 'left' ? -680 * (1 - u) : from === 'right' ? 680 * (1 - u) : 0) + Math.sin(t * 0.8 + x * 0.01) * 7;
	const dy = from === 'up' ? -220 * (1 - u) : from === 'none' ? 40 * (1 - E(t, a, a + 0.45)) : 0;
	const gx = h * 0.019, gy = h * 0.003;
	const breathe = (1 + 0.01 * Math.sin(t * 1.4 + x)) * (1 + Math.min(0.035, Math.max(0, t - a) * 0.005));
	const im = (gh: boolean) => (
		<Img src={staticFile(src)} style={{position: 'absolute', left: gh ? -gx : 0, top: gh ? gy : 0, width: w, height: h, filter: gh ? 'grayscale(1) brightness(.3)' : dim < 1 ? `grayscale(${1 - dim}) brightness(${0.88 + 0.12 * dim})` : undefined, opacity: gh ? 0.35 : 1}} />
	);
	return (
		<div style={{position: 'absolute', left: x - w / 2 + dx, top: y - h + dy, width: w, height: h, zIndex: 2, transformOrigin: '50% 100%', transform: `scale(${breathe})`, opacity: Math.min(1, u * 1.4)}}>
			{ghost && im(true)}
			{im(false)}
		</div>
	);
};

const S: React.FC<{x: number; y: number; t: number; a: number; size?: number; c?: string; w?: number; align?: 'left' | 'center'; children: React.ReactNode}> = ({x, y, t, a, size = 44, c = INK, w = 940, align = 'left', children}) => {
	const u = E(t, a, a + 0.42);
	return (
		<div style={{position: 'absolute', left: x, top: y, width: w, textAlign: align, fontFamily: SERIF, fontSize: size, color: c, lineHeight: 1.2, opacity: Math.min(1, u * 2), clipPath: `inset(-20% ${(1 - u) * 100}% -20% 0)`, transform: `translateX(${(1 - u) * -28}px)`, zIndex: 4}}>
			{children}
		</div>
	);
};
const B: React.FC<{children: React.ReactNode; c?: string}> = ({children, c = EFC_LT}) => <b style={{fontWeight: 700, fontStyle: 'italic', color: c}}>{children}</b>;

const Stat: React.FC<{x: number; y: number; label: string; val: string; t: number; a: number; w?: number; vc?: string; bar?: string; pct?: number}> = ({x, y, label, val, t, a, w = 940, vc = EFC_LT, bar = EFC, pct = 1}) => {
	const u = E(t, a, a + 0.4);
	return (
		<div style={{position: 'absolute', left: x, top: y, width: w, opacity: u, transform: `translateX(${(1 - u) * -26}px)`, zIndex: 4}}>
			<div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', fontFamily: MONO, color: INK}}>
				<span style={{fontSize: 19, letterSpacing: 1.4, textTransform: 'uppercase', opacity: 0.86, maxWidth: w * 0.65}}>{label}</span>
				<span style={{fontSize: 40, fontWeight: 700, color: vc, whiteSpace: 'nowrap'}}>{val}</span>
			</div>
			<div style={{height: 10, background: 'rgba(0,0,0,0.1)', marginTop: 8, width: '100%'}}>
				<div style={{height: '100%', background: bar, width: `${E(t, a + 0.15, a + 0.7) * pct * 100}%`}} />
			</div>
		</div>
	);
};

const Stamp: React.FC<{x: number; y: number; t: number; a: number; text: string; c?: string; rot?: number; size?: number}> = ({x, y, t, a, text, c = SUN, rot = -6, size = 24}) => {
	const u = E(Math.floor(t * 12) / 12, a, a + 0.25, Easing.out(Easing.back(2.2)));
	return (
		<div style={{position: 'absolute', left: x, top: y, transform: `rotate(${rot}deg) scale(${lerp(1.45, 1, u)})`, opacity: u, border: `6px solid ${c}`, color: c, fontFamily: MONO, fontWeight: 700, fontSize: size, padding: '6px 16px', letterSpacing: 2, zIndex: 6, background: 'rgba(233,233,231,.94)', whiteSpace: 'nowrap'}}>
			{text}
		</div>
	);
};

const Clip: React.FC<{x: number; y: number; w?: number; t: number; a: number; src: string; rot?: number; border?: string; children: React.ReactNode}> = ({x, y, w = 940, t, a, src, rot = -1, border = INK, children}) => {
	const u = E(Math.floor(t * 12) / 12, a, a + 0.3, Easing.out(Easing.back(1.7)));
	return (
		<div style={{position: 'absolute', left: x, top: y, width: w, transform: `scale(${u}) rotate(${rot}deg)`, transformOrigin: '0 0', opacity: Math.min(1, u), background: '#faf8f2', padding: '16px 22px', boxShadow: '10px 14px 0 rgba(0,0,0,.2)', borderTop: `7px solid ${border}`, zIndex: 4}}>
			<div style={{fontFamily: MONO, fontSize: 16, letterSpacing: 2, color: '#666', textTransform: 'uppercase', marginBottom: 6}}>{src}</div>
			<div style={{fontFamily: SERIF, fontSize: 28, lineHeight: 1.28, color: INK}}>{children}</div>
		</div>
	);
};

const DashArrow: React.FC<{d: string; t: number; a: number; dur?: number; c?: string; w?: number}> = ({d, t, a, dur = 0.7, c = EFC_LT, w = 8}) => {
	const u = E(t, a, a + dur, Easing.out(Easing.cubic));
	if (u <= 0) return null;
	return (
		<svg width={W} height={H} style={{position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 5}}>
			<path d={d} fill="none" stroke={c} strokeWidth={w} strokeDasharray="18 14" strokeLinecap="round" opacity={u} pathLength={100} style={{strokeDashoffset: (1 - u) * 100}} />
		</svg>
	);
};

const Scene: React.FC<{t: number; start: number; end: number; children: React.ReactNode}> = ({t, start, end, children}) => {
	if (t < start - 0.1 || t > end + 0.3) return null;
	const fadeIn = E(t, start, start + 0.35);
	const fadeOut = 1 - E(t, end - 0.15, end + 0.25);
	const zoom = 1 + 0.02 * E(t, start, end, Easing.linear);
	return (
		<AbsoluteFill style={{opacity: Math.min(fadeIn, fadeOut), transform: `scale(${zoom})`, transformOrigin: '50% 45%'}}>
			{children}
		</AbsoluteFill>
	);
};

// Hub vòng tròn thời gian: 2002 → 2013 → 2017 → 2023 → 2026
const CircleHub: React.FC<{t: number; a: number}> = ({t, a}) => {
	const nodes = [
		{yr: '2002', lbl: 'BẮT ĐẦU', sub: 'Everton #16', c: EFC_LT},
		{yr: '2013', lbl: 'MU', sub: '10 tháng', c: '#6B7280'},
		{yr: '2017', lbl: 'SUNDERLAND', sub: 'Xuống hạng', c: SUN},
		{yr: '2023', lbl: 'WEST HAM', sub: 'Cúp UECL', c: AMBER},
		{yr: '2026', lbl: 'TRẬN 600', sub: 'Đòi sa thải', c: INK},
	];
	return (
		<div style={{position: 'absolute', left: 55, top: 470, width: 970, height: 640, zIndex: 4}}>
			<svg viewBox="0 0 970 640" width="970" height="640" style={{position: 'absolute', inset: 0}}>
				<ellipse cx="485" cy="310" rx="350" ry="225" fill="none" stroke={INK} strokeWidth="6" strokeDasharray="16 14" opacity={0.35 * E(t, a, a + 0.6)} />
			</svg>
			{nodes.map((n, i) => {
				const angle = (-Math.PI / 2) + (i * 2 * Math.PI) / 5;
				const cx = 485 + Math.cos(angle) * 350;
				const cy = 310 + Math.sin(angle) * 225;
				const u = E(t, a + i * 0.14, a + 0.45 + i * 0.14, Easing.out(Easing.back(1.6)));
				return (
					<div key={n.yr} style={{position: 'absolute', left: cx - 108, top: cy - 82, width: 216, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: u, transform: `scale(${lerp(0.6, 1, u)})`}}>
						<div style={{width: 112, height: 112, borderRadius: '50%', background: n.c, border: `6px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '6px 8px 0 rgba(0,0,0,.22)'}}>
							<span style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 33, color: '#fff'}}>{n.yr}</span>
						</div>
						<div style={{marginTop: 8, background: '#faf8f2', border: `3px solid ${INK}`, padding: '4px 12px', fontFamily: MONO, fontWeight: 700, fontSize: 16, color: INK, whiteSpace: 'nowrap'}}>{n.lbl}</div>
						<div style={{fontFamily: MONO, fontSize: 14, color: '#444', marginTop: 2}}>{n.sub}</div>
					</div>
				);
			})}
		</div>
	);
};

// Sơ đồ minh hoạ bóng ném biên dài Kevin Danso phút 40'
const ThrowDiagram: React.FC<{t: number; a: number; y?: number}> = ({t, a, y = 390}) => {
	const u = E(t, a, a + 0.45);
	const ballU = E(t, a + 0.45, a + 1.35);
	return (
		<div style={{position: 'absolute', left: 70, top: y, width: 940, height: 550, opacity: u, zIndex: 3, perspective: 2000}}>
			<div style={{width: '100%', height: '100%', background: '#0B241E', border: `6px solid ${INK}`, boxShadow: '12px 16px 0 rgba(0,0,0,.22)', transform: 'rotateX(20deg)', transformOrigin: '50% 60%', position: 'relative', overflow: 'hidden'}}>
				<svg viewBox="0 0 940 550" width="940" height="550">
					<rect x="36" y="36" width="868" height="478" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="4" />
					<rect x="240" y="36" width="460" height="190" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="4" />
					<rect x="360" y="36" width="220" height="75" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="4" />
					<text x="470" y="500" textAnchor="middle" fontFamily={MONO} fontSize="15" fill="rgba(255,255,255,0.65)" letterSpacing="3">SƠ ĐỒ MINH HOẠ · PHÚT 40' · NÉM BIÊN DÀI SUNDERLAND</text>

					{/* Everton defenders crowded */}
					{[{cx: 380, cy: 135}, {cx: 470, cy: 120}, {cx: 560, cy: 145}, {cx: 430, cy: 205}].map((p, i) => (
						<circle key={i} cx={p.cx} cy={p.cy} r="20" fill={EFC_LT} stroke="#fff" strokeWidth="3.5" />
					))}
					{/* Pickford */}
					<circle cx={470} cy={62} r="22" fill={AMBER} stroke={INK} strokeWidth="4" />
					<text x={470} y={68} textAnchor="middle" fontFamily={MONO} fontWeight="700" fontSize="12" fill={INK}>GK</text>

					{/* Thrower Danso */}
					<circle cx={885} cy={180} r="24" fill={SUN} stroke="#fff" strokeWidth="4" />
					<text x={810} y={225} textAnchor="middle" fontFamily={MONO} fontWeight="700" fontSize="15" fill="#FDE68A">DANSO (NÉM)</text>

					{/* Angulo unmarked */}
					<circle cx={310} cy={275} r="28" fill="none" stroke={GOLD} strokeWidth="4" strokeDasharray="8 6" />
					<circle cx={310} cy={275} r="22" fill={SUN} stroke="#fff" strokeWidth="4" />
					<text x={310} y={326} textAnchor="middle" fontFamily={MONO} fontWeight="700" fontSize="16" fill="#FDE68A">ANGULO 40' (TRỐNG!)</text>

					{/* Throw trajectory */}
					<path d="M 870 170 Q 670 60 495 140" fill="none" stroke="#FBBF24" strokeWidth="7" strokeDasharray="14 10" pathLength={100} style={{strokeDashoffset: (1 - ballU) * 100}} />
					<path d="M 490 148 Q 390 210 330 262" fill="none" stroke="#EF4444" strokeWidth="7" strokeDasharray="14 10" pathLength={100} style={{strokeDashoffset: (1 - E(t, a + 1.0, a + 1.6)) * 100}} />
					<path d="M 322 258 Q 395 160 462 72" fill="none" stroke="#FFFFFF" strokeWidth="6" pathLength={100} style={{strokeDashoffset: (1 - E(t, a + 1.45, a + 2.0)) * 100}} />
				</svg>
			</div>
		</div>
	);
};

// Sơ đồ lưới 18 cú sút Boxing Day: 16 chệch / 2 trúng đích
const ShotMatrix: React.FC<{t: number; a: number; y?: number}> = ({t, a, y = 550}) => {
	const items = Array.from({length: 18}, (_, i) => i);
	return (
		<div style={{position: 'absolute', left: 70, top: y, width: 520, zIndex: 4}}>
			<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 19, letterSpacing: 2, color: INK, marginBottom: 14}}>18 CÚ SÚT CỦA EVERTON (MINH HOẠ)</div>
			<div style={{display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 14}}>
				{items.map((i) => {
					const onTarget = i === 16 || i === 17;
					const u = E(t, a + i * 0.05, a + 0.25 + i * 0.05, Easing.out(Easing.back(1.8)));
					return (
						<div key={i} style={{width: 68, height: 68, borderRadius: '50%', background: onTarget ? EFC_LT : 'rgba(20,20,20,0.16)', border: `5px solid ${onTarget ? INK : '#888'}`, transform: `scale(${u})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 22, color: onTarget ? '#fff' : '#555'}}>
							{onTarget ? '✓' : '✕'}
						</div>
					);
				})}
			</div>
			<div style={{display: 'flex', gap: 24, marginTop: 18, fontFamily: MONO, fontSize: 18, fontWeight: 700}}>
				<span style={{color: '#555'}}>✕ 16 CHỆCH / CHẶN</span>
				<span style={{color: EFC_LT}}>✓ 2 TRÚNG ĐÍCH</span>
			</div>
		</div>
	);
};

export const MOYVideo: React.FC = () => {
	const f = useCurrentFrame();
	const t = f / 30;
	const D = MOY_DUR;

	return (
		<AbsoluteFill style={{background: '#e9e9e7', overflow: 'hidden'}}>
			<svg width="0" height="0" style={{position: 'absolute'}}>
				<filter id="rough">
					<feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" result="n" />
					<feDisplacementMap in="SourceGraphic" in2="n" scale="6" />
				</filter>
			</svg>

			<Paper>
				{/* SCENE 1 (lines 0–3): Hook Boxing Day 600 trận + Sacked in the morning + Hub vòng tròn */}
				<Scene t={t} start={0} end={s(4)}>
					<ClubBadge x={70} y={88} t={t} a={0.05} name="BOXING DAY · 26/12/2026" c={EFC} crest size={20} />

					{t < s(1) && (
						<>
							<BigNum t={t} a={0.05} txt="600" y={230} size={360} c={EFC_LT} />
							<S x={70} y={595} t={t} a={0.18} size={46} align="center">
								Everton vinh danh trận thứ <B c={EFC_LT}>600 lịch sử</B> của David Moyes
							</S>
							<Stamp x={255} y={765} t={t} a={0.55} text="KỶ LỤC 148 NĂM CLB" c={EFC} rot={-3} size={28} />
							<Circle x={540} y={1425} r={255} c={EFC} t={t} a={0.1} />
							<Fig src="moy/moy_moyes.png" sizeKey="moy_moyes" x={540} y={1845} h={910} t={t} a={0.1} from="up" />
						</>
					)}

					{t >= s(1) && t < s(2) && (
						<>
							<S x={70} y={205} t={t} a={s(1)} size={48}>
								<B c={SUN}>90 phút sau</B>, hàng nghìn khán giả bỏ về sớm…
							</S>
							<Stamp x={150} y={405} t={t} a={s(1) + 0.25} text="SACKED IN THE MORNING!" c={SUN} rot={-5} size={34} />
							<Clip x={70} y={540} w={940} t={t} a={s(1) + 0.4} src="THE GUARDIAN · 26/12/2026" border={SUN} rot={0.8}>
								Không chỉ fan Sunderland — chính <B c={SUN}>các CĐV Everton</B> cũng hát vang lời đòi sa thải huyền thoại của mình!
							</Clip>
							<Circle x={540} y={1435} r={240} c={SUN} t={t} a={s(1) + 0.08} />
							<Fig src="moy/moy_moyes.png" sizeKey="moy_moyes" x={540} y={1845} h={860} t={t} a={s(1) + 0.08} from="none" dim={0.45} />
						</>
					)}

					{t >= s(2) && t < s(3) && (
						<>
							<div style={{position: 'absolute', left: 70, top: 210, width: 940, textAlign: 'center', zIndex: 4}}>
								<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 3, color: '#444'}}>HILL DICKINSON STADIUM · 52.769 CHỖ</div>
								<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 120, color: INK, lineHeight: 1.05, marginTop: 10}}>
									EVE <span style={{color: SUN}}>0–2</span> SUN
								</div>
								<div style={{display: 'inline-block', marginTop: 16, background: SUN, color: '#fff', fontFamily: MONO, fontWeight: 700, fontSize: 22, padding: '8px 22px', letterSpacing: 2}}>
									SUNDERLAND · ĐỘI MOYES TỪNG XUỐNG HẠNG 2017!
								</div>
							</div>
							<Circle x={285} y={1460} r={205} c={SUN} t={t} a={s(2) + 0.1} />
							<Fig src="moy/moy_sadiki.png" sizeKey="moy_sadiki" x={285} y={1845} h={790} t={t} a={s(2) + 0.1} from="left" />
							<Circle x={795} y={1460} r={205} c={EFC} t={t} a={s(2) + 0.18} />
							<Fig src="moy/moy_moyes.png" sizeKey="moy_moyes" x={795} y={1845} h={800} t={t} a={s(2) + 0.18} from="right" dim={0.55} />
						</>
					)}

					{t >= s(3) && (
						<>
							<S x={70} y={205} t={t} a={s(3)} size={48} align="center">
								Vì sao người cầm quân nhiều trận nhất lịch sử <B c={EFC_LT}>Everton</B> lại bị quay lưng?
							</S>
							<CircleHub t={t} a={s(3) + 0.15} />
							<Fig src="moy/moy_moyes.png" sizeKey="moy_moyes" x={540} y={1845} h={650} t={t} a={s(3) + 0.15} from="up" />
						</>
					)}
					<Ground y={1845} t={t} a={0} />
				</Scene>

				{/* SCENE 2 (lines 4–6): Hồi ức 2002 → 518 trận đầu */}
				<Scene t={t} start={s(4)} end={s(7)}>
					<ClubBadge x={70} y={88} t={t} a={s(4) + 0.05} name="HỒI ỨC · GOODISON PARK 2002" c={NAVY} crest size={20} />

					{t < s(5) && (
						<>
							<BigNum t={t} a={s(4)} txt="2002" y={230} size={310} c={EFC_LT} />
							<S x={70} y={555} t={t} a={s(4) + 0.15} size={46} align="center">
								Tháng <B c={EFC_LT}>3/2002</B>: Chàng HLV trẻ người Scotland bước vào Goodison Park
							</S>
							<DashArrow d="M 850 760 Q 540 720 230 760" t={t} a={s(4) + 0.35} c={EFC_LT} w={9} />
							<div style={{position: 'absolute', left: 165, top: 780, fontFamily: MONO, fontWeight: 700, fontSize: 22, color: INK}}>2002</div>
							<div style={{position: 'absolute', left: 825, top: 780, fontFamily: MONO, fontWeight: 700, fontSize: 22, color: '#666'}}>2026</div>
							<Circle x={540} y={1425} r={245} c={NAVY} t={t} a={s(4) + 0.1} />
							<Fig src="moy/moy_moyes.png" sizeKey="moy_moyes" x={540} y={1845} h={860} t={t} a={s(4) + 0.1} from="left" />
						</>
					)}

					{t >= s(5) && t < s(6) && (
						<>
							<Clip x={70} y={210} w={940} t={t} a={s(5)} src="RA MẮT EVERTON · 14/03/2002" border={EFC} rot={-1}>
								“Tôi gia nhập <B c={EFC_LT}>Câu lạc bộ của nhân dân</B> — The People’s Club.”
							</Clip>
							<Stat x={70} y={455} label="Vị trí Everton khi Moyes đến (2002)" val="HẠNG 16" t={t} a={s(5) + 0.25} vc={SUN} bar={SUN} pct={0.8} />
							<Stat x={70} y={595} label="Mùa giải nằm nửa dưới trước đó" val="10 / 11 MÙA" t={t} a={s(5) + 0.45} vc={INK} bar={INK} pct={0.91} />
							<Circle x={540} y={1435} r={235} c={EFC} t={t} a={s(5) + 0.1} />
							<Fig src="moy/moy_moyes.png" sizeKey="moy_moyes" x={540} y={1845} h={850} t={t} a={s(5) + 0.1} from="right" />
						</>
					)}

					{t >= s(6) && (
						<>
							<BigNum t={t} a={s(6)} txt="518" y={210} size={325} c={EFC_LT} />
							<S x={70} y={530} t={t} a={s(6) + 0.15} size={42} align="center">
								11 năm hầu bao eo hẹp (<B c={GREEN}>218T · 139H · 161B</B>)
							</S>
							<div style={{position: 'absolute', left: 70, top: 650, width: 940, display: 'flex', justifyContent: 'space-between', zIndex: 4}}>
								{[
									{k: '2004/05', v: 'HẠNG 4', s: 'Vé sơ loại UCL', c: EFC_LT},
									{k: '2008/09', v: 'CK FA CUP', s: 'Á quân Wembley', c: GOLD},
									{k: '3 LẦN', v: 'HLV NĂM', s: 'LMA 03 · 05 · 09', c: GREEN},
								].map((it, idx) => (
									<div key={it.k} style={{width: 295, background: '#faf8f2', borderTop: `10px solid ${it.c}`, padding: '18px 16px', boxShadow: '8px 10px 0 rgba(0,0,0,.18)', opacity: E(t, s(6) + 0.15 + idx * 0.16, s(6) + 0.5 + idx * 0.16)}}>
										<div style={{fontFamily: MONO, fontSize: 18, color: '#666'}}>{it.k}</div>
										<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 39, color: INK, marginTop: 6}}>{it.v}</div>
										<div style={{fontFamily: MONO, fontSize: 16, color: it.c, marginTop: 6}}>{it.s}</div>
									</div>
								))}
							</div>
							<Circle x={540} y={1450} r={225} c={EFC} t={t} a={s(6) + 0.1} />
							<Fig src="moy/moy_moyes.png" sizeKey="moy_moyes" x={540} y={1845} h={820} t={t} a={s(6) + 0.1} from="up" />
						</>
					)}
					<Ground y={1845} t={t} a={s(4)} />
				</Scene>

				{/* SCENE 3 (lines 7–9): Hành trình bên ngoài — MU 10 tháng → Sunderland 28 thua → West Ham UECL 2023 */}
				<Scene t={t} start={s(7)} end={s(10)}>
					<ClubBadge x={70} y={88} t={t} a={s(7) + 0.05} name="12 NĂM LƯU LẠC · 2013–2024" c={INK} tc="#FBBF24" size={20} />

					{t < s(8) && (
						<>
							<BigNum t={t} a={s(7)} txt="10" y={230} size={350} c={SUN} />
							<S x={70} y={565} t={t} a={s(7) + 0.12} size={46} align="center">
								<B c={SUN}>10 tháng</B> kế vị Sir Alex Ferguson tại Old Trafford
							</S>
							<Stamp x={250} y={725} t={t} a={s(7) + 0.35} text="SA THẢI · 04/2014" c={SUN} rot={-6} size={36} />
							<div style={{position: 'absolute', left: 70, top: 860, width: 940, background: '#faf8f2', padding: '18px 24px', borderLeft: `10px solid ${SUN}`, boxShadow: '8px 10px 0 rgba(0,0,0,.18)', zIndex: 4}}>
								<div style={{fontFamily: MONO, fontSize: 18, color: '#666'}}>TỪ LỜI CHÀO TẠM BIỆT GOODISON (05/2013)</div>
								<div style={{fontFamily: SERIF, fontSize: 32, color: INK, marginTop: 6}}>
									“The Chosen One” → hạng 7 Ngoại hạng Anh, trượt vé Champions League lần đầu từ 1995.
								</div>
							</div>
							<Circle x={540} y={1460} r={220} c="#4B5563" t={t} a={s(7) + 0.1} />
							<Fig src="moy/moy_moyes.png" sizeKey="moy_moyes" x={540} y={1845} h={770} t={t} a={s(7) + 0.1} from="left" dim={0.45} />
						</>
					)}

					{t >= s(8) && t < s(9) && (
						<>
							<BigNum t={t} a={s(8)} txt="28" y={210} size={360} c={SUN} />
							<S x={70} y={550} t={t} a={s(8) + 0.12} size={44} align="center">
								Vực sâu <B c={SUN}>Sunderland 2016/17</B>: lần xuống hạng đầu tiên sự nghiệp
							</S>
							<Stat x={70} y={715} label="Thắng · Hoà · Thua tại Sunderland" val="8T · 7H · 28B" t={t} a={s(8) + 0.28} vc={SUN} bar={SUN} pct={0.65} />
							<div style={{position: 'absolute', left: 70, top: 860, width: 940, fontFamily: MONO, fontSize: 22, color: '#444', textAlign: 'center', zIndex: 4}}>
								Trước đó: Real Sociedad (La Liga 2014–2015) · bị sa thải sau 1 năm
							</div>
							<Circle x={540} y={1460} r={220} c={SUN} t={t} a={s(8) + 0.1} />
							<Fig src="moy/moy_lebris.png" sizeKey="moy_lebris" x={540} y={1845} h={775} t={t} a={s(8) + 0.1} from="right" dim={0.65} />
						</>
					)}

					{t >= s(9) && (
						<>
							<BigNum t={t} a={s(9)} txt="43" y={215} size={330} c={AMBER} />
							<S x={70} y={540} t={t} a={s(9) + 0.12} size={46} align="center">
								Hồi sinh tại <B c={CLARET}>West Ham</B>: phá cơn khát <B c={AMBER}>43 năm</B> trắng tay!
							</S>
							<Stamp x={200} y={715} t={t} a={s(9) + 0.35} text="VÔ ĐỊCH UECL 2023 ✓" c={GREEN} rot={-3} size={34} />
							<div style={{position: 'absolute', left: 70, top: 860, width: 940, display: 'flex', justifyContent: 'center', zIndex: 4}}>
								<div style={{background: CLARET, color: '#fff', padding: '18px 34px', fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 2, boxShadow: '8px 10px 0 rgba(0,0,0,.22)'}}>
									BẤT BẠI CẢ GIẢI: 12 THẮNG · 1 HOÀ · CÚP CHÂU ÂU
								</div>
							</div>
							<Circle x={540} y={1450} r={235} c={CLARET} t={t} a={s(9) + 0.1} />
							<Fig src="moy/moy_moyes.png" sizeKey="moy_moyes" x={540} y={1845} h={800} t={t} a={s(9) + 0.1} from="up" />
						</>
					)}
					<Ground y={1845} t={t} a={s(7)} />
				</Scene>

				{/* SCENE 4 (lines 10–11): Trở về Everton 01/2025 + Phá kỷ lục Harry Catterick (592 → 600) */}
				<Scene t={t} start={s(10)} end={s(12)}>
					<ClubBadge x={70} y={88} t={t} a={s(10) + 0.05} name="TÁI HỢP · 01/2025 → 12/2026" c={EFC} crest size={20} />

					{t < s(11) ? (
						<>
							<S x={70} y={210} t={t} a={s(10)} size={46}>
								Tháng <B c={EFC_LT}>1/2025</B>: trở về đúng lúc Everton chỉ hơn nhóm xuống hạng <B c={SUN}>1 điểm</B>
							</S>
							<Stat x={70} y={405} label="Khoảng cách an toàn khi thay Sean Dyche" val="+1 ĐIỂM" t={t} a={s(10) + 0.22} vc={SUN} bar={SUN} pct={0.2} />
							<Stat x={70} y={555} label="Sân mới Hill Dickinson (mở 08/2025)" val="52.769 CHỖ" t={t} a={s(10) + 0.4} vc={EFC_LT} bar={EFC} pct={0.9} />
							<DashArrow d="M 190 790 Q 540 690 890 790" t={t} a={s(10) + 0.5} c={GREEN} w={10} />
							<div style={{position: 'absolute', left: 110, top: 810, fontFamily: MONO, fontWeight: 700, fontSize: 20, color: '#555'}}>GOODISON 133 NĂM</div>
							<div style={{position: 'absolute', left: 730, top: 810, fontFamily: MONO, fontWeight: 700, fontSize: 20, color: GREEN}}>HILL DICKINSON</div>
							<Circle x={540} y={1435} r={240} c={EFC} t={t} a={s(10) + 0.1} />
							<Fig src="moy/moy_moyes.png" sizeKey="moy_moyes" x={540} y={1845} h={840} t={t} a={s(10) + 0.1} from="left" />
						</>
					) : (
						<>
							<S x={70} y={205} t={t} a={s(11)} size={45}>
								Phá kỷ lục cầm quân mọi thời đại của huyền thoại <B c={EFC_LT}>Harry Catterick</B>:
							</S>
							<div style={{position: 'absolute', left: 70, top: 390, width: 940, display: 'flex', flexDirection: 'column', gap: 28, zIndex: 4}}>
								{[
									{name: 'HARRY CATTERICK (1961–1973)', val: '592 trận', p: 0.92, c: '#6B7280'},
									{name: 'DAVID MOYES (2002–13 & 2025–26)', val: '600 trận', p: 1.0, c: EFC_LT},
								].map((row, idx) => {
									const u = E(t, s(11) + 0.15 + idx * 0.22, s(11) + 0.75 + idx * 0.22);
									return (
										<div key={row.name} style={{opacity: u}}>
											<div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontWeight: 700, fontSize: 20, marginBottom: 8}}>
												<span>{row.name}</span>
												<span style={{color: row.c, fontSize: 32}}>{row.val}</span>
											</div>
											<div style={{height: 44, background: 'rgba(0,0,0,0.09)'}}>
												<div style={{height: '100%', width: `${row.p * 100 * u}%`, background: row.c}} />
											</div>
										</div>
									);
								})}
							</div>
							<Stamp x={250} y={715} t={t} a={s(11) + 0.45} text="TRẬN 600 · ĐỈNH LỊCH SỬ" c={EFC} rot={-3} size={30} />
							<Circle x={540} y={1450} r={225} c={NAVY} t={t} a={s(11) + 0.1} />
							<Fig src="moy/moy_moyes.png" sizeKey="moy_moyes" x={540} y={1845} h={800} t={t} a={s(11) + 0.1} from="right" />
						</>
					)}
					<Ground y={1845} t={t} a={s(10)} />
				</Scene>

				{/* SCENE 5 (lines 12–14): Bóc tách 2 bàn thua trận Everton 0–2 Sunderland */}
				<Scene t={t} start={s(12)} end={s(15)}>
					<ClubBadge x={70} y={88} t={t} a={s(12) + 0.05} name="DIỄN BIẾN · EVERTON 0–2 SUNDERLAND" c={SUN} size={20} />

					{t < s(13) && (
						<>
							<S x={70} y={195} t={t} a={s(12)} size={42}>
								Mất cả <B c={SUN}>Xhaka lẫn Brobbey</B> — Sunderland vẫn đâm nhát dao phút <B c={SUN}>40’</B>
							</S>
							<ThrowDiagram t={t} a={s(12) + 0.1} y={345} />
							<Circle x={810} y={1485} r={200} c={SUN} t={t} a={s(12) + 0.15} />
							<Fig src="moy/moy_lebris.png" sizeKey="moy_lebris" x={810} y={1845} h={790} t={t} a={s(12) + 0.15} from="right" />
							<div style={{position: 'absolute', left: 70, top: 1030, width: 490, background: '#faf8f2', borderLeft: `8px solid ${SUN}`, padding: '16px 20px', boxShadow: '8px 10px 0 rgba(0,0,0,.18)', zIndex: 4}}>
								<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 18, color: SUN}}>RÉGIS LE BRIS</div>
								<div style={{fontFamily: SERIF, fontSize: 29, color: INK, marginTop: 6}}>Vắng 3 trụ cột nhưng đánh thẳng vào quả ném biên dài của Danso!</div>
							</div>
						</>
					)}

					{t >= s(13) && t < s(14) && (
						<>
							<BigNum t={t} a={s(13)} txt="0–1" y={210} size={300} c={SUN} />
							<S x={70} y={515} t={t} a={s(13) + 0.15} size={44} align="center">
								<B c={AMBER}>Pickford</B> (cựu thủ môn Sunderland) cứu thua đầu trận — nhưng <B c={SUN}>Angulo 40’</B> vẫn hạ gục!
							</S>
							<Stamp x={200} y={715} t={t} a={s(13) + 0.35} text="PICKFORD · £30M TỪ SUN 2017" c={AMBER} rot={-3} size={26} />
							<Circle x={540} y={1425} r={255} c={AMBER} t={t} a={s(13) + 0.1} />
							<Fig src="moy/moy_pickford.png" sizeKey="moy_pickford" x={540} y={1845} h={870} t={t} a={s(13) + 0.1} from="left" />
						</>
					)}

					{t >= s(14) && (
						<>
							<BigNum t={t} a={s(14)} txt="0–2" y={210} size={300} c={SUN} />
							<S x={70} y={515} t={t} a={s(14) + 0.12} size={44} align="center">
								Phút <B c={SUN}>70’</B>: <B c={SUN}>Noah Sadiki</B> nã đại bác ngoài <B c={INK}>25 mét</B> — không ai áp sát!
							</S>
							<DashArrow d="M 210 1050 Q 480 760 885 730" t={t} a={s(14) + 0.25} c={SUN} w={10} />
							<Stamp x={615} y={705} t={t} a={s(14) + 0.55} text="25M · SIÊU PHẨM!" c={SUN} rot={4} size={30} />
							<Circle x={540} y={1435} r={255} c={SUN} t={t} a={s(14) + 0.1} />
							<Fig src="moy/moy_sadiki.png" sizeKey="moy_sadiki" x={540} y={1845} h={870} t={t} a={s(14) + 0.1} from="right" />
						</>
					)}
					<Ground y={1845} t={t} a={s(12)} />
				</Scene>

				{/* SCENE 6 (lines 15–18): Nghịch lý số liệu — 64%, 2/18, chuỗi 7 trận, 21 điểm từ T4/2026 */}
				<Scene t={t} start={s(15)} end={s(19)}>
					<ClubBadge x={70} y={88} t={t} a={s(15) + 0.05} name="NGHỊCH LÝ SỐ LIỆU · VÒNG 17 PL" c={EFC} crest size={20} />

					{t < s(16) && (
						<>
							<S x={70} y={205} t={t} a={s(15)} size={44}>
								Everton <B c={EFC_LT}>áp đảo mọi thông số</B> — nhưng vẫn thua trắng 0–2!
							</S>
							<div style={{position: 'absolute', left: 70, top: 380, width: 940, display: 'flex', flexDirection: 'column', gap: 30, zIndex: 4}}>
								{[
									{lbl: 'CẦM BÓNG', l: '64%', r: '36%', p: 0.64},
									{lbl: 'PHẠT GÓC', l: '11', r: '4', p: 0.73},
									{lbl: 'TỔNG CÚ SÚT', l: '18', r: '11', p: 0.62},
									{lbl: 'BÀN THẮNG KỲ VỌNG (xG)', l: '1,56', r: '1,00', p: 0.61},
								].map((row, idx) => {
									const u = E(t, s(15) + 0.1 + idx * 0.16, s(15) + 0.65 + idx * 0.16);
									return (
										<div key={row.lbl} style={{opacity: u}}>
											<div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontWeight: 700, fontSize: 24, marginBottom: 8}}>
												<span style={{color: EFC_LT}}>{row.l}</span>
												<span style={{color: INK, fontSize: 19, letterSpacing: 2}}>{row.lbl}</span>
												<span style={{color: SUN}}>{row.r}</span>
											</div>
											<div style={{display: 'flex', height: 34, width: '100%', background: 'rgba(0,0,0,0.08)'}}>
												<div style={{width: `${row.p * 100 * u}%`, background: EFC_LT}} />
												<div style={{width: `${(1 - row.p) * 100 * u}%`, background: SUN}} />
											</div>
										</div>
									);
								})}
							</div>
							<div style={{position: 'absolute', left: 70, top: 960, width: 940, textAlign: 'center', fontFamily: MONO, fontSize: 18, color: '#555', zIndex: 4}}>
								NGUỒN: THE GUARDIAN & beIN SPORTS (26/12/2026)
							</div>
							<Circle x={540} y={1470} r={215} c={EFC} t={t} a={s(15) + 0.1} />
							<Fig src="moy/moy_grealish.png" sizeKey="moy_grealish" x={540} y={1845} h={780} t={t} a={s(15) + 0.1} from="up" />
						</>
					)}

					{t >= s(16) && t < s(17) && (
						<>
							<BigNum t={t} a={s(16)} txt="2/18" y={205} size={295} c={SUN} />
							<S x={70} y={475} t={t} a={s(16) + 0.15} size={40}>
								Trong 18 cú sút, <B c={SUN}>16 quả chệch khung thành</B>!
							</S>
							<ShotMatrix t={t} a={s(16) + 0.25} y={615} />
							<Circle x={810} y={1445} r={215} c={EFC} t={t} a={s(16) + 0.1} />
							<Fig src="moy/moy_grealish.png" sizeKey="moy_grealish" x={810} y={1845} h={840} t={t} a={s(16) + 0.1} from="right" />
						</>
					)}

					{t >= s(17) && t < s(18) && (
						<>
							<BigNum t={t} a={s(17)} txt="7" y={200} size={350} c={SUN} />
							<S x={70} y={530} t={t} a={s(17) + 0.12} size={44} align="center">
								<B c={SUN}>7 trận liên tiếp</B> không thắng tại Ngoại hạng Anh
							</S>
							<div style={{position: 'absolute', left: 70, top: 690, width: 940, display: 'flex', justifyContent: 'space-between', zIndex: 4}}>
								{['B', 'H', 'B', 'H', 'B', 'B', 'B'].map((res, i) => (
									<div key={i} style={{width: 118, height: 118, background: res === 'H' ? '#6B7280' : SUN, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 52, boxShadow: '6px 8px 0 rgba(0,0,0,.2)', opacity: E(t, s(17) + 0.08 * i, s(17) + 0.35 + 0.08 * i)}}>
										{res}
									</div>
								))}
							</div>
							<Stat x={70} y={880} label="Điểm từ sau đợt nghỉ ĐTQG (tệ ngang Ipswich #18)" val="2 ĐIỂM" t={t} a={s(17) + 0.35} vc={SUN} bar={SUN} pct={0.14} />
							<Circle x={540} y={1460} r={220} c={NAVY} t={t} a={s(17) + 0.1} />
							<Fig src="moy/moy_moyes.png" sizeKey="moy_moyes" x={540} y={1845} h={770} t={t} a={s(17) + 0.1} from="left" dim={0.5} />
						</>
					)}

					{t >= s(18) && (
						<>
							<S x={70} y={205} t={t} a={s(18)} size={44}>
								Tính từ <B c={SUN}>tháng 4/2026</B> (trừ các đội lên/xuống hạng):
							</S>
							<div style={{position: 'absolute', left: 70, top: 385, width: 940, display: 'flex', justifyContent: 'space-around', alignItems: 'flex-end', height: 480, borderBottom: `6px solid ${INK}`, zIndex: 4}}>
								{[
									{name: 'CRYSTAL\nPALACE', pts: 18, h: 250, c: '#6B7280'},
									{name: 'EVERTON\n(4 THẮNG)', pts: 21, h: 295, c: SUN},
									{name: 'TRUNG BÌNH\nNHÓM GIỮA*', pts: 30, h: 410, c: EFC_LT},
								].map((col, idx) => {
									const u = E(t, s(18) + 0.15 + idx * 0.16, s(18) + 0.7 + idx * 0.16);
									return (
										<div key={col.name} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', width: 240}}>
											<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 64, color: col.c, marginBottom: 10, opacity: u}}>{col.pts}</div>
											<div style={{width: 150, height: col.h * u, background: col.c, border: `5px solid ${INK}`, borderBottom: 'none'}} />
											<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 18, color: INK, textAlign: 'center', marginTop: 12, whiteSpace: 'pre-line'}}>{col.name}</div>
										</div>
									);
								})}
							</div>
							<div style={{position: 'absolute', left: 70, top: 960, fontFamily: MONO, fontSize: 16, color: '#666', zIndex: 4}}>*minh hoạ so sánh · nguồn: beIN SPORTS (26/12/2026)</div>
							<Circle x={540} y={1470} r={215} c={SUN} t={t} a={s(18) + 0.1} />
							<Fig src="moy/moy_barry.png" sizeKey="moy_barry" x={540} y={1845} h={790} t={t} a={s(18) + 0.1} from="right" />
						</>
					)}
					<Ground y={1845} t={t} a={s(15)} />
				</Scene>

				{/* SCENE 7 (lines 19–22): Cú lật phòng họp — 0 cuộc gọi Dan Friedkin + £103M bán vs ~£60M mua */}
				<Scene t={t} start={s(19)} end={s(23)}>
					<ClubBadge x={70} y={88} t={t} a={s(19) + 0.05} name="CÚ LẬT PHÒNG HỌP · THE FRIEDKIN GROUP" c={SUN} size={19} />

					{t < s(20) && (
						<>
							<S x={70} y={240} t={t} a={s(19)} size={54} align="center">
								Nhưng có thực sự <B c={SUN}>chỉ mình David Moyes</B> đáng bị đổ lỗi?
							</S>
							<Stamp x={185} y={540} t={t} a={s(19) + 0.25} text="CÚ LẬT PHÒNG HỌP!" c={SUN} rot={-5} size={40} />
							<BigNum t={t} a={s(19) + 0.15} txt="TFG" y={780} size={290} c={SUN} op={0.28} />
						</>
					)}

					{t >= s(20) && t < s(21) && (
						<>
							<BigNum t={t} a={s(20)} txt="0" y={205} size={390} c={SUN} />
							<svg width={200} height={200} viewBox="0 0 100 100" style={{position: 'absolute', left: 440, top: 615, zIndex: 5, opacity: E(t, s(20) + 0.2, s(20) + 0.55)}}>
								<circle cx="50" cy="50" r="42" fill="#faf8f2" stroke={SUN} strokeWidth="6" />
								<path d="M34 30 C30 30 28 36 32 46 C38 60 40 62 54 68 C64 72 70 70 70 66 L64 56 L54 60 C48 56 44 52 40 46 L44 36 Z" fill={INK} />
								<line x1="22" y1="22" x2="78" y2="78" stroke={SUN} strokeWidth="8" strokeLinecap="round" />
							</svg>
							<Clip x={70} y={845} w={940} t={t} a={s(20) + 0.3} src="THE GUARDIAN · 24/12/2026" border={SUN} rot={-1}>
								Chủ tịch <B c={SUN}>Dan Friedkin</B> chưa từng gọi điện cho Moyes <B c={SUN}>1 lần nào</B> suốt gần 2 năm ông trở lại — đang rao bán lại CLB!
							</Clip>
							<Circle x={540} y={1470} r={215} c={EFC} t={t} a={s(20) + 0.1} />
							<Fig src="moy/moy_moyes.png" sizeKey="moy_moyes" x={540} y={1845} h={770} t={t} a={s(20) + 0.1} from="left" />
						</>
					)}

					{t >= s(21) && t < s(22) && (
						<>
							<S x={70} y={200} t={t} a={s(21)} size={42}>
								Chuyển nhượng hè 2026: <B c={GREEN}>bán £103,25M</B> — nhưng <B c={SUN}>chỉ chi ~£60M!</B>
							</S>
							<div style={{position: 'absolute', left: 70, top: 385, width: 940, display: 'flex', flexDirection: 'column', gap: 28, zIndex: 4}}>
								{[
									{lbl: 'TIỀN BÁN CẦU THỦ (HÈ 2026)', val: '£103,2M', p: 1.0, c: GREEN},
									{lbl: 'TIỀN MUA CẦU THỦ (HÈ 2026)', val: '~£60M', p: 0.58, c: SUN},
								].map((row, idx) => {
									const u = E(t, s(21) + 0.1 + idx * 0.22, s(21) + 0.7 + idx * 0.22);
									return (
										<div key={row.lbl} style={{opacity: u}}>
											<div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontWeight: 700, fontSize: 21, marginBottom: 8}}>
												<span>{row.lbl}</span>
												<span style={{color: row.c, fontSize: 34}}>{row.val}</span>
											</div>
											<div style={{height: 48, background: 'rgba(0,0,0,0.09)'}}>
												<div style={{height: '100%', width: `${row.p * 100 * u}%`, background: row.c}} />
											</div>
										</div>
									);
								})}
							</div>
							<Clip x={70} y={715} w={940} t={t} a={s(21) + 0.45} src="THÁO RÚT NGÔI SAO (WIKIPEDIA / GUARDIAN)" border={GREEN} rot={0.6}>
								Bán <B c={EFC_LT}>Iliman Ndiaye (£65M)</B> sang Man City, Iroegbunam (£22M) sang Hull, Beto (£15,4M) sang Fiorentina!
							</Clip>
							<Circle x={540} y={1460} r={220} c={NAVY} t={t} a={s(21) + 0.1} />
							<Fig src="moy/moy_grealish.png" sizeKey="moy_grealish" x={540} y={1845} h={800} t={t} a={s(21) + 0.1} from="right" />
						</>
					)}

					{t >= s(22) && (
						<>
							<S x={70} y={205} t={t} a={s(22)} size={43}>
								3 quyết định <B c={SUN}>khó tin</B> của thượng tầng TFG:
							</S>
							<div style={{position: 'absolute', left: 70, top: 380, width: 940, display: 'flex', flexDirection: 'column', gap: 24, zIndex: 4}}>
								{[
									{n: '01', t: 'Từ chối hậu vệ phải Guéla Doué (£25,7M)', s: 'Cậu ấy sang đội đầu bảng Bundesliga Bayer Leverkusen.'},
									{n: '02', t: 'Mua Christian Nørgaard đang chấn thương gót chân', s: 'Đã nghỉ phẫu thuật — CHƯA ĐÁ CHÍNH trận nào!'},
									{n: '03', t: 'Để lại đội hình mỏng nhất Ngoại hạng Anh', s: 'Chỉ còn đúng 1 tiền đạo cắm duy nhất: Thierno Barry.'},
								].map((it, i) => (
									<div key={it.n} style={{background: '#faf8f2', borderLeft: `12px solid ${SUN}`, padding: '20px 24px', boxShadow: '8px 10px 0 rgba(0,0,0,.18)', opacity: E(t, s(22) + i * 0.18, s(22) + 0.45 + i * 0.18)}}>
										<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 18, color: SUN}}>LỖI #{it.n}</div>
										<div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 32, color: INK, marginTop: 4}}>{it.t}</div>
										<div style={{fontFamily: MONO, fontSize: 18, color: '#555', marginTop: 6}}>{it.s}</div>
									</div>
								))}
							</div>
							<Circle x={540} y={1470} r={215} c={SUN} t={t} a={s(22) + 0.1} />
							<Fig src="moy/moy_moyes.png" sizeKey="moy_moyes" x={540} y={1845} h={770} t={t} a={s(22) + 0.1} from="up" dim={0.55} />
						</>
					)}
					<Ground y={1845} t={t} a={s(19)} />
				</Scene>

				{/* SCENE 8 (lines 23–25): Moyes không vô can + BXH & EFL Cup + Khép vòng 600 */}
				<Scene t={t} start={s(23)} end={D - 3.0}>
					<ClubBadge x={70} y={88} t={t} a={s(23) + 0.05} name="90+ · NHẬN ĐỊNH & KẾT LUẬN" c={INK} tc="#60A5FA" crest size={19} />

					{t < s(24) && (
						<>
							<S x={70} y={205} t={t} a={s(23)} size={43}>
								Dù vậy, <B c={SUN}>Moyes không hề vô can</B>:
							</S>
							<div style={{position: 'absolute', left: 70, top: 360, width: 515, display: 'flex', flexDirection: 'column', gap: 20, zIndex: 4}}>
								{[
									{k: 'MERLIN RÖHL', v: 'Kéo tiền vệ về đá hậu vệ phải!'},
									{k: 'THIERNO BARRY', v: 'Độc đạo hàng công, phong độ thất thường!'},
									{k: 'HIỆP 1 BẠC NHƯỢC', v: 'Liên tiếp thủng lưới trước khi tỉnh giấc.'},
								].map((it, idx) => (
									<div key={it.k} style={{background: '#faf8f2', borderTop: `7px solid ${EFC}`, padding: '16px 20px', boxShadow: '7px 9px 0 rgba(0,0,0,.18)', opacity: E(t, s(23) + idx * 0.16, s(23) + 0.45 + idx * 0.16)}}>
										<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 18, color: EFC_LT}}>{it.k}</div>
										<div style={{fontFamily: SERIF, fontSize: 29, color: INK, marginTop: 4}}>{it.v}</div>
									</div>
								))}
							</div>
							<Stamp x={75} y={920} t={t} a={s(23) + 0.55} text="TRÁCH NHIỆM HAI PHÍA" c={EFC} rot={-3} size={27} />
							<Circle x={810} y={1435} r={220} c={EFC} t={t} a={s(23) + 0.1} />
							<Fig src="moy/moy_barry.png" sizeKey="moy_barry" x={810} y={1845} h={870} t={t} a={s(23) + 0.1} from="right" />
						</>
					)}

					{t >= s(24) && t < s(25) && (
						<>
							<S x={70} y={205} t={t} a={s(24)} size={42}>
								BXH Ngoại hạng Anh ngày <B c={EFC_LT}>26/12/2026</B>:
							</S>
							<div style={{position: 'absolute', left: 70, top: 375, width: 940, background: '#faf8f2', border: `5px solid ${INK}`, boxShadow: '10px 12px 0 rgba(0,0,0,.2)', zIndex: 4}}>
								{[
									{pos: '13', name: 'Nottingham Forest', tr: '16', pts: '18', hi: false},
									{pos: '14', name: 'EVERTON', tr: '17', pts: '18', hi: true},
									{pos: '15', name: 'Sunderland', tr: '17', pts: '17', hi: false},
									{pos: '18', name: 'Ipswich Town (↓)', tr: '17', pts: '13', hi: false},
								].map((row) => (
									<div key={row.pos} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '18px 26px', background: row.hi ? EFC : 'transparent', color: row.hi ? '#fff' : INK, borderBottom: '2px solid rgba(0,0,0,0.1)', fontFamily: MONO, fontWeight: row.hi ? 700 : 400, fontSize: 26}}>
										<span>#{row.pos} · {row.name}</span>
										<span>{row.tr}T · <b>{row.pts}đ</b></span>
									</div>
								))}
							</div>
							<div style={{position: 'absolute', left: 70, top: 760, width: 940, background: GREEN, color: '#fff', padding: '20px 28px', boxShadow: '8px 10px 0 rgba(0,0,0,.22)', zIndex: 4}}>
								<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 19, letterSpacing: 2, color: '#DCFCE7'}}>NGHỊCH LÝ CÚP LIÊN ĐOÀN (EFL CUP)</div>
								<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 44, marginTop: 4}}>Toàn thắng 4/4 · Vào Bán kết!</div>
							</div>
							<Circle x={540} y={1470} r={215} c={GREEN} t={t} a={s(24) + 0.1} />
							<Fig src="moy/moy_pickford.png" sizeKey="moy_pickford" x={540} y={1845} h={800} t={t} a={s(24) + 0.1} from="left" />
						</>
					)}

					{t >= s(25) && (
						<>
							<BigNum t={t} a={s(25)} txt="600" y={185} size={290} c={EFC_LT} op={0.35} />
							<S x={70} y={240} t={t} a={s(25) + 0.08} size={46} align="center">
								Mắc kẹt giữa <B c={SUN}>ông chủ muốn thoái vốn</B> & <B c={EFC_LT}>khán đài cạn kiên nhẫn</B>
							</S>
							<div style={{position: 'absolute', left: 70, top: 475, width: 940, display: 'flex', justifyContent: 'space-between', gap: 28, zIndex: 4}}>
								<div style={{flex: 1, background: EFC, color: '#fff', padding: '22px 24px', textAlign: 'center', boxShadow: '8px 10px 0 rgba(0,0,0,.25)'}}>
									<div style={{fontFamily: MONO, fontSize: 18, letterSpacing: 2, color: '#BFDBFE'}}>LỰA CHỌN A</div>
									<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 42, marginTop: 6}}>David Moyes</div>
								</div>
								<div style={{flex: 1, background: SUN, color: '#fff', padding: '22px 24px', textAlign: 'center', boxShadow: '8px 10px 0 rgba(0,0,0,.25)'}}>
									<div style={{fontFamily: MONO, fontSize: 18, letterSpacing: 2, color: '#FECACA'}}>LỰA CHỌN B</div>
									<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 42, marginTop: 6}}>Giới chủ TFG</div>
								</div>
							</div>
							<div style={{position: 'absolute', left: 70, top: 685, width: 940, textAlign: 'center', fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 42, color: INK, zIndex: 4}}>
								Ai mới cần rời Everton hè này? Bình luận nhé!
							</div>
							<Circle x={540} y={1425} r={255} c={EFC} t={t} a={s(25) + 0.1} />
							<Fig src="moy/moy_moyes.png" sizeKey="moy_moyes" x={540} y={1845} h={875} t={t} a={s(25) + 0.1} from="up" />
						</>
					)}
					<Ground y={1845} t={t} a={s(23)} />
				</Scene>
			</Paper>

			<Img src={staticFile('mu/logo.png')} style={{position: 'absolute', right: 36, top: 30, width: 92, height: 92, borderRadius: '50%', opacity: 0.92 * (1 - E(t, D - 3.1, D - 2.8)), zIndex: 10}} />

			<div style={{position: 'absolute', right: 36, bottom: 50, fontFamily: MONO, fontSize: 15, color: '#666', opacity: E(t, D - 10, D - 9.5) * (1 - E(t, D - 3.1, D - 2.8)), zIndex: 10}}>
				hình minh hoạ · nguồn: The Guardian, beIN SPORTS, Premier League, Wikipedia
			</div>

			<AbsoluteFill style={{opacity: E(t, D - 3.1, D - 2.7), zIndex: 12, pointerEvents: 'none'}}>
				<Paper>
					<Img
						src={staticFile('mu/logo.png')}
						style={{
							position: 'absolute',
							left: 540 - 230,
							top: 960 - 330,
							width: 460,
							height: 460,
							borderRadius: '50%',
							transform: `scale(${lerp(0.6, 1, E(t, D - 2.95, D - 2.3, Easing.out(Easing.back(1.6))))}) rotate(${lerp(-8, 0, E(t, D - 2.95, D - 2.3))}deg)`,
							filter: 'drop-shadow(10px 14px 0 rgba(0,0,0,.25))',
						}}
					/>
					<div style={{position: 'absolute', top: 1220, width: 1080, textAlign: 'center', fontFamily: SERIF, fontSize: 44, color: INK, opacity: E(t, D - 2.25, D - 1.8)}}>
						Đăng ký để không bỏ lỡ <b style={{fontStyle: 'italic', color: EFC_LT}}>bên kia bảng tỷ số</b>
					</div>
				</Paper>
			</AbsoluteFill>

			<AbsoluteFill style={{opacity: 0.06, mixBlendMode: 'multiply', pointerEvents: 'none', zIndex: 14}}>
				<Img src={staticFile(`tex/noise${Math.floor(f / 3) % 4}.png`)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
			</AbsoluteFill>

			<AbsoluteFill style={{background: '#000', opacity: E(t, D - 0.5, D - 0.05), zIndex: 15, pointerEvents: 'none'}} />

			{/* VieNeu-TTS Hai Dang Voice (Natural 1.15x, PLAYBACK = 1.0) */}
			<Audio src={staticFile('moy/voice.wav')} playbackRate={PLAYBACK} />
		</AbsoluteFill>
	);
};
