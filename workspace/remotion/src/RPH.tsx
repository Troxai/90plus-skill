import React from 'react';
import {AbsoluteFill, Audio, Img, interpolate, staticFile, useCurrentFrame, Easing} from 'remotion';
import SIZES from './rph_sizes.json';
import '@fontsource/playfair-display/vietnamese-400.css';
import '@fontsource/playfair-display/latin-400.css';
import '@fontsource/playfair-display/vietnamese-700-italic.css';
import '@fontsource/playfair-display/latin-700-italic.css';
import '@fontsource/jetbrains-mono/vietnamese-400.css';
import '@fontsource/jetbrains-mono/latin-400.css';
import '@fontsource/jetbrains-mono/vietnamese-700.css';
import '@fontsource/jetbrains-mono/latin-700.css';

// 90+ · Tập 7: Từ "người thừa" đến phá kỷ lục Neymar — Ba phiên bản của Raphinha
// Khung #9 "Một người, nhiều phiên bản" (Michael MacKelvie) + BigNum + Sơ đồ chuyển trục số 9 ảo + Biểu đồ Opta
// Thumbnail: navy (#182756) + accent #A50044 (Blaugrana!)
const PLAYBACK = 1.30;
const SPD = 1.15 * PLAYBACK; // 1.495x vs raw T0 -> ~169.5s voice + 3.3s outro = ~172.8s (160-180s Shorts!)
const T0: [number, number][] = [
	[0.0, 9.79], [10.11, 19.499], [19.819, 25.949], [26.269, 31.673], [31.993, 36.805], [37.125, 42.965],
	[43.285, 49.281], [49.601, 57.525], [57.845, 66.327], [66.647, 72.919], [73.239, 78.683], [79.003, 83.742],
	[84.062, 90.216], [90.536, 96.41], [96.73, 103.107], [103.427, 110.89], [111.21, 119.07], [119.39, 124.39],
	[124.71, 130.818], [131.138, 138.085], [138.405, 145.801], [146.121, 152.299], [152.619, 158.474], [158.794, 166.15],
	[166.47, 172.491], [172.811, 181.433], [181.753, 188.141], [188.461, 194.635], [194.955, 203.509], [203.829, 209.281],
	[209.601, 216.826], [217.146, 223.953], [224.273, 235.797], [236.117, 241.674], [241.994, 246.79], [247.11, 253.334],
];
const T = T0.map(([a, b]) => [a / SPD, b / SPD]);
export const RPH_DUR = Math.round((253.334 / SPD + 3.3) * 30) / 30; // ~172.77s
const W = 1080, H = 1920;
const SERIF = 'Playfair Display', MONO = 'JetBrains Mono';
const INK = '#141414';
const BARCA_NAVY = '#182756';
const BARCA_BLUE = '#004D98';
const BARCA_RED = '#A50044';
const GOLD = '#D97706';
const BARCA_GOLD = '#EDBB00';
const GREEN = '#2E7D32';
const ALARM = '#B91C1C';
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

const BarcaCrest: React.FC<{size?: number}> = ({size = 42}) => (
	<svg width={size} height={size} viewBox="0 0 100 100" style={{display: 'inline-block', verticalAlign: 'middle', flexShrink: 0}}>
		<path d="M 18 14 L 82 14 L 84 48 C 84 74 66 86 50 92 C 34 86 16 74 16 48 Z" fill={BARCA_GOLD} stroke="#141414" strokeWidth="4" />
		<rect x="22" y="18" width="28" height="24" fill="#FFFFFF" />
		<path d="M 36 18 L 36 42 M 22 30 L 50 30" stroke="#C62828" strokeWidth="6" />
		<rect x="50" y="18" width="28" height="24" fill={BARCA_GOLD} />
		<path d="M 55 18 L 55 42 M 63 18 L 63 42 M 71 18 L 71 42" stroke="#C62828" strokeWidth="3.5" />
		<rect x="22" y="42" width="56" height="8" fill={BARCA_GOLD} />
		<text x="50" y="49" textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize="8" fill="#141414">FCB</text>
		<path d="M 22 50 L 78 50 L 78 58 C 74 72 62 82 50 86 C 38 82 26 72 22 58 Z" fill={BARCA_BLUE} />
		<path d="M 32 50 L 42 50 L 42 82 L 32 76 Z M 56 50 L 66 50 L 66 76 L 56 82 Z" fill={BARCA_RED} />
		<circle cx="50" cy="67" r="7.5" fill={BARCA_GOLD} stroke="#141414" strokeWidth="1.5" />
	</svg>
);

const ClubBadge: React.FC<{x: number; y: number; t: number; a: number; name?: string; c?: string; rot?: number; size?: number; crest?: boolean}> = ({x, y, t, a, name = 'FC BARCELONA', c = BARCA_NAVY, rot = -3, size = 32, crest = true}) => {
	const u = E(Math.floor(t * 12) / 12, a, a + 0.3, Easing.out(Easing.back(2.2)));
	return (
		<div style={{position: 'absolute', left: x, top: y, transform: `rotate(${rot}deg) scale(${u})`, transformOrigin: '0 50%', opacity: Math.min(1, u), zIndex: 4, background: c, padding: `${size * 0.24}px ${size * 0.52}px`, boxShadow: '7px 9px 0 rgba(0,0,0,.28)', overflow: 'hidden', display: 'flex', alignItems: 'center', gap: 12}}>
			<div style={{position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(0,0,0,.25) 1.2px, transparent 1.5px)', backgroundSize: '6px 6px'}} />
			{crest && <span style={{position: 'relative'}}><BarcaCrest size={size * 1.05} /></span>}
			<span style={{position: 'relative', fontFamily: MONO, fontWeight: 700, fontSize: size, letterSpacing: size * 0.12, color: '#f5f1e8', whiteSpace: 'nowrap'}}>{name}</span>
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

const BigNum: React.FC<{t: number; a: number; txt: string; y?: number; x?: number; w?: number; size?: number; c?: string}> = ({t, a, txt, y = 410, x = 0, w = W, size = 390, c = BARCA_RED}) => {
	const u = E(t, a, a + 0.45, Easing.out(Easing.back(1.2)));
	const drift = Math.sin(t * 0.9) * 10;
	const scale = lerp(1.12, 1.0, u) * (1 + Math.min(0.05, Math.max(0, t - a) * 0.006));
	return (
		<div style={{position: 'absolute', left: x, top: y, width: w, textAlign: 'center', zIndex: 1, opacity: u * 0.92, transform: `translateY(${drift}px) scale(${scale})`, fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: size, lineHeight: 0.92, color: c, WebkitTextStroke: `4px ${INK}`, textShadow: '12px 16px 0 rgba(0,0,0,.14)'}}>
			{txt}
		</div>
	);
};

// Cutout loader supporting cross-folder library reuse (e.g., yml/yml_flick, cr9/cr9_ronaldo_real)
const Fig: React.FC<{src: string; sizeKey: string; x: number; y: number; h: number; t: number; a: number; from?: 'left' | 'right' | 'up' | 'none'; ghost?: boolean}> = ({src, sizeKey, x, y, h, t, a, from = 'none', ghost = true}) => {
	const [w0, h0] = SIZE[sizeKey] ?? [500, 1200];
	const w = (w0 / h0) * h;
	const u = E(t, a, a + 0.55, Easing.out(Easing.back(1.3)));
	const dx = (from === 'left' ? -680 * (1 - u) : from === 'right' ? 680 * (1 - u) : 0) + Math.sin(t * 0.8 + x * 0.01) * 9;
	const dy = from === 'up' ? -240 * (1 - u) : from === 'none' ? 44 * (1 - E(t, a, a + 0.45)) : 0;
	const gx = h * 0.019, gy = h * 0.003;
	const breathe = (1 + 0.01 * Math.sin(t * 1.4 + x)) * (1 + Math.min(0.05, Math.max(0, t - a) * 0.006));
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

const S: React.FC<{x: number; y: number; t: number; a: number; size?: number; c?: string; w?: number; children: React.ReactNode}> = ({x, y, t, a, size = 52, c = INK, w = 940, children}) => {
	const u = E(t, a, a + 0.42);
	return (
		<div style={{position: 'absolute', left: x, top: y, width: w, fontFamily: SERIF, fontSize: size, color: c, lineHeight: 1.18, opacity: Math.min(1, u * 2), clipPath: `inset(-20% ${(1 - u) * 100}% -20% 0)`, transform: `translateX(${(1 - u) * -32}px)`, zIndex: 4}}>
			{children}
		</div>
	);
};
const B: React.FC<{children: React.ReactNode; c?: string}> = ({children, c = BARCA_RED}) => <b style={{fontWeight: 700, fontStyle: 'italic', color: c}}>{children}</b>;
const Src: React.FC<{x: number; y: number; t: number; a: number; children: React.ReactNode}> = ({x, y, t, a, children}) => (
	<div style={{position: 'absolute', left: x, top: y, fontFamily: MONO, fontSize: 21, letterSpacing: 3, color: '#666', textTransform: 'uppercase', opacity: E(t, a, a + 0.4), zIndex: 4}}>{children}</div>
);

const Stat: React.FC<{x: number; y: number; label: string; val: string; t: number; a: number; w?: number; vc?: string; bar?: string}> = ({x, y, label, val, t, a, w = 920, vc = BARCA_RED, bar = GREEN}) => {
	const u = E(t, a, a + 0.4);
	return (
		<div style={{position: 'absolute', left: x, top: y, width: w, opacity: u, transform: `translateX(${(1 - u) * -28}px)`, zIndex: 4}}>
			<div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', fontFamily: MONO, color: INK}}>
				<span style={{fontSize: 23, letterSpacing: 2, textTransform: 'uppercase', opacity: 0.85, maxWidth: w * 0.62}}>{label}</span>
				<span style={{fontSize: 54, fontWeight: 700, color: vc}}>{val}</span>
			</div>
			<div style={{height: 5, background: bar, width: `${E(t, a + 0.15, a + 0.7) * 100}%`, marginTop: 8}} />
		</div>
	);
};

const Stamp: React.FC<{x: number; y: number; t: number; a: number; text: string; c?: string; rot?: number; size?: number}> = ({x, y, t, a, text, c = BARCA_RED, rot = -6, size = 30}) => {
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
			<div style={{fontFamily: MONO, fontSize: 19, letterSpacing: 3, color: '#666', textTransform: 'uppercase', marginBottom: 8}}>{src}</div>
			<div style={{fontFamily: SERIF, fontSize: 33, lineHeight: 1.28, color: INK}}>{children}</div>
		</div>
	);
};

const Arrow: React.FC<{d: string; t: number; a: number; dur?: number; c?: string; w?: number}> = ({d, t, a, dur = 0.7, c = BARCA_RED, w = 8}) => {
	const u = E(t, a, a + dur, Easing.out(Easing.cubic));
	if (u <= 0) return null;
	return (
		<svg width={W} height={H} style={{position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 5}}>
			<path d={d} fill="none" stroke={c} strokeWidth={w} strokeDasharray="18 14" strokeLinecap="round" opacity={u} style={{clipPath: `inset(0 ${(1 - u) * 100}% 0 0)`}} />
		</svg>
	);
};

// Illustrative tactical diagram: Raphinha shift from Right Wing -> False 9 inside the penalty box (Aug 16, 2026 vs Basel)
const FalseNineShift: React.FC<{t: number; a: number; y?: number}> = ({t, a, y = 780}) => {
	const u = E(t, a, a + 0.5);
	const p = E(t, a + 0.5, a + 2.4, Easing.inOut(Easing.cubic));
	const rx = lerp(795, 470, p);
	const ry = lerp(395, 195, p);
	return (
		<div style={{position: 'absolute', left: 70, top: y, width: 940, height: 530, opacity: u, zIndex: 3, perspective: 1800}}>
			<div style={{position: 'relative', width: 940, height: 530, transform: 'rotateX(24deg)', transformStyle: 'preserve-3d', background: 'rgba(255,255,255,.52)', border: `4px solid ${INK}`, boxShadow: '0 22px 36px rgba(0,0,0,.16)'}}>
				<svg width={940} height={530} style={{position: 'absolute', inset: 0}}>
					{/* Attacking half pitch (goal at top) */}
					<rect x={200} y={0} width={540} height={225} fill="rgba(165,0,68,.09)" stroke={INK} strokeWidth={4} />
					<rect x={335} y={0} width={270} height={95} fill="none" stroke={INK} strokeWidth={4} />
					<path d="M 380 225 A 90 90 0 0 0 560 225" fill="none" stroke={INK} strokeWidth={3} strokeDasharray="8 8" />
					<rect x={395} y={-6} width={150} height={14} fill={INK} />
					{/* Halfway arc below */}
					<line x1={0} y1={528} x2={940} y2={528} stroke={INK} strokeWidth={4} />
					{/* Old winger zone */}
					<rect x={710} y={295} width={175} height={180} fill="rgba(0,77,152,.10)" stroke={BARCA_BLUE} strokeWidth={3} strokeDasharray="10 8" />
					<text x={797} y={456} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={18} fill={BARCA_BLUE}>2022–24 · CÁNH</text>
					{/* New central false-9 target zone */}
					<circle cx={470} cy={155} r={88} fill="rgba(165,0,68,.12)" stroke={BARCA_RED} strokeWidth={4} strokeDasharray="12 10" opacity={Math.max(0.25, p)} />
					{/* Curved shift arrow */}
					<path d="M 795 395 Q 680 250 470 195" fill="none" stroke={BARCA_RED} strokeWidth={9} strokeDasharray="14 12" strokeLinecap="round" opacity={p} />
					{/* Cut-back pass from Rodri / right flank */}
					<path d="M 755 170 Q 620 120 495 145" fill="none" stroke={GOLD} strokeWidth={6} strokeDasharray="10 8" opacity={Math.max(0, (p - 0.5) * 2)} />
					<circle cx={755} cy={170} r={18} fill={BARCA_BLUE} stroke="#fff" strokeWidth={3} />
					<text x={755} y={208} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={18} fill={INK}>RODRI</text>
					{/* Opponent CBs pinned */}
					<circle cx={380} cy={165} r={18} fill="#888" stroke={INK} strokeWidth={3} />
					<circle cx={565} cy={165} r={18} fill="#888" stroke={INK} strokeWidth={3} />
					{/* Raphinha moving marker */}
					<circle cx={rx} cy={ry} r={26} fill={BARCA_RED} stroke="#fff" strokeWidth={4} />
					<text x={rx} y={ry + 7} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={19} fill="#fff">11</text>
					<text x={470} y={54} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={22} fill={BARCA_RED}>19/19 BÀN TRONG VÒNG CẤM</text>
					<text x={24} y={38} fontFamily={MONO} fontWeight={700} fontSize={18} fill="#666">SƠ ĐỒ MINH HOẠ · BASEL 5–2 (16/08)</text>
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

export const RPHVideo: React.FC = () => {
	const f = useCurrentFrame();
	const t = f / 30;
	const D = RPH_DUR;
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
				{/* SCENE 1 (lines 0-3): Hook 33 giây, cú đúp 5 phút (Iniesta 43s, Serna 1988), 43 bàn vượt Neymar */}
				<Scene t={t} start={0} end={s(4)}>
					<ClubBadge x={70} y={96} t={t} a={0.05} name="BARCELONA" c={BARCA_NAVY} />
					<Stamp x={560} y={102} t={t} a={r(0, 0.25)} text="33 GIÂY · KỶ LỤC" c={BARCA_RED} rot={-5} size={28} />
					<S x={70} y={225} t={t} a={0.1} size={50}>
						Tối 19/12, <B>Raphinha</B> xé lưới Real Sociedad chỉ sau <B c={BARCA_BLUE}>33 giây</B> — phá kỷ lục của Iniesta!
					</S>
					<BigNum t={t} a={r(0, 0.1)} txt="33s" y={420} size={360} c={BARCA_RED} />
					<div style={{position: 'absolute', left: 70, top: 780, width: 940, display: 'flex', gap: 18, zIndex: 4}}>
						<div style={{flex: 1, background: '#faf8f2', borderTop: `7px solid ${BARCA_BLUE}`, padding: '16px 20px', boxShadow: '6px 8px 0 rgba(0,0,0,.18)', opacity: E(t, s(1), s(1) + 0.4)}}>
							<div style={{fontFamily: MONO, fontSize: 18, color: '#666', letterSpacing: 2}}>PHÚT 5 · ĐÁ PHẠT</div>
							<div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 28, color: INK, marginTop: 4}}>Đầu tiên kể từ 1988</div>
						</div>
						<div style={{flex: 1, background: BARCA_NAVY, borderTop: `7px solid ${BARCA_GOLD}`, padding: '16px 20px', boxShadow: '6px 8px 0 rgba(0,0,0,.22)', opacity: E(t, s(2), s(2) + 0.4)}}>
							<div style={{fontFamily: MONO, fontSize: 18, color: BARCA_GOLD, letterSpacing: 2}}>2026 · VƯỢT NEYMAR</div>
							<div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 28, color: '#fff', marginTop: 4}}>43 bàn / năm (vs 41)</div>
						</div>
					</div>
					<Circle x={540} y={1395} r={285} c={BARCA_RED} t={t} a={s(0) + 0.15} />
					<Fig src="rph/rph_raphinha.png" sizeKey="rph_raphinha" x={540} y={1845} h={920} t={t} a={s(0) + 0.1} from="up" />
					<Ground y={1845} t={t} a={s(0) + 0.1} />
					<Stamp x={80} y={1200} t={t} a={s(3)} text="TỪNG BỊ ĐÒI BÁN?" c={ALARM} rot={-8} size={28} />
				</Scene>

				{/* SCENE 2 (lines 4-10): Khung #9 — 3 phiên bản trái ngược của Raphinha */}
				<Scene t={t} start={s(4)} end={s(11)}>
					<Src x={70} y={108} t={t} a={s(4) + 0.05}>KHUNG #9 · MỘT NGƯỜI, BA PHIÊN BẢN</Src>
					<S x={70} y={165} t={t} a={s(4) + 0.1} size={50}>
						Cùng một cái tên <B>Raphinha</B>, nhưng tồn tại <B c={BARCA_BLUE}>ba phiên bản</B> trái ngược
					</S>
					<div style={{position: 'absolute', left: 70, top: 365, width: 940, display: 'flex', flexDirection: 'column', gap: 20, zIndex: 4}}>
						{[
							{tag: 'PHIÊN BẢN 1 · 2022–2024', title: '“Người thừa” bị rao bán', desc: '7 bàn (22/23) → 6 bàn (23/24) · mất suất cho Yamal · đề nghị Saudi €90–100M', c: '#666', bg: '#faf8f2', tc: INK, at: s(5)},
							{tag: 'PHIÊN BẢN 2 · 2024–2025', title: 'Cỗ máy pressing ăn ba', desc: '34 bàn + 26 kiến tạo (57 trận) · vượt kỷ lục 19 G+A C1 của Messi', c: BARCA_BLUE, bg: '#faf8f2', tc: INK, at: s(8)},
							{tag: 'PHIÊN BẢN 3 · 2026–2027', title: 'Sát thủ vòng cấm lịch sử', desc: '24 bàn / 17 trận La Liga (1,41 bàn/trận) · nhanh hơn Messi 2011/12 (1,35)', c: BARCA_GOLD, bg: BARCA_NAVY, tc: '#fff', at: s(9)},
						].map((card, idx) => {
							const u = E(t, card.at, card.at + 0.45);
							return (
								<div key={idx} style={{background: card.bg, borderLeft: `12px solid ${card.c}`, padding: '22px 26px', boxShadow: '8px 10px 0 rgba(0,0,0,.18)', opacity: u, transform: `translateX(${(1 - u) * 56}px)`}}>
									<div style={{fontFamily: MONO, fontSize: 19, fontWeight: 700, letterSpacing: 2.5, color: idx === 2 ? BARCA_GOLD : card.c}}>{card.tag}</div>
									<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 38, color: card.tc, marginTop: 4}}>{card.title}</div>
									<div style={{fontFamily: MONO, fontSize: 21, color: idx === 2 ? '#e5e7eb' : '#444', marginTop: 8, lineHeight: 1.35}}>{card.desc}</div>
								</div>
							);
						})}
					</div>
					<BigNum t={t} a={s(9) + 0.1} txt="1,41" y={1020} size={270} c={BARCA_RED} />
					<Circle x={280} y={1500} r={205} c={BARCA_BLUE} t={t} a={s(6)} />
					<Fig src="yml/yml_yamal.png" sizeKey="yml_yamal" x={280} y={1845} h={680} t={t} a={s(6)} from="left" />
					<Circle x={765} y={1470} r={235} c={BARCA_RED} t={t} a={s(9)} />
					<Fig src="rph/rph_raphinha.png" sizeKey="rph_raphinha" x={765} y={1845} h={760} t={t} a={s(9)} from="right" />
					<Ground y={1845} t={t} a={s(6)} />
					<Stamp x={70} y={960} t={t} a={s(10)} text="CÙNG 1 ĐÔI CHÂN?" c={INK} rot={-4} size={26} />
				</Scene>

				{/* SCENE 3 (lines 11-14): Đặt tên khái niệm + Biến số #1: Cuộc gọi Hansi Flick hè 2024 */}
				<Scene t={t} start={s(11)} end={s(15)}>
					<ClubBadge x={70} y={98} t={t} a={s(11) + 0.05} name="CÚ XOAY TRỤC SỐ 9 ẢO" c={BARCA_RED} crest={false} size={28} />
					<S x={70} y={220} t={t} a={s(11) + 0.1} size={50}>
						Biến số #1: <B c={BARCA_BLUE}>Cuộc gọi định mệnh</B> của Hansi Flick hè 2024
					</S>
					<Clip x={70} y={405} w={940} t={t} a={s(13)} src="ONEFOOTBALL · THE GUARDIAN · HÈ 2024" border={BARCA_BLUE} rot={-1.2}>
						“Trong đầu tôi đã xác định rời Barca. Nhưng <B c={BARCA_BLUE}>Hansi gọi riêng</B> và bảo: hãy quay lại tập luyện, tôi đặt niềm tin ở cậu.”
					</Clip>
					<Stat x={70} y={715} label="ĐỘI TRƯỞNG BARCELONA · GIA HẠN (05/11/2026)" val="TỚI 2030" t={t} a={s(14)} vc={BARCA_NAVY} bar={BARCA_GOLD} />
					<Circle x={285} y={1380} r={220} c={BARCA_NAVY} t={t} a={s(12) + 0.1} />
					<Fig src="yml/yml_flick.png" sizeKey="yml_flick" x={285} y={1845} h={840} t={t} a={s(12) + 0.1} from="left" />
					<Circle x={785} y={1380} r={230} c={BARCA_RED} t={t} a={s(12) + 0.2} />
					<Fig src="rph/rph_raphinha.png" sizeKey="rph_raphinha" x={785} y={1845} h={860} t={t} a={s(12) + 0.2} from="right" />
					<Arrow d="M 380 1180 Q 540 1060 665 1230" t={t} a={s(13) + 0.25} c={BARCA_GOLD} w={9} />
					<Stamp x={245} y={865} t={t} a={s(14) + 0.2} text="NIỀM TIN → BĂNG ĐỘI TRƯỞNG" c={GREEN} rot={-3} size={24} />
					<Ground y={1845} t={t} a={s(12) + 0.1} />
				</Scene>

				{/* SCENE 4 (lines 15-19): Biến số #2: 16/08/2026 Basel 5–2 & Sơ đồ chuyển trục số 9 ảo */}
				<Scene t={t} start={s(15)} end={s(20)}>
					<Src x={70} y={108} t={t} a={s(15) + 0.05}>MUNDO DEPORTIVO · VNEXPRESS (01/12/2026)</Src>
					<S x={70} y={165} t={t} a={s(15) + 0.1} size={49}>
						Biến số #2: Thử nghiệm tình cờ thắng <B c={BARCA_BLUE}>Basel 5–2</B> (16/08/2026)
					</S>
					<Clip x={70} y={355} w={940} t={t} a={s(16)} src="BỐI CẢNH CHUYỂN NHƯỢNG HÈ 2026" border={BARCA_RED} rot={1}>
						Hụt <B>Julián Álvarez</B>, cả <B>Lewandowski</B> &amp; <B>Ferran Torres</B> rời đi → Flick kéo Raphinha từ cánh phải vào giữa!
					</Clip>
					<FalseNineShift t={t} a={s(17)} y={640} />
					<Stat x={70} y={1265} label="BÀN THẮNG ĐẦU MÙA TRONG VÒNG CẤM" val="19 / 19 (100%)" t={t} a={s(18)} vc={BARCA_RED} bar={BARCA_RED} />
					<div style={{position: 'absolute', left: 70, top: 1415, width: 600, fontFamily: SERIF, fontSize: 34, lineHeight: 1.3, color: '#222', opacity: E(t, s(19), s(19) + 0.5), zIndex: 4}}>
						Ngay cả khi <B c={BARCA_BLUE}>Lamine Yamal</B> chấn thương gân kheo nghỉ hết năm 2026, Raphinha vẫn gánh trọn hàng công Barca.
					</div>
					<Circle x={810} y={1670} r={145} c={BARCA_BLUE} t={t} a={s(19)} />
					<Fig src="yml/yml_yamal.png" sizeKey="yml_yamal" x={810} y={1850} h={430} t={t} a={s(19)} from="right" />
					<Stamp x={70} y={1660} t={t} a={s(19) + 0.25} text="YAMAL NGHỈ HẾT 2026" c={ALARM} rot={-3} size={26} />
					<Ground y={1850} t={t} a={s(18)} />
				</Scene>

				{/* SCENE 5 (lines 20-23): Biến số #3: Biểu đồ Opta 2,4 cú sút / bàn vs Messi, Ronaldo, Haaland, Mbappé */}
				<Scene t={t} start={s(20)} end={s(24)}>
					<Src x={70} y={108} t={t} a={s(20) + 0.05}>OPTA · MUNDO DEPORTIVO (MỐC 30/11/2026)</Src>
					<S x={70} y={165} t={t} a={s(20) + 0.1} size={49}>
						Biến số #3: Hiệu suất dứt điểm <B c={GREEN}>vượt cả Messi &amp; Ronaldo</B>
					</S>
					{/* Horizontal bar chart: shots needed per goal (lower = more clinical!) */}
					<div style={{position: 'absolute', left: 70, top: 365, width: 940, background: '#faf8f2', padding: '26px 32px', borderTop: `7px solid ${INK}`, boxShadow: '8px 12px 0 rgba(0,0,0,.18)', zIndex: 4}}>
						<div style={{fontFamily: MONO, fontSize: 19, letterSpacing: 2.5, color: '#666', marginBottom: 18}}>SỐ CÚ SÚT ĐỂ GHI 1 BÀN (CÀNG THẤP CÀNG SẮC)</div>
						{[
							{name: 'RAPHINHA (26/27 · LA LIGA + C1)', val: '2,4 sút', pct: 40, c: GREEN, at: s(20) + 0.1},
							{name: 'MESSI ĐỈNH OPTA (2016/17)', val: '4,0 sút', pct: 66.7, c: BARCA_BLUE, at: s(21)},
							{name: 'RONALDO ĐỈNH CHÂU ÂU (2020/21)', val: '6,0 sút', pct: 100, c: GOLD, at: s(22)},
						].map((row, idx) => (
							<div key={idx} style={{marginBottom: idx < 2 ? 22 : 0}}>
								<div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontSize: 22, fontWeight: 700, color: row.c}}>
									<span>{row.name}</span>
									<span>{row.val}</span>
								</div>
								<div style={{height: 26, background: '#e5e5e0', marginTop: 8}}>
									<div style={{height: '100%', background: row.c, width: `${row.pct * E(t, row.at, row.at + 0.75)}%`}} />
								</div>
							</div>
						))}
					</div>
					{/* Haaland & Mbappe comparison cards */}
					<div style={{position: 'absolute', left: 70, top: 765, width: 940, display: 'flex', gap: 20, zIndex: 4}}>
						<div style={{flex: 1, background: '#faf8f2', borderLeft: `10px solid #1E6091`, padding: '18px 22px', boxShadow: '6px 8px 0 rgba(0,0,0,.16)', opacity: E(t, s(23), s(23) + 0.4)}}>
							<div style={{fontFamily: MONO, fontSize: 19, color: '#1E6091', fontWeight: 700}}>VS HAALAND (46 SÚT)</div>
							<div style={{fontFamily: SERIF, fontSize: 33, color: INK, marginTop: 6}}>Cùng số cú sút, Raphinha <B c={GREEN}>hơn 8 bàn</B></div>
						</div>
						<div style={{flex: 1, background: '#faf8f2', borderLeft: `10px solid ${BARCA_NAVY}`, padding: '18px 22px', boxShadow: '6px 8px 0 rgba(0,0,0,.16)', opacity: E(t, s(23) + 0.6, s(23) + 1.0)}}>
							<div style={{fontFamily: MONO, fontSize: 19, color: BARCA_NAVY, fontWeight: 700}}>VS MBAPPÉ (73 SÚT)</div>
							<div style={{fontFamily: SERIF, fontSize: 33, color: INK, marginTop: 6}}>Ít hơn 27 cú sút, <B c={GREEN}>hơn 4 bàn</B></div>
						</div>
					</div>
					<Circle x={215} y={1495} r={175} c={BARCA_BLUE} t={t} a={s(21) + 0.1} />
					<Fig src="rph/rph_messi.png" sizeKey="rph_messi" x={215} y={1845} h={650} t={t} a={s(21) + 0.1} from="left" />
					<Circle x={540} y={1465} r={195} c={BARCA_RED} t={t} a={s(20) + 0.2} />
					<Fig src="rph/rph_raphinha.png" sizeKey="rph_raphinha" x={540} y={1845} h={735} t={t} a={s(20) + 0.2} from="up" />
					<Circle x={865} y={1495} r={175} c={GOLD} t={t} a={s(22) + 0.1} />
					<Fig src="cr9/cr9_ronaldo_real.png" sizeKey="cr9_ronaldo_real" x={865} y={1845} h={640} t={t} a={s(22) + 0.1} from="right" />
					<Ground y={1845} t={t} a={s(21) + 0.1} />
				</Scene>

				{/* SCENE 6 (lines 25-28): Barcelona 71 bàn/18 vòng & Đuổi sát Neymar (104 vs 105) */}
				<Scene t={t} start={s(24)} end={s(29)}>
					<Src x={70} y={108} t={t} a={s(24) + 0.05}>MISTERCHIP · AS · GULF NEWS · FCBARCELONA.COM</Src>
					<S x={70} y={165} t={t} a={s(24) + 0.1} size={49}>
						Barca đạt <B>71 bàn / 18 vòng</B> — vượt cả Real Madrid 2011/12!
					</S>
					{/* Ranking card: fastest to 70 La Liga goals */}
					<div style={{position: 'absolute', left: 70, top: 350, width: 940, display: 'flex', flexDirection: 'column', gap: 14, zIndex: 4}}>
						{[
							{rk: '#1', team: 'ATHLETIC CLUB (1930/31)', stat: '17 TRẬN', c: '#666', bg: '#faf8f2', tc: INK, at: s(26)},
							{rk: '#2', team: 'BARCELONA (2026/27 · FLICK)', stat: '18 TRẬN', c: BARCA_GOLD, bg: BARCA_NAVY, tc: '#fff', at: s(24) + 0.2},
							{rk: '#3', team: 'REAL MADRID (2011/12 · CR7)', stat: '20 TRẬN', c: GOLD, bg: '#faf8f2', tc: INK, at: s(25)},
						].map((row, idx) => (
							<div key={idx} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: row.bg, borderLeft: `10px solid ${row.c}`, padding: '16px 26px', boxShadow: '6px 8px 0 rgba(0,0,0,.16)', opacity: E(t, row.at, row.at + 0.4)}}>
								<span style={{fontFamily: MONO, fontWeight: 700, fontSize: 23, color: idx === 1 ? '#fff' : row.tc}}>{row.rk} · {row.team}</span>
								<span style={{fontFamily: MONO, fontWeight: 700, fontSize: 28, color: idx === 1 ? BARCA_GOLD : row.c}}>{row.stat}</span>
							</div>
						))}
					</div>
					<BigNum t={t} a={s(27)} txt="43" x={20} w={500} y={760} size={310} c={BARCA_RED} />
					<div style={{position: 'absolute', left: 40, top: 1065, width: 460, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 22, color: BARCA_RED, opacity: E(t, s(27) + 0.2, s(27) + 0.6), zIndex: 4}}>
						RAPHINHA · 104 BÀN TỔNG
					</div>
					<BigNum t={t} a={s(27) + 0.25} txt="41" x={560} w={500} y={760} size={310} c={BARCA_BLUE} />
					<div style={{position: 'absolute', left: 580, top: 1065, width: 460, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 22, color: BARCA_BLUE, opacity: E(t, s(27) + 0.35, s(27) + 0.75), zIndex: 4}}>
						NEYMAR (2015) · 105 BÀN TỔNG
					</div>
					<Circle x={280} y={1485} r={220} c={BARCA_RED} t={t} a={s(27)} />
					<Fig src="rph/rph_raphinha.png" sizeKey="rph_raphinha" x={280} y={1845} h={735} t={t} a={s(27)} from="left" />
					<Circle x={800} y={1485} r={220} c={BARCA_BLUE} t={t} a={s(27) + 0.15} />
					<Fig src="rph/rph_neymar.png" sizeKey="rph_neymar" x={800} y={1845} h={730} t={t} a={s(27) + 0.15} from="right" />
					<Stamp x={335} y={1205} t={t} a={s(27) + 0.4} text="KÉM ĐÚNG 1 BÀN!" c={GOLD} rot={-5} size={26} />
					<Ground y={1845} t={t} a={s(27)} />
				</Scene>

				{/* SCENE 7 (lines 29-32): Cú lật công bằng — 2 giới hạn lạnh lùng (Messi 50 & Real Madrid bám sát 8đ) */}
				<Scene t={t} start={s(29)} end={s(33)}>
					<ClubBadge x={70} y={98} t={t} a={s(29) + 0.05} name="HAI GIỚI HẠN LẠNH LÙNG" c={ALARM} crest={false} size={28} />
					<S x={70} y={220} t={t} a={s(29) + 0.1} size={49}>
						Khoan vội phong thánh: <B c={ALARM}>2,4 sút/bàn</B> khó giữ mãi đến vòng 38!
					</S>
					<Clip x={70} y={395} w={940} t={t} a={s(31)} src="GIỚI HẠN #1 · KỶ LỤC MESSI 2011/12 (50 BÀN / 37 TRẬN)" border={BARCA_BLUE} rot={-1}>
						Còn <B>20 vòng đấu</B> — để vượt Messi, Raphinha buộc phải ghi thêm <B c={ALARM}>27 bàn</B> (nhịp 1,35 bàn/trận không tụt dốc).
					</Clip>
					<Clip x={70} y={665} w={940} t={t} a={s(32)} src="GIỚI HẠN #2 · BXH LA LIGA TỐI 20/12/2026" border={GOLD} rot={1}>
						Real Madrid thắng Deportivo <B>3–0</B> (Mbappé cú đúp): <B c={BARCA_NAVY}>Barca 51đ / 18 trận</B> vs <B c={GOLD}>Real 43đ / 17 trận</B> (kém 8đ, đá ít hơn 1 trận!).
					</Clip>
					<Circle x={250} y={1450} r={215} c={BARCA_BLUE} t={t} a={s(29) + 0.2} />
					<Fig src="rph/rph_messi.png" sizeKey="rph_messi" x={250} y={1845} h={790} t={t} a={s(29) + 0.2} from="left" />
					<Circle x={815} y={1450} r={215} c={INK} t={t} a={s(32) + 0.1} />
					<Fig src="yml/yml_mbappe.png" sizeKey="yml_mbappe" x={815} y={1845} h={790} t={t} a={s(32) + 0.1} from="right" />
					<BigNum t={t} a={s(31) + 0.1} txt="50" x={330} w={420} y={1000} size={240} c={BARCA_GOLD} />
					<Stamp x={365} y={1255} t={t} a={s(31) + 0.35} text="CẦN +27 BÀN" c={ALARM} rot={-4} size={28} />
					<Ground y={1845} t={t} a={s(29) + 0.2} />
				</Scene>

				{/* SCENE 8 (lines 33-35): Nhận định 90+ & Câu hỏi bình luận */}
				<Scene t={t} start={s(33)} end={D - 3.0}>
					<ClubBadge x={70} y={102} t={t} a={s(33) + 0.05} name="90+ · NHẬN ĐỊNH" c={INK} crest={false} />
					<S x={70} y={230} t={t} a={s(33) + 0.12} size={50}>
						Đẳng cấp không phải con số cố định — nó là hàm số giữa <B>con người</B> và <B c={BARCA_BLUE}>chiếc ghế chiến thuật</B> đúng chỗ.
					</S>
					<Clip x={70} y={535} w={940} t={t} a={s(34) + 0.1} src="BÀI HỌC RAPHINHA · 2022 → 2026" border={BARCA_RED} rot={-1}>
						Đúng <B c={BARCA_BLUE}>người thầy</B>, đúng <B c={BARCA_RED}>vai trò số 9 ảo</B>, và niềm tin không buông bỏ giữa tâm bão chỉ trích.
					</Clip>
					<S x={70} y={795} t={t} a={s(35)} size={53}>
						Theo anh em: Raphinha sẽ <B c={BARCA_RED}>phá mốc 50 bàn</B> của Messi hay sẽ <B c={BARCA_BLUE}>hạ nhiệt</B> ở lượt về?
					</S>
					<Circle x={540} y={1420} r={275} c={BARCA_NAVY} t={t} a={s(33) + 0.15} />
					<Fig src="rph/rph_raphinha.png" sizeKey="rph_raphinha" x={540} y={1845} h={860} t={t} a={s(33) + 0.15} from="up" />
					<Ground y={1845} t={t} a={s(33) + 0.15} />
				</Scene>
			</Paper>

			{/* Channel logo top-right 92px */}
			<Img src={staticFile('mu/logo.png')} style={{position: 'absolute', right: 36, top: 30, width: 92, height: 92, borderRadius: '50%', opacity: 0.92 * (1 - E(t, D - 3.1, D - 2.8)), zIndex: 10}} />

			{/* Source disclaimer */}
			<div style={{position: 'absolute', right: 36, bottom: 50, fontFamily: MONO, fontSize: 15, color: '#666', opacity: E(t, D - 10, D - 9.5) * (1 - E(t, D - 3.1, D - 2.8)), zIndex: 10}}>
				hình minh hoạ · nguồn: FCBarcelona, LaLiga, beIN SPORTS, Gulf News, VnExpress, Opta, MisterChip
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
						Đăng ký để không bỏ lỡ <b style={{fontStyle: 'italic', color: BARCA_RED}}>bên kia bảng tỷ số</b>
					</div>
				</Paper>
			</AbsoluteFill>

			{/* Film grain */}
			<AbsoluteFill style={{opacity: 0.06, mixBlendMode: 'multiply', pointerEvents: 'none', zIndex: 14}}>
				<Img src={staticFile(`tex/noise${Math.floor(f / 3) % 4}.png`)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
			</AbsoluteFill>

			<AbsoluteFill style={{background: '#000', opacity: E(t, D - 0.5, D - 0.05), zIndex: 15, pointerEvents: 'none'}} />

			{/* VieNeu-TTS Hai Dang Voice */}
			<Audio src={staticFile('rph/voice.wav')} playbackRate={PLAYBACK} />
		</AbsoluteFill>
	);
};
