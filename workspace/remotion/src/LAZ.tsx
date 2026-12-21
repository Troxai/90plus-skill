import React from 'react';
import {AbsoluteFill, Audio, Img, interpolate, staticFile, useCurrentFrame, Easing} from 'remotion';
import SIZES from './laz_sizes.json';
import '@fontsource/playfair-display/vietnamese-400.css';
import '@fontsource/playfair-display/latin-400.css';
import '@fontsource/playfair-display/vietnamese-700-italic.css';
import '@fontsource/playfair-display/latin-700-italic.css';
import '@fontsource/jetbrains-mono/vietnamese-400.css';
import '@fontsource/jetbrains-mono/latin-400.css';
import '@fontsource/jetbrains-mono/vietnamese-700.css';
import '@fontsource/jetbrains-mono/latin-700.css';

// 90+ · Tập 8: Gattuso "chỉ biết hò hét"? Giải mã Lazio bất bại duy nhất châu Âu
// Khung #3 "Bác bỏ một câu tuyên bố" (HLV Online) + BigNum + Sơ đồ 4-3-3 & Mandas + Biểu đồ xGA / Opta
// Thumbnail: bignum (#0E1015) + bigStat "42" + accent #2B7BBB (Biancocelesti)
// QUY TẮC TỐC ĐỘ: KHÓA CỨNG PLAYBACK = 1.0 (SPD = 1.15x từ tts_build.py)
const PLAYBACK = 1.0;
const SPD = 1.15 * PLAYBACK;
const T0: [number, number][] = [
	[0.0, 6.0], [6.32, 12.32], [12.64, 19.64], [19.96, 25.96],
	[26.28, 32.28], [32.6, 38.6], [38.92, 46.92], [47.24, 53.24], [53.56, 59.56],
	[59.88, 65.88], [66.2, 71.2], [71.52, 79.52], [79.84, 85.84],
	[86.16, 93.16], [93.48, 100.48], [100.8, 108.8],
	[109.12, 114.12], [114.44, 123.44], [123.76, 130.76],
	[131.08, 138.08], [138.4, 144.4], [144.72, 152.72], [153.04, 160.04], [160.36, 167.36],
	[167.68, 174.68], [175.0, 182.0], [182.32, 189.32],
];
const T = T0.map(([a, b]) => [a / SPD, b / SPD]);
export const LAZ_DUR = Math.round((T0[T0.length - 1][1] / SPD + 3.3) * 30) / 30;

const W = 1080, H = 1920;
const SERIF = 'Playfair Display', MONO = 'JetBrains Mono';
const INK = '#141414';
const LAZIO_BLUE = '#2B7BBB';
const LAZIO_NAVY = '#142B4F';
const LAZIO_GOLD = '#C99A2E';
const INTER_BLUE = '#01579B';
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

const LazioCrest: React.FC<{size?: number}> = ({size = 42}) => (
	<svg width={size} height={size} viewBox="0 0 100 100" style={{display: 'inline-block', verticalAlign: 'middle', flexShrink: 0}}>
		{/* Golden eagle silhouette */}
		<path d="M 8 28 Q 28 16 44 26 L 50 18 L 56 26 Q 72 16 92 28 Q 74 34 62 42 L 38 42 Q 26 34 8 28 Z" fill={LAZIO_GOLD} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
		{/* Classic shield */}
		<path d="M 28 40 L 72 40 L 70 66 C 68 80 58 88 50 93 C 42 88 32 80 30 66 Z" fill="#FFFFFF" stroke={LAZIO_BLUE} strokeWidth="5" />
		<path d="M 33 52 L 67 52 L 65 65 C 63 76 56 83 50 87 C 44 83 37 76 35 65 Z" fill={LAZIO_BLUE} />
		<rect x="44" y="52" width="12" height="33" fill="#FFFFFF" opacity="0.85" />
		<text x="50" y="49" textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize="8" fill={LAZIO_NAVY}>LAZIO</text>
	</svg>
);

const InterCrest: React.FC<{size?: number}> = ({size = 42}) => (
	<svg width={size} height={size} viewBox="0 0 100 100" style={{display: 'inline-block', verticalAlign: 'middle', flexShrink: 0}}>
		<circle cx="50" cy="50" r="44" fill={INTER_BLUE} stroke={LAZIO_GOLD} strokeWidth="6" />
		<circle cx="50" cy="50" r="35" fill={INK} stroke="#FFFFFF" strokeWidth="2.5" />
		<text x="50" y="61" textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize="30" fill="#FFFFFF" letterSpacing="-2">IM</text>
	</svg>
);

const ClubBadge: React.FC<{x: number; y: number; t: number; a: number; name?: string; c?: string; rot?: number; size?: number; crest?: 'lazio' | 'inter' | 'none'}> = ({x, y, t, a, name = 'S.S. LAZIO', c = LAZIO_NAVY, rot = -3, size = 30, crest = 'lazio'}) => {
	const u = E(Math.floor(t * 12) / 12, a, a + 0.3, Easing.out(Easing.back(2.2)));
	return (
		<div style={{position: 'absolute', left: x, top: y, transform: `rotate(${rot}deg) scale(${u})`, transformOrigin: '0 50%', opacity: Math.min(1, u), zIndex: 4, background: c, padding: `${size * 0.24}px ${size * 0.52}px`, boxShadow: '7px 9px 0 rgba(0,0,0,.28)', overflow: 'hidden', display: 'flex', alignItems: 'center', gap: 12}}>
			<div style={{position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(0,0,0,.25) 1.2px, transparent 1.5px)', backgroundSize: '6px 6px'}} />
			{crest === 'lazio' && <span style={{position: 'relative'}}><LazioCrest size={size * 1.15} /></span>}
			{crest === 'inter' && <span style={{position: 'relative'}}><InterCrest size={size * 1.05} /></span>}
			<span style={{position: 'relative', fontFamily: MONO, fontWeight: 700, fontSize: size, letterSpacing: size * 0.1, color: '#f5f1e8', whiteSpace: 'nowrap'}}>{name}</span>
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

const BigNum: React.FC<{t: number; a: number; txt: string; y?: number; x?: number; w?: number; size?: number; c?: string}> = ({t, a, txt, y = 410, x = 0, w = W, size = 380, c = LAZIO_BLUE}) => {
	const u = E(t, a, a + 0.45, Easing.out(Easing.back(1.2)));
	const drift = Math.sin(t * 0.9) * 10;
	const scale = lerp(1.12, 1.0, u) * (1 + Math.min(0.05, Math.max(0, t - a) * 0.006));
	return (
		<div style={{position: 'absolute', left: x, top: y, width: w, textAlign: 'center', zIndex: 1, opacity: u * 0.92, transform: `translateY(${drift}px) scale(${scale})`, fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: size, lineHeight: 0.92, color: c, WebkitTextStroke: `4px ${INK}`, textShadow: '12px 16px 0 rgba(0,0,0,.14)'}}>
			{txt}
		</div>
	);
};

const Fig: React.FC<{src: string; sizeKey: string; x: number; y: number; h: number; t: number; a: number; from?: 'left' | 'right' | 'up' | 'none'; ghost?: boolean}> = ({src, sizeKey, x, y, h, t, a, from = 'none', ghost = true}) => {
	const [w0, h0] = SIZE[sizeKey] ?? [500, 1200];
	const w = (w0 / h0) * h;
	const u = E(t, a, a + 0.55, Easing.out(Easing.back(1.3)));
	const dx = (from === 'left' ? -680 * (1 - u) : from === 'right' ? 680 * (1 - u) : 0) + Math.sin(t * 0.8 + x * 0.01) * 8;
	const dy = from === 'up' ? -220 * (1 - u) : from === 'none' ? 40 * (1 - E(t, a, a + 0.45)) : 0;
	const gx = h * 0.019, gy = h * 0.003;
	const breathe = (1 + 0.01 * Math.sin(t * 1.4 + x)) * (1 + Math.min(0.04, Math.max(0, t - a) * 0.005));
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

const S: React.FC<{x: number; y: number; t: number; a: number; size?: number; c?: string; w?: number; children: React.ReactNode}> = ({x, y, t, a, size = 50, c = INK, w = 940, children}) => {
	const u = E(t, a, a + 0.42);
	return (
		<div style={{position: 'absolute', left: x, top: y, width: w, fontFamily: SERIF, fontSize: size, color: c, lineHeight: 1.18, opacity: Math.min(1, u * 2), clipPath: `inset(-20% ${(1 - u) * 100}% -20% 0)`, transform: `translateX(${(1 - u) * -32}px)`, zIndex: 4}}>
			{children}
		</div>
	);
};
const B: React.FC<{children: React.ReactNode; c?: string}> = ({children, c = LAZIO_BLUE}) => <b style={{fontWeight: 700, fontStyle: 'italic', color: c}}>{children}</b>;
const Src: React.FC<{x: number; y: number; t: number; a: number; children: React.ReactNode}> = ({x, y, t, a, children}) => (
	<div style={{position: 'absolute', left: x, top: y, fontFamily: MONO, fontSize: 20, letterSpacing: 2.5, color: '#555', textTransform: 'uppercase', opacity: E(t, a, a + 0.4), zIndex: 4}}>{children}</div>
);

const Stat: React.FC<{x: number; y: number; label: string; val: string; t: number; a: number; w?: number; vc?: string; bar?: string}> = ({x, y, label, val, t, a, w = 940, vc = LAZIO_BLUE, bar = GREEN}) => {
	const u = E(t, a, a + 0.4);
	return (
		<div style={{position: 'absolute', left: x, top: y, width: w, opacity: u, transform: `translateX(${(1 - u) * -28}px)`, zIndex: 4}}>
			<div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', fontFamily: MONO, color: INK}}>
				<span style={{fontSize: 22, letterSpacing: 1.8, textTransform: 'uppercase', opacity: 0.85, maxWidth: w * 0.64}}>{label}</span>
				<span style={{fontSize: 48, fontWeight: 700, color: vc, whiteSpace: 'nowrap'}}>{val}</span>
			</div>
			<div style={{height: 6, background: bar, width: `${E(t, a + 0.15, a + 0.7) * 100}%`, marginTop: 8}} />
		</div>
	);
};

const Stamp: React.FC<{x: number; y: number; t: number; a: number; text: string; c?: string; rot?: number; size?: number}> = ({x, y, t, a, text, c = ALARM, rot = -6, size = 28}) => {
	const u = E(Math.floor(t * 12) / 12, a, a + 0.25, Easing.out(Easing.back(2.2)));
	return (
		<div style={{position: 'absolute', left: x, top: y, transform: `rotate(${rot}deg) scale(${lerp(1.45, 1, u)})`, opacity: u, border: `6px solid ${c}`, color: c, fontFamily: MONO, fontWeight: 700, fontSize: size, padding: '6px 18px', letterSpacing: 3, zIndex: 6, background: 'rgba(233,233,231,.94)', whiteSpace: 'nowrap'}}>
			{text}
		</div>
	);
};

const Clip: React.FC<{x: number; y: number; w?: number; t: number; a: number; src: string; rot?: number; border?: string; children: React.ReactNode}> = ({x, y, w = 940, t, a, src, rot = -1, border = INK, children}) => {
	const u = E(Math.floor(t * 12) / 12, a, a + 0.3, Easing.out(Easing.back(1.7)));
	return (
		<div style={{position: 'absolute', left: x, top: y, width: w, transform: `scale(${u}) rotate(${rot}deg)`, transformOrigin: '0 0', opacity: Math.min(1, u), background: '#faf8f2', padding: '20px 26px', boxShadow: '10px 14px 0 rgba(0,0,0,.2)', borderTop: `7px solid ${border}`, zIndex: 4}}>
			<div style={{fontFamily: MONO, fontSize: 19, letterSpacing: 2.5, color: '#666', textTransform: 'uppercase', marginBottom: 8}}>{src}</div>
			<div style={{fontFamily: SERIF, fontSize: 33, lineHeight: 1.28, color: INK}}>{children}</div>
		</div>
	);
};

const Arrow: React.FC<{d: string; t: number; a: number; dur?: number; c?: string; w?: number}> = ({d, t, a, dur = 0.7, c = LAZIO_BLUE, w = 8}) => {
	const u = E(t, a, a + dur, Easing.out(Easing.cubic));
	if (u <= 0) return null;
	return (
		<svg width={W} height={H} style={{position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 5}}>
			<path d={d} fill="none" stroke={c} strokeWidth={w} strokeDasharray="18 14" strokeLinecap="round" opacity={u} style={{clipPath: `inset(0 ${(1 - u) * 100}% 0 0)`}} />
		</svg>
	);
};

// Sơ đồ minh hoạ 4-3-3 Lazio thời Gattuso: pressing 1-1 & Mandas phất bóng chéo biên
const LazioPitch433: React.FC<{t: number; a: number; y?: number}> = ({t, a, y = 410}) => {
	const u = E(t, a, a + 0.5);
	const p = E(t, a + 0.5, a + 2.2, Easing.inOut(Easing.cubic));
	const pBall = E(t, a + 1.8, a + 3.4, Easing.out(Easing.cubic));
	return (
		<div style={{position: 'absolute', left: 70, top: y, width: 940, height: 550, opacity: u, zIndex: 3, perspective: 1800}}>
			<div style={{position: 'relative', width: 940, height: 550, transform: 'rotateX(24deg)', transformStyle: 'preserve-3d', background: 'rgba(255,255,255,.56)', border: `4px solid ${INK}`, boxShadow: '0 22px 36px rgba(0,0,0,.16)'}}>
				<svg width={940} height={550} style={{position: 'absolute', inset: 0}}>
					{/* Half pitch outline (attacking up, GK Mandas bottom) */}
					<rect x={280} y={0} width={380} height={115} fill="none" stroke={INK} strokeWidth={3} />
					<line x1={0} y1={275} x2={940} y2={275} stroke={INK} strokeWidth={3} strokeDasharray="10 8" />
					<circle cx={470} cy={275} r={75} fill="none" stroke={INK} strokeWidth={3} />
					<rect x={300} y={445} width={340} height={105} fill="rgba(43,123,187,.09)" stroke={INK} strokeWidth={3} />
					{/* Long diagonal balls from Mandas GK to flanks */}
					<path d="M 470 500 Q 250 380 140 165" fill="none" stroke={LAZIO_GOLD} strokeWidth={7} strokeDasharray="14 12" strokeLinecap="round" opacity={pBall} />
					<path d="M 470 500 Q 690 380 800 165" fill="none" stroke={LAZIO_GOLD} strokeWidth={7} strokeDasharray="14 12" strokeLinecap="round" opacity={pBall} />
					{/* Vertical pressing arrows */}
					<path d="M 470 190 L 470 85" fill="none" stroke={ALARM} strokeWidth={6} strokeDasharray="10 8" opacity={p} />
					<path d="M 205 220 L 185 110" fill="none" stroke={ALARM} strokeWidth={5} strokeDasharray="10 8" opacity={p} />
					<path d="M 735 220 L 755 110" fill="none" stroke={ALARM} strokeWidth={5} strokeDasharray="10 8" opacity={p} />
					{/* Roma midfield markers (grey) */}
					{[[340, 210], [470, 125], [600, 210]].map(([cx, cy], idx) => (
						<circle key={idx} cx={cx} cy={cy} r={16} fill="#777" stroke={INK} strokeWidth={2.5} opacity={0.78} />
					))}
					{/* Lazio 4-3-3 nodes */}
					{/* GK */}
					<circle cx={470} cy={500} r={24} fill={LAZIO_GOLD} stroke={INK} strokeWidth={3.5} />
					<text x={470} y={507} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={17} fill={INK}>GK</text>
					{/* Back 4 */}
					{[[155, 415], [355, 415], [585, 415], [785, 415]].map(([cx, cy], idx) => (
						<circle key={idx} cx={cx} cy={cy} r={17} fill={LAZIO_BLUE} stroke="#fff" strokeWidth={3} />
					))}
					{/* Mid 3 */}
					{[[295, 310], [470, 325], [645, 310]].map(([cx, cy], idx) => (
						<circle key={idx} cx={cx} cy={cy} r={19} fill={LAZIO_BLUE} stroke="#fff" strokeWidth={3} />
					))}
					{/* Front 3 */}
					<circle cx={150} cy={170} r={20} fill={LAZIO_NAVY} stroke="#fff" strokeWidth={3} />
					<text x={150} y={142} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={16} fill={LAZIO_NAVY}>ZACCAGNI</text>
					<circle cx={470} cy={170} r={22} fill={LAZIO_NAVY} stroke="#fff" strokeWidth={3} />
					<text x={470} y={214} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={17} fill={LAZIO_NAVY}>NOSLIN #14</text>
					<circle cx={790} cy={170} r={20} fill={LAZIO_NAVY} stroke="#fff" strokeWidth={3} />
					<text x={790} y={142} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={16} fill={LAZIO_NAVY}>ISAKSEN</text>
					<text x={24} y={36} fontFamily={MONO} fontWeight={700} fontSize={18} fill="#555">SƠ ĐỒ MINH HOẠ · LAZIO 4-3-3 TRỰC DIỆN</text>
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

export const LAZVideo: React.FC = () => {
	const f = useCurrentFrame();
	const t = f / 30;
	const D = LAZ_DUR;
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
				{/* SCENE 1 (lines 0-3): Hook — Lời chế giễu mùa hè & 2 cú ngã */}
				<Scene t={t} start={0} end={s(4)}>
					<ClubBadge x={70} y={96} t={t} a={0.05} name="S.S. LAZIO" c={LAZIO_NAVY} crest="lazio" />
					<Stamp x={495} y={106} t={t} a={r(0, 0.2)} text="KHUNG #3 · BÁC BỎ" c={ALARM} rot={-5} size={23} />
					<S x={70} y={225} t={t} a={0.08} size={49}>
						“Gattuso <B c={ALARM}>chỉ biết hò hét</B>, không có chiến thuật nào đâu!”
					</S>
					<BigNum t={t} a={s(1) + 0.05} txt="0–2" y={420} size={310} c={ALARM} />
					<div style={{position: 'absolute', left: 70, top: 755, width: 940, display: 'flex', gap: 18, zIndex: 4}}>
						<div style={{flex: 1, background: '#faf8f2', borderTop: `7px solid ${ALARM}`, padding: '16px 20px', boxShadow: '6px 8px 0 rgba(0,0,0,.18)', opacity: E(t, s(1), s(1) + 0.4)}}>
							<div style={{fontFamily: MONO, fontSize: 18, color: ALARM, fontWeight: 700, letterSpacing: 1.8}}>16/08/2026 · RA MẮT</div>
							<div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 29, color: INK, marginTop: 4}}>Thua Mantova (Serie B)</div>
							<div style={{fontFamily: MONO, fontSize: 17, color: '#555', marginTop: 4}}>Bị loại ngay Cúp Quốc gia Ý</div>
						</div>
						<div style={{flex: 1, background: LAZIO_NAVY, borderTop: `7px solid ${LAZIO_GOLD}`, padding: '16px 20px', boxShadow: '6px 8px 0 rgba(0,0,0,.22)', opacity: E(t, s(2), s(2) + 0.4)}}>
							<div style={{fontFamily: MONO, fontSize: 18, color: LAZIO_GOLD, fontWeight: 700, letterSpacing: 1.8}}>04/2026 · TUYỂN Ý</div>
							<div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 29, color: '#fff', marginTop: 4}}>Lỡ World Cup lần 3</div>
							<div style={{fontFamily: MONO, fontSize: 17, color: '#d1d5db', marginTop: 4}}>Thua luân lưu Bosnia</div>
						</div>
					</div>
					<Circle x={540} y={1405} r={280} c={LAZIO_BLUE} t={t} a={s(0) + 0.12} />
					<Fig src="laz/laz_gattuso.png" sizeKey="laz_gattuso" x={540} y={1845} h={860} t={t} a={s(0) + 0.08} from="up" />
					<Ground y={1845} t={t} a={s(0) + 0.08} />
					<Stamp x={75} y={1185} t={t} a={s(3)} text="BẺ GÃY ĐỊNH KIẾN!" c={GREEN} rot={-7} size={29} />
				</Scene>

				{/* SCENE 2 (lines 4-8): Thực tế 16 trận bất bại · 42 điểm · 40 bàn · Lời tiên tri Scudetto */}
				<Scene t={t} start={s(4)} end={s(9)}>
					<Src x={70} y={106} t={t} a={s(4) + 0.05}>SERIE A 2026/27 · SAU 16 VÒNG (OPTA · SKY SPORTS)</Src>
					<S x={70} y={162} t={t} a={s(4) + 0.1} size={49}>
						CLB <B c={LAZIO_BLUE}>duy nhất bất bại</B> ở 5 giải hàng đầu châu Âu!
					</S>
					<BigNum t={t} a={s(4) + 0.12} txt="42" x={625} w={400} y={335} size={310} c={LAZIO_BLUE} />
					{/* Serie A Standings card */}
					<div style={{position: 'absolute', left: 70, top: 345, width: 575, background: '#faf8f2', padding: '18px 22px', borderTop: `7px solid ${LAZIO_BLUE}`, boxShadow: '8px 10px 0 rgba(0,0,0,.18)', zIndex: 4}}>
						<div style={{fontFamily: MONO, fontSize: 17, fontWeight: 700, letterSpacing: 2, color: '#555', marginBottom: 10}}>BXH SERIE A · 20/12/2026</div>
						{[
							{rk: '1', name: 'LAZIO', rec: '13T·3H·0B', pts: '42', hi: true},
							{rk: '2', name: 'INTER', rec: '11T·4H·1B', pts: '37', hi: false},
							{rk: '3', name: 'AC MILAN', rec: '15 trận', pts: '34', hi: false},
							{rk: '4', name: 'AS ROMA', rec: '15 trận', pts: '33', hi: false},
						].map((row, idx) => (
							<div key={idx} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '9px 12px', marginBottom: 6, background: row.hi ? LAZIO_NAVY : 'transparent', color: row.hi ? '#fff' : INK, fontFamily: MONO, fontSize: 22, fontWeight: row.hi ? 700 : 400}}>
								<span>{row.rk}. {row.name}</span>
								<span style={{fontSize: 18, opacity: 0.8}}>{row.rec}</span>
								<span style={{fontWeight: 700, color: row.hi ? LAZIO_GOLD : INK}}>{row.pts}</span>
							</div>
						))}
					</div>
					<Stat x={70} y={705} label="16 TRẬN BẤT BẠI · HIỆU SỐ +25" val="40–15 BÀN" t={t} a={s(6)} vc={LAZIO_NAVY} bar={LAZIO_BLUE} />
					<Clip x={70} y={850} w={940} t={t} a={s(6) + 0.2} src="OPTA · BEIN SPORTS (18/12/2026)" border={LAZIO_GOLD} rot={-0.8}>
						Chỉ đội thứ <B c={LAZIO_BLUE}>2 trong lịch sử Serie A</B> đạt ≥42 điểm &amp; ≥40 bàn sau 16 vòng (sau <B>Juventus 1949–50</B>).
					</Clip>
					<Clip x={70} y={1085} w={590} t={t} a={s(7)} src="ĐIỀM BÁO SCUDETTO (QUY ĐỔI 3Đ)" border={GREEN} rot={1}>
						Cả <B c={GREEN}>6 đội trước đây</B> đạt 42đ sau 16 vòng đều vô địch cuối mùa!
						<div style={{fontFamily: MONO, fontSize: 17, color: '#555', marginTop: 8}}>Juve ×4 · Milan 92/93 · Inter 06/07</div>
					</Clip>
					<Circle x={815} y={1465} r={220} c={LAZIO_BLUE} t={t} a={s(5)} />
					<Fig src="laz/laz_gattuso.png" sizeKey="laz_gattuso" x={815} y={1845} h={750} t={t} a={s(5)} from="right" />
					<Stamp x={70} y={1425} t={t} a={s(8)} text="CHỈ NHỜ MÁU LỬA?" c={ALARM} rot={-5} size={27} />
					<Ground y={1845} t={t} a={s(5)} />
				</Scene>

				{/* SCENE 3 (lines 9-12): Bằng chứng #1 — Quá khứ bị quên lãng */}
				<Scene t={t} start={s(9)} end={s(13)}>
					<ClubBadge x={70} y={98} t={t} a={s(9) + 0.05} name="BẰNG CHỨNG 1 · QUÁ KHỨ" c={LAZIO_NAVY} crest="none" size={27} />
					<S x={70} y={222} t={t} a={s(9) + 0.1} size={49}>
						Thành tích từng bị <B c={ALARM}>bỏ quên</B> của Gattuso
					</S>
					<div style={{position: 'absolute', left: 70, top: 390, width: 940, display: 'flex', flexDirection: 'column', gap: 22, zIndex: 4}}>
						{[
							{tag: 'AC MILAN · 2018–2019', title: 'Hạng 5 Serie A · Kém C1 đúng 1 điểm', desc: 'Cầm đội trẻ thiếu kinh nghiệm, sát nút Champions League · Tự trả lại €5,5M tiền đền bù', c: ALARM, bg: '#faf8f2', tc: INK, at: s(10)},
							{tag: 'NAPOLI · 2019–2020', title: 'Vô địch Coppa Italia 2020', desc: 'Đánh bại Juventus của Maurizio Sarri 4–2 luân lưu (hòa 0–0) ngay tại Olimpico', c: LAZIO_GOLD, bg: LAZIO_NAVY, tc: '#fff', at: s(11)},
							{tag: 'NAPOLI · 2020–2021', title: '77 điểm · Lại hụt Top 4 đúng 1 điểm', desc: 'Dấu ấn kiểm soát bóng và chuyển trạng thái rõ nét nhưng bị định kiến che khuất', c: LAZIO_BLUE, bg: '#faf8f2', tc: INK, at: s(11) + 2.0},
						].map((card, idx) => {
							const u = E(t, card.at, card.at + 0.45);
							return (
								<div key={idx} style={{background: card.bg, borderLeft: `12px solid ${card.c}`, padding: '22px 26px', boxShadow: '8px 10px 0 rgba(0,0,0,.18)', opacity: u, transform: `translateX(${(1 - u) * 56}px)`}}>
									<div style={{fontFamily: MONO, fontSize: 19, fontWeight: 700, letterSpacing: 2.2, color: idx === 1 ? LAZIO_GOLD : card.c}}>{card.tag}</div>
									<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 36, color: card.tc, marginTop: 4}}>{card.title}</div>
									<div style={{fontFamily: MONO, fontSize: 19, color: idx === 1 ? '#e5e7eb' : '#444', marginTop: 8, lineHeight: 1.35}}>{card.desc}</div>
								</div>
							);
						})}
					</div>
					<BigNum t={t} a={s(10) + 0.2} txt="-1" x={40} w={420} y={1080} size={310} c={ALARM} />
					<Stamp x={70} y={1455} t={t} a={s(12)} text="KHÔNG HỀ NGẪU NHIÊN!" c={GREEN} rot={-5} size={27} />
					<Circle x={770} y={1470} r={220} c={LAZIO_BLUE} t={t} a={s(10)} />
					<Fig src="laz/laz_gattuso.png" sizeKey="laz_gattuso" x={770} y={1845} h={750} t={t} a={s(10)} from="right" />
					<Ground y={1845} t={t} a={s(10)} />
				</Scene>

				{/* SCENE 4 (lines 13-16): Bằng chứng #2 — Chiến thuật 4-3-3 & Thủ môn Christos Mandas */}
				<Scene t={t} start={s(13)} end={s(17)}>
					<Src x={70} y={106} t={t} a={s(13) + 0.05}>BẰNG CHỨNG 2 · VNEXPRESS · CORRIERE DELLO SPORT</Src>
					<S x={70} y={162} t={t} a={s(13) + 0.1} size={48}>
						<B c={LAZIO_BLUE}>4-3-3 trực diện</B> &amp; thủ môn phát động bóng
					</S>
					<LazioPitch433 t={t} a={s(13) + 0.15} y={320} />
					<Stat x={70} y={960} label="DERBY ROMA 2–1 (13/12) · QUÃNG ĐƯỜNG CHẠY" val="121 KM (+6)" t={t} a={s(14)} vc={LAZIO_NAVY} bar={ALARM} />
					<Clip x={70} y={1125} w={480} t={t} a={s(15)} src="THỦ MÔN CHRISTOS MANDAS" border={LAZIO_GOLD} rot={-1.2}>
						Chạm bóng <B c={LAZIO_BLUE}>54 lần</B> (nhiều nhất đội), <B c={LAZIO_GOLD}>19 chuyền</B> vào 1/3 cuối sân đối thủ!
					</Clip>
					<Circle x={805} y={1510} r={210} c={LAZIO_GOLD} t={t} a={s(15) + 0.1} />
					<Fig src="laz/laz_mandas.png" sizeKey="laz_mandas" x={805} y={1845} h={610} t={t} a={s(15) + 0.1} from="right" />
					<Arrow d="M 650 1300 Q 520 1120 350 910" t={t} a={s(15) + 0.35} c={LAZIO_GOLD} w={8} />
					<Stamp x={70} y={1515} t={t} a={s(16)} text="KÈM NGƯỜI 1–1 TOÀN SÂN" c={LAZIO_NAVY} rot={-4} size={25} />
					<Ground y={1845} t={t} a={s(14)} />
				</Scene>

				{/* SCENE 5 (lines 17-19): Bằng chứng #3 — Luật phạt €3.000 & Hồi sinh Tijjani Noslin */}
				<Scene t={t} start={s(17)} end={s(20)}>
					<ClubBadge x={70} y={98} t={t} a={s(17) + 0.05} name="BẰNG CHỨNG 3 · CON NGƯỜI" c={LAZIO_BLUE} crest="none" size={27} />
					<S x={70} y={220} t={t} a={s(17) + 0.1} size={49}>
						Quản trị dị biệt: phạt <B c={ALARM}>3.000 euro</B> &amp; đánh thức <B>Noslin</B>
					</S>
					<Clip x={70} y={400} w={940} t={t} a={s(17) + 0.2} src="TRUNG TÂM FORMELLO · TRƯỚC DERBY ROMA" border={LAZIO_NAVY} rot={-1}>
						Ai nhắc tên <B c={ALARM}>Roma</B> trước trận Atalanta → nộp phạt <B>€3.000</B>! Tắt kênh thể thao ở nhà ăn, bật nhạc giảm căng thẳng.
					</Clip>
					<Stat x={70} y={685} label="TIJJANI NOSLIN · 14 TRẬN SERIE A" val="7B + 5KT" t={t} a={s(18)} vc={LAZIO_BLUE} bar={GREEN} />
					<Stat x={70} y={835} label="THU HỒI BÓNG SÂN ĐỐI THỦ (FOOTNEWS)" val="26 (#2 GIẢI)" t={t} a={s(18) + 0.5} vc={GREEN} bar={LAZIO_GOLD} />
					<BigNum t={t} a={s(18) + 0.15} txt="#14" x={50} w={420} y={1080} size={290} c={LAZIO_BLUE} />
					<div style={{position: 'absolute', left: 70, top: 1410, width: 410, fontFamily: SERIF, fontSize: 33, lineHeight: 1.3, color: INK, opacity: E(t, s(19), s(19) + 0.4), zIndex: 4}}>
						Hè 2026 đòi ra đi vì dự bị → Gattuso giữ lại đá trung phong và biến anh thành vũ khí số 1!
					</div>
					<Circle x={755} y={1450} r={240} c={LAZIO_BLUE} t={t} a={s(18) + 0.1} />
					<Fig src="laz/laz_noslin.png" sizeKey="laz_noslin" x={755} y={1845} h={790} t={t} a={s(18) + 0.1} from="right" />
					<Stamp x={70} y={1685} t={t} a={s(19) + 0.25} text="HỒI SINH NGOẠN MỤC" c={GREEN} rot={-3} size={25} />
					<Ground y={1845} t={t} a={s(18)} />
				</Scene>

				{/* SCENE 6 (lines 20-23): Cú lật 2/3 — Chuỗi thắng đậm vs Cảnh báo xG / xGA */}
				<Scene t={t} start={s(20)} end={s(24)}>
					<ClubBadge x={70} y={98} t={t} a={s(20) + 0.05} name="CÚ LẬT · SỐ LIỆU NGẦM" c={ALARM} crest="none" size={27} />
					<S x={70} y={220} t={t} a={s(20) + 0.1} size={48}>
						Thắng lớn liên tiếp — nhưng <B c={ALARM}>xGA đang báo động!</B>
					</S>
					{/* Statement wins strip */}
					<div style={{position: 'absolute', left: 70, top: 385, width: 940, display: 'flex', gap: 14, zIndex: 4, opacity: E(t, s(20), s(20) + 0.35)}}>
						{[
							{m: 'VS JUVENTUS', sc: '3–0', note: 'Sân khách'},
							{m: 'DERBY ROMA', sc: '2–1', note: '13/12/2026'},
							{m: 'VS FROSINONE', sc: '6–2', note: '18/12/2026'},
						].map((it, idx) => (
							<div key={idx} style={{flex: 1, background: LAZIO_NAVY, borderTop: `6px solid ${LAZIO_GOLD}`, padding: '14px 16px', textAlign: 'center', boxShadow: '6px 8px 0 rgba(0,0,0,.18)'}}>
								<div style={{fontFamily: MONO, fontSize: 16, color: LAZIO_GOLD, fontWeight: 700}}>{it.m}</div>
								<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 44, color: '#fff', marginTop: 2}}>{it.sc}</div>
								<div style={{fontFamily: MONO, fontSize: 15, color: '#d1d5db'}}>{it.note}</div>
							</div>
						))}
					</div>
					{/* xGA & xG bar comparisons */}
					<div style={{position: 'absolute', left: 70, top: 565, width: 940, background: '#faf8f2', padding: '22px 26px', borderTop: `7px solid ${ALARM}`, boxShadow: '8px 12px 0 rgba(0,0,0,.18)', zIndex: 4}}>
						<div style={{fontFamily: MONO, fontSize: 18, fontWeight: 700, letterSpacing: 2, color: '#555', marginBottom: 14}}>13 VÒNG ĐẦU · BÀN THUA THỰC TẾ VS KỲ VỌNG (xGA)</div>
						{[
							{name: 'THỦNG LƯỚI THỰC TẾ', val: '10 bàn', pct: 51, c: GREEN, at: s(21) + 0.1},
							{name: 'BÀN THUA KỲ VỌNG (xGA)', val: '19,54 xGA', pct: 100, c: ALARM, at: s(21) + 0.35},
						].map((row, idx) => (
							<div key={idx} style={{marginBottom: idx === 0 ? 16 : 0}}>
								<div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontSize: 21, fontWeight: 700, color: row.c}}>
									<span>{row.name}</span><span>{row.val}</span>
								</div>
								<div style={{height: 24, background: '#e5e5e0', marginTop: 6}}>
									<div style={{height: '100%', background: row.c, width: `${row.pct * E(t, row.at, row.at + 0.7)}%`}} />
								</div>
							</div>
						))}
					</div>
					<div style={{position: 'absolute', left: 70, top: 830, width: 940, display: 'flex', gap: 18, zIndex: 4}}>
						<div style={{flex: 1, background: '#faf8f2', borderLeft: `10px solid ${LAZIO_GOLD}`, padding: '16px 20px', boxShadow: '6px 8px 0 rgba(0,0,0,.16)', opacity: E(t, s(22), s(22) + 0.4)}}>
							<div style={{fontFamily: MONO, fontSize: 17, color: '#555', fontWeight: 700}}>FROSINONE 2–6 LAZIO (xG)</div>
							<div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 38, color: INK, marginTop: 4}}>2,81 vs 2,69</div>
							<div style={{fontFamily: MONO, fontSize: 17, color: ALARM, marginTop: 4}}>Chỉ hơn +0,12 xG!</div>
						</div>
						<div style={{flex: 1, background: '#faf8f2', borderLeft: `10px solid ${INTER_BLUE}`, padding: '16px 20px', boxShadow: '6px 8px 0 rgba(0,0,0,.16)', opacity: E(t, s(23), s(23) + 0.4)}}>
							<div style={{fontFamily: MONO, fontSize: 17, color: INTER_BLUE, fontWeight: 700}}>OPTA DỰ BÁO SCUDETTO</div>
							<div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 38, color: INK, marginTop: 4}}>Inter 40,3%</div>
							<div style={{fontFamily: MONO, fontSize: 17, color: LAZIO_BLUE, marginTop: 4}}>Lazio chỉ 26,6%</div>
						</div>
					</div>
					<BigNum t={t} a={s(21) + 0.3} txt="19,5" x={40} w={500} y={1100} size={250} c={ALARM} />
					<Stamp x={70} y={1420} t={t} a={s(21)} text="KHOAN VỘI PHONG THÁNH!" c={ALARM} rot={-5} size={25} />
					<Circle x={810} y={1480} r={215} c={LAZIO_NAVY} t={t} a={s(22)} />
					<Fig src="laz/laz_gattuso.png" sizeKey="laz_gattuso" x={810} y={1845} h={735} t={t} a={s(22)} from="right" />
					<Ground y={1845} t={t} a={s(22)} />
				</Scene>

				{/* SCENE 7 (lines 24-26): Siêu cúp Ý Inter vs Lazio (03h00 23/12) & Nhận định 90+ */}
				<Scene t={t} start={s(24)} end={D - 3.0}>
					<ClubBadge x={70} y={96} t={t} a={s(24) + 0.05} name="SIÊU CÚP · 03:00 23/12" c={LAZIO_NAVY} crest="lazio" size={24} />
					<ClubBadge x={720} y={96} t={t} a={s(24) + 0.15} name="INTER" c={INTER_BLUE} crest="inter" rot={3} size={24} />
					<S x={70} y={222} t={t} a={s(24) + 0.12} size={48}>
						Bài kiểm tra tối thượng: <B c={LAZIO_BLUE}>Gattuso</B> đối đầu <B c={INTER_BLUE}>Cristian Chivu</B>
					</S>
					<Clip x={70} y={395} w={940} t={t} a={s(25)} src="CRISTIAN CHIVU (21/12/2026)" border={INTER_BLUE} rot={-1}>
						“Lazio là đội bóng <B c={LAZIO_BLUE}>duy nhất ở châu Âu còn bất bại</B> và đặc biệt nguy hiểm khi tấn công.”
					</Clip>
					<Clip x={70} y={625} w={940} t={t} a={s(25) + 1.4} src="GENNARO GATTUSO (18–21/12/2026)" border={LAZIO_BLUE} rot={1}>
						“Chuyện Scudetto chỉ là <B c={ALARM}>tán gẫu ở quán rượu</B>. Tôi từng ăn nhiều cú tát, nhưng tôi đã làm được vài điều tốt!”
					</Clip>
					<S x={70} y={885} t={t} a={s(26)} size={48}>
						90+ kết luận: anh em tin Lazio sẽ <B c={LAZIO_BLUE}>nâng Siêu cúp Ý</B> hay <B c={INTER_BLUE}>gục ngã trước Inter</B>?
					</S>
					{/* Face-off VS stage */}
					<Circle x={265} y={1450} r={225} c={LAZIO_BLUE} t={t} a={s(24) + 0.15} />
					<Fig src="laz/laz_gattuso.png" sizeKey="laz_gattuso" x={265} y={1845} h={770} t={t} a={s(24) + 0.15} from="left" />
					<Circle x={795} y={1445} r={225} c={INTER_BLUE} t={t} a={s(24) + 0.25} />
					<Fig src="laz/laz_chivu.png" sizeKey="laz_chivu" x={795} y={1845} h={800} t={t} a={s(24) + 0.25} from="right" />
					<div style={{position: 'absolute', left: '50%', top: 1365, transform: 'translate(-50%, -50%) rotate(-8deg)', background: '#fff', color: INK, border: `6px solid ${INK}`, padding: '12px 26px', fontFamily: MONO, fontWeight: 700, fontSize: 54, letterSpacing: 4, boxShadow: '8px 10px 0 rgba(0,0,0,.25)', zIndex: 6, opacity: E(t, s(24) + 0.35, s(24) + 0.7)}}>
						VS
					</div>
					<Ground y={1845} t={t} a={s(24) + 0.15} />
				</Scene>
			</Paper>

			{/* Channel logo top-right 92px */}
			<Img src={staticFile('mu/logo.png')} style={{position: 'absolute', right: 36, top: 30, width: 92, height: 92, borderRadius: '50%', opacity: 0.92 * (1 - E(t, D - 3.1, D - 2.8)), zIndex: 10}} />

			{/* Source disclaimer */}
			<div style={{position: 'absolute', right: 36, bottom: 50, fontFamily: MONO, fontSize: 15, color: '#666', opacity: E(t, D - 10, D - 9.5) * (1 - E(t, D - 3.1, D - 2.8)), zIndex: 10}}>
				hình minh hoạ · nguồn: VnExpress, beIN SPORTS, Opta, Football Italia, Goal, Sky Sports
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
						Đăng ký để không bỏ lỡ <b style={{fontStyle: 'italic', color: LAZIO_BLUE}}>bên kia bảng tỷ số</b>
					</div>
				</Paper>
			</AbsoluteFill>

			{/* Film grain */}
			<AbsoluteFill style={{opacity: 0.06, mixBlendMode: 'multiply', pointerEvents: 'none', zIndex: 14}}>
				<Img src={staticFile(`tex/noise${Math.floor(f / 3) % 4}.png`)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
			</AbsoluteFill>

			<AbsoluteFill style={{background: '#000', opacity: E(t, D - 0.5, D - 0.05), zIndex: 15, pointerEvents: 'none'}} />

			{/* VieNeu-TTS Hai Dang Voice (Natural 1.15x, PLAYBACK = 1.0) */}
			<Audio src={staticFile('laz/voice.wav')} playbackRate={PLAYBACK} />
		</AbsoluteFill>
	);
};
