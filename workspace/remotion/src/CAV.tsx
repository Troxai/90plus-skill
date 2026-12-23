import React from 'react';
import {AbsoluteFill, Audio, Img, interpolate, staticFile, useCurrentFrame, Easing} from 'remotion';
import SIZES from './cav_sizes.json';
import '@fontsource/playfair-display/vietnamese-400.css';
import '@fontsource/playfair-display/latin-400.css';
import '@fontsource/playfair-display/vietnamese-700-italic.css';
import '@fontsource/playfair-display/latin-700-italic.css';
import '@fontsource/jetbrains-mono/vietnamese-400.css';
import '@fontsource/jetbrains-mono/latin-400.css';
import '@fontsource/jetbrains-mono/vietnamese-700.css';
import '@fontsource/jetbrains-mono/latin-700.css';

// 90+ · Tập 9: Thắng 2–0 với 10 người: Đêm mưa vạch trần Chelsea của Xabi Alonso!
// Khung #8 "Cảnh mở đầu như phim" (Sam Ellis) — mở & khép vòng ở phút 64' mưa Stamford Bridge
// Thumbnail: paper (#ECE8DF) + accent #670E36 (Aston Villa claret)
// QUY TẮC TỐC ĐỘ: KHÓA CỨNG PLAYBACK = 1.0 (SPD = 1.15x từ tts_build.py)
const PLAYBACK = 1.0;
const SPD = 1.15 * PLAYBACK;
const T0: [number, number][] = [
	[0.0, 7.242], [7.562, 13.873], [14.193, 18.947], [19.267, 23.339],
	[23.659, 28.619], [28.939, 34.93], [35.25, 40.062], [40.382, 44.955],
	[45.275, 53.218], [53.538, 60.205], [60.525, 67.056], [67.376, 73.968],
	[74.288, 81.62], [81.939, 87.439], [87.759, 94.163], [94.483, 100.774],
	[101.094, 107.434], [107.754, 112.246], [112.566, 118.44], [118.76, 125.346],
	[125.666, 132.18], [132.5, 136.423], [136.743, 140.73], [141.05, 149.047],
	[149.367, 154.899], [155.219, 162.968], [163.288, 169.773], [170.093, 178.826],
	[179.146, 187.041], [187.361, 193.971], [194.292, 201.612],
];
const T = T0.map(([a, b]) => [a / SPD, b / SPD]);
export const CAV_DUR = Math.round((201.612 / SPD + 2.8) * 30) / 30; // ~178.13s (160-180s Shorts, PLAYBACK=1.0!)

const W = 1080, H = 1920;
const SERIF = 'Playfair Display', MONO = 'JetBrains Mono';
const INK = '#141414';
const CHE_BLUE = '#034694';
const CHE_DARK = '#0B2447';
const VILLA_CLARET = '#670E36';
const VILLA_SKY = '#5BA0D0';
const GOLD = '#C99A2E';
const ALARM = '#C62828';
const GREEN = '#2E7D32';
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

const RainLines: React.FC<{t: number; opacity?: number}> = ({t, opacity = 0.22}) => (
	<svg width={W} height={H} style={{position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 1, opacity}}>
		{Array.from({length: 28}).map((_, idx) => {
			const x0 = ((idx * 137) % 1240) - 80;
			const speed = 640 + (idx % 5) * 140;
			const y0 = ((t * speed + idx * 193) % (H + 220)) - 180;
			const len = 85 + (idx % 4) * 38;
			return <line key={idx} x1={x0} y1={y0} x2={x0 - 22} y2={y0 + len} stroke={CHE_DARK} strokeWidth={2 + (idx % 2)} strokeLinecap="round" opacity={0.35 + (idx % 3) * 0.15} />;
		})}
	</svg>
);

const ChelseaCrest: React.FC<{size?: number}> = ({size = 40}) => (
	<svg width={size} height={size} viewBox="0 0 100 100" style={{display: 'inline-block', verticalAlign: 'middle', flexShrink: 0}}>
		<circle cx="50" cy="50" r="45" fill={CHE_BLUE} stroke="#FFFFFF" strokeWidth="5" />
		<circle cx="50" cy="50" r="33" fill="none" stroke={GOLD} strokeWidth="2.5" />
		<text x="50" y="59" textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize="24" fill="#FFFFFF" letterSpacing="-1">CFC</text>
	</svg>
);

const VillaCrest: React.FC<{size?: number}> = ({size = 40}) => (
	<svg width={size} height={size} viewBox="0 0 100 100" style={{display: 'inline-block', verticalAlign: 'middle', flexShrink: 0}}>
		<path d="M 18 14 L 82 14 L 82 58 C 82 77 65 89 50 94 C 35 89 18 77 18 58 Z" fill={VILLA_CLARET} stroke={VILLA_SKY} strokeWidth="6" />
		<text x="50" y="59" textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize="26" fill={VILLA_SKY} letterSpacing="-1">AVFC</text>
	</svg>
);

const ClubBadge: React.FC<{x: number; y: number; t: number; a: number; name: string; c: string; rot?: number; size?: number; crest?: 'chelsea' | 'villa' | 'none'}> = ({x, y, t, a, name, c, rot = -2.5, size = 26, crest = 'none'}) => {
	const u = E(Math.floor(t * 12) / 12, a, a + 0.3, Easing.out(Easing.back(2.2)));
	return (
		<div style={{position: 'absolute', left: x, top: y, transform: `rotate(${rot}deg) scale(${u})`, transformOrigin: '0 50%', opacity: Math.min(1, u), zIndex: 5, background: c, padding: `${size * 0.24}px ${size * 0.5}px`, boxShadow: '7px 9px 0 rgba(0,0,0,.26)', overflow: 'hidden', display: 'flex', alignItems: 'center', gap: 10}}>
			<div style={{position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(0,0,0,.22) 1.2px, transparent 1.5px)', backgroundSize: '6px 6px'}} />
			{crest === 'chelsea' && <span style={{position: 'relative'}}><ChelseaCrest size={size * 1.15} /></span>}
			{crest === 'villa' && <span style={{position: 'relative'}}><VillaCrest size={size * 1.15} /></span>}
			<span style={{position: 'relative', fontFamily: MONO, fontWeight: 700, fontSize: size, letterSpacing: size * 0.08, color: '#f5f1e8', whiteSpace: 'nowrap'}}>{name}</span>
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

const BigNum: React.FC<{t: number; a: number; txt: string; y?: number; x?: number; w?: number; size?: number; c?: string}> = ({t, a, txt, y = 410, x = 0, w = W, size = 340, c = VILLA_CLARET}) => {
	const u = E(t, a, a + 0.45, Easing.out(Easing.back(1.2)));
	const drift = Math.sin(t * 0.9) * 9;
	const scale = lerp(1.12, 1.0, u) * (1 + Math.min(0.05, Math.max(0, t - a) * 0.005));
	return (
		<div style={{position: 'absolute', left: x, top: y, width: w, textAlign: 'center', zIndex: 1, opacity: u * 0.93, transform: `translateY(${drift}px) scale(${scale})`, fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: size, lineHeight: 0.92, color: c, WebkitTextStroke: `4px ${INK}`, textShadow: '12px 16px 0 rgba(0,0,0,.14)'}}>
			{txt}
		</div>
	);
};

const Fig: React.FC<{src: string; sizeKey: string; x: number; y: number; h: number; t: number; a: number; from?: 'left' | 'right' | 'up' | 'none'; ghost?: boolean}> = ({src, sizeKey, x, y, h, t, a, from = 'none', ghost = true}) => {
	const [w0, h0] = SIZE[sizeKey] ?? [500, 1200];
	const w = (w0 / h0) * h;
	const u = E(t, a, a + 0.55, Easing.out(Easing.back(1.3)));
	const dx = (from === 'left' ? -680 * (1 - u) : from === 'right' ? 680 * (1 - u) : 0) + Math.sin(t * 0.8 + x * 0.01) * 7;
	const dy = from === 'up' ? -220 * (1 - u) : from === 'none' ? 40 * (1 - E(t, a, a + 0.45)) : 0;
	const gx = h * 0.019, gy = h * 0.003;
	const breathe = (1 + 0.01 * Math.sin(t * 1.4 + x)) * (1 + Math.min(0.035, Math.max(0, t - a) * 0.005));
	const im = (gh: boolean) => (
		<Img src={staticFile(src)} style={{position: 'absolute', left: gh ? -gx : 0, top: gh ? gy : 0, width: w, height: h, filter: gh ? 'grayscale(1) brightness(.3)' : undefined, opacity: gh ? 0.35 : 1}} />
	);
	return (
		<div style={{position: 'absolute', left: x - w / 2 + dx, top: y - h + dy, width: w, height: h, zIndex: 2, transformOrigin: '50% 100%', transform: `scale(${breathe})`, opacity: Math.min(1, u * 1.4)}}>
			{ghost && im(true)}
			{im(false)}
		</div>
	);
};

const S: React.FC<{x: number; y: number; t: number; a: number; size?: number; c?: string; w?: number; children: React.ReactNode}> = ({x, y, t, a, size = 48, c = INK, w = 940, children}) => {
	const u = E(t, a, a + 0.42);
	return (
		<div style={{position: 'absolute', left: x, top: y, width: w, fontFamily: SERIF, fontSize: size, color: c, lineHeight: 1.18, opacity: Math.min(1, u * 2), clipPath: `inset(-20% ${(1 - u) * 100}% -20% 0)`, transform: `translateX(${(1 - u) * -32}px)`, zIndex: 4}}>
			{children}
		</div>
	);
};
const B: React.FC<{children: React.ReactNode; c?: string}> = ({children, c = VILLA_CLARET}) => <b style={{fontWeight: 700, fontStyle: 'italic', color: c}}>{children}</b>;
const Src: React.FC<{x: number; y: number; t: number; a: number; children: React.ReactNode}> = ({x, y, t, a, children}) => (
	<div style={{position: 'absolute', left: x, top: y, fontFamily: MONO, fontSize: 19, letterSpacing: 2.2, color: '#555', textTransform: 'uppercase', opacity: E(t, a, a + 0.4), zIndex: 4}}>{children}</div>
);

const Stat: React.FC<{x: number; y: number; label: string; val: string; t: number; a: number; w?: number; vc?: string; bar?: string}> = ({x, y, label, val, t, a, w = 940, vc = VILLA_CLARET, bar = GREEN}) => {
	const u = E(t, a, a + 0.4);
	return (
		<div style={{position: 'absolute', left: x, top: y, width: w, opacity: u, transform: `translateX(${(1 - u) * -28}px)`, zIndex: 4}}>
			<div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', fontFamily: MONO, color: INK}}>
				<span style={{fontSize: 20, letterSpacing: 1.5, textTransform: 'uppercase', opacity: 0.85, maxWidth: w * 0.62}}>{label}</span>
				<span style={{fontSize: 44, fontWeight: 700, color: vc, whiteSpace: 'nowrap'}}>{val}</span>
			</div>
			<div style={{height: 6, background: bar, width: `${E(t, a + 0.15, a + 0.7) * 100}%`, marginTop: 8}} />
		</div>
	);
};

const Stamp: React.FC<{x: number; y: number; t: number; a: number; text: string; c?: string; rot?: number; size?: number}> = ({x, y, t, a, text, c = ALARM, rot = -6, size = 26}) => {
	const u = E(Math.floor(t * 12) / 12, a, a + 0.25, Easing.out(Easing.back(2.2)));
	return (
		<div style={{position: 'absolute', left: x, top: y, transform: `rotate(${rot}deg) scale(${lerp(1.45, 1, u)})`, opacity: u, border: `6px solid ${c}`, color: c, fontFamily: MONO, fontWeight: 700, fontSize: size, padding: '6px 18px', letterSpacing: 2.2, zIndex: 6, background: 'rgba(233,233,231,.94)', whiteSpace: 'nowrap'}}>
			{text}
		</div>
	);
};

const Clip: React.FC<{x: number; y: number; w?: number; t: number; a: number; src: string; rot?: number; border?: string; children: React.ReactNode}> = ({x, y, w = 940, t, a, src, rot = -1, border = INK, children}) => {
	const u = E(Math.floor(t * 12) / 12, a, a + 0.3, Easing.out(Easing.back(1.7)));
	return (
		<div style={{position: 'absolute', left: x, top: y, width: w, transform: `scale(${u}) rotate(${rot}deg)`, transformOrigin: '0 0', opacity: Math.min(1, u), background: '#faf8f2', padding: '16px 22px', boxShadow: '10px 14px 0 rgba(0,0,0,.2)', borderTop: `7px solid ${border}`, zIndex: 4}}>
			<div style={{fontFamily: MONO, fontSize: 17, letterSpacing: 2, color: '#666', textTransform: 'uppercase', marginBottom: 6}}>{src}</div>
			<div style={{fontFamily: SERIF, fontSize: 30, lineHeight: 1.28, color: INK}}>{children}</div>
		</div>
	);
};

const Arrow: React.FC<{d: string; t: number; a: number; dur?: number; c?: string; w?: number}> = ({d, t, a, dur = 0.7, c = VILLA_CLARET, w = 8}) => {
	const u = E(t, a, a + dur, Easing.out(Easing.cubic));
	if (u <= 0) return null;
	return (
		<svg width={W} height={H} style={{position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 5}}>
			<path d={d} fill="none" stroke={c} strokeWidth={w} strokeDasharray="18 14" strokeLinecap="round" opacity={u} style={{clipPath: `inset(0 ${(1 - u) * 100}% 0 0)`}} />
		</svg>
	);
};

// Sơ đồ minh hoạ 3D bàn thắng Aston Villa (phút 9' & 37')
const VillaGoalPitch: React.FC<{t: number; a: number; b2: number; y?: number}> = ({t, a, b2, y = 310}) => {
	const u = E(t, a, a + 0.45);
	const g1 = E(t, a + 0.3, a + 2.2, Easing.inOut(Easing.cubic));
	const g2 = E(t, b2, b2 + 2.0, Easing.inOut(Easing.cubic));
	const showSecond = t >= b2 - 0.15;
	return (
		<div style={{position: 'absolute', left: 70, top: y, width: 940, height: 500, opacity: u, zIndex: 3, perspective: 1800}}>
			<div style={{position: 'relative', width: 940, height: 500, transform: 'rotateX(24deg)', transformStyle: 'preserve-3d', background: 'rgba(255,255,255,.58)', border: `4px solid ${INK}`, boxShadow: '0 22px 36px rgba(0,0,0,.18)'}}>
				<svg width={940} height={500} style={{position: 'absolute', inset: 0}}>
					{/* Pitch lines */}
					<rect x={250} y={0} width={440} height={150} fill="rgba(3,70,148,.07)" stroke={INK} strokeWidth={3} />
					<rect x={355} y={0} width={230} height={58} fill="none" stroke={INK} strokeWidth={3} />
					<path d="M 390 150 A 80 65 0 0 0 550 150" fill="none" stroke={INK} strokeWidth={3} />
					<line x1={0} y1={350} x2={940} y2={350} stroke={INK} strokeWidth={3} strokeDasharray="10 8" />
					{/* Goal 1 (9'): Jackson -> McGinn -> Manzambi cross -> Alysson header */}
					<g opacity={showSecond ? 0.25 : 1}>
						<path d="M 470 300 L 580 265 L 795 160" fill="none" stroke={VILLA_SKY} strokeWidth={7} opacity={g1} />
						<path d="M 795 160 Q 590 35 345 78" fill="none" stroke={VILLA_CLARET} strokeWidth={8} strokeDasharray="14 10" strokeLinecap="round" opacity={g1} />
						<circle cx={470} cy={300} r={20} fill={VILLA_CLARET} stroke="#fff" strokeWidth={3} />
						<text x={470} y={338} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={15} fill={VILLA_CLARET}>JACKSON</text>
						<circle cx={795} cy={160} r={21} fill={VILLA_CLARET} stroke="#fff" strokeWidth={3} />
						<text x={795} y={200} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={15} fill={VILLA_CLARET}>MANZAMBI</text>
						<circle cx={345} cy={78} r={23} fill={GOLD} stroke={INK} strokeWidth={3.5} />
						<text x={245} y={84} textAnchor="end" fontFamily={MONO} fontWeight={700} fontSize={16} fill={VILLA_CLARET}>ALYSSON 9'</text>
						<circle cx={395} cy={104} r={16} fill={CHE_BLUE} stroke="#fff" strokeWidth={2.5} opacity={0.85} />
					</g>
					{/* Goal 2 (37'): Jackson switch -> Manzambi beats Estevao -> cutback -> Alysson */}
					<g opacity={showSecond ? 1 : 0}>
						<path d="M 280 390 Q 560 320 790 190" fill="none" stroke={VILLA_SKY} strokeWidth={7} strokeDasharray="12 8" opacity={g2} />
						<path d="M 790 190 L 660 88 L 485 118" fill="none" stroke={VILLA_CLARET} strokeWidth={8} strokeLinecap="round" opacity={g2} />
						<circle cx={280} cy={390} r={20} fill={VILLA_CLARET} stroke="#fff" strokeWidth={3} />
						<text x={280} y={428} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={15} fill={VILLA_CLARET}>JACKSON</text>
						<circle cx={730} cy={175} r={16} fill={CHE_BLUE} stroke="#fff" strokeWidth={2.5} />
						<text x={720} y={214} textAnchor="middle" fontFamily={MONO} fontSize={13} fill={CHE_BLUE}>ESTÊVÃO</text>
						<circle cx={790} cy={190} r={21} fill={VILLA_CLARET} stroke="#fff" strokeWidth={3} />
						<text x={835} y={160} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={14} fill={VILLA_CLARET}>MANZAMBI</text>
						<circle cx={485} cy={118} r={24} fill={GOLD} stroke={INK} strokeWidth={3.5} />
						<text x={375} y={124} textAnchor="end" fontFamily={MONO} fontWeight={700} fontSize={16} fill={VILLA_CLARET}>ALYSSON 37'</text>
					</g>
					<text x={24} y={474} fontFamily={MONO} fontWeight={700} fontSize={17} fill="#555">
						{showSecond ? 'SƠ ĐỒ MINH HOẠ · PHẢN CÔNG BÀN 0–2 (PHÚT 37)' : 'SƠ ĐỒ MINH HOẠ · TẠT CỘT XA BÀN 0–1 (PHÚT 9)'}
					</text>
				</svg>
			</div>
		</div>
	);
};

// Thẻ đỏ xoay lật sang thẻ vàng (VAR minute 64')
const VarFlipCard: React.FC<{x: number; y: number; t: number; a: number; flipAt: number}> = ({x, y, t, a, flipAt}) => {
	const u = E(t, a, a + 0.35, Easing.out(Easing.back(1.8)));
	const flip = E(t, flipAt, flipAt + 0.55, Easing.inOut(Easing.cubic));
	const deg = flip * 180;
	const isYellow = deg >= 90;
	return (
		<div style={{position: 'absolute', left: x, top: y, width: 170, height: 235, perspective: 900, transform: `scale(${u}) rotate(-6deg)`, zIndex: 6}}>
			<div style={{width: '100%', height: '100%', borderRadius: 16, background: isYellow ? '#FACC15' : ALARM, border: `6px solid ${INK}`, boxShadow: '12px 16px 0 rgba(0,0,0,.28)', transform: `rotateY(${isYellow ? deg - 180 : deg}deg)`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10}}>
				<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 28, color: isYellow ? INK : '#fff', letterSpacing: 2}}>{isYellow ? 'VAR' : "64'"}</div>
				<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 19, color: isYellow ? INK : '#fff', textAlign: 'center', padding: '0 8px'}}>{isYellow ? 'HẠ THẺ VÀNG' : 'THẺ ĐỎ'}</div>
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

export const CAVVideo: React.FC = () => {
	const f = useCurrentFrame();
	const t = f / 30;
	const D = CAV_DUR;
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
				{/* SCENE 1 (lines 0-5): Khung #8 Cảnh mở đầu như phim — Phút 64' mưa Stamford Bridge */}
				<Scene t={t} start={0} end={s(6)}>
					<RainLines t={t} opacity={0.28} />
					<ClubBadge x={70} y={92} t={t} a={0.05} name="STAMFORD BRIDGE · 21/12/2026" c={CHE_DARK} crest="chelsea" size={19} />
					<Stamp x={565} y={99} t={t} a={r(0, 0.2)} text="KHUNG #8 · CẢNH PHIM" c={VILLA_CLARET} rot={3} size={18} />
					<S x={70} y={208} t={t} a={0.08} size={46}>
						20:00 giữa <B c={CHE_BLUE}>mưa London</B> — phút <B c={ALARM}>64'</B> bỗng nổ tung!
					</S>
					<BigNum t={t} a={s(0) + 0.15} txt="64'" x={40} w={500} y={375} size={320} c={ALARM} />
					<VarFlipCard x={805} y={390} t={t} a={s(1)} flipAt={s(4) + 0.6} />
					{/* Timeline 55' -> 64' */}
					<div style={{position: 'absolute', left: 70, top: 725, width: 940, background: '#faf8f2', padding: '18px 22px', borderTop: `7px solid ${VILLA_CLARET}`, boxShadow: '8px 10px 0 rgba(0,0,0,.18)', zIndex: 4, opacity: E(t, s(2), s(2) + 0.35)}}>
						<div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontSize: 19, color: INK}}>
							<span style={{color: ALARM, fontWeight: 700}}>55' · JOÃO GOMES (2 VÀNG)</span>
							<span style={{color: VILLA_CLARET, fontWeight: 700}}>CHE 0–2 AVL</span>
						</div>
						<div style={{height: 8, background: '#ddd', margin: '12px 0', position: 'relative'}}>
							<div style={{height: '100%', background: ALARM, width: `${E(t, s(2) + 0.2, s(4) + 0.5) * 100}%`}} />
						</div>
						<div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontSize: 18, color: '#444'}}>
							<span>Còn 10 người → <b style={{color: ALARM}}>nguy cơ 9 vs 11?</b></span>
							<span style={{color: GREEN, fontWeight: 700, opacity: E(t, s(4) + 0.4, s(4) + 0.8)}}>VAR XOÁ THẺ ĐỎ!</span>
						</div>
					</div>
					<Circle x={540} y={1425} r={275} c={VILLA_CLARET} t={t} a={s(1)} />
					<Fig src="cav/cav_alysson.png" sizeKey="cav_alysson" x={540} y={1845} h={845} t={t} a={s(1)} from="up" />
					<Stamp x={70} y={1020} t={t} a={s(3)} text="9 VS 11?" c={ALARM} rot={-6} size={30} />
					<Stamp x={615} y={1015} t={t} a={s(4) + 0.7} text="VAR HUỶ ĐỎ → VÀNG" c={GREEN} rot={5} size={23} />
					<Ground y={1845} t={t} a={s(0) + 0.1} />
				</Scene>

				{/* SCENE 2 (lines 6-10): Câu hỏi lớn & Thương vụ trớ trêu £117M */}
				<Scene t={t} start={s(6)} end={s(11)}>
					<ClubBadge x={70} y={96} t={t} a={s(6) + 0.05} name="CHELSEA · XABI ALONSO" c={CHE_BLUE} crest="chelsea" size={24} />
					<S x={70} y={214} t={t} a={s(6) + 0.1} size={46}>
						Điều gì đang xảy ra với <B c={CHE_BLUE}>Chelsea</B> — lần thứ <B c={ALARM}>2 lịch sử</B> thua sân nhà trước 10 người?
					</S>
					<div style={{position: 'absolute', left: 70, top: 392, width: 940, display: 'flex', gap: 16, zIndex: 4}}>
						<div style={{flex: 1, background: '#faf8f2', borderTop: `6px solid ${CHE_DARK}`, padding: '14px 18px', boxShadow: '6px 8px 0 rgba(0,0,0,.16)', opacity: E(t, s(6) + 0.15, s(6) + 0.5)}}>
							<div style={{fontFamily: MONO, fontSize: 16, color: '#555', fontWeight: 700}}>12/1995 · LẦN 1</div>
							<div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 28, color: INK}}>Chelsea 1–2 Wimbledon</div>
						</div>
						<div style={{flex: 1, background: VILLA_CLARET, borderTop: `6px solid ${GOLD}`, padding: '14px 18px', boxShadow: '6px 8px 0 rgba(0,0,0,.2)', opacity: E(t, s(6) + 0.35, s(6) + 0.7)}}>
							<div style={{fontFamily: MONO, fontSize: 16, color: GOLD, fontWeight: 700}}>12/2026 · LẦN 2</div>
							<div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 28, color: '#fff'}}>Chelsea 0–2 Aston Villa</div>
						</div>
					</div>
					<BigNum t={t} a={s(8) + 0.05} txt="£117M" x={30} w={580} y={565} size={220} c={CHE_BLUE} />
					<div style={{position: 'absolute', left: 70, top: 825, width: 520, display: 'flex', flexDirection: 'column', gap: 14, zIndex: 4}}>
						{[
							{name: 'CHELSEA MUA · KỶ LỤC ANH', item: 'Morgan Rogers (#17)', fee: '£117M', bg: CHE_DARK, c: '#fff', ac: VILLA_SKY, at: s(8)},
							{name: 'VILLA TÁI ĐẦU TƯ · TỪ FREIBURG', item: 'Johan Manzambi (21 tuổi)', fee: '£59,5M', bg: '#faf8f2', c: INK, ac: VILLA_CLARET, at: s(9)},
							{name: 'VILLA TÁI ĐẦU TƯ · TỪ CHELSEA', item: 'Nicolas Jackson (25 tuổi)', fee: '£47,5M+', bg: '#faf8f2', c: INK, ac: VILLA_CLARET, at: s(9) + 0.35},
							{name: 'MÓN HỜI TỪ GRÊMIO (T1/2026)', item: 'Alysson Edward (20 tuổi)', fee: '€10M', bg: VILLA_CLARET, c: '#fff', ac: GOLD, at: s(9) + 0.7},
						].map((row, idx) => {
							const u = E(t, row.at, row.at + 0.4);
							return (
								<div key={idx} style={{background: row.bg, borderLeft: `10px solid ${row.ac}`, padding: '13px 18px', boxShadow: '6px 8px 0 rgba(0,0,0,.18)', opacity: u, transform: `translateX(${(1 - u) * -45}px)`}}>
									<div style={{fontFamily: MONO, fontSize: 15, color: row.ac, fontWeight: 700, letterSpacing: 1.5}}>{row.name}</div>
									<div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 4}}>
										<span style={{fontFamily: SERIF, fontWeight: 700, fontSize: 27, color: row.c}}>{row.item}</span>
										<span style={{fontFamily: MONO, fontWeight: 700, fontSize: 26, color: row.ac}}>{row.fee}</span>
									</div>
								</div>
							);
						})}
					</div>
					<Circle x={810} y={1450} r={220} c={CHE_BLUE} t={t} a={s(8)} />
					<Fig src="cav/cav_rogers.png" sizeKey="cav_rogers" x={810} y={1845} h={780} t={t} a={s(8)} from="right" />
					<Stamp x={70} y={1560} t={t} a={s(10)} text="7 KIẾN TẠO · #1 GIẢI" c={VILLA_CLARET} rot={-5} size={25} />
					<Ground y={1845} t={t} a={s(7)} />
				</Scene>

				{/* SCENE 3 (lines 11-13): Jackson hat-trick & Alysson €10M bùng nổ */}
				<Scene t={t} start={s(11)} end={s(14)}>
					<ClubBadge x={70} y={96} t={t} a={s(11) + 0.05} name="ASTON VILLA · MÓN HỜI" c={VILLA_CLARET} crest="villa" size={24} />
					<S x={70} y={214} t={t} a={s(11) + 0.1} size={47}>
						<B>Nicolas Jackson</B> hồi sinh &amp; <B>Alysson</B> giá chỉ <B c={GOLD}>€10 triệu</B>!
					</S>
					<div style={{position: 'absolute', left: 70, top: 382, width: 940, display: 'flex', gap: 16, zIndex: 4}}>
						<div style={{flex: 1, background: VILLA_CLARET, borderTop: `7px solid ${GOLD}`, padding: '18px 20px', boxShadow: '8px 10px 0 rgba(0,0,0,.2)', opacity: E(t, s(11), s(11) + 0.4)}}>
							<div style={{fontFamily: MONO, fontSize: 16, color: GOLD, fontWeight: 700}}>NICOLAS JACKSON · VILLA</div>
							<div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 38, color: '#fff', marginTop: 4}}>Hat-trick 6–0</div>
							<div style={{fontFamily: MONO, fontSize: 17, color: '#f1f5f9', marginTop: 4}}>vs Coventry (13/12) · 9 bàn PL</div>
						</div>
						<div style={{flex: 1, background: '#faf8f2', borderTop: `7px solid ${VILLA_SKY}`, padding: '18px 20px', boxShadow: '8px 10px 0 rgba(0,0,0,.16)', opacity: E(t, s(11) + 0.25, s(11) + 0.65)}}>
							<div style={{fontFamily: MONO, fontSize: 16, color: VILLA_CLARET, fontWeight: 700}}>TÁI NGỘ THẦY CŨ</div>
							<div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 34, color: INK, marginTop: 4}}>Unai Emery</div>
							<div style={{fontFamily: MONO, fontSize: 17, color: '#555', marginTop: 4}}>Cầu thủ xuất sắc tháng 10/2026</div>
						</div>
					</div>
					<BigNum t={t} a={s(12) + 0.15} txt="1→8" x={30} w={560} y={655} size={235} c={VILLA_CLARET} />
					<Stat x={70} y={925} label="GRÊMIO (31 TRẬN GIẢI VĐQG BRAZIL)" val="1 BÀN" t={t} a={s(12)} w={540} vc="#666" bar="#999" />
					<Stat x={70} y={1075} label="ASTON VILLA · 7 TRẬN GẦN NHẤT" val="7 BÀN" t={t} a={s(13)} w={540} vc={VILLA_CLARET} bar={GREEN} />
					<Clip x={70} y={1255} w={515} t={t} a={s(13) + 0.2} src="OPTA · TỪ ĐẦU THÁNG 11/2026" border={GOLD} rot={-1.2}>
						<B>8 bàn Ngoại hạng Anh</B> mùa này — hiệu suất ghi bàn nóng nhất giải từ tháng 11!
					</Clip>
					<Circle x={810} y={1445} r={225} c={VILLA_SKY} t={t} a={s(12)} />
					<Fig src="cav/cav_alysson.png" sizeKey="cav_alysson" x={810} y={1845} h={790} t={t} a={s(12)} from="right" />
					<Stamp x={70} y={1580} t={t} a={s(13) + 0.35} text="GIÁ CHỈ €10M!" c={GREEN} rot={-5} size={27} />
					<Ground y={1845} t={t} a={s(11)} />
				</Scene>

				{/* SCENE 4 (lines 14-16): Sơ đồ chiến thuật 3D hai bàn 0–1 (9') & 0–2 (37') */}
				<Scene t={t} start={s(14)} end={s(17)}>
					<Src x={70} y={100} t={t} a={s(14) + 0.05}>GIẢI MÃ 2 BÀN THẮNG · PREMIER LEAGUE &amp; BEIN SPORTS</Src>
					<S x={70} y={156} t={t} a={s(14) + 0.1} size={46}>
						Bộ đôi <B>Jackson – Manzambi</B> xé nát cánh <B c={CHE_BLUE}>Chelsea</B>
					</S>
					<VillaGoalPitch t={t} a={s(14) + 0.1} b2={s(15)} y={310} />
					<div style={{position: 'absolute', left: 70, top: 875, width: 940, display: 'flex', gap: 16, zIndex: 4}}>
						<div style={{flex: 1, background: '#faf8f2', borderLeft: `8px solid ${VILLA_CLARET}`, padding: '14px 18px', boxShadow: '6px 8px 0 rgba(0,0,0,.15)', opacity: E(t, s(14), s(14) + 0.4)}}>
							<div style={{fontFamily: MONO, fontSize: 16, color: VILLA_CLARET, fontWeight: 700}}>PHÚT 9' · BÀN 0–1</div>
							<div style={{fontFamily: SERIF, fontSize: 27, color: INK}}>Manzambi tạt cột xa → Alysson đánh đầu hạ Chavarría</div>
						</div>
						<div style={{flex: 1, background: '#faf8f2', borderLeft: `8px solid ${GOLD}`, padding: '14px 18px', boxShadow: '6px 8px 0 rgba(0,0,0,.15)', opacity: E(t, s(15), s(15) + 0.4)}}>
							<div style={{fontFamily: MONO, fontSize: 16, color: VILLA_CLARET, fontWeight: 700}}>PHÚT 37' · BÀN 0–2</div>
							<div style={{fontFamily: SERIF, fontSize: 27, color: INK}}>Manzambi vượt Estêvão, Lavia phá lỗi → Alysson sút tung lưới</div>
						</div>
					</div>
					<Clip x={70} y={1135} w={505} t={t} a={s(16)} src="MORGAN ROGERS VS ĐỘI CŨ" border={CHE_BLUE} rot={-1}>
						2 lần sút xoáy hiểm hóc đều bị thủ môn <B c={VILLA_CLARET}>Zion Suzuki</B> bay người cản phá (<B>5 pha cứu thua</B>)!
					</Clip>
					<Circle x={810} y={1470} r={215} c={CHE_BLUE} t={t} a={s(16)} />
					<Fig src="cav/cav_rogers.png" sizeKey="cav_rogers" x={810} y={1845} h={735} t={t} a={s(16)} from="right" />
					<Arrow d="M 605 1290 Q 670 1160 725 1045" t={t} a={s(16) + 0.2} c={CHE_BLUE} w={7} />
					<Stamp x={70} y={1485} t={t} a={s(16) + 0.25} text="SUZUKI · 5 CỨU THUA" c={VILLA_CLARET} rot={-4} size={23} />
					<Ground y={1845} t={t} a={s(15)} />
				</Scene>

				{/* SCENE 5 (lines 17-20): Bảng số liệu tàn nhẫn — 68% vs 1,12 xG & 24 lỗi kỷ lục */}
				<Scene t={t} start={s(17)} end={s(21)}>
					<ClubBadge x={70} y={96} t={t} a={s(17) + 0.05} name="OPTA · BEIN SPORTS · HOLTE ROAR" c={CHE_DARK} crest="none" size={23} />
					<S x={70} y={208} t={t} a={s(17) + 0.1} size={47}>
						Chelsea cầm bóng nhiều, nhưng <B c={ALARM}>hiệu quả bằng 0!</B>
					</S>
					<div style={{position: 'absolute', left: 70, top: 382, width: 940, background: '#faf8f2', padding: '22px 26px', borderTop: `7px solid ${CHE_BLUE}`, boxShadow: '8px 12px 0 rgba(0,0,0,.18)', zIndex: 4}}>
						{[
							{lbl: 'KIỂM SOÁT BÓNG', l: '68%', r: '32%', lp: 68, lc: CHE_BLUE, rc: VILLA_CLARET, at: s(18)},
							{lbl: 'TỔNG CÚ SÚT (TRÚNG ĐÍCH)', l: '19 (5)', r: '8 (3)', lp: 70, lc: CHE_BLUE, rc: VILLA_CLARET, at: s(18) + 0.25},
							{lbl: 'BÀN THẮNG KỲ VỌNG (xG · OPTA)', l: '1,12', r: '1,56', lp: 42, lc: ALARM, rc: GREEN, at: s(19)},
						].map((m, idx) => (
							<div key={idx} style={{marginBottom: idx < 2 ? 22 : 0}}>
								<div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontSize: 19, fontWeight: 700, color: INK}}>
									<span style={{color: m.lc}}>{m.l}</span>
									<span style={{fontSize: 16, letterSpacing: 1.5, color: '#555'}}>{m.lbl}</span>
									<span style={{color: m.rc}}>{m.r}</span>
								</div>
								<div style={{display: 'flex', height: 24, background: '#e5e5e0', marginTop: 8, overflow: 'hidden'}}>
									<div style={{height: '100%', background: m.lc, width: `${m.lp * E(t, m.at, m.at + 0.65)}%`}} />
									<div style={{flex: 1, background: m.rc, opacity: E(t, m.at + 0.1, m.at + 0.7)}} />
								</div>
							</div>
						))}
						<div style={{fontFamily: MONO, fontSize: 15, color: '#666', marginTop: 14}}>Chelsea 55 lần đưa bóng vào vòng cấm · 2 bàn bị VAR từ chối (việt vị)</div>
					</div>
					<BigNum t={t} a={s(20) + 0.1} txt="24" x={45} w={420} y={845} size={295} c={VILLA_CLARET} />
					<div style={{position: 'absolute', left: 70, top: 1185, width: 510, zIndex: 4}}>
						<Clip x={0} y={0} w={510} t={t} a={s(20)} src="PHẠM LỖI · KỶ LỤC 20 NĂM" border={VILLA_CLARET} rot={-1}>
							Aston Villa phạm <B>24 lỗi</B> — nhiều nhất 1 trận Ngoại hạng Anh kể từ tháng <B>12/2006</B> (vs Portsmouth), kèm <B c={GREEN}>32 phá bóng</B>!
						</Clip>
					</div>
					<Circle x={815} y={1455} r={220} c={VILLA_CLARET} t={t} a={s(20)} />
					<Fig src="cav/cav_emery.png" sizeKey="cav_emery" x={815} y={1845} h={760} t={t} a={s(20)} from="right" />
					<Stamp x={70} y={1540} t={t} a={s(20) + 0.4} text="SINH TỒN THỰC DỤNG!" c={VILLA_CLARET} rot={-5} size={24} />
					<Ground y={1845} t={t} a={s(18)} />
				</Scene>

				{/* SCENE 6 (lines 21-25): Cú lật — 29 bàn thua tệ nhất 48 năm từ 1978–79 & form thất thường */}
				<Scene t={t} start={s(21)} end={s(26)}>
					<ClubBadge x={70} y={96} t={t} a={s(21) + 0.05} name="CÚ LẬT · HÀNG THỦ TỆ NHẤT 48 NĂM" c={ALARM} crest="none" size={23} />
					<S x={70} y={208} t={t} a={s(21) + 0.1} size={47}>
						Chelsea thủng lưới <B c={ALARM}>29 bàn / 16 vòng</B> — kỷ lục buồn từ 1978!
					</S>
					<BigNum t={t} a={s(22) + 0.05} txt="29" x={625} w={380} y={365} size={275} c={ALARM} />
					{/* Comparison Bar Chart 1978-79 vs 2026-27 */}
					<div style={{position: 'absolute', left: 70, top: 382, width: 530, background: '#faf8f2', padding: '18px 22px', borderTop: `7px solid ${ALARM}`, boxShadow: '8px 10px 0 rgba(0,0,0,.18)', zIndex: 4}}>
						<div style={{fontFamily: MONO, fontSize: 16, fontWeight: 700, color: '#555', marginBottom: 12}}>BÀN THUA SAU 16 VÒNG (GOAL · STATS FOOT)</div>
						{[
							{yr: '1978–79', val: '34 bàn', pct: 100, c: '#555', at: s(23)},
							{yr: '2026–27', val: '29 bàn', pct: 85, c: ALARM, at: s(22)},
						].map((row, idx) => (
							<div key={idx} style={{marginBottom: idx === 0 ? 16 : 0}}>
								<div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontSize: 20, fontWeight: 700, color: row.c}}>
									<span>{row.yr}</span><span>{row.val}</span>
								</div>
								<div style={{height: 24, background: '#e5e5e0', marginTop: 6}}>
									<div style={{height: '100%', background: row.c, width: `${row.pct * E(t, row.at, row.at + 0.65)}%`}} />
								</div>
							</div>
						))}
					</div>
					<Clip x={70} y={675} w={575} t={t} a={s(24)} src="CHUỖI THỦNG LƯỚI · 25/01 → 17/10/2026" border={CHE_DARK} rot={-0.8}>
						Từng trải qua <B c={ALARM}>22 trận Ngoại hạng Anh liên tiếp</B> không giữ sạch lưới cho tới khi thắng Everton 2–0!
					</Clip>
					{/* Form dots row */}
					<div style={{position: 'absolute', left: 70, top: 930, width: 940, background: '#faf8f2', padding: '18px 22px', borderLeft: `10px solid ${CHE_BLUE}`, boxShadow: '6px 8px 0 rgba(0,0,0,.16)', zIndex: 4, opacity: E(t, s(25), s(25) + 0.35)}}>
						<div style={{fontFamily: MONO, fontSize: 16, fontWeight: 700, color: CHE_DARK, marginBottom: 12}}>PHONG ĐỘ THẤT THƯỜNG · THUA 4 / 7 TRẬN GẦN NHẤT</div>
						<div style={{display: 'flex', gap: 14}}>
							{[
								{opp: 'LIV', sc: '3–0', c: GREEN},
								{opp: 'MCI', sc: '3–3', c: '#666'},
								{opp: 'LEE', sc: '1–4', c: ALARM},
								{opp: 'AVL', sc: '0–2', c: ALARM},
							].map((it, idx) => (
								<div key={idx} style={{flex: 1, background: it.c, padding: '12px 8px', textAlign: 'center', color: '#fff', fontFamily: MONO}}>
									<div style={{fontSize: 15, opacity: 0.9}}>{it.opp}</div>
									<div style={{fontSize: 28, fontWeight: 700}}>{it.sc}</div>
								</div>
							))}
						</div>
					</div>
					<Circle x={810} y={1450} r={220} c={CHE_DARK} t={t} a={s(22)} />
					<Fig src="cav/cav_alonso.png" sizeKey="cav_alonso" x={810} y={1845} h={790} t={t} a={s(22)} from="right" />
					<Stamp x={70} y={1220} t={t} a={s(23) + 0.2} text="TỆ NHẤT 48 NĂM!" c={ALARM} rot={-6} size={28} />
					<div style={{position: 'absolute', left: 70, top: 1365, width: 470, fontFamily: SERIF, fontSize: 33, lineHeight: 1.3, color: INK, opacity: E(t, s(25) + 0.2, s(25) + 0.6), zIndex: 4}}>
						HLV chính thức thứ <b style={{color: CHE_BLUE}}>6</b> thời BlueCo (2022–2026) — thắng trận lớn rồi lại thua vỡ trận sân nhà!
					</div>
					<Ground y={1845} t={t} a={s(22)} />
				</Scene>

				{/* SCENE 7 (lines 26-30): Neville vs Alonso, Emery 12 bất bại & Khép vòng phút 64' */}
				<Scene t={t} start={s(26)} end={D - 2.55}>
					<RainLines t={t} opacity={t >= s(29) ? 0.26 : 0.08} />
					<ClubBadge x={70} y={92} t={t} a={s(26) + 0.05} name="#7 VILLA · 25Đ" c={VILLA_CLARET} crest="villa" size={20} />
					<ClubBadge x={515} y={92} t={t} a={s(26) + 0.15} name="#10 CHELSEA · 23Đ" c={CHE_BLUE} crest="chelsea" rot={2} size={20} />
					<Clip x={70} y={205} w={940} t={t} a={s(26)} src="GARY NEVILLE · SKY SPORTS (21/12/2026)" border={ALARM} rot={-0.8}>
						“Chelsea <B c={ALARM}>non nớt, ngây thơ</B> trong phòng ngự — Unai Emery đã <B>dạy cho họ một bài học</B>!”
					</Clip>
					<Clip x={70} y={418} w={940} t={t} a={s(27)} src="UNAI EMERY · PREMIER LEAGUE" border={VILLA_CLARET} rot={0.8}>
						“Hôm nay là <B c={VILLA_CLARET}>Ngày Giáng sinh của tôi</B>!” — <B>12 trận bất bại</B> (dài nhất từ 2008–09).
					</Clip>
					<div style={{position: 'absolute', left: 70, top: 632, width: 940, display: 'flex', gap: 16, zIndex: 4}}>
						<div style={{flex: 1, background: VILLA_CLARET, padding: '14px 18px', boxShadow: '6px 8px 0 rgba(0,0,0,.2)', opacity: E(t, s(28), s(28) + 0.4)}}>
							<div style={{fontFamily: MONO, fontSize: 15, color: GOLD, fontWeight: 700}}>BÀN SÂN KHÁCH · #1 GIẢI</div>
							<div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 38, color: '#fff'}}>18 bàn / 8 trận</div>
							<div style={{fontFamily: MONO, fontSize: 15, color: '#f1f5f9'}}>Ngang kỷ lục CLB năm 1928–29</div>
						</div>
						<div style={{flex: 1, background: CHE_DARK, padding: '14px 18px', boxShadow: '6px 8px 0 rgba(0,0,0,.2)', opacity: E(t, s(29), s(29) + 0.4)}}>
							<div style={{fontFamily: MONO, fontSize: 15, color: VILLA_SKY, fontWeight: 700}}>KHÉP VÒNG PHÚT 64'</div>
							<div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 34, color: '#fff'}}>Đỏ hay không đỏ?</div>
							<div style={{fontFamily: MONO, fontSize: 15, color: '#e2e8f0'}}>Lỗi không ở VAR — mà ở bản lĩnh!</div>
						</div>
					</div>
					<BigNum t={t} a={s(27) + 0.15} txt="12" x={0} w={W} y={818} size={220} c={VILLA_CLARET} />
					<S x={70} y={1048} t={t} a={s(30)} size={40}>
						90+ hỏi anh em: lỗi do <B c={CHE_BLUE}>Xabi Alonso</B> hay <B c={ALARM}>chiến lược mua sắm</B> của Chelsea?
					</S>
					<Circle x={265} y={1505} r={205} c={CHE_BLUE} t={t} a={s(27)} />
					<Fig src="cav/cav_alonso.png" sizeKey="cav_alonso" x={265} y={1845} h={665} t={t} a={s(27)} from="left" />
					<Circle x={795} y={1500} r={205} c={VILLA_CLARET} t={t} a={s(27) + 0.15} />
					<Fig src="cav/cav_emery.png" sizeKey="cav_emery" x={795} y={1845} h={660} t={t} a={s(27) + 0.15} from="right" />
					<div style={{position: 'absolute', left: '50%', top: 1470, transform: 'translate(-50%, -50%) rotate(-8deg)', background: '#fff', color: INK, border: `6px solid ${INK}`, padding: '12px 24px', fontFamily: MONO, fontWeight: 700, fontSize: 48, letterSpacing: 4, boxShadow: '8px 10px 0 rgba(0,0,0,.25)', zIndex: 6, opacity: E(t, s(27) + 0.3, s(27) + 0.6)}}>
						VS
					</div>
					<Ground y={1845} t={t} a={s(27)} />
				</Scene>
			</Paper>

			<Img src={staticFile('mu/logo.png')} style={{position: 'absolute', right: 36, top: 30, width: 92, height: 92, borderRadius: '50%', opacity: 0.92 * (1 - E(t, D - 2.65, D - 2.35)), zIndex: 10}} />

			<div style={{position: 'absolute', right: 36, bottom: 50, fontFamily: MONO, fontSize: 15, color: '#666', opacity: E(t, D - 10, D - 9.5) * (1 - E(t, D - 2.65, D - 2.35)), zIndex: 10}}>
				hình minh hoạ · nguồn: Premier League, The Guardian, Sky Sports, beIN SPORTS (Opta), Goal
			</div>

			<AbsoluteFill style={{opacity: E(t, D - 2.65, D - 2.25), zIndex: 12, pointerEvents: 'none'}}>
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
							transform: `scale(${lerp(0.6, 1, E(t, D - 2.5, D - 1.9, Easing.out(Easing.back(1.6))))}) rotate(${lerp(-8, 0, E(t, D - 2.5, D - 1.9))}deg)`,
							filter: 'drop-shadow(10px 14px 0 rgba(0,0,0,.25))',
						}}
					/>
					<div style={{position: 'absolute', top: 1220, width: 1080, textAlign: 'center', fontFamily: SERIF, fontSize: 44, color: INK, opacity: E(t, D - 1.85, D - 1.45)}}>
						Đăng ký để không bỏ lỡ <b style={{fontStyle: 'italic', color: VILLA_CLARET}}>bên kia bảng tỷ số</b>
					</div>
				</Paper>
			</AbsoluteFill>

			<AbsoluteFill style={{opacity: 0.06, mixBlendMode: 'multiply', pointerEvents: 'none', zIndex: 14}}>
				<Img src={staticFile(`tex/noise${Math.floor(f / 3) % 4}.png`)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
			</AbsoluteFill>

			<AbsoluteFill style={{background: '#000', opacity: E(t, D - 0.5, D - 0.05), zIndex: 15, pointerEvents: 'none'}} />

			{/* VieNeu-TTS Hai Dang Voice (Natural 1.15x, PLAYBACK = 1.0) */}
			<Audio src={staticFile('cav/voice.wav')} playbackRate={PLAYBACK} />
		</AbsoluteFill>
	);
};
