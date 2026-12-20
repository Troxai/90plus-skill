import React from 'react';
import {AbsoluteFill, Audio, Img, interpolate, staticFile, useCurrentFrame, Easing} from 'remotion';
import SIZES from './mci_sizes.json';
import '@fontsource/playfair-display/vietnamese-400.css';
import '@fontsource/playfair-display/latin-400.css';
import '@fontsource/playfair-display/vietnamese-700-italic.css';
import '@fontsource/playfair-display/latin-700-italic.css';
import '@fontsource/jetbrains-mono/vietnamese-400.css';
import '@fontsource/jetbrains-mono/latin-400.css';
import '@fontsource/jetbrains-mono/vietnamese-700.css';
import '@fontsource/jetbrains-mono/latin-700.css';

// 90+ · Tập 6: Haaland 151 G+A vs Donnarumma 5 sai lầm — Chúng ta có đang hiểu sai về Man City?
// Khung #2 "Chúng ta có đang hiểu sai?" (MEZZALA) + BigNum (5, 151, 26/26) + Build-up Trap SVG
// Thumbnail: versus (#1E6091 vs #7F1D1D)
const PLAYBACK = 1.35;
const SPD = 1.15 * PLAYBACK; // 1.5525x vs raw T0 -> ~172.0s voice + 3.3s outro = 175.3s (<= 180s Shorts!)
const T0: [number, number][] = [
	[0.0, 4.518], [4.838, 10.663], [10.983, 17.127], [17.447, 25.165], [25.485, 29.622],
	[29.942, 35.151], [35.471, 45.186], [45.506, 54.314], [54.634, 60.556], [60.876, 68.494],
	[68.814, 74.495], [74.814, 82.09], [82.41, 89.42], [89.74, 93.75], [94.07, 102.378],
	[102.698, 107.029], [107.349, 114.801], [115.121, 120.312], [120.632, 131.934], [132.254, 137.559],
	[137.879, 147.47], [147.79, 149.962], [150.282, 156.836], [157.156, 163.707], [164.027, 169.975],
	[170.295, 181.105], [181.425, 186.379], [186.699, 190.423], [190.743, 200.045], [200.365, 205.497],
	[205.817, 212.374], [212.694, 225.876], [226.196, 231.804], [232.124, 239.816], [240.136, 244.134],
	[244.454, 250.754], [251.074, 257.44], [257.76, 267.05],
];
const T = T0.map(([a, b]) => [a / SPD, b / SPD]);
export const MCI_DUR = Math.round((267.05 / SPD + 3.3) * 30) / 30; // ~175.3s
const W = 1080, H = 1920;
const SERIF = 'Playfair Display', MONO = 'JetBrains Mono';
const INK = '#141414', MCI_BLUE = '#1E6091', MCI_SKY = '#6CABDD', ALARM = '#B91C1C', DARK_RED = '#7F1D1D', GOLD = '#D97706', GREEN = '#2E7D32';
const cl = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const E = (t: number, a: number, b: number, e = Easing.out(Easing.cubic)) => interpolate(t, [a, b], [0, 1], {...cl, easing: e});
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const SIZE: Record<string, [number, number]> = SIZES as unknown as Record<string, [number, number]>;
const r = (i: number, f = 0) => T[i][0] + (T[i][1] - T[i][0]) * f;

const Paper: React.FC<{children?: React.ReactNode}> = ({children}) => (
	<AbsoluteFill style={{background: '#e9e9e7'}}>
		<Img src={staticFile('mz/paper.jpg')} style={{position: 'absolute', width: '100%', height: '100%', objectFit: 'cover', opacity: 0.55, mixBlendMode: 'multiply'}} />
		{children}
	</AbsoluteFill>
);

const ManCityCrest: React.FC<{size?: number}> = ({size = 42}) => (
	<svg width={size} height={size} viewBox="0 0 100 100" style={{display: 'inline-block', verticalAlign: 'middle', flexShrink: 0}}>
		<circle cx="50" cy="50" r="46" fill={MCI_SKY} stroke="#f5f1e8" strokeWidth="6" />
		<circle cx="50" cy="50" r="34" fill={MCI_BLUE} stroke="#f5f1e8" strokeWidth="2.5" />
		<path d="M 30 58 L 70 58 L 62 72 L 38 72 Z" fill={GOLD} />
		<path d="M 50 28 L 50 56 M 50 32 L 66 44 L 50 50 Z" fill="#f5f1e8" stroke="#f5f1e8" strokeWidth="2.5" />
		<circle cx="50" cy="64" r="4" fill={ALARM} />
	</svg>
);

const ClubBadge: React.FC<{x: number; y: number; t: number; a: number; name?: string; c?: string; rot?: number; size?: number; crest?: boolean}> = ({x, y, t, a, name = 'MAN CITY', c = MCI_BLUE, rot = -3, size = 34, crest = true}) => {
	const u = E(Math.floor(t * 12) / 12, a, a + 0.3, Easing.out(Easing.back(2.2)));
	return (
		<div style={{position: 'absolute', left: x, top: y, transform: `rotate(${rot}deg) scale(${u})`, transformOrigin: '0 50%', opacity: Math.min(1, u), zIndex: 4, background: c, padding: `${size * 0.24}px ${size * 0.52}px`, boxShadow: '7px 9px 0 rgba(0,0,0,.28)', overflow: 'hidden', display: 'flex', alignItems: 'center', gap: 12}}>
			<div style={{position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(0,0,0,.25) 1.2px, transparent 1.5px)', backgroundSize: '6px 6px'}} />
			{crest && <span style={{position: 'relative'}}><ManCityCrest size={size * 0.98} /></span>}
			<span style={{position: 'relative', fontFamily: MONO, fontWeight: 700, fontSize: size, letterSpacing: size * 0.14, color: '#f5f1e8'}}>{name}</span>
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

const BigNum: React.FC<{t: number; a: number; txt: string; y?: number; x?: number; w?: number; size?: number; c?: string}> = ({t, a, txt, y = 410, x = 0, w = W, size = 400, c = MCI_BLUE}) => {
	const u = E(t, a, a + 0.45, Easing.out(Easing.back(1.2)));
	const drift = Math.sin(t * 0.9) * 10;
	const scale = lerp(1.12, 1.0, u) * (1 + Math.min(0.05, Math.max(0, t - a) * 0.006));
	return (
		<div style={{position: 'absolute', left: x, top: y, width: w, textAlign: 'center', zIndex: 1, opacity: u * 0.92, transform: `translateY(${drift}px) scale(${scale})`, fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: size, lineHeight: 0.92, color: c, WebkitTextStroke: `4px ${INK}`, textShadow: '12px 16px 0 rgba(0,0,0,.14)'}}>
			{txt}
		</div>
	);
};

const Fig: React.FC<{n: string; x: number; y: number; h: number; t: number; a: number; from?: 'left' | 'right' | 'up' | 'none'; ghost?: boolean}> = ({n, x, y, h, t, a, from = 'none', ghost = true}) => {
	const [w0, h0] = SIZE[n] ?? [500, 1200];
	const w = (w0 / h0) * h;
	const u = E(t, a, a + 0.55, Easing.out(Easing.back(1.3)));
	const dx = (from === 'left' ? -680 * (1 - u) : from === 'right' ? 680 * (1 - u) : 0) + Math.sin(t * 0.8 + x * 0.01) * 10;
	const dy = from === 'up' ? -240 * (1 - u) : from === 'none' ? 44 * (1 - E(t, a, a + 0.45)) : 0;
	const gx = h * 0.019, gy = h * 0.003;
	const breathe = (1 + 0.01 * Math.sin(t * 1.4 + x)) * (1 + Math.min(0.05, Math.max(0, t - a) * 0.006));
	const im = (gh: boolean) => (
		<Img src={staticFile(`mci/${n}.png`)} style={{position: 'absolute', left: gh ? -gx : 0, top: gh ? gy : 0, width: w, height: h, filter: gh ? 'grayscale(1) brightness(.3)' : undefined, opacity: gh ? 0.35 : 1}} />
	);
	return (
		<div style={{position: 'absolute', left: x - w / 2 + dx, top: y - h + dy, width: w, height: h, zIndex: 2, transformOrigin: '50% 100%', transform: `scale(${breathe})`, opacity: Math.min(1, u * 1.4)}}>
			{ghost && im(true)}
			{im(false)}
		</div>
	);
};

const S: React.FC<{x: number; y: number; t: number; a: number; size?: number; c?: string; w?: number; children: React.ReactNode}> = ({x, y, t, a, size = 54, c = INK, w = 940, children}) => {
	const u = E(t, a, a + 0.42);
	return (
		<div style={{position: 'absolute', left: x, top: y, width: w, fontFamily: SERIF, fontSize: size, color: c, lineHeight: 1.18, opacity: Math.min(1, u * 2), clipPath: `inset(-20% ${(1 - u) * 100}% -20% 0)`, transform: `translateX(${(1 - u) * -32}px)`, zIndex: 4}}>
			{children}
		</div>
	);
};
const B: React.FC<{children: React.ReactNode; c?: string}> = ({children, c = MCI_BLUE}) => <b style={{fontWeight: 700, fontStyle: 'italic', color: c}}>{children}</b>;
const Src: React.FC<{x: number; y: number; t: number; a: number; children: React.ReactNode}> = ({x, y, t, a, children}) => (
	<div style={{position: 'absolute', left: x, top: y, fontFamily: MONO, fontSize: 22, letterSpacing: 3, color: '#666', textTransform: 'uppercase', opacity: E(t, a, a + 0.4), zIndex: 4}}>{children}</div>
);

const Stat: React.FC<{x: number; y: number; label: string; val: string; t: number; a: number; w?: number; vc?: string; bar?: string}> = ({x, y, label, val, t, a, w = 920, vc = MCI_BLUE, bar = GREEN}) => {
	const u = E(t, a, a + 0.4);
	return (
		<div style={{position: 'absolute', left: x, top: y, width: w, opacity: u, transform: `translateX(${(1 - u) * -28}px)`, zIndex: 4}}>
			<div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', fontFamily: MONO, color: INK}}>
				<span style={{fontSize: 24, letterSpacing: 2.2, textTransform: 'uppercase', opacity: 0.85, maxWidth: w * 0.65}}>{label}</span>
				<span style={{fontSize: 58, fontWeight: 700, color: vc}}>{val}</span>
			</div>
			<div style={{height: 5, background: bar, width: `${E(t, a + 0.15, a + 0.7) * 100}%`, marginTop: 8}} />
		</div>
	);
};

const Stamp: React.FC<{x: number; y: number; t: number; a: number; text: string; c?: string; rot?: number; size?: number}> = ({x, y, t, a, text, c = ALARM, rot = -6, size = 32}) => {
	const u = E(Math.floor(t * 12) / 12, a, a + 0.25, Easing.out(Easing.back(2.2)));
	return (
		<div style={{position: 'absolute', left: x, top: y, transform: `rotate(${rot}deg) scale(${lerp(1.45, 1, u)})`, opacity: u, border: `6px solid ${c}`, color: c, fontFamily: MONO, fontWeight: 700, fontSize: size, padding: '6px 18px', letterSpacing: 3, zIndex: 6, background: 'rgba(233,233,231,.92)', whiteSpace: 'nowrap'}}>
			{text}
		</div>
	);
};

const Clip: React.FC<{x: number; y: number; w?: number; t: number; a: number; src: string; rot?: number; border?: string; children: React.ReactNode}> = ({x, y, w = 920, t, a, src, rot = -1, border = INK, children}) => {
	const u = E(Math.floor(t * 12) / 12, a, a + 0.3, Easing.out(Easing.back(1.7)));
	return (
		<div style={{position: 'absolute', left: x, top: y, width: w, transform: `scale(${u}) rotate(${rot}deg)`, transformOrigin: '0 0', opacity: Math.min(1, u), background: '#faf8f2', padding: '22px 28px', boxShadow: '10px 14px 0 rgba(0,0,0,.2)', borderTop: `7px solid ${border}`, zIndex: 4}}>
			<div style={{fontFamily: MONO, fontSize: 20, letterSpacing: 3, color: '#666', textTransform: 'uppercase', marginBottom: 8}}>{src}</div>
			<div style={{fontFamily: SERIF, fontSize: 35, lineHeight: 1.25, color: INK}}>{children}</div>
		</div>
	);
};

// Animated dotted storytelling arrow
const Arrow: React.FC<{d: string; t: number; a: number; dur?: number; c?: string; w?: number}> = ({d, t, a, dur = 0.7, c = ALARM, w = 8}) => {
	const u = E(t, a, a + dur, Easing.out(Easing.cubic));
	if (u <= 0) return null;
	return (
		<svg width={W} height={H} style={{position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 5}}>
			<path d={d} fill="none" stroke={c} strokeWidth={w} strokeDasharray="18 14" strokeLinecap="round" opacity={u} style={{clipPath: `inset(0 ${(1 - u) * 100}% 0 0)`}} />
		</svg>
	);
};

// Illustrative tactical diagram: Donnarumma build-up trap vs Hull pressing (labeled "minh hoạ")
const BuildUpTrap: React.FC<{t: number; a: number; y?: number}> = ({t, a, y = 760}) => {
	const u = E(t, a, a + 0.5);
	const p = E(t, a + 0.4, a + 2.2, Easing.inOut(Easing.cubic));
	const ansahX = lerp(310, 495, p);
	const ansahY = lerp(240, 355, p);
	return (
		<div style={{position: 'absolute', left: 70, top: y, width: 940, height: 500, opacity: u, zIndex: 3, perspective: 1800}}>
			<div style={{position: 'relative', width: 940, height: 500, transform: 'rotateX(22deg)', transformStyle: 'preserve-3d', background: 'rgba(255,255,255,.46)', border: `4px solid ${INK}`, boxShadow: '0 20px 34px rgba(0,0,0,.15)'}}>
				<svg width={940} height={500} style={{position: 'absolute', inset: 0}}>
					{/* Half-pitch penalty box lines */}
					<rect x={210} y={290} width={520} height={210} fill="none" stroke={INK} strokeWidth={4} />
					<rect x={340} y={405} width={260} height={95} fill="none" stroke={INK} strokeWidth={4} />
					<path d="M 385 290 A 95 95 0 0 1 555 290" fill="none" stroke={INK} strokeWidth={3} strokeDasharray="8 8" />
					{/* Goal mouth */}
					<rect x={395} y={492} width={150} height={14} fill={INK} />
					{/* Dangerous short pass arrow */}
					<path d="M 470 432 Q 520 390 505 358" fill="none" stroke={ALARM} strokeWidth={8} strokeDasharray="12 10" strokeLinecap="round" opacity={p} />
					{/* Ansah counter run to empty net */}
					<path d="M 505 358 Q 520 420 475 480" fill="none" stroke={GOLD} strokeWidth={7} strokeDasharray="10 8" strokeLinecap="round" opacity={Math.max(0, (p - 0.45) * 1.8)} />
					{/* Hull Ansah dot pressing */}
					<circle cx={ansahX} cy={ansahY} r={22} fill={GOLD} stroke={INK} strokeWidth={4} />
					<text x={ansahX} y={ansahY - 30} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={20} fill={INK}>ANSAH</text>
					{/* Donnarumma dot holding ball */}
					<circle cx={470} cy={432} r={25} fill={ALARM} stroke="#fff" strokeWidth={4} />
					<text x={470} y={474} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={19} fill={INK}>GIGIO</text>
					{/* Man City safe long-kick option */}
					<path d="M 455 418 Q 220 260 170 70" fill="none" stroke={GREEN} strokeWidth={6} strokeDasharray="14 14" opacity={0.85 * u} />
					<text x={180} y={56} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={21} fill={GREEN}>PHÁ DÀI AN TOÀN</text>
					{/* Teammates wide */}
					<circle cx={190} cy={355} r={18} fill={MCI_SKY} stroke={INK} strokeWidth={3} />
					<circle cx={750} cy={355} r={18} fill={MCI_SKY} stroke={INK} strokeWidth={3} />
					{/* Label */}
					<text x={910} y={38} textAnchor="end" fontFamily={MONO} fontWeight={700} fontSize={18} fill="#666">SƠ ĐỒ MINH HOẠ · PHÚT 86</text>
				</svg>
			</div>
		</div>
	);
};

const Scene: React.FC<{t: number; start: number; end: number; children: React.ReactNode}> = ({t, start, end, children}) => {
	if (t < start - 0.35 || t > end + 0.35) return null;
	const enter = E(t, start - 0.3, start + 0.08, Easing.out(Easing.cubic));
	const exit = E(t, end - 0.08, end + 0.3, Easing.in(Easing.cubic));
	const dx = (1 - enter) * 140 - exit * 140;
	const op = Math.min(1, enter * 1.4) * (1 - exit);
	return <AbsoluteFill style={{transform: `translateX(${dx}px)`, opacity: op}}>{children}</AbsoluteFill>;
};

export const MCIVideo: React.FC = () => {
	const f = useCurrentFrame();
	const t = f / 30;
	const D = MCI_DUR;
	const s = (i: number) => T[i][0];

	return (
		<AbsoluteFill style={{background: '#e9e9e7', overflow: 'hidden'}}>
			<svg width={0} height={0} style={{position: 'absolute'}}>
				<defs>
					<filter id="rough">
						<feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="3" result="n" />
						<feDisplacementMap in="SourceGraphic" in2="n" scale="16" />
					</filter>
				</defs>
			</svg>

			<Paper>
				{/* SCENE 1 (lines 0-4): Khung #2 — Bảng xếp hạng sai lầm PL & Twist tên cuối: Donnarumma */}
				<Scene t={t} start={0} end={s(5)}>
					<ClubBadge x={70} y={96} t={t} a={0.05} name="MAN CITY" c={MCI_BLUE} />
					<Stamp x={555} y={102} t={t} a={r(0, 0.3)} text="HẠNG 1 LỖI PL" c={ALARM} rot={-5} />
					<S x={70} y={230} t={t} a={0.1} size={52}>
						Ai mắc nhiều <B c={ALARM}>sai lầm dẫn đến bàn thua</B> nhất Ngoại hạng Anh 2026/27?
					</S>
					{/* Ranking card reveal */}
					<div style={{position: 'absolute', left: 70, top: 440, width: 940, display: 'flex', flexDirection: 'column', gap: 18, zIndex: 4}}>
						<div style={{background: '#faf8f2', borderLeft: `10px solid ${GOLD}`, padding: '18px 26px', boxShadow: '6px 8px 0 rgba(0,0,0,.15)', opacity: E(t, s(1), s(1) + 0.4)}}>
							<div style={{fontFamily: MONO, fontSize: 20, color: '#777', letterSpacing: 2}}>#1 ĐỒNG HẠNG · HULL CITY</div>
							<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 30, color: INK, marginTop: 4}}>K. TZOLAKIS — 3 LỖI (PL)</div>
						</div>
						<div style={{background: t >= s(3) ? DARK_RED : '#faf8f2', borderLeft: `10px solid ${ALARM}`, padding: '20px 26px', boxShadow: '8px 10px 0 rgba(0,0,0,.2)', opacity: E(t, s(2), s(2) + 0.4)}}>
							<div style={{fontFamily: MONO, fontSize: 20, color: t >= s(3) ? '#fde68a' : '#777', letterSpacing: 2}}>#1 ĐỒNG HẠNG · {t >= s(3) ? 'YASHIN TROPHY 2025' : 'CÁI TÊN BÍ ẨN'}</div>
							<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 34, color: t >= s(3) ? '#FFFFFF' : ALARM, marginTop: 4}}>
								{t >= s(3) ? 'G. DONNARUMMA — 3 PL / 5 TỔNG' : '??? — CHÍNH LÀ AI?'}
							</div>
						</div>
					</div>
					<BigNum t={t} a={s(3) - 0.1} txt="5" y={770} size={390} c={ALARM} />
					<Circle x={540} y={1360} r={295} c={DARK_RED} t={t} a={s(2) + 0.15} />
					<Fig n="mci_donnarumma" x={540} y={1840} h={940} t={t} a={s(2) + 0.1} from="up" />
					<Ground y={1840} t={t} a={s(2) + 0.1} />
					<Stamp x={90} y={1200} t={t} a={s(4) + 0.1} text="ĂN BA PSG" c={GOLD} rot={-8} size={28} />
				</Scene>

				{/* SCENE 2 (lines 5-8): Đối cực tối 19/12 (Hull 2–1) — Haaland 151 G+A vs Donnarumma 86' */}
				<Scene t={t} start={s(5)} end={s(9)}>
					<Src x={70} y={108} t={t} a={s(5) + 0.05}>ETIHAD · 19/12/2026 · MAN CITY 2–1 HULL CITY</Src>
					<S x={70} y={168} t={t} a={s(5) + 0.1} size={52}>
						Cùng một trận đấu, hai thái cực <B c={MCI_BLUE}>điên rồ</B> cách nhau chưa đầy 100 mét
					</S>
					{/* Left Giant Number (Haaland) & Right Stat (Gigio) */}
					<BigNum t={t} a={s(6)} txt="151" x={30} w={500} y={390} size={270} c={MCI_BLUE} />
					<div style={{position: 'absolute', left: 50, top: 675, width: 440, fontFamily: MONO, fontSize: 22, fontWeight: 700, color: MCI_BLUE, textAlign: 'center', opacity: E(t, s(6) + 0.2, s(6) + 0.6), zIndex: 4}}>
						127 BÀN + 24 KIẾN TẠO · 148 TRẬN
					</div>
					<BigNum t={t} a={s(7)} txt="86'" x={550} w={500} y={390} size={270} c={ALARM} />
					<div style={{position: 'absolute', left: 570, top: 675, width: 440, fontFamily: MONO, fontSize: 22, fontWeight: 700, color: ALARM, textAlign: 'center', opacity: E(t, s(7) + 0.2, s(7) + 0.6), zIndex: 4}}>
						CHUYỀN HỎNG → ANSAH 2–1
					</div>
					{/* Split Figures */}
					<Circle x={280} y={1420} r={225} c={MCI_SKY} t={t} a={s(6)} />
					<Fig n="mci_haaland" x={275} y={1840} h={880} t={t} a={s(6)} from="left" />
					<Circle x={800} y={1420} r={225} c={DARK_RED} t={t} a={s(7)} />
					<Fig n="mci_donnarumma" x={805} y={1840} h={880} t={t} a={s(7)} from="right" />
					{/* Center VS badge */}
					<div style={{position: 'absolute', left: 540 - 72, top: 1235, width: 144, textAlign: 'center', background: '#FFFFFF', color: INK, border: `6px solid ${INK}`, fontFamily: MONO, fontWeight: 700, fontSize: 52, padding: '10px 0', transform: `rotate(-8deg) scale(${E(t, s(7) + 0.1, s(7) + 0.45, Easing.out(Easing.back(2.2)))})`, boxShadow: '8px 12px 0 rgba(0,0,0,.28)', zIndex: 6}}>
						VS
					</div>
					<Ground y={1840} t={t} a={s(6)} />
					<Clip x={70} y={725} w={940} t={t} a={s(8)} src="CÂU HỎI LỚN · 90+" border={MCI_BLUE}>
						Cả mạng gọi anh là “thảm họa” — nhưng liệu chúng ta có đang <B c={ALARM}>hiểu sai hoàn toàn</B> về Donnarumma?
					</Clip>
				</Scene>

				{/* SCENE 3 (lines 9-12): Điểm mạnh ẩn & Quá khứ bị quên lãng */}
				<Scene t={t} start={s(9)} end={s(13)}>
					<Src x={70} y={108} t={t} a={s(9) + 0.05}>WIKIPEDIA · STATZ AI · FOOTYSTATS</Src>
					<S x={70} y={168} t={t} a={s(9) + 0.1} size={52}>
						Trước khi bị gắn mác “tội đồ”, Gigio là <B c={MCI_BLUE}>tượng đài bắt bóng</B> trị giá £26M
					</S>
					<Clip x={70} y={370} w={940} t={t} a={s(9) + 0.2} src="02/09/2025 · CHUYỂN NHƯỢNG TỪ PSG" rot={-1.5} border={MCI_SKY}>
						Gia nhập Man City chỉ <B>£26 triệu</B> · ra mắt giữ sạch lưới trận derby thắng MU <B c={GREEN}>3–0</B> dưới thời Pep Guardiola.
					</Clip>
					<Stat x={70} y={640} label="CHIỀU CAO & DANH HIỆU THỦ MÔN" val="1m96 · 2x YASHIN" t={t} a={s(11) + 0.1} vc={MCI_BLUE} bar={MCI_SKY} />
					<Stat x={70} y={800} label="TỶ LỆ CẢN PHÁ PL (TRƯỚC VÒNG 16)" val="64,3% (#15)" t={t} a={s(12) + 0.1} vc={ALARM} bar={ALARM} />
					<Arrow d="M 520 890 Q 600 980 615 1070" t={t} a={s(12) + 0.3} c={ALARM} />
					<Circle x={540} y={1390} r={275} c={MCI_BLUE} t={t} a={s(10) + 0.1} />
					<Fig n="mci_donnarumma" x={540} y={1840} h={880} t={t} a={s(10) + 0.1} from="left" />
					<Ground y={1840} t={t} a={s(10) + 0.1} />
				</Scene>

				{/* SCENE 4 (lines 13-18): Mổ xẻ 5 lỗi + Cú lật công bằng KMI 4–1 (Arsenal 2–2) */}
				<Scene t={t} start={s(13)} end={s(19)}>
					<Src x={70} y={108} t={t} a={s(13) + 0.05}>BBC · OPTA · THE GUARDIAN · THE TIMES</Src>
					<S x={70} y={168} t={t} a={s(13) + 0.1} size={52}>
						Đặt kính lúp vào <B c={ALARM}>5 sai lầm</B> mùa này — và 1 vụ việc bị hiểu lầm!
					</S>
					<div style={{position: 'absolute', left: 70, top: 365, width: 940, display: 'flex', flexDirection: 'column', gap: 18, zIndex: 4}}>
						{[
							{tag: 'RB LEIPZIG 3–2 · C1', desc: 'Lỗ góc gần trước Ridle Baku · Haaland gỡ phút 78', c: DARK_RED, at: s(14)},
							{tag: 'PSG 2–4 · C1 (15/10)', desc: 'Đêm đáng quên trước đội bóng cũ', c: DARK_RED, at: s(14) + 1.8},
							{tag: 'ASTON VILLA 1–2 · PL (24/10)', desc: 'Sai lầm góp phần vào thất bại PL đầu tiên', c: ALARM, at: s(15)},
							{tag: 'HULL CITY 2–1 · PL (19/12)', desc: 'Phút 86 chần chừ · chuyền thẳng vào chân Ansah', c: ALARM, at: s(16)},
						].map((row, idx) => {
							const u = E(t, row.at, row.at + 0.4);
							return (
								<div key={idx} style={{background: '#faf8f2', borderLeft: `10px solid ${row.c}`, padding: '18px 26px', boxShadow: '6px 8px 0 rgba(0,0,0,.16)', opacity: u, transform: `translateX(${(1 - u) * 48}px)`}}>
									<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 24, color: row.c, letterSpacing: 2}}>{row.tag}</div>
									<div style={{fontFamily: SERIF, fontSize: 31, color: INK, marginTop: 4}}>{row.desc}</div>
								</div>
							);
						})}
					</div>
					<Stamp x={70} y={1085} t={t} a={s(17)} text="CÚ LẬT CÔNG BẰNG · KMI 4–1" c={GREEN} rot={-3} size={30} />
					<Clip x={70} y={1185} w={940} t={t} a={s(18)} src="HỘI ĐỒNG KMI NGOẠI HẠNG ANH · 09/12/2026" border={GREEN} rot={1}>
						Trận hòa <B>Arsenal 2–2</B> (83&apos; Timber): KMI bỏ phiếu <B c={GREEN}>4–1</B> kết luận Gabriel đã <B c={GREEN}>phạm lỗi với Donnarumma</B> trước khi bóng tới (3–2 cho rằng VAR nên can thiệp).
					</Clip>
				</Scene>

				{/* SCENE 5 (lines 19-25): Cú lật hệ thống — Maresca ép chơi chân + Sơ đồ bẫy build-up + Bán Trafford £45M */}
				<Scene t={t} start={s(19)} end={s(26)}>
					<Src x={70} y={108} t={t} a={s(19) + 0.05}>PHÂN TÍCH HỆ THỐNG · MARESCA BALL</Src>
					<S x={70} y={168} t={t} a={s(19) + 0.1} size={50}>
						Nghịch lý trong phát biểu bảo vệ của <B c={MCI_BLUE}>Enzo Maresca</B>
					</S>
					<Clip x={70} y={355} w={610} t={t} a={s(20)} src="MARESCA · SAU TRẬN HULL 19/12" border={MCI_BLUE} rot={-1.5}>
						“Rồi sao nữa? Hôm nay anh ấy cứu thua tốt và <B c={ALARM}>triển khai bóng từ tuyến dưới rất hay</B>.”
					</Clip>
					<Circle x={830} y={535} r={175} c={MCI_SKY} t={t} a={s(19) + 0.1} />
					<Fig n="mci_maresca" x={835} y={760} h={490} t={t} a={s(19) + 0.1} from="right" />
					<Stamp x={70} y={665} t={t} a={s(21)} text="ÉP CHƠI CHÂN = BẪY!" c={ALARM} rot={-4} size={28} />
					<BuildUpTrap t={t} a={s(22)} y={780} />
					<Stat x={70} y={1340} label="CẦM BÓNG TRƯỚC HULL (DẪN 2–0)" val="80% – 20%" t={t} a={s(23)} vc={MCI_BLUE} bar={MCI_SKY} />
					<Stat x={70} y={1500} label="BÁN JAMES TRAFFORD → LEEDS (HÈ 2026)" val="£45M" t={t} a={s(25)} vc={GOLD} bar={GOLD} />
					<div style={{position: 'absolute', left: 70, top: 1640, width: 940, fontFamily: SERIF, fontSize: 33, color: '#333', opacity: E(t, s(25) + 0.3, s(25) + 0.7), zIndex: 4}}>
						Rồi đưa lão tướng 34 tuổi <B c={INK}>Gerónimo Rulli</B> về làm kép phụ từ Marseille.
					</div>
				</Scene>

				{/* SCENE 6 (lines 26-31): Biểu đồ sạch lưới GW1–6 vs GW7–16 + Haaland & Shearer */}
				<Scene t={t} start={s(26)} end={s(32)}>
					<Src x={70} y={108} t={t} a={s(26) + 0.05}>FPL DATA · PREMIER LEAGUE OFFICIAL (19/12/2026)</Src>
					<S x={70} y={168} t={t} a={s(26) + 0.1} size={50}>
						Tự tin lao dốc — chỉ <B c={MCI_BLUE}>Haaland</B> đang che mờ lỗ hổng!
					</S>
					{/* Clean sheets & goals conceded bar chart */}
					<div style={{position: 'absolute', left: 70, top: 345, width: 940, background: '#faf8f2', padding: '26px 32px', borderTop: `7px solid ${INK}`, boxShadow: '8px 12px 0 rgba(0,0,0,.16)', zIndex: 4, opacity: E(t, s(27), s(27) + 0.4)}}>
						<div style={{fontFamily: MONO, fontSize: 21, letterSpacing: 2.5, color: '#666', marginBottom: 16}}>DONNARUMMA · NGOẠI HẠNG ANH 2026/27</div>
						<div style={{display: 'flex', flexDirection: 'column', gap: 18}}>
							<div>
								<div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontSize: 24, fontWeight: 700, color: GREEN}}>
									<span>VÒNG 1–6 (6 TRẬN)</span>
									<span>3 SẠCH LƯỚI · 5 BÀN THUA</span>
								</div>
								<div style={{height: 22, background: '#e5e5e0', marginTop: 6}}>
									<div style={{height: '100%', background: GREEN, width: `${31.25 * E(t, s(27) + 0.2, s(27) + 0.9)}%`}} />
								</div>
							</div>
							<div>
								<div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontSize: 24, fontWeight: 700, color: ALARM}}>
									<span>VÒNG 7–16 (10 TRẬN)</span>
									<span>1 SẠCH LƯỚI · 16 BÀN THUA</span>
								</div>
								<div style={{height: 22, background: '#e5e5e0', marginTop: 6}}>
									<div style={{height: '100%', background: ALARM, width: `${100 * E(t, s(28) + 0.1, s(28) + 0.9)}%`}} />
								</div>
							</div>
						</div>
					</div>
					<BigNum t={t} a={s(30)} txt="26/26" y={705} size={250} c={MCI_BLUE} />
					<Stat x={70} y={995} label="HAALAND 26/27 · 5 ĐÁNH ĐẦU · KÉM ARSENAL 3Đ" val="15 BÀN / 16 TRẬN" t={t} a={s(30) + 0.15} vc={MCI_BLUE} bar={MCI_SKY} />
					{/* Haaland & Shearer legends standing side-by-side */}
					<Circle x={285} y={1475} r={220} c={MCI_SKY} t={t} a={s(29)} />
					<Fig n="mci_haaland" x={285} y={1845} h={740} t={t} a={s(29)} from="left" />
					<Circle x={795} y={1475} r={220} c={INK} t={t} a={s(31)} />
					<Fig n="mci_shearer" x={795} y={1845} h={755} t={t} a={s(31)} from="right" />
					<Ground y={1845} t={t} a={s(29)} />
					<Stamp x={335} y={1710} t={t} a={s(31) + 0.25} text="SAN BẰNG 148 TRẬN" c={GOLD} rot={-3} size={26} />
				</Scene>

				{/* SCENE 7 (lines 32-37): Nhận định 90+ & Câu hỏi bình luận */}
				<Scene t={t} start={s(32)} end={D - 3.0}>
					<ClubBadge x={70} y={102} t={t} a={s(32) + 0.05} name="90+ · NHẬN ĐỊNH" c={INK} crest={false} />
					<S x={70} y={230} t={t} a={s(32) + 0.12} size={50}>
						Gọi Donnarumma là “thảm họa” là quá vội vàng — lỗi nằm ở <B c={ALARM}>xung đột vai trò</B> khi bị ép chơi chân mạo hiểm.
					</S>
					<Clip x={70} y={530} w={940} t={t} a={s(35) + 0.1} src="BOXING DAY · 26/12 · SÂN KHÁCH NEWCASTLE" border={MCI_BLUE} rot={-1}>
						Dẫn trước 2–0, hãy cho phép Gigio <B c={GREEN}>phá bóng dài an toàn</B> thay vì đùa với lửa trước khung thành.
					</Clip>
					<S x={70} y={795} t={t} a={s(37)} size={54}>
						Theo anh em: tin <B c={MCI_BLUE}>Donnarumma</B> hay trao cơ hội cho <B c={GOLD}>Gerónimo Rulli</B>?
					</S>
					<Circle x={540} y={1420} r={270} c={MCI_BLUE} t={t} a={s(33) + 0.15} />
					<Fig n="mci_donnarumma" x={540} y={1845} h={860} t={t} a={s(33) + 0.15} from="up" />
					<Ground y={1845} t={t} a={s(33) + 0.15} />
				</Scene>
			</Paper>

			{/* Channel logo top-right 92px */}
			<Img src={staticFile('mu/logo.png')} style={{position: 'absolute', right: 36, top: 30, width: 92, height: 92, borderRadius: '50%', opacity: 0.92 * (1 - E(t, D - 3.1, D - 2.8)), zIndex: 10}} />

			{/* Source disclaimer */}
			<div style={{position: 'absolute', right: 36, bottom: 50, fontFamily: MONO, fontSize: 16, color: '#666', opacity: E(t, D - 10, D - 9.5) * (1 - E(t, D - 3.1, D - 2.8)), zIndex: 10}}>
				hình minh hoạ · nguồn: Premier League, The Guardian, Opta, BBC, TheFalse9, FPL
			</div>

			{/* Outro 3.3s */}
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
							transform: `scale(${lerp(0.6, 1, E(t, D - 2.9, D - 2.2, Easing.out(Easing.back(1.6))))}) rotate(${lerp(-8, 0, E(t, D - 2.9, D - 2.2))}deg)`,
							filter: 'drop-shadow(10px 14px 0 rgba(0,0,0,.25))',
						}}
					/>
					<div style={{position: 'absolute', top: 1220, width: 1080, textAlign: 'center', fontFamily: SERIF, fontSize: 44, color: INK, opacity: E(t, D - 2.1, D - 1.7)}}>
						Đăng ký để không bỏ lỡ <b style={{fontStyle: 'italic', color: MCI_BLUE}}>bên kia bảng tỷ số</b>
					</div>
				</Paper>
			</AbsoluteFill>

			{/* Film grain */}
			<AbsoluteFill style={{opacity: 0.06, mixBlendMode: 'multiply', pointerEvents: 'none', zIndex: 14}}>
				<Img src={staticFile(`tex/noise${Math.floor(f / 3) % 4}.png`)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
			</AbsoluteFill>

			<AbsoluteFill style={{background: '#000', opacity: E(t, D - 0.5, D - 0.05), zIndex: 15, pointerEvents: 'none'}} />

			{/* VieNeu-TTS Hai Dang Voice at 1.35x so total duration is ~175.3s (inside 160-180s) */}
			<Audio src={staticFile('mci/voice.wav')} playbackRate={PLAYBACK} />
		</AbsoluteFill>
	);
};
