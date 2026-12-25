import React from 'react';
import {AbsoluteFill, Audio, Img, interpolate, staticFile, useCurrentFrame, Easing} from 'remotion';
import SIZES from './hul_sizes.json';
import '@fontsource/playfair-display/vietnamese-400.css';
import '@fontsource/playfair-display/latin-400.css';
import '@fontsource/playfair-display/vietnamese-700-italic.css';
import '@fontsource/playfair-display/latin-700-italic.css';
import '@fontsource/jetbrains-mono/vietnamese-400.css';
import '@fontsource/jetbrains-mono/latin-400.css';
import '@fontsource/jetbrains-mono/vietnamese-700.css';
import '@fontsource/jetbrains-mono/latin-700.css';

// 90+ · Tập 12: 31,5% cầm bóng, thắng MU, Brighton, Tottenham: Bí ẩn phá luật của Hull City!
// Khung #7 "Bí ẩn phá luật" (Athletic Interest) — không lặp 3 tập gần nhất (#8 Chelsea-Villa, #10 Real Madrid, #5 Liverpool)
// Thumbnail: navy (Poster Navy Halftone kinh điển) + accent #E08E00 (vàng hổ phách Hull City Tigers)
// QUY TẮC TỐC ĐỘ: KHÓA CỨNG PLAYBACK = 1.0 (SPD = 1.15x từ tts_build.py)
const PLAYBACK = 1.0;
const SPD = 1.15 * PLAYBACK;
const T0: [number, number][] = [
	[0.0, 6.056], [6.376, 12.046], [12.366, 18.785], [19.105, 26.913],
	[27.233, 33.356], [33.676, 40.747], [41.067, 46.733], [47.053, 54.558],
	[54.878, 60.102], [60.422, 66.873], [67.192, 75.158], [75.478, 82.768],
	[83.088, 90.753], [91.073, 99.945], [100.265, 106.028], [106.348, 114.033],
	[114.353, 122.161], [122.481, 130.53], [130.85, 138.228], [138.548, 146.873],
	[147.193, 152.192], [152.512, 160.445], [160.765, 167.507], [167.827, 174.709],
	[175.029, 181.813], [182.133, 190.092], [190.412, 198.49],
];
const T = T0.map(([a, b]) => [a / SPD, b / SPD]);
export const HUL_DUR = Math.round((198.49 / SPD + 3.29) * 30) / 30; // ~175.9s (160-180s Shorts, PLAYBACK=1.0!)

const W = 1080, H = 1920;
const SERIF = 'Playfair Display', MONO = 'JetBrains Mono';
const INK = '#141414';
const AMBER = '#E08E00';
const AMBER_LT = '#F5A623';
const NAVY = '#182756';
const LFC = '#C8102E';
const PINK_GK = '#C95A75';
const GREEN = '#2E7D32';
const ALARM = '#C62828';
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

const HullCrest: React.FC<{size?: number}> = ({size = 38}) => (
	<svg width={size} height={size} viewBox="0 0 100 100" style={{display: 'inline-block', verticalAlign: 'middle', flexShrink: 0}}>
		<path d="M50 6 L84 18 L80 62 C76 80 62 90 50 96 C38 90 24 80 20 62 L16 18 Z" fill={AMBER} stroke={INK} strokeWidth="4.5" />
		<path d="M24 30 L76 30 M25 46 L75 46 M28 62 L72 62" stroke={INK} strokeWidth="5" opacity="0.26" />
		<text x="50" y="55" textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize="24" fill={INK} letterSpacing="-1">HUL</text>
		<text x="50" y="77" textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize="13" fill={INK} letterSpacing="1">1904</text>
	</svg>
);

const ClubBadge: React.FC<{x: number; y: number; t: number; a: number; name: string; c: string; tc?: string; rot?: number; size?: number; crest?: boolean}> = ({x, y, t, a, name, c, tc = '#f5f1e8', rot = -2.2, size = 20, crest = false}) => {
	const u = E(Math.floor(t * 12) / 12, a, a + 0.3, Easing.out(Easing.back(2.2)));
	return (
		<div style={{position: 'absolute', left: x, top: y, transform: `rotate(${rot}deg) scale(${u})`, transformOrigin: '0 50%', opacity: Math.min(1, u), zIndex: 5, background: c, padding: `${size * 0.28}px ${size * 0.54}px`, boxShadow: '7px 9px 0 rgba(0,0,0,.26)', overflow: 'hidden', display: 'flex', alignItems: 'center', gap: 10}}>
			<div style={{position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(0,0,0,.18) 1.2px, transparent 1.5px)', backgroundSize: '6px 6px'}} />
			{crest && <span style={{position: 'relative'}}><HullCrest size={size * 1.45} /></span>}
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

const BigNum: React.FC<{t: number; a: number; txt: string; y?: number; x?: number; w?: number; size?: number; c?: string; op?: number}> = ({t, a, txt, y = 390, x = 0, w = W, size = 300, c = AMBER, op = 0.94}) => {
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

const S: React.FC<{x: number; y: number; t: number; a: number; size?: number; c?: string; w?: number; children: React.ReactNode}> = ({x, y, t, a, size = 44, c = INK, w = 940, children}) => {
	const u = E(t, a, a + 0.42);
	return (
		<div style={{position: 'absolute', left: x, top: y, width: w, fontFamily: SERIF, fontSize: size, color: c, lineHeight: 1.18, opacity: Math.min(1, u * 2), clipPath: `inset(-20% ${(1 - u) * 100}% -20% 0)`, transform: `translateX(${(1 - u) * -32}px)`, zIndex: 4}}>
			{children}
		</div>
	);
};
const B: React.FC<{children: React.ReactNode; c?: string}> = ({children, c = AMBER}) => <b style={{fontWeight: 700, fontStyle: 'italic', color: c}}>{children}</b>;

const Stat: React.FC<{x: number; y: number; label: string; val: string; t: number; a: number; w?: number; vc?: string; bar?: string; pct?: number}> = ({x, y, label, val, t, a, w = 940, vc = AMBER, bar = NAVY, pct = 1}) => {
	const u = E(t, a, a + 0.4);
	return (
		<div style={{position: 'absolute', left: x, top: y, width: w, opacity: u, transform: `translateX(${(1 - u) * -28}px)`, zIndex: 4}}>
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

const Stamp: React.FC<{x: number; y: number; t: number; a: number; text: string; c?: string; rot?: number; size?: number}> = ({x, y, t, a, text, c = ALARM, rot = -6, size = 24}) => {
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

const Arrow: React.FC<{d: string; t: number; a: number; dur?: number; c?: string; w?: number}> = ({d, t, a, dur = 0.7, c = NAVY, w = 8}) => {
	const u = E(t, a, a + dur, Easing.out(Easing.cubic));
	if (u <= 0) return null;
	return (
		<svg width={W} height={H} style={{position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 5}}>
			<path d={d} fill="none" stroke={c} strokeWidth={w} strokeDasharray="18 14" strokeLinecap="round" opacity={u} style={{clipPath: `inset(0 ${(1 - u) * 100}% 0 0)`}} />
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

// Hub 3 mảnh ghép "Bí ẩn Bầy Hổ"
const MysteryHub: React.FC<{t: number; a: number; checked?: number}> = ({t, a, checked = 0}) => {
	const items = [
		{idx: '01', name: 'TZOLAKIS #19', sub: '81% cứu thua', c: PINK_GK, img: 'hul/hul_tzolakis.png', key: 'hul_tzolakis'},
		{idx: '02', name: 'JAKIROVIĆ', sub: '5-3-2 · 65 dài', c: NAVY, img: 'hul/hul_jakirovic.png', key: 'hul_jakirovic'},
		{idx: '03', name: 'SONG SÁT', sub: 'McBurnie · Belloumi', c: AMBER, img: 'hul/hul_mcburnie.png', key: 'hul_mcburnie'},
	];
	return (
		<div style={{position: 'absolute', left: 50, top: 430, width: 980, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', zIndex: 4}}>
			{items.map((it, i) => {
				const u = E(t, a + i * 0.14, a + 0.5 + i * 0.14, Easing.out(Easing.back(1.5)));
				const isDone = checked > i;
				return (
					<div key={it.idx} style={{width: 300, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: u, transform: `scale(${lerp(0.8, 1, u)})`}}>
						<div style={{position: 'relative', width: 255, height: 255, borderRadius: '50%', background: it.c, border: `8px solid ${isDone ? GREEN : INK}`, boxShadow: '10px 12px 0 rgba(0,0,0,.22)', overflow: 'hidden', display: 'flex', alignItems: 'flex-end', justifyContent: 'center'}}>
							<Img src={staticFile(it.img)} style={{height: 280, transform: 'translateY(42px)'}} />
							{isDone && (
								<div style={{position: 'absolute', inset: 0, background: 'rgba(46,125,50,0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
									<div style={{background: GREEN, color: '#fff', fontFamily: MONO, fontWeight: 700, fontSize: 32, padding: '8px 18px', border: '4px solid #fff', transform: 'rotate(-8deg)'}}>CHECK ✓</div>
								</div>
							)}
						</div>
						<div style={{marginTop: 18, background: INK, color: AMBER_LT, fontFamily: MONO, fontWeight: 700, fontSize: 18, padding: '4px 12px', letterSpacing: 2}}>MẢNH {it.idx}</div>
						<div style={{marginTop: 8, fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 31, color: INK, textAlign: 'center'}}>{it.name}</div>
						<div style={{fontFamily: MONO, fontSize: 17, color: '#444', marginTop: 4, textAlign: 'center'}}>{it.sub}</div>
					</div>
				);
			})}
		</div>
	);
};

// Sân chiến thuật minh họa khối 3-5-2 <-> 5-3-2 và phất bóng dài #1 giải (65/trận)
const HullPitch: React.FC<{t: number; a: number; y?: number}> = ({t, a, y = 370}) => {
	const u = E(t, a, a + 0.45);
	const ballU = E(t, a + 0.5, a + 1.6);
	return (
		<div style={{position: 'absolute', left: 70, top: y, width: 940, height: 610, opacity: u, zIndex: 3, perspective: 2000}}>
			<div style={{width: '100%', height: '100%', background: '#0E2E26', border: `6px solid ${INK}`, boxShadow: '12px 16px 0 rgba(0,0,0,.22)', transform: 'rotateX(22deg)', transformOrigin: '50% 60%', position: 'relative', overflow: 'hidden'}}>
				<svg viewBox="0 0 940 610" width="940" height="610">
					<rect x="34" y="34" width="872" height="542" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="4" />
					<line x1="34" y1="305" x2="906" y2="305" stroke="rgba(255,255,255,0.4)" strokeWidth="4" />
					<circle cx="470" cy="305" r="78" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="4" />
					<rect x="245" y="448" width="450" height="128" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="4" />
					<rect x="355" y="524" width="230" height="52" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="4" />
					<rect x="245" y="34" width="450" height="128" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="4" />
					<text x="470" y="598" textAnchor="middle" fontFamily={MONO} fontSize="15" fill="rgba(255,255,255,0.6)" letterSpacing="3">SƠ ĐỒ MINH HOẠ · 5-3-2 KÍN KẼ → PHẤT BÓNG DÀI</text>

					{/* Back 5 compact block */}
					<line x1="120" y1="435" x2="820" y2="435" stroke={AMBER_LT} strokeWidth="3" strokeDasharray="8 8" opacity="0.55" />
					{[
						{cx: 155, cy: 405, l: 'WB'},
						{cx: 310, cy: 455, l: 'CB'},
						{cx: 470, cy: 465, l: 'CB'},
						{cx: 630, cy: 455, l: 'CB'},
						{cx: 785, cy: 405, l: 'WB'},
					].map((p) => (
						<g key={p.cx}>
							<circle cx={p.cx} cy={p.cy} r="22" fill={AMBER} stroke={INK} strokeWidth="4" />
							<text x={p.cx} y={p.cy + 6} textAnchor="middle" fontFamily={MONO} fontWeight="700" fontSize="14" fill={INK}>{p.l}</text>
						</g>
					))}

					{/* Midfield 3 */}
					{[290, 470, 650].map((cx) => (
						<g key={cx}>
							<circle cx={cx} cy={345} r="22" fill={INK} stroke={AMBER_LT} strokeWidth="4" />
							<text x={cx} y={351} textAnchor="middle" fontFamily={MONO} fontWeight="700" fontSize="14" fill={AMBER_LT}>CM</text>
						</g>
					))}

					{/* GK Tzolakis */}
					<circle cx={470} cy={538} r="24" fill={PINK_GK} stroke="#FFFFFF" strokeWidth="4" />
					<text x={470} y={544} textAnchor="middle" fontFamily={MONO} fontWeight="700" fontSize="14" fill="#FFFFFF">19</text>

					{/* Front 2 direct outlet */}
					<circle cx={380} cy={170} r="26" fill={AMBER} stroke="#FFFFFF" strokeWidth="4" />
					<text x={380} y={177} textAnchor="middle" fontFamily={MONO} fontWeight="700" fontSize="17" fill={INK}>9</text>
					<text x={380} y={132} textAnchor="middle" fontFamily={MONO} fontWeight="700" fontSize="16" fill="#FDE68A">McBURNIE</text>

					<circle cx={595} cy={185} r="26" fill={AMBER} stroke="#FFFFFF" strokeWidth="4" />
					<text x={595} y={192} textAnchor="middle" fontFamily={MONO} fontWeight="700" fontSize="17" fill={INK}>10</text>
					<text x={595} y={147} textAnchor="middle" fontFamily={MONO} fontWeight="700" fontSize="16" fill="#FDE68A">BELLOUMI</text>

					{/* Long ball arcs */}
					<path d="M 470 515 Q 250 320 368 198" fill="none" stroke="#FBBF24" strokeWidth="7" strokeDasharray="16 12" opacity={ballU} />
					<path d="M 405 170 Q 495 145 568 178" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeDasharray="10 8" opacity={ballU} />
					<rect x="65" y="65" width="335" height="44" fill="rgba(20,20,20,0.85)" />
					<text x="82" y="94" fontFamily={MONO} fontWeight="700" fontSize="20" fill={AMBER_LT}>65 BÓNG DÀI / TRẬN (#1 PL)</text>
				</svg>
			</div>
		</div>
	);
};

export const HULVideo: React.FC = () => {
	const f = useCurrentFrame();
	const t = f / 30;
	const D = HUL_DUR;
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
				{/* SCENE 1 (lines 0-4): Hook không có X,Y,Z -> 31,5% -> #9 trên Chelsea -> 3 trận 2-0 -> Hub */}
				<Scene t={t} start={0} end={s(5)}>
					<ClubBadge x={70} y={88} t={t} a={0.05} name="HULL CITY · 25/12/2026" c={INK} tc={AMBER_LT} crest size={19} />
					<Stamp x={595} y={95} t={t} a={r(0, 0.15)} text="KHUNG #7 · BÍ ẨN" c={AMBER} rot={2.5} size={18} />

					{t < s(1) && (
						<>
							<div style={{position: 'absolute', left: 70, top: 225, width: 940, display: 'flex', gap: 16, zIndex: 4}}>
								{['✗ KHÔNG BÓNG', '✗ KHÔNG CHUYỀN', '✗ KHÔNG SIÊU SAO'].map((lbl, idx) => (
									<div key={lbl} style={{flex: 1, background: ALARM, color: '#fff', fontFamily: MONO, fontWeight: 700, fontSize: 19, padding: '14px 10px', textAlign: 'center', boxShadow: '6px 8px 0 rgba(0,0,0,.2)', opacity: E(t, 0.1 + idx * 0.25, 0.45 + idx * 0.25), transform: `rotate(${idx === 1 ? 1.5 : -1.5}deg)`}}>
										{lbl}
									</div>
								))}
							</div>
							<S x={70} y={355} t={t} a={0.4} size={48}>
								Vậy mà <B c={AMBER}>Hull City</B> vẫn đang bay cao tại <B c={NAVY}>Ngoại hạng Anh!</B>
							</S>
							<Circle x={540} y={1420} r={265} c={AMBER} t={t} a={0.18} />
							<Fig src="hul/hul_tzolakis.png" sizeKey="hul_tzolakis" x={540} y={1845} h={870} t={t} a={0.18} from="up" />
						</>
					)}

					{t >= s(1) && t < s(2) && (
						<>
							<BigNum t={t} a={s(1)} txt="31,5%" y={240} size={275} c={ALARM} />
							<S x={70} y={555} t={t} a={s(1) + 0.15} size={46}>
								Kiểm soát bóng <B c={ALARM}>thấp nhất</B> trong <B c={NAVY}>96 CLB</B> thuộc 5 giải hàng đầu châu Âu!
							</S>
							<Stat x={70} y={760} label="Trung bình kiểm soát bóng PL 26/27" val="31,5%" t={t} a={s(1) + 0.25} vc={ALARM} bar={ALARM} pct={0.315} />
							<div style={{position: 'absolute', left: 70, top: 890, fontFamily: MONO, fontSize: 18, color: '#555'}}>Nguồn: Statz AI / FotMob (16 vòng) · Sofascore 32,1% (#96/96 châu Âu)</div>
							<Circle x={540} y={1460} r={220} c={NAVY} t={t} a={s(1) + 0.1} />
							<Fig src="hul/hul_jakirovic.png" sizeKey="hul_jakirovic" x={540} y={1845} h={790} t={t} a={s(1) + 0.1} from="left" />
						</>
					)}

					{t >= s(2) && t < s(3) && (
						<>
							<S x={70} y={205} t={t} a={s(2)} size={45}>
								Tân binh lên hạng sau <B c={AMBER}>9 năm</B> — xếp trên cả <B c={NAVY}>Chelsea!</B>
							</S>
							<div style={{position: 'absolute', left: 70, top: 380, width: 940, zIndex: 4}}>
								<div style={{background: '#faf8f2', padding: '18px 24px', borderLeft: `12px solid ${AMBER}`, boxShadow: '10px 12px 0 rgba(0,0,0,.2)', marginBottom: 20, opacity: E(t, s(2) + 0.1, s(2) + 0.45)}}>
									<div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
										<span style={{fontFamily: MONO, fontWeight: 700, fontSize: 28, color: INK}}>#9 · HULL CITY</span>
										<span style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 52, color: AMBER}}>24 điểm</span>
									</div>
									<div style={{fontFamily: MONO, fontSize: 19, color: '#444', marginTop: 6}}>16 vòng · 6 thắng · 6 hòa · 4 thua · 22–16 (+6)</div>
								</div>
								<div style={{background: '#f2f2f0', padding: '18px 24px', borderLeft: `12px solid #034694`, boxShadow: '8px 10px 0 rgba(0,0,0,.14)', opacity: E(t, s(2) + 0.3, s(2) + 0.65)}}>
									<div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
										<span style={{fontFamily: MONO, fontWeight: 700, fontSize: 26, color: '#444'}}>#10 · CHELSEA</span>
										<span style={{fontFamily: SERIF, fontWeight: 700, fontSize: 46, color: '#034694'}}>23 điểm</span>
									</div>
									<div style={{fontFamily: MONO, fontSize: 18, color: '#666', marginTop: 6}}>16 vòng · 7 thắng · 2 hòa · 7 thua · (+1)</div>
								</div>
							</div>
							<Circle x={540} y={1460} r={220} c={AMBER} t={t} a={s(2) + 0.15} />
							<Fig src="hul/hul_mcburnie.png" sizeKey="hul_mcburnie" x={540} y={1845} h={800} t={t} a={s(2) + 0.15} from="right" />
						</>
					)}

					{t >= s(3) && t < s(4) && (
						<>
							<S x={70} y={205} t={t} a={s(3)} size={45}>
								Bất bại tại <B c={AMBER}>MKM Stadium</B>: 3 thắng · 5 hòa · 0 thua
							</S>
							<div style={{position: 'absolute', left: 70, top: 375, width: 940, display: 'flex', flexDirection: 'column', gap: 18, zIndex: 4}}>
								{[
									{opp: 'MANCHESTER UNITED', sc: '2 – 0', dt: '22/08/2026 · Vòng 1'},
									{opp: 'BRIGHTON', sc: '2 – 0', dt: '22/11/2026 · Vòng 11'},
									{opp: 'TOTTENHAM', sc: '2 – 0', dt: '14/12/2026 · Vòng 15'},
								].map((m, idx) => (
									<div key={m.opp} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: INK, color: '#fff', padding: '18px 26px', borderLeft: `12px solid ${AMBER}`, boxShadow: '10px 10px 0 rgba(0,0,0,.2)', opacity: E(t, s(3) + idx * 0.25, s(3) + 0.4 + idx * 0.25)}}>
										<div>
											<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 23, color: AMBER_LT}}>HULL vs {m.opp}</div>
											<div style={{fontFamily: MONO, fontSize: 16, color: '#ccc', marginTop: 4}}>{m.dt}</div>
										</div>
										<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 44, color: '#fff', background: AMBER, padding: '4px 18px'}}>{m.sc}</div>
									</div>
								))}
							</div>
							{/* Tái sử dụng thư viện 90+ Cloud */}
							<Circle x={280} y={1485} r={175} c={ALARM} t={t} a={s(3) + 0.15} />
							<Circle x={800} y={1485} r={175} c={NAVY} t={t} a={s(3) + 0.3} />
							<Fig src="mup/mup_pochettino.png" sizeKey="mup_pochettino" x={280} y={1845} h={690} t={t} a={s(3) + 0.15} from="left" dim={0.45} />
							<Fig src="bha/bha_hurzeler.png" sizeKey="bha_hurzeler" x={800} y={1845} h={690} t={t} a={s(3) + 0.3} from="right" dim={0.45} />
						</>
					)}

					{t >= s(4) && (
						<>
							<div style={{position: 'absolute', left: 70, top: 215, width: 940, textAlign: 'center', zIndex: 4}}>
								<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 20, letterSpacing: 4, color: AMBER}}>GIẢI MÃ 3 MẢNH GHÉP</div>
								<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 72, color: INK, lineHeight: 1.08, marginTop: 6}}>
									“Bí ẩn Bầy Hổ”
								</div>
							</div>
							<MysteryHub t={t} a={s(4)} checked={0} />
							<Stamp x={200} y={1080} t={t} a={s(4) + 0.55} text="CÓ SỐNG SÓT QUA BOXING DAY?" c={LFC} rot={-2.5} size={26} />
						</>
					)}
					<Ground y={1845} t={t} a={0.08} />
				</Scene>

				{/* SCENE 2 (lines 5-9): Trở lại sau 9 năm -> Bị xếp xuống hạng -> Chuyền 68% -> Dẫn vào mảnh 1 */}
				<Scene t={t} start={s(5)} end={s(10)}>
					<ClubBadge x={70} y={88} t={t} a={s(5) + 0.05} name="HÀNH TRÌNH TRỞ LẠI · 2026" c={INK} tc={AMBER_LT} crest size={19} />

					{t < s(6) && (
						<>
							<BigNum t={t} a={s(5)} txt="9 NĂM" y={230} size={220} c={AMBER} />
							<S x={70} y={485} t={t} a={s(5) + 0.15} size={45}>
								23/05/2026 · Thắng <B c={AMBER}>Middlesbrough 1–0</B> tại Wembley để trở lại Ngoại hạng Anh
							</S>
							<Circle x={540} y={1425} r={255} c={NAVY} t={t} a={s(5) + 0.1} />
							<Fig src="hul/hul_ilicali.png" sizeKey="hul_ilicali" x={540} y={1845} h={860} t={t} a={s(5) + 0.1} from="left" />
						</>
					)}

					{t >= s(6) && t < s(7) && (
						<>
							<S x={70} y={220} t={t} a={s(6)} size={46}>
								Trước mùa giải, chuyên gia nghi ngờ cả đội bóng lẫn HLV <B c={AMBER}>Sergej Jakirović</B>
							</S>
							<Stamp x={70} y={460} t={t} a={s(6) + 0.25} text="ỨNG VIÊN XUỐNG HẠNG" c={ALARM} rot={-6} size={34} />
							<Circle x={540} y={1425} r={255} c={AMBER} t={t} a={s(6) + 0.08} />
							<Fig src="hul/hul_jakirovic.png" sizeKey="hul_jakirovic" x={540} y={1845} h={860} t={t} a={s(6) + 0.08} from="right" />
						</>
					)}

					{t >= s(7) && t < s(9) && (
						<>
							<S x={70} y={210} t={t} a={s(7)} size={44}>
								Đi ngược hoàn toàn <B c={NAVY}>bóng đá kiểm soát hiện đại</B>
							</S>
							<div style={{position: 'absolute', left: 70, top: 380, width: 940, display: 'flex', flexDirection: 'column', gap: 28, zIndex: 4}}>
								{[
									{name: 'MAN CITY (#1 CẦM BÓNG)', val: '62,5%', p: 0.94, c: '#6CABDD'},
									{name: 'COVENTRY (#19 CẦM BÓNG)', val: '40,8%', p: 0.62, c: '#6B7280'},
									{name: 'HULL CITY (#20 / 96 CLB CHÂU ÂU)', val: '31,5%', p: 0.48, c: ALARM},
								].map((row, idx) => {
									const u = E(t, s(7) + idx * 0.16, s(7) + 0.65 + idx * 0.16);
									return (
										<div key={row.name} style={{opacity: u}}>
											<div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontWeight: 700, fontSize: 21, marginBottom: 8}}>
												<span>{row.name}</span>
												<span style={{color: row.c, fontSize: 30}}>{row.val}</span>
											</div>
											<div style={{height: 40, background: 'rgba(0,0,0,0.09)'}}>
												<div style={{height: '100%', width: `${row.p * 100 * u}%`, background: row.c}} />
											</div>
										</div>
									);
								})}
							</div>
							<Stat x={70} y={840} label="Chuyền bóng chính xác (Hạng 20/20 PL)" val="68,1%" t={t} a={s(7) + 0.55} vc={ALARM} bar={ALARM} pct={0.681} />
							<Stamp x={70} y={1020} t={t} a={s(8) + 0.1} text="KÉM COVENTRY 9,3 ĐIỂM %" c={NAVY} rot={-3} size={26} />
						</>
					)}

					{t >= s(9) && (
						<>
							<div style={{position: 'absolute', left: 70, top: 225, width: 940, zIndex: 4}}>
								<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 24, color: PINK_GK, letterSpacing: 3}}>MẢNH GHÉP ① / 03</div>
								<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 74, color: INK, lineHeight: 1.08, marginTop: 10}}>
									Konstantinos<br />Tzolakis
								</div>
							</div>
							<Circle x={540} y={1420} r={265} c={PINK_GK} t={t} a={s(9) + 0.08} />
							<Fig src="hul/hul_tzolakis.png" sizeKey="hul_tzolakis" x={540} y={1845} h={875} t={t} a={s(9) + 0.08} from="right" />
							<Arrow d="M 300 470 Q 340 720 450 910" t={t} a={s(9) + 0.25} c={PINK_GK} w={9} />
						</>
					)}
					<Ground y={1845} t={t} a={s(5)} />
				</Scene>

				{/* SCENE 3 (lines 10-13): Mảnh ghép 1 — Tzolakis £20M, Crete/UECL, 81% cứu thua, CHECK */}
				<Scene t={t} start={s(10)} end={s(14)}>
					<ClubBadge x={70} y={88} t={t} a={s(10) + 0.05} name="MẢNH GHÉP ① · BỨC TƯỜNG HY LẠP" c={PINK_GK} size={19} />

					{t < s(11) && (
						<>
							<BigNum t={t} a={s(10)} txt="£20M" y={230} size={255} c={AMBER} />
							<S x={70} y={510} t={t} a={s(10) + 0.15} size={44}>
								Kỷ lục chuyển nhượng CLB · mua từ <B c={ALARM}>Olympiacos</B> (05/08/2026)
							</S>
							<Stamp x={70} y={690} t={t} a={s(10) + 0.35} text="24 TUỔI · CAO 1M93 · SỐ #19" c={NAVY} rot={-3} size={23} />
							<Circle x={540} y={1425} r={260} c={AMBER} t={t} a={s(10) + 0.08} />
							<Fig src="hul/hul_tzolakis.png" sizeKey="hul_tzolakis" x={540} y={1845} h={865} t={t} a={s(10) + 0.08} from="left" />
						</>
					)}

					{t >= s(11) && t < s(12) && (
						<>
							<Clip x={70} y={220} w={500} t={t} a={s(11)} src="CRETE, HY LẠP · UECL 2023/24" border={PINK_GK} rot={-1.2}>
								Cản <B c={PINK_GK}>3 quả luân lưu</B> trước Fenerbahçe và vô địch <B c={NAVY}>Conference League 2024</B> cùng Olympiacos!
							</Clip>
							<BigNum t={t} a={s(11) + 0.25} txt="3 PEN" x={30} w={540} y={530} size={175} c={NAVY} />
							<Circle x={810} y={1425} r={220} c={PINK_GK} t={t} a={s(11) + 0.08} />
							<Fig src="hul/hul_tzolakis.png" sizeKey="hul_tzolakis" x={810} y={1845} h={840} t={t} a={s(11) + 0.08} from="right" />
						</>
					)}

					{t >= s(12) && t < s(13) && (
						<>
							<BigNum t={t} a={s(12)} txt="81%" y={205} size={285} c={GREEN} />
							<div style={{position: 'absolute', left: 70, top: 500, width: 940, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 24, color: INK, opacity: E(t, s(12) + 0.1, s(12) + 0.4)}}>
								68 CỨU THUA / 84 CÚ SÚT TRÚNG ĐÍCH · #1 SỐ LƯỢNG PL
							</div>
							<div style={{position: 'absolute', left: 70, top: 585, width: 940, display: 'flex', flexDirection: 'column', gap: 18, zIndex: 4}}>
								{[
									{gk: 'TZOLAKIS (HULL CITY)', pct: '81,0%', v: 0.96, c: GREEN},
									{gk: 'ALISSON (LIVERPOOL)', pct: '74,6%', v: 0.72, c: LFC},
									{gk: 'DAVID RAYA (ARSENAL)', pct: '72,0%', v: 0.62, c: '#EF0107'},
								].map((row, idx) => {
									const u = E(t, s(12) + 0.15 + idx * 0.15, s(12) + 0.7 + idx * 0.15);
									return (
										<div key={row.gk} style={{opacity: u}}>
											<div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontWeight: 700, fontSize: 20, marginBottom: 6}}>
												<span>{row.gk}</span>
												<span style={{color: row.c, fontSize: 26}}>{row.pct}</span>
											</div>
											<div style={{height: 28, background: 'rgba(0,0,0,0.09)'}}>
												<div style={{height: '100%', width: `${row.v * 100 * u}%`, background: row.c}} />
											</div>
										</div>
									);
								})}
							</div>
							<Fig src="hul/hul_tzolakis.png" sizeKey="hul_tzolakis" x={540} y={1845} h={800} t={t} a={s(12) + 0.1} from="up" />
						</>
					)}

					{t >= s(13) && (
						<>
							<Clip x={70} y={220} w={940} t={t} a={s(13)} src="OPTA / FLASHSCORE & SPORTS ILLUSTRATED (25/12/2026)" border={GREEN} rot={-0.8}>
								Kỷ lục cứu thua cao nhất cho thủ môn một đội mới lên hạng <B c={GREEN}>kể từ mùa 2003/04</B> — lọt Đội hình tiêu biểu giữa mùa của <B c={NAVY}>Sports Illustrated!</B>
							</Clip>
							<Stamp x={180} y={560} t={t} a={s(13) + 0.45} text="MẢNH GHÉP ① · CHECK ✓" c={GREEN} rot={-5} size={36} />
							<Circle x={540} y={1425} r={255} c={GREEN} t={t} a={s(13) + 0.08} />
							<Fig src="hul/hul_tzolakis.png" sizeKey="hul_tzolakis" x={540} y={1845} h={855} t={t} a={s(13) + 0.08} />
						</>
					)}
					<Ground y={1845} t={t} a={s(10)} />
				</Scene>

				{/* SCENE 4 (lines 14-17): Mảnh ghép 2 — Jakirović, 3-5-2/5-3-2, Spurs 23,3%, 16 GA & CHECK */}
				<Scene t={t} start={s(14)} end={s(18)}>
					<ClubBadge x={70} y={88} t={t} a={s(14) + 0.05} name="MẢNH GHÉP ② · BÀN TAY JAKIROVIĆ" c={NAVY} size={19} />

					{t < s(15) && (
						<>
							<div style={{position: 'absolute', left: 70, top: 215, width: 940, zIndex: 4}}>
								<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, color: NAVY, letterSpacing: 2}}>BOSNIA &amp; HERZEGOVINA · NHẬN GHẾ 06/2025</div>
								<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 72, color: INK, lineHeight: 1.08, marginTop: 8}}>
									Sergej Jakirović
								</div>
							</div>
							<Circle x={540} y={1425} r={260} c={NAVY} t={t} a={s(14) + 0.08} />
							<Fig src="hul/hul_jakirovic.png" sizeKey="hul_jakirovic" x={540} y={1845} h={865} t={t} a={s(14) + 0.08} from="left" />
						</>
					)}

					{t >= s(15) && t < s(16) && (
						<>
							<S x={70} y={200} t={t} a={s(15)} size={42}>
								Khối <B c={AMBER}>3-5-2 ↔ 5-3-2</B> cực kín · phất bóng dài <B c={NAVY}>nhiều nhất giải!</B>
							</S>
							<HullPitch t={t} a={s(15) + 0.12} y={365} />
							<div style={{position: 'absolute', left: 70, top: 1030, width: 940, background: INK, color: AMBER_LT, padding: '16px 22px', fontFamily: MONO, fontWeight: 700, fontSize: 22, textAlign: 'center', zIndex: 4, opacity: E(t, s(15) + 0.35, s(15) + 0.7)}}>
								65 ĐƯỜNG CHUYỀN DÀI / TRẬN · #1 NGOẠI HẠNG ANH (LEGZ.COM.AU)
							</div>
						</>
					)}

					{t >= s(16) && t < s(17) && (
						<>
							<S x={70} y={210} t={t} a={s(16)} size={44}>
								14/12/2026: Pressing bất ngờ đầu trận, hạ <B c={NAVY}>Tottenham của De Zerbi</B>
							</S>
							<div style={{position: 'absolute', left: 70, top: 410, width: 940, zIndex: 4, opacity: E(t, s(16) + 0.1, s(16) + 0.45)}}>
								<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 19, marginBottom: 10, color: '#444'}}>TỶ LỆ KIỂM SOÁT BÓNG TRẬN ĐẤU (TACTICAL FOOTBALL ANALYSIS)</div>
								<div style={{display: 'flex', height: 78, width: '100%', border: `5px solid ${INK}`, boxShadow: '10px 12px 0 rgba(0,0,0,.2)', overflow: 'hidden'}}>
									<div style={{width: '23.3%', background: AMBER, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 26, color: INK}}>23,3%</div>
									<div style={{width: '76.7%', background: '#E5E7EB', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 26, color: '#374151'}}>SPURS 76,7%</div>
								</div>
								<div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 30, background: INK, color: '#fff', padding: '18px 28px', borderLeft: `12px solid ${AMBER}`}}>
									<span style={{fontFamily: SERIF, fontWeight: 700, fontSize: 42, color: AMBER_LT}}>Hull City</span>
									<span style={{fontFamily: MONO, fontWeight: 700, fontSize: 54, background: AMBER, color: INK, padding: '4px 22px'}}>2 – 0</span>
									<span style={{fontFamily: SERIF, fontWeight: 700, fontSize: 42}}>Tottenham</span>
								</div>
							</div>
							<Circle x={540} y={1460} r={220} c={AMBER} t={t} a={s(16) + 0.2} />
							<Fig src="hul/hul_jakirovic.png" sizeKey="hul_jakirovic" x={540} y={1845} h={790} t={t} a={s(16) + 0.2} />
						</>
					)}

					{t >= s(17) && (
						<>
							<S x={70} y={205} t={t} a={s(17)} size={44}>
								Ít bàn thua <B c={GREEN}>thứ 4 Ngoại hạng Anh</B> sau 16 vòng!
							</S>
							<div style={{position: 'absolute', left: 70, top: 365, width: 940, display: 'flex', flexDirection: 'column', gap: 20, zIndex: 4}}>
								{[
									{tm: '1. BRIGHTON', g: 11, c: '#0057B8'},
									{tm: '2. LEEDS UNITED', g: 12, c: '#475569'},
									{tm: '3. ARSENAL', g: 14, c: '#EF0107'},
									{tm: '4. HULL CITY (TÂN BINH!)', g: 16, c: AMBER},
								].map((row, idx) => {
									const u = E(t, s(17) + idx * 0.14, s(17) + 0.6 + idx * 0.14);
									return (
										<div key={row.tm} style={{opacity: u}}>
											<div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontWeight: 700, fontSize: 21, marginBottom: 6}}>
												<span>{row.tm}</span>
												<span style={{color: row.c, fontSize: 28}}>{row.g} bàn</span>
											</div>
											<div style={{height: 32, background: 'rgba(0,0,0,0.08)'}}>
												<div style={{height: '100%', width: `${(row.g / 22) * 100 * u}%`, background: row.c}} />
											</div>
										</div>
									);
								})}
							</div>
							<div style={{position: 'absolute', left: 70, top: 790, width: 940, display: 'flex', gap: 16, zIndex: 4}}>
								<div style={{flex: 1, background: '#faf8f2', padding: '14px 18px', borderTop: `7px solid ${GREEN}`, fontFamily: MONO, fontWeight: 700, fontSize: 21, textAlign: 'center'}}>0 THẺ ĐỎ CẢ MÙA</div>
								<div style={{flex: 1, background: '#faf8f2', padding: '14px 18px', borderTop: `7px solid ${NAVY}`, fontFamily: MONO, fontWeight: 700, fontSize: 21, textAlign: 'center'}}>CHƯA TRẬN NÀO THUA &gt;2 BÀN</div>
							</div>
							<Stamp x={180} y={960} t={t} a={s(17) + 0.55} text="MẢNH GHÉP ② · CHECK ✓" c={GREEN} rot={-4} size={35} />
						</>
					)}
					<Ground y={1845} t={t} a={s(14)} />
				</Scene>

				{/* SCENE 5 (lines 18-19): Mảnh ghép 3 — Song sát McBurnie & Belloumi + Hub đủ 3 CHECK */}
				<Scene t={t} start={s(18)} end={s(20)}>
					<ClubBadge x={70} y={88} t={t} a={s(18) + 0.05} name="MẢNH GHÉP ③ · SONG SÁT TỐI GIẢN" c={AMBER} tc={INK} crest size={19} />

					{t < s(19) ? (
						<>
							<S x={70} y={205} t={t} a={s(18)} size={45}>
								Chuyển trạng thái tối giản: <B c={AMBER}>McBurnie #9</B> &amp; <B c={NAVY}>Belloumi #10</B>
							</S>
							<div style={{position: 'absolute', left: 70, top: 375, width: 440, background: '#faf8f2', padding: '16px 20px', borderTop: `8px solid ${AMBER}`, boxShadow: '8px 10px 0 rgba(0,0,0,.18)', zIndex: 4, opacity: E(t, s(18) + 0.1, s(18) + 0.45)}}>
								<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 18, color: AMBER}}>OLI McBURNIE #9</div>
								<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 48, color: INK}}>7 bàn / 14 trận</div>
								<div style={{fontFamily: MONO, fontSize: 16, color: '#555'}}>+3 kiến tạo · Vua phá lưới CLB</div>
							</div>
							<div style={{position: 'absolute', left: 570, top: 375, width: 440, background: '#faf8f2', padding: '16px 20px', borderTop: `8px solid ${NAVY}`, boxShadow: '8px 10px 0 rgba(0,0,0,.18)', zIndex: 4, opacity: E(t, s(18) + 0.25, s(18) + 0.6)}}>
								<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 18, color: NAVY}}>M. BELLOUMI #10</div>
								<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 42, color: INK}}>Số 1 kéo bóng</div>
								<div style={{fontFamily: MONO, fontSize: 16, color: '#555'}}>Kiến tạo &amp; phản công số 1 đội</div>
							</div>
							<Circle x={280} y={1450} r={200} c={AMBER} t={t} a={s(18) + 0.08} />
							<Circle x={800} y={1450} r={200} c={INK} t={t} a={s(18) + 0.22} />
							<Fig src="hul/hul_mcburnie.png" sizeKey="hul_mcburnie" x={280} y={1845} h={790} t={t} a={s(18) + 0.08} from="left" />
							<Fig src="hul/hul_belloumi.png" sizeKey="hul_belloumi" x={800} y={1845} h={790} t={t} a={s(18) + 0.22} from="right" />
							<Arrow d="M 730 1120 Q 540 960 360 1110" t={t} a={s(18) + 0.4} c={AMBER} w={9} />
						</>
					) : (
						<>
							<div style={{position: 'absolute', left: 70, top: 215, width: 940, textAlign: 'center', zIndex: 4}}>
								<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 4, color: GREEN}}>ĐỦ CÔNG THỨC PHÁ LUẬT</div>
								<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 68, color: INK, marginTop: 6}}>
									Hạ cả MU lẫn Brighton!
								</div>
							</div>
							<MysteryHub t={t} a={s(19)} checked={3} />
							<Stamp x={205} y={1080} t={t} a={s(19) + 0.45} text="3/3 MẢNH GHÉP · CHECK ✓" c={GREEN} rot={-3} size={32} />
						</>
					)}
					<Ground y={1845} t={t} a={s(18)} />
				</Scene>

				{/* SCENE 6 (lines 20-22): Cú lật 2/3 — Bàn thua thực tế 16 vs xGA 24,3–29,9 */}
				<Scene t={t} start={s(20)} end={s(23)}>
					<ClubBadge x={70} y={88} t={t} a={s(20) + 0.05} name="CÚ LẬT DỮ LIỆU · SỰ THẬT ẨN" c={ALARM} size={20} />

					{t < s(21) && (
						<>
							<S x={70} y={240} t={t} a={s(20)} size={54}>
								Nhưng bên dưới <B c={ALARM}>mặt nước các con số</B>, một cơn sóng dữ đang chờ…
							</S>
							<Stamp x={180} y={560} t={t} a={s(20) + 0.3} text="CẢNH BÁO DỮ LIỆU!" c={ALARM} rot={-6} size={42} />
							<BigNum t={t} a={s(20) + 0.15} txt="xGA" y={790} size={290} c={ALARM} op={0.28} />
						</>
					)}

					{t >= s(21) && (
						<>
							<BigNum t={t} a={s(21)} txt={t >= s(22) ? '-14' : '16'} x={0} w={W} y={200} size={265} c={ALARM} op={0.92} />
							<S x={70} y={485} t={t} a={s(21) + 0.1} size={41}>
								Bàn thua thực tế <B c={GREEN}>(16 bàn)</B> thấp bất thường so với <B c={ALARM}>kỳ vọng (xGA):</B>
							</S>
							<div style={{position: 'absolute', left: 70, top: 650, width: 940, display: 'flex', flexDirection: 'column', gap: 22, zIndex: 4}}>
								{[
									{lbl: 'BÀN THUA THỰC TẾ (16 VÒNG)', val: '16 bàn', v: 0.53, c: GREEN},
									{lbl: 'xGA · FOOTBALL LOWDOWN (24/12)', val: '24,3 bàn', v: 0.81, c: AMBER},
									{lbl: 'xGA · FOOTYSTATS (1,87/TRẬN)', val: '29,9 bàn', v: 0.99, c: ALARM},
								].map((row, idx) => {
									const u = E(t, s(21) + 0.1 + idx * 0.16, s(21) + 0.65 + idx * 0.16);
									return (
										<div key={row.lbl} style={{opacity: u}}>
											<div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontWeight: 700, fontSize: 19, marginBottom: 6}}>
												<span>{row.lbl}</span>
												<span style={{color: row.c, fontSize: 28}}>{row.val}</span>
											</div>
											<div style={{height: 36, background: 'rgba(0,0,0,0.09)'}}>
												<div style={{height: '100%', width: `${row.v * 100 * u}%`, background: row.c}} />
											</div>
										</div>
									);
								})}
							</div>
							{t >= s(22) && (
								<Clip x={70} y={1020} w={505} t={t} a={s(22)} src="FOTMOB & FOOTBALL LOWDOWN" border={ALARM} rot={-1.2}>
									<B c={ALARM}>8 đến 14 bàn thắng</B> “lẽ ra đã vào”! FotMob ghi nhận Tzolakis cứu vượt kỳ vọng <B c={GREEN}>+3,21 bàn</B> — phần còn lại là đối thủ vô duyên!
								</Clip>
							)}
							<Circle x={815} y={1460} r={215} c={PINK_GK} t={t} a={s(22) + 0.05} />
							<Fig src="hul/hul_tzolakis.png" sizeKey="hul_tzolakis" x={815} y={1845} h={790} t={t} a={s(22) + 0.05} from="right" />
						</>
					)}
					<Ground y={1845} t={t} a={s(20)} />
				</Scene>

				{/* SCENE 7 (lines 23-24): Bão chấn thương trước Boxing Day & Hull vs Liverpool */}
				<Scene t={t} start={s(23)} end={s(25)}>
					<ClubBadge x={70} y={88} t={t} a={s(23) + 0.05} name="BOXING DAY · 26/12/2026" c={LFC} size={20} />

					{t < s(24) ? (
						<>
							<S x={70} y={210} t={t} a={s(23)} size={45}>
								Ngay trước giờ gặp <B c={LFC}>Liverpool</B>: mất chân sút số 1!
							</S>
							<Stamp x={70} y={400} t={t} a={s(23) + 0.2} text="McBURNIE · NGHỈ ≥3 TUẦN!" c={ALARM} rot={-5} size={31} />
							<div style={{position: 'absolute', left: 70, top: 525, width: 520, background: '#faf8f2', padding: '18px 22px', borderLeft: `10px solid ${ALARM}`, boxShadow: '8px 10px 0 rgba(0,0,0,.18)', zIndex: 4, opacity: E(t, s(23) + 0.35, s(23) + 0.7)}}>
								<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 18, color: ALARM}}>BÃO CHẤN THƯƠNG HULL CITY</div>
								<div style={{fontFamily: SERIF, fontSize: 30, color: INK, marginTop: 6}}>
									7–8 cầu thủ vắng/nghi vấn: McBurnie (đùi), Morita, Iroegbunam, Matazo, Giles…
								</div>
							</div>
							<Circle x={815} y={1425} r={220} c='#6B7280' t={t} a={s(23) + 0.08} />
							<Fig src="hul/hul_mcburnie.png" sizeKey="hul_mcburnie" x={815} y={1845} h={830} t={t} a={s(23) + 0.08} from="right" dim={0.32} />
						</>
					) : (
						<>
							<S x={70} y={198} t={t} a={s(24)} size={43}>
								Lịch sử chia đôi hai nửa trước <B c={LFC}>đại chiến MKM Stadium</B>
							</S>
							<div style={{position: 'absolute', left: 70, top: 365, width: 455, background: INK, color: '#fff', padding: '20px 22px', borderTop: `8px solid ${AMBER}`, boxShadow: '8px 10px 0 rgba(0,0,0,.2)', zIndex: 4, opacity: E(t, s(24) + 0.1, s(24) + 0.45)}}>
								<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 18, color: AMBER_LT}}>HULL · SÂN NHÀ vs LIV</div>
								<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 48, color: AMBER_LT, marginTop: 6}}>Thắng 3/3!</div>
								<div style={{fontFamily: MONO, fontSize: 16, color: '#ddd', marginTop: 6}}>2013: 3–1 · 2015: 1–0 · 2017: 2–0</div>
							</div>
							<div style={{position: 'absolute', left: 555, top: 365, width: 455, background: LFC, color: '#fff', padding: '20px 22px', borderTop: `8px solid ${INK}`, boxShadow: '8px 10px 0 rgba(0,0,0,.2)', zIndex: 4, opacity: E(t, s(24) + 0.25, s(24) + 0.6)}}>
								<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 18, color: '#FDE68A'}}>LIVERPOOL · BOXING DAY</div>
								<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 48, color: '#fff', marginTop: 6}}>Thắng 8/8!</div>
								<div style={{fontFamily: MONO, fontSize: 16, color: '#FFE4E6', marginTop: 6}}>8 mùa Boxing Day toàn thắng</div>
							</div>
							<Circle x={265} y={1470} r={205} c={AMBER} t={t} a={s(24) + 0.1} />
							<Fig src="hul/hul_tzolakis.png" sizeKey="hul_tzolakis" x={265} y={1845} h={760} t={t} a={s(24) + 0.1} from="left" />
							<Circle x={815} y={1470} r={205} c={LFC} t={t} a={s(24) + 0.25} />
							<Fig src="liv/liv_iraola.png" sizeKey="liv_iraola" x={815} y={1845} h={760} t={t} a={s(24) + 0.25} from="right" />
							<div style={{position: 'absolute', left: '50%', top: 1455, transform: 'translate(-50%, -50%) rotate(-8deg)', background: '#fff', color: INK, border: `6px solid ${INK}`, padding: '12px 24px', fontFamily: MONO, fontWeight: 700, fontSize: 48, letterSpacing: 4, boxShadow: '8px 10px 0 rgba(0,0,0,.25)', zIndex: 6, opacity: E(t, s(24) + 0.3, s(24) + 0.6)}}>
								VS
							</div>
						</>
					)}
					<Ground y={1845} t={t} a={s(23)} />
				</Scene>

				{/* SCENE 8 (lines 25-26): Acun Ilıcalı quote + Nhận định 90+ + Câu hỏi bình luận */}
				<Scene t={t} start={s(25)} end={D - 3.0}>
					<ClubBadge x={70} y={88} t={t} a={s(25) + 0.05} name="90+ · NHẬN ĐỊNH & KẾT LUẬN" c={INK} tc={AMBER_LT} crest size={19} />

					{t < s(26) ? (
						<>
							<Clip x={70} y={205} w={940} t={t} a={s(25)} src="ACUN ILICALI · CHỦ TỊCH HULL CITY (25/12/2026)" border={AMBER} rot={-0.8}>
								“Nhân viên, cầu thủ và cổ động viên — <B c={AMBER}>chúng tôi đang sống trong giấc mơ!</B>”
							</Clip>
							<S x={70} y={475} t={t} a={s(25) + 0.35} size={44}>
								Nhưng góc nhìn của <B c={LFC}>90+</B>: giấc mơ ấy đang đứng ngay trên <B c={ALARM}>mép dao dữ liệu!</B>
							</S>
							<Circle x={540} y={1425} r={255} c={NAVY} t={t} a={s(25) + 0.1} />
							<Fig src="hul/hul_ilicali.png" sizeKey="hul_ilicali" x={540} y={1845} h={855} t={t} a={s(25) + 0.1} from="left" />
						</>
					) : (
						<>
							<div style={{position: 'absolute', left: 70, top: 220, width: 940, textAlign: 'center', zIndex: 4, opacity: E(t, s(26), s(26) + 0.4)}}>
								<div style={{display: 'inline-block', background: LFC, color: '#fff', fontFamily: MONO, fontWeight: 700, fontSize: 22, padding: '8px 24px', letterSpacing: 3, marginBottom: 20}}>
									HULL CITY VS LIVERPOOL · BOXING DAY
								</div>
								<div style={{fontFamily: SERIF, fontSize: 48, lineHeight: 1.24, color: INK}}>
									Thiếu cả <B c={ALARM}>McBurnie</B> lẫn bóng dưới chân — <B c={PINK_GK}>Tzolakis</B> có giữ nổi pháo đài MKM, hay <B c={AMBER}>bí ẩn Bầy Hổ</B> sẽ vỡ tan?
								</div>
							</div>
							<Circle x={540} y={1420} r={260} c={AMBER} t={t} a={s(26) + 0.08} />
							<Fig src="hul/hul_tzolakis.png" sizeKey="hul_tzolakis" x={540} y={1845} h={860} t={t} a={s(26) + 0.08} from="up" />
						</>
					)}
					<Ground y={1845} t={t} a={s(25)} />
				</Scene>
			</Paper>

			<Img src={staticFile('mu/logo.png')} style={{position: 'absolute', right: 36, top: 30, width: 92, height: 92, borderRadius: '50%', opacity: 0.92 * (1 - E(t, D - 3.1, D - 2.8)), zIndex: 10}} />

			<div style={{position: 'absolute', right: 36, bottom: 50, fontFamily: MONO, fontSize: 15, color: '#666', opacity: E(t, D - 10, D - 9.5) * (1 - E(t, D - 3.1, D - 2.8)), zIndex: 10}}>
				hình minh hoạ · nguồn: Flashscore/Opta, SI, FotMob, Sofascore, Football Lowdown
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
						Đăng ký để không bỏ lỡ <b style={{fontStyle: 'italic', color: AMBER}}>bên kia bảng tỷ số</b>
					</div>
				</Paper>
			</AbsoluteFill>

			<AbsoluteFill style={{opacity: 0.06, mixBlendMode: 'multiply', pointerEvents: 'none', zIndex: 14}}>
				<Img src={staticFile(`tex/noise${Math.floor(f / 3) % 4}.png`)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
			</AbsoluteFill>

			<AbsoluteFill style={{background: '#000', opacity: E(t, D - 0.5, D - 0.05), zIndex: 15, pointerEvents: 'none'}} />

			{/* VieNeu-TTS Hai Dang Voice (Natural 1.15x, PLAYBACK = 1.0) */}
			<Audio src={staticFile('hul/voice.wav')} playbackRate={PLAYBACK} />
		</AbsoluteFill>
	);
};
