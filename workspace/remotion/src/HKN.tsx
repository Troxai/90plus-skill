import React from 'react';
import {AbsoluteFill, Audio, Img, interpolate, staticFile, useCurrentFrame, Easing} from 'remotion';
import SIZES from './hkn_sizes.json';
import '@fontsource/playfair-display/vietnamese-400.css';
import '@fontsource/playfair-display/latin-400.css';
import '@fontsource/playfair-display/vietnamese-700-italic.css';
import '@fontsource/playfair-display/latin-700-italic.css';
import '@fontsource/jetbrains-mono/vietnamese-400.css';
import '@fontsource/jetbrains-mono/latin-400.css';
import '@fontsource/jetbrains-mono/vietnamese-700.css';
import '@fontsource/jetbrains-mono/latin-700.css';

// 90+ · Tập 14: 73 bàn, Quả bóng Vàng hơn Mbappé 28 điểm — nhưng mất Harry Kane là Bayern rơi xuống hạng 4!
// Khung #1 "Đồng xu hai mặt" (MEZZALA) — xoay xa nhất (12 tập chưa lặp; lần cuối ở Tập 2 Brighton)
// Thumbnail: paper (Bìa Tạp Chí Giấy Kem) + accent #DC052D (Đỏ FC Bayern München)
// QUY TẮC TỐC ĐỘ: KHÓA CỨNG PLAYBACK = 1.0 (SPD = 1.15x từ tts_build.py)
const PLAYBACK = 1.0;
const SPD = 1.15 * PLAYBACK;
const T0: [number, number][] = [
	[0.0, 6.158], [6.478, 10.562], [10.882, 16.18], [16.5, 20.614],
	[20.934, 25.155], [25.475, 31.66], [31.98, 40.441], [40.761, 46.37],
	[46.69, 53.213], [53.533, 59.235], [59.555, 67.792], [68.112, 73.625],
	[73.945, 80.433], [80.753, 86.395], [86.715, 90.305], [90.625, 99.113],
	[99.433, 105.168], [105.488, 109.843], [110.163, 119.299], [119.619, 124.737],
	[125.057, 134.167], [134.487, 138.844], [139.164, 144.004], [144.324, 149.889],
	[150.209, 156.431], [156.751, 165.276], [165.596, 172.669], [172.989, 179.371],
	[179.691, 188.154], [188.474, 197.007],
];
const T = T0.map(([a, b]) => [a / SPD, b / SPD]);
export const HKN_DUR = Math.round((197.007 / SPD + 3.29) * 30) / 30; // ~174.60s (160-180s Shorts, PLAYBACK=1.0!)

const W = 1080, H = 1920;
const SERIF = 'Playfair Display', MONO = 'JetBrains Mono';
const INK = '#141414';
const FCB = '#DC052D'; // Bayern Munich Crimson
const FCB_DK = '#991B1B';
const NAVY = '#0F2557';
const SPURS = '#132257';
const GOLD = '#D97706';
const GOLD_LT = '#F59E0B';
const GREEN = '#2E7D32';
const GRAY = '#6B7280';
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

const BayernCrest: React.FC<{size?: number}> = ({size = 38}) => (
	<svg width={size} height={size} viewBox="0 0 100 100" style={{display: 'inline-block', verticalAlign: 'middle', flexShrink: 0}}>
		<circle cx="50" cy="50" r="46" fill={FCB} stroke="#fff" strokeWidth="5" />
		<circle cx="50" cy="50" r="30" fill="#0066B2" stroke="#fff" strokeWidth="3.5" />
		<polygon points="50,24 64,50 50,76 36,50" fill="#fff" opacity="0.92" />
		<polygon points="36,36 50,50 36,64 26,50" fill="#fff" opacity="0.65" />
		<polygon points="64,36 74,50 64,64 50,50" fill="#fff" opacity="0.65" />
	</svg>
);

const ClubBadge: React.FC<{x: number; y: number; t: number; a: number; name: string; c: string; tc?: string; rot?: number; size?: number; crest?: boolean}> = ({x, y, t, a, name, c, tc = '#f5f1e8', rot = -2.2, size = 20, crest = false}) => {
	const u = E(Math.floor(t * 12) / 12, a, a + 0.3, Easing.out(Easing.back(2.2)));
	return (
		<div style={{position: 'absolute', left: x, top: y, transform: `rotate(${rot}deg) scale(${u})`, transformOrigin: '0 50%', opacity: Math.min(1, u), zIndex: 5, background: c, padding: `${size * 0.28}px ${size * 0.56}px`, boxShadow: '7px 9px 0 rgba(0,0,0,.26)', overflow: 'hidden', display: 'flex', alignItems: 'center', gap: 10}}>
			<div style={{position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(0,0,0,.18) 1.2px, transparent 1.5px)', backgroundSize: '6px 6px'}} />
			{crest && <span style={{position: 'relative'}}><BayernCrest size={size * 1.45} /></span>}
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

const BigNum: React.FC<{t: number; a: number; txt: string; y?: number; x?: number; w?: number; size?: number; c?: string; op?: number}> = ({t, a, txt, y = 370, x = 0, w = W, size = 310, c = FCB, op = 0.94}) => {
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
	const [w0, h0] = SIZE[sizeKey] ?? [480, 1100];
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
const B: React.FC<{children: React.ReactNode; c?: string}> = ({children, c = FCB}) => <b style={{fontWeight: 700, fontStyle: 'italic', color: c}}>{children}</b>;

const Stat: React.FC<{x: number; y: number; label: string; val: string; t: number; a: number; w?: number; vc?: string; bar?: string; pct?: number}> = ({x, y, label, val, t, a, w = 940, vc = FCB, bar = FCB, pct = 1}) => {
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

const Stamp: React.FC<{x: number; y: number; t: number; a: number; text: string; c?: string; rot?: number; size?: number}> = ({x, y, t, a, text, c = FCB, rot = -6, size = 24}) => {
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

const DashArrow: React.FC<{d: string; t: number; a: number; dur?: number; c?: string; w?: number}> = ({d, t, a, dur = 0.7, c = FCB, w = 8}) => {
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

// Biểu tượng trung tâm Khung #1: ĐỒNG XU HAI MẶT
const TwoSidedCoin: React.FC<{t: number; a: number; y?: number; highlight?: 'both' | 'bright' | 'dark'}> = ({t, a, y = 500, highlight = 'both'}) => {
	const u = E(t, a, a + 0.55, Easing.out(Easing.back(1.3)));
	const tilt = Math.sin(t * 1.1) * 4;
	return (
		<div style={{position: 'absolute', left: 70, top: y, width: 940, height: 390, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0, opacity: u, transform: `scale(${lerp(0.82, 1, u)}) rotate(${tilt * 0.25}deg)`, zIndex: 4}}>
			<div style={{flex: 1, height: 320, background: GOLD, border: `7px solid ${INK}`, borderRight: 'none', borderRadius: '180px 0 0 180px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', paddingLeft: 32, boxShadow: '10px 14px 0 rgba(0,0,0,.22)', opacity: highlight === 'dark' ? 0.38 : 1}}>
				<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 19, letterSpacing: 2, color: INK}}>MẶT SÁNG</div>
				<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 94, color: '#fff', lineHeight: 1.0, WebkitTextStroke: `2.5px ${INK}`}}>73</div>
				<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 20, color: INK, marginTop: 6}}>QBV · #1 THẾ GIỚI</div>
			</div>
			<div style={{width: 10, height: 344, background: INK, zIndex: 6}} />
			<div style={{flex: 1, height: 320, background: FCB_DK, border: `7px solid ${INK}`, borderLeft: 'none', borderRadius: '0 180px 180px 0', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', paddingRight: 32, boxShadow: '10px 14px 0 rgba(0,0,0,.22)', opacity: highlight === 'bright' ? 0.38 : 1}}>
				<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 19, letterSpacing: 2, color: '#FECACA'}}>MẶT TỐI</div>
				<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 94, color: '#fff', lineHeight: 1.0}}>#4</div>
				<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 20, color: '#FEF3C7', marginTop: 6}}>GÃY LÀ SỤP ĐỔ</div>
			</div>
		</div>
	);
};

// Sơ đồ nhiệt / hoạt động minh hoạ Kane số 9 kiêm số 10
const DeepNinePitch: React.FC<{t: number; a: number; y?: number}> = ({t, a, y = 415}) => {
	const u = E(t, a, a + 0.5);
	const pulse = 0.88 + 0.12 * Math.sin(t * 2.5);
	return (
		<div style={{position: 'absolute', left: 70, top: y, width: 940, height: 500, opacity: u, zIndex: 3, perspective: 1800}}>
			<div style={{width: '100%', height: '100%', background: '#0B241E', border: `6px solid ${INK}`, boxShadow: '12px 16px 0 rgba(0,0,0,.22)', transform: 'rotateX(16deg)', transformOrigin: '50% 60%', position: 'relative', overflow: 'hidden'}}>
				<svg viewBox="0 0 940 500" width="940" height="500">
					<rect x="34" y="34" width="872" height="432" fill="none" stroke="rgba(255,255,255,0.42)" strokeWidth="4" />
					<line x1="470" y1="34" x2="470" y2="466" stroke="rgba(255,255,255,0.42)" strokeWidth="4" />
					<circle cx="470" cy="250" r="76" fill="none" stroke="rgba(255,255,255,0.42)" strokeWidth="4" />
					<rect x="742" y="128" width="164" height="244" fill="none" stroke="rgba(255,255,255,0.42)" strokeWidth="4" />
					{/* Heat zones (illustrative) */}
					<ellipse cx="485" cy="250" rx="115" ry="95" fill={GOLD_LT} opacity={0.34 * pulse} />
					<ellipse cx="645" cy="245" rx="95" ry="85" fill={FCB} opacity={0.38 * pulse} />
					<ellipse cx="810" cy="248" rx="75" ry="90" fill={FCB} opacity={0.5 * pulse} />
					{/* Movement arrow dropping deep */}
					<path d="M 790 245 Q 630 165 490 245" fill="none" stroke="#FDE68A" strokeWidth="7" strokeDasharray="16 12" />
					<circle cx="485" cy="248" r="24" fill={FCB} stroke="#fff" strokeWidth="4" />
					<text x="485" y="255" textAnchor="middle" fontFamily={MONO} fontWeight="700" fontSize="19" fill="#fff">9</text>
					{/* Pass out arrows */}
					<path d="M 490 248 Q 615 110 740 120" fill="none" stroke="#fff" strokeWidth="5" strokeDasharray="10 10" />
					<path d="M 490 248 Q 615 390 740 375" fill="none" stroke="#fff" strokeWidth="5" strokeDasharray="10 10" />
					<text x="470" y="452" textAnchor="middle" fontFamily={MONO} fontSize="15" fill="rgba(255,255,255,0.72)" letterSpacing="2">VỊ TRÍ MINH HOẠ · KANE LÙI SÂU TẠO 26 CƠ HỘI LỚN</text>
				</svg>
			</div>
		</div>
	);
};

// Khung X-quang minh hoạ vùng mắt cá trái (line art trắng trên vòng tròn đen)
const AnkleXray: React.FC<{x: number; y: number; t: number; a: number}> = ({x, y, t, a}) => {
	const u = E(t, a, a + 0.45, Easing.out(Easing.back(1.4)));
	const blink = 0.55 + 0.45 * Math.sin(t * 7);
	return (
		<div style={{position: 'absolute', left: x, top: y, width: 280, height: 280, borderRadius: '50%', background: '#0B0D11', border: `7px solid ${FCB}`, transform: `scale(${u})`, boxShadow: '10px 14px 0 rgba(0,0,0,.32)', zIndex: 6, overflow: 'hidden'}}>
			<svg viewBox="0 0 280 280" width="280" height="280">
				<path d="M135 28 L135 162 L195 196 L232 204" fill="none" stroke="#F5F5F5" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
				<path d="M108 42 L108 152" fill="none" stroke="#D1D5DB" strokeWidth="8" strokeLinecap="round" />
				<ellipse cx="128" cy="176" rx="44" ry="44" fill="none" stroke={FCB} strokeWidth="6" strokeDasharray="10 8" opacity={blink} />
				<line x1="108" y1="145" x2="148" y2="195" stroke="#EF4444" strokeWidth="7" strokeLinecap="round" opacity={blink} />
				<text x="140" y="246" textAnchor="middle" fontFamily={MONO} fontWeight="700" fontSize="14" fill="#FECACA" letterSpacing="1.5">DÂY CHẰNG (MINH HOẠ)</text>
			</svg>
		</div>
	);
};

// BXH Top 4 Bundesliga vòng 14
const BundTable: React.FC<{t: number; a: number; y?: number; compact?: boolean}> = ({t, a, y = 410, compact = false}) => {
	const u = E(t, a, a + 0.45);
	const rows = [
		{pos: '1', name: 'Bayer Leverkusen', wdl: '10T-1H-3B', pts: '31', hi: false},
		{pos: '2', name: 'SC Freiburg', wdl: '9T-3H-2B', pts: '30', hi: false},
		{pos: '3', name: 'Borussia Dortmund', wdl: '9T-3H-2B', pts: '30', hi: false},
		{pos: '4', name: 'FC BAYERN MÜNCHEN', wdl: '8T-5H-1B', pts: '29', hi: true},
	];
	return (
		<div style={{position: 'absolute', left: 70, top: y, width: 940, background: '#faf8f2', border: `5px solid ${INK}`, boxShadow: '10px 12px 0 rgba(0,0,0,.2)', opacity: u, zIndex: 4}}>
			<div style={{background: INK, color: '#fff', padding: '12px 24px', fontFamily: MONO, fontWeight: 700, fontSize: 18, letterSpacing: 2, display: 'flex', justifyContent: 'space-between'}}>
				<span>BUNDESLIGA 2026/27 · VÒNG 14</span>
				<span>27/12/2026</span>
			</div>
			{rows.map((r, i) => (
				<div key={r.pos} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: compact ? '13px 22px' : '18px 26px', background: r.hi ? FCB : 'transparent', color: r.hi ? '#fff' : INK, borderBottom: i < 3 ? '2px solid rgba(0,0,0,0.1)' : 'none', fontFamily: MONO, fontWeight: r.hi ? 700 : 400, fontSize: compact ? 22 : 25}}>
					<span>#{r.pos} · {r.name}</span>
					<span>{!compact && <span style={{opacity: 0.72, marginRight: 18, fontSize: 19}}>{r.wdl}</span>}<b>{r.pts}đ</b></span>
				</div>
			))}
		</div>
	);
};

export const HKNVideo: React.FC = () => {
	const f = useCurrentFrame();
	const t = f / 30;
	const D = HKN_DUR;

	return (
		<AbsoluteFill style={{background: '#e9e9e7', overflow: 'hidden'}}>
			<svg width="0" height="0" style={{position: 'absolute'}}>
				<defs>
					<filter id="rough">
						<feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" result="n" />
						<feDisplacementMap in="SourceGraphic" in2="n" scale="11" />
					</filter>
				</defs>
			</svg>

			<Paper>
				{/* SCENE 0 (lines 0–2): HOOK — 73 bàn, QBV 2026, #1 Guardian vs chống nạng & Bayern hạng 4 */}
				<Scene t={t} start={0} end={s(3)}>
					<ClubBadge x={70} y={88} t={t} a={0.05} name="90+ · QUẢ BÓNG VÀNG 2026" c={FCB} crest size={20} />

					{t < s(1) && (
						<>
							<BigNum t={t} a={0.08} txt="73" y={230} size={370} c={FCB} op={0.94} />
							<S x={70} y={625} t={t} a={0.18} size={46} align="center">
								73 bàn / 65 trận · <B c={GOLD}>Quả bóng Vàng</B> · <B c={NAVY}>#1 Guardian</B>
							</S>
							<Circle x={430} y={1410} r={280} c={FCB} t={t} a={0.1} />
							<Fig src="hkn/hkn_kane.png" sizeKey="hkn_kane" x={440} y={1845} h={980} t={t} a={0.08} from="left" />
							<Fig src="hkn/hkn_ballon_dor.png" sizeKey="hkn_ballon_dor" x={820} y={1590} h={430} t={t} a={0.45} from="up" />
						</>
					)}

					{t >= s(1) && t < s(2) && (
						<>
							<S x={70} y={205} t={t} a={s(1)} size={48}>
								Ngay lúc đứng trên đỉnh thế giới, <B c={FCB}>Harry Kane</B> lại phải chống nạng:
							</S>
							<Stamp x={75} y={425} t={t} a={s(1) + 0.3} text="RÁCH DÂY CHẰNG MẮT CÁ TRÁI" c={FCB_DK} rot={-3} size={27} />
							<Circle x={540} y={1360} r={300} c={FCB_DK} t={t} a={s(1) + 0.08} />
							<Fig src="hkn/hkn_kane_injured.png" sizeKey="hkn_kane_injured" x={540} y={1845} h={820} t={t} a={s(1) + 0.08} from="up" />
							<AnkleXray x={720} y={960} t={t} a={s(1) + 0.45} />
							<DashArrow d="M 730 1160 Q 640 1320 560 1560" t={t} a={s(1) + 0.55} c={FCB} w={9} />
						</>
					)}

					{t >= s(2) && (
						<>
							<S x={70} y={205} t={t} a={s(2)} size={44}>
								Còn nhà vô địch ăn ba <B c={FCB}>Bayern Munich</B> rơi thẳng xuống hạng 4:
							</S>
							<BundTable t={t} a={s(2) + 0.12} y={395} compact />
							<Circle x={540} y={1470} r={220} c={NAVY} t={t} a={s(2) + 0.1} />
							<Fig src="hkn/hkn_kompany.png" sizeKey="hkn_kompany" x={540} y={1845} h={880} t={t} a={s(2) + 0.1} from="right" />
						</>
					)}
					<Ground y={1845} t={t} a={0.05} />
				</Scene>

				{/* SCENE 1 (line 3): HUB — Khung #1 Đồng xu hai mặt */}
				<Scene t={t} start={s(3)} end={s(4)}>
					<ClubBadge x={70} y={88} t={t} a={s(3) + 0.05} name="KHUNG #1 · ĐỒNG XU HAI MẶT" c={INK} tc={GOLD_LT} crest size={19} />
					<S x={70} y={210} t={t} a={s(3)} size={50} align="center">
						Phải chăng Quả bóng Vàng của Kane là một <B c={GOLD}>đồng xu hai mặt</B>?
					</S>
					<TwoSidedCoin t={t} a={s(3) + 0.15} y={455} highlight="both" />
					<Fig src="hkn/hkn_kane.png" sizeKey="hkn_kane" x={280} y={1845} h={820} t={t} a={s(3) + 0.2} from="left" />
					<Fig src="hkn/hkn_kane_injured.png" sizeKey="hkn_kane_injured" x={765} y={1845} h={660} t={t} a={s(3) + 0.25} from="right" dim={0.78} />
					<Ground y={1845} t={t} a={s(3)} />
				</Scene>

				{/* SCENE 2 (lines 4–5): 12 năm trắng tay Spurs & canh bạc €110M sang Đức */}
				<Scene t={t} start={s(4)} end={s(6)}>
					<ClubBadge x={70} y={88} t={t} a={s(4) + 0.05} name="LONDON → MUNICH · 2023" c={SPURS} crest size={19} />

					{t < s(5) && (
						<>
							<BigNum t={t} a={s(4)} txt="0" y={230} size={380} c={SPURS} op={0.92} />
							<S x={70} y={625} t={t} a={s(4) + 0.12} size={46} align="center">
								12 năm ở <B c={SPURS}>Tottenham</B>: ghi bàn như máy nhưng trắng tay danh hiệu lớn!
							</S>
							<Stamp x={95} y={960} t={t} a={s(4) + 0.4} text="12 NĂM TRẮNG TAY" c={FCB_DK} rot={-5} size={29} />
							<Circle x={620} y={1410} r={260} c={SPURS} t={t} a={s(4) + 0.08} />
							<Fig src="hkn/hkn_kane_spurs.png" sizeKey="hkn_kane_spurs" x={620} y={1845} h={940} t={t} a={s(4) + 0.08} from="left" />
						</>
					)}

					{t >= s(5) && (
						<>
							<S x={70} y={205} t={t} a={s(5)} size={45}>
								Hè 2023: sang Đức ở tuổi <B c={FCB}>30</B> — canh bạc muộn màng hay cú nhảy lịch sử?
							</S>
							<Stat x={70} y={405} label="PHÍ CHUYỂN NHƯỢNG KỶ LỤC BUNDESLIGA" val="€110M" t={t} a={s(5) + 0.15} vc={FCB} bar={FCB} pct={1} />
							<div style={{position: 'absolute', left: 70, top: 560, width: 940, display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 4}}>
								<div style={{background: SPURS, color: '#fff', padding: '18px 28px', fontFamily: MONO, fontWeight: 700, fontSize: 28, boxShadow: '7px 9px 0 rgba(0,0,0,.2)'}}>LONDON</div>
								<div style={{background: FCB, color: '#fff', padding: '18px 28px', fontFamily: MONO, fontWeight: 700, fontSize: 28, boxShadow: '7px 9px 0 rgba(0,0,0,.2)'}}>MUNICH</div>
							</div>
							<DashArrow d="M 275 605 Q 540 500 795 605" t={t} a={s(5) + 0.3} c={GOLD} w={9} />
							<Fig src="hkn/hkn_kane_spurs.png" sizeKey="hkn_kane_spurs" x={275} y={1845} h={840} t={t} a={s(5) + 0.1} from="left" dim={0.5} />
							<Fig src="hkn/hkn_kane.png" sizeKey="hkn_kane" x={765} y={1845} h={920} t={t} a={s(5) + 0.2} from="right" />
						</>
					)}
					<Ground y={1845} t={t} a={s(4)} />
				</Scene>

				{/* SCENE 3 (lines 6–9): MẶT SÁNG — 61 bàn Bayern, 36 BL/10 DFB/14 C1, chuỗi 6 trận ngang Ronaldo, 73 bàn vs Messi 82 */}
				<Scene t={t} start={s(6)} end={s(10)}>
					<ClubBadge x={70} y={88} t={t} a={s(6) + 0.05} name="MẶT SÁNG · MÙA GIẢI 2025/26" c={GOLD} tc={INK} crest size={19} />

					{t < s(7) && (
						<>
							<S x={70} y={205} t={t} a={s(6)} size={44}>
								61 bàn / 51 trận cho <B c={FCB}>Bayern</B> — bỏ xa <B c={NAVY}>Mbappé</B> tận 19 bàn!
							</S>
							<Stat x={70} y={395} label="HARRY KANE · BAYERN (51 TRẬN)" val="61 BÀN" t={t} a={s(6) + 0.15} vc={FCB} bar={FCB} pct={1} />
							<Stat x={70} y={530} label="KYLIAN MBAPPÉ · REAL (5 GIẢI LỚN)" val="42 BÀN" t={t} a={s(6) + 0.35} vc={NAVY} bar={NAVY} pct={42 / 61} />
							<Circle x={285} y={1360} r={220} c={FCB} t={t} a={s(6) + 0.1} />
							<Fig src="hkn/hkn_kane.png" sizeKey="hkn_kane" x={285} y={1845} h={920} t={t} a={s(6) + 0.1} from="left" />
							<Circle x={785} y={1380} r={195} c={NAVY} t={t} a={s(6) + 0.25} />
							<Fig src="yml/yml_mbappe.png" sizeKey="yml_mbappe" x={785} y={1845} h={840} t={t} a={s(6) + 0.25} from="right" dim={0.8} />
						</>
					)}

					{t >= s(7) && t < s(8) && (
						<>
							<S x={70} y={205} t={t} a={s(7)} size={46}>
								Cú ăn ba quốc nội & nổ súng ở <B c={FCB}>cả 7 đấu trường</B>:
							</S>
							<div style={{position: 'absolute', left: 70, top: 385, width: 940, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 26, zIndex: 4}}>
								{[
									{k: 'BUNDESLIGA', v: '36 BÀN', s: 'Vua phá lưới lần 3 liên tiếp', c: FCB},
									{k: 'CÚP QUỐC GIA ĐỨC', v: '10 BÀN', s: 'Hat-trick CK 3-0 Stuttgart', c: GOLD},
									{k: 'CHAMPIONS LEAGUE', v: '14 BÀN', s: '13 trận · về nhì sau Mbappé', c: NAVY},
									{k: 'SIÊU CÚP ĐỨC', v: '1 BÀN', s: 'Hạ Stuttgart 2-1 mở màn', c: GREEN},
								].map((it, idx) => (
									<div key={it.k} style={{background: '#faf8f2', borderTop: `8px solid ${it.c}`, padding: '24px 22px', boxShadow: '8px 10px 0 rgba(0,0,0,.2)', opacity: E(t, s(7) + idx * 0.14, s(7) + 0.4 + idx * 0.14)}}>
										<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 17, color: '#555'}}>{it.k}</div>
										<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 64, color: it.c, marginTop: 4}}>{it.v}</div>
										<div style={{fontFamily: SERIF, fontSize: 23, color: INK, marginTop: 4}}>{it.s}</div>
									</div>
								))}
							</div>
							<Fig src="hkn/hkn_kane.png" sizeKey="hkn_kane" x={540} y={1845} h={860} t={t} a={s(7) + 0.2} from="up" />
						</>
					)}

					{t >= s(8) && t < s(9) && (
						<>
							<BigNum t={t} a={s(8)} txt="6" y={240} size={360} c={NAVY} op={0.9} />
							<S x={70} y={620} t={t} a={s(8) + 0.15} size={46} align="center">
								<B c={FCB}>6 trận knock-out C1</B> liên tiếp ghi bàn — san bằng kỷ lục của <B c={NAVY}>Cristiano Ronaldo</B> (2012–2013)!
							</S>
							<Stamp x={185} y={880} t={t} a={s(8) + 0.4} text="NGANG KỶ LỤC RONALDO" c={GOLD} rot={-3} size={28} />
							<Circle x={540} y={1420} r={240} c={FCB} t={t} a={s(8) + 0.1} />
							<Fig src="hkn/hkn_kane.png" sizeKey="hkn_kane" x={540} y={1845} h={850} t={t} a={s(8) + 0.1} from="left" />
						</>
					)}

					{t >= s(9) && (
						<>
							<S x={70} y={205} t={t} a={s(9)} size={43}>
								Hay thứ <B c={FCB}>2 thế kỷ 21</B> — chỉ sau mùa giải huyền thoại của Messi!
							</S>
							<Stat x={70} y={395} label="LIONEL MESSI 2011/12 (69 TRẬN)" val="82 BÀN" t={t} a={s(9) + 0.12} vc={NAVY} bar={NAVY} pct={1} />
							<Stat x={70} y={530} label="HARRY KANE 2025/26 (65 TRẬN)" val="73 BÀN" t={t} a={s(9) + 0.3} vc={FCB} bar={FCB} pct={73 / 82} />
							<Clip x={70} y={685} t={t} a={s(9) + 0.45} src="BUNDESLIGA.COM · HIỆU SUẤT" border={GOLD}>
								<b>61 bàn Bayern + 12 bàn tuyển Anh</b> + 8 kiến tạo = <b>64 phút</b> góp dấu giày 1 bàn!
							</Clip>
							<Circle x={540} y={1445} r={230} c={GOLD} t={t} a={s(9) + 0.1} />
							<Fig src="hkn/hkn_ballon_dor.png" sizeKey="hkn_ballon_dor" x={540} y={1830} h={680} t={t} a={s(9) + 0.1} from="up" />
						</>
					)}
					<Ground y={1845} t={t} a={s(6)} />
				</Scene>

				{/* SCENE 4 (lines 10–13): World Cup 2026 + 127 trận + Owen 25 năm + Rummenigge 45 năm */}
				<Scene t={t} start={s(10)} end={s(14)}>
					<ClubBadge x={70} y={88} t={t} a={s(10) + 0.05} name="LỊCH SỬ ANH & BAYERN" c={NAVY} crest size={19} />

					{t < s(11) && (
						<>
							<BigNum t={t} a={s(10)} txt="14" y={230} size={350} c={FCB} op={0.92} />
							<S x={70} y={600} t={t} a={s(10) + 0.1} size={44} align="center">
								World Cup 2026: 6 bàn giúp Anh hạ <B c={NAVY}>Pháp 6–4</B> giành HCĐ — cao nhất từ <B c={GOLD}>1966</B>!
							</S>
							<Clip x={70} y={830} t={t} a={s(10) + 0.4} src="KỶ LỤC TAM SƯ" border={FCB}>
								Kane nâng tổng số bàn thắng tại các kỳ World Cup lên <b>14 bàn</b> — kỷ lục mọi thời đại của tuyển Anh!
							</Clip>
							<Fig src="hkn/hkn_kane.png" sizeKey="hkn_kane" x={540} y={1845} h={790} t={t} a={s(10) + 0.1} from="left" />
						</>
					)}

					{t >= s(11) && t < s(12) && (
						<>
							<BigNum t={t} a={s(11)} txt="127" y={230} size={330} c={NAVY} op={0.92} />
							<S x={70} y={590} t={t} a={s(11) + 0.1} size={44} align="center">
								Lần khoác áo tuyển Anh — vượt kỷ lục <B c={FCB}>125 trận</B> của huyền thoại <B c={NAVY}>Peter Shilton</B>!
							</S>
							<Stat x={70} y={800} label="HARRY KANE (THÁNG 11/2026)" val="127 TRẬN" t={t} a={s(11) + 0.25} vc={FCB} bar={FCB} pct={1} />
							<Stat x={70} y={930} label="PETER SHILTON (1970–1990)" val="125 TRẬN" t={t} a={s(11) + 0.4} vc={GRAY} bar={GRAY} pct={125 / 127} />
							<Fig src="hkn/hkn_kane.png" sizeKey="hkn_kane" x={540} y={1845} h={780} t={t} a={s(11) + 0.1} from="up" />
						</>
					)}

					{t >= s(12) && t < s(13) && (
						<>
							<BigNum t={t} a={s(12)} txt="25" y={230} size={360} c={GOLD} op={0.95} />
							<S x={70} y={605} t={t} a={s(12) + 0.12} size={45} align="center">
								Năm chờ đợi của bóng đá Anh chấm dứt tại <B c={INK}>London Palladium</B>!
							</S>
							<div style={{position: 'absolute', left: 70, top: 825, width: 940, display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 4}}>
								<div style={{background: '#faf8f2', border: `4px solid ${INK}`, padding: '16px 26px', fontFamily: MONO, fontWeight: 700, fontSize: 26}}>2001 · M. OWEN</div>
								<div style={{background: GOLD, color: '#fff', padding: '16px 26px', fontFamily: MONO, fontWeight: 700, fontSize: 26, boxShadow: '7px 9px 0 rgba(0,0,0,.22)'}}>2026 · H. KANE</div>
							</div>
							<DashArrow d="M 390 860 L 650 860" t={t} a={s(12) + 0.3} c={FCB} w={8} />
							<Circle x={540} y={1450} r={240} c={GOLD} t={t} a={s(12) + 0.1} />
							<Fig src="hkn/hkn_ballon_dor.png" sizeKey="hkn_ballon_dor" x={540} y={1830} h={720} t={t} a={s(12) + 0.1} from="up" />
						</>
					)}

					{t >= s(13) && (
						<>
							<BigNum t={t} a={s(13)} txt="45" y={225} size={360} c={FCB} op={0.95} />
							<S x={70} y={595} t={t} a={s(13) + 0.12} size={44} align="center">
								Năm khát Quả bóng Vàng của <B c={FCB}>Bayern Munich</B> kể từ Rummenigge (1981)!
							</S>
							<div style={{position: 'absolute', left: 70, top: 800, width: 940, display: 'flex', flexDirection: 'column', gap: 14, zIndex: 4}}>
								{[
									['1970', 'Gerd Müller'],
									['1972 · 1976', 'Franz Beckenbauer'],
									['1980 · 1981', 'Karl-Heinz Rummenigge'],
									['2026', 'HARRY KANE'],
								].map(([yr, nm], idx) => (
									<div key={yr} style={{display: 'flex', justifyContent: 'space-between', padding: '14px 24px', background: idx === 3 ? FCB : '#faf8f2', color: idx === 3 ? '#fff' : INK, border: `4px solid ${INK}`, fontFamily: MONO, fontWeight: 700, fontSize: 23, opacity: E(t, s(13) + idx * 0.12, s(13) + 0.35 + idx * 0.12)}}>
										<span>{yr}</span>
										<span>{nm}</span>
									</div>
								))}
							</div>
							<Fig src="hkn/hkn_ballon_dor.png" sizeKey="hkn_ballon_dor" x={540} y={1830} h={590} t={t} a={s(13) + 0.15} from="right" />
						</>
					)}
					<Ground y={1845} t={t} a={s(10)} />
				</Scene>

				{/* SCENE 5 (lines 14–17): Nghịch lý phiếu bầu — chỉ hơn Mbappé 28 điểm! */}
				<Scene t={t} start={s(14)} end={s(18)}>
					<ClubBadge x={70} y={88} t={t} a={s(14) + 0.05} name="PHIẾU BẦU FRANCE FOOTBALL" c={INK} tc={GOLD_LT} crest size={19} />

					{t < s(15) && (
						<>
							<S x={70} y={240} t={t} a={s(14)} size={50} align="center">
								Khoan nghĩ Kane thắng áp đảo — <B c={FCB}>bảng điểm chi tiết</B> lại kể chuyện khác!
							</S>
							<Clip x={70} y={510} t={t} a={s(14) + 0.25} src="BALLON D'OR OFFICIAL · 100 NHÀ BÁO" border={GOLD}>
								Họp báo tiết lộ: cuộc đua Quả bóng Vàng 2026 là một trong những màn lật kèo nghẹt thở nhất thập kỷ!
							</Clip>
							<Circle x={540} y={1420} r={255} c={FCB} t={t} a={s(14) + 0.15} />
							<Fig src="hkn/hkn_ballon_dor.png" sizeKey="hkn_ballon_dor" x={540} y={1830} h={750} t={t} a={s(14) + 0.15} from="up" />
						</>
					)}

					{t >= s(15) && t < s(16) && (
						<>
							<BigNum t={t} a={s(15)} txt="28" y={210} size={350} c={FCB} op={0.95} />
							<S x={70} y={565} t={t} a={s(15) + 0.1} size={40} align="center">
								Điểm cách biệt — hẹp hơn cả <B c={NAVY}>41 điểm</B> giữa Rodri & Vinícius năm 2024!
							</S>
							<Stat x={70} y={725} label="1. HARRY KANE (BAYERN / ANH)" val="1.055 ĐIỂM" t={t} a={s(15) + 0.2} vc={FCB} bar={FCB} pct={1} />
							<Stat x={70} y={850} label="2. KYLIAN MBAPPÉ (REAL / PHÁP)" val="1.027 ĐIỂM" t={t} a={s(15) + 0.35} vc={NAVY} bar={NAVY} pct={1027 / 1055} />
							<Fig src="hkn/hkn_kane.png" sizeKey="hkn_kane" x={295} y={1845} h={840} t={t} a={s(15) + 0.15} from="left" />
							<Fig src="yml/yml_mbappe.png" sizeKey="yml_mbappe" x={785} y={1845} h={820} t={t} a={s(15) + 0.25} from="right" />
						</>
					)}

					{t >= s(16) && t < s(17) && (
						<>
							<S x={70} y={200} t={t} a={s(16)} size={42} align="center">
								Bục Quả bóng Vàng 2026: <B c={NAVY}>Mbappé từng dẫn trước</B> rất lâu!
							</S>
							<div style={{position: 'absolute', left: 70, top: 375, width: 940, display: 'flex', justifyContent: 'space-between', gap: 16, zIndex: 4}}>
								{[
									{rk: '#2 · MBAPPÉ', pts: '1.027đ', c: NAVY},
									{rk: '#1 · KANE', pts: '1.055đ', c: FCB},
									{rk: '#3 · YAMAL', pts: '881đ', c: '#A50044'},
								].map((p) => (
									<div key={p.rk} style={{flex: 1, background: p.c, color: '#fff', padding: '16px 12px', textAlign: 'center', boxShadow: '6px 8px 0 rgba(0,0,0,.22)'}}>
										<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 18}}>{p.rk}</div>
										<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 38, marginTop: 4}}>{p.pts}</div>
									</div>
								))}
							</div>
							<Fig src="yml/yml_mbappe.png" sizeKey="yml_mbappe" x={200} y={1845} h={770} t={t} a={s(16) + 0.15} from="left" dim={0.78} />
							<Fig src="hkn/hkn_kane.png" sizeKey="hkn_kane" x={540} y={1845} h={910} t={t} a={s(16) + 0.08} from="up" />
							<Fig src="yml/yml_yamal.png" sizeKey="yml_yamal" x={885} y={1845} h={740} t={t} a={s(16) + 0.22} from="right" dim={0.78} />
						</>
					)}

					{t >= s(17) && (
						<>
							<S x={70} y={220} t={t} a={s(17)} size={46} align="center">
								Vậy điều gì giúp Kane gom tới <B c={FCB}>40 phiếu hạng nhất</B>?
							</S>
							<Stat x={70} y={440} label="PHIẾU HẠNG NHẤT · HARRY KANE" val="40 / 100" t={t} a={s(17) + 0.15} vc={FCB} bar={FCB} pct={1} />
							<Stat x={70} y={585} label="PHIẾU HẠNG NHẤT · KYLIAN MBAPPÉ" val="23 / 100" t={t} a={s(17) + 0.35} vc={NAVY} bar={NAVY} pct={23 / 40} />
							<Stamp x={180} y={765} t={t} a={s(17) + 0.48} text="GẦN GẤP ĐÔI SỐ PHIẾU NHẤT" c={GOLD} rot={-3} size={26} />
							<Fig src="hkn/hkn_kane.png" sizeKey="hkn_kane" x={540} y={1845} h={840} t={t} a={s(17) + 0.1} from="up" />
						</>
					)}
					<Ground y={1845} t={t} a={s(14)} />
				</Scene>

				{/* SCENE 6 (line 18): Mặt tối của lời dè bỉu — 20 penalty, PSG 5-6, hụt CK WC */}
				<Scene t={t} start={s(18)} end={s(19)}>
					<ClubBadge x={70} y={88} t={t} a={s(18) + 0.05} name="MẶT TỐI · PHẢN BIỆN" c={FCB_DK} crest size={19} />
					<S x={70} y={205} t={t} a={s(18)} size={43}>
						Công bằng mà nói, <B c={FCB_DK}>mặt tối vẫn đó</B>:
					</S>
					<Stat x={70} y={385} label="BÓNG SỐNG (OPEN-PLAY)" val="53 BÀN" t={t} a={s(18) + 0.15} vc={GREEN} bar={GREEN} pct={53 / 73} />
					<Stat x={70} y={515} label="PHẠT ĐỀN (PENALTY · 27,4%)" val="20 BÀN" t={t} a={s(18) + 0.3} vc={FCB_DK} bar={FCB_DK} pct={20 / 73} />
					<div style={{position: 'absolute', left: 70, top: 675, width: 940, display: 'flex', gap: 24, zIndex: 4}}>
						<div style={{flex: 1, background: '#faf8f2', borderTop: `8px solid ${FCB_DK}`, padding: '18px 20px', boxShadow: '8px 10px 0 rgba(0,0,0,.2)'}}>
							<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 18, color: FCB_DK}}>✗ BÁN KẾT C1</div>
							<div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 34, color: INK, marginTop: 4}}>Thua PSG 5–6</div>
						</div>
						<div style={{flex: 1, background: '#faf8f2', borderTop: `8px solid ${FCB_DK}`, padding: '18px 20px', boxShadow: '8px 10px 0 rgba(0,0,0,.2)'}}>
							<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 18, color: FCB_DK}}>✗ BÁN KẾT WC</div>
							<div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 34, color: INK, marginTop: 4}}>Lỡ hẹn chung kết</div>
						</div>
					</div>
					<Fig src="hkn/hkn_kane_spurs.png" sizeKey="hkn_kane_spurs" x={540} y={1845} h={820} t={t} a={s(18) + 0.2} from="left" dim={0.62} />
					<Ground y={1845} t={t} a={s(18)} />
				</Scene>

				{/* SCENE 7 (lines 19–21): Lý do thật — Số 9 kiêm Số 10, 98 trận = 100 bàn BL, 10+10 */}
				<Scene t={t} start={s(19)} end={s(22)}>
					<ClubBadge x={70} y={88} t={t} a={s(19) + 0.05} name="SỐ 9 KIÊM SỐ 10 TOÀN NĂNG" c={GREEN} crest size={19} />

					{t < s(20) && (
						<>
							<S x={70} y={205} t={t} a={s(19)} size={43}>
								Thứ thuyết phục lá phiếu: <B c={GOLD}>Kane lùi sâu</B> tạo tới <B c={FCB}>26 cơ hội lớn</B>!
							</S>
							<DeepNinePitch t={t} a={s(19) + 0.15} y={405} />
							<Fig src="hkn/hkn_kane.png" sizeKey="hkn_kane" x={540} y={1845} h={800} t={t} a={s(19) + 0.2} from="up" />
						</>
					)}

					{t >= s(20) && t < s(21) && (
						<>
							<BigNum t={t} a={s(20)} txt="98" y={210} size={350} c={FCB} op={0.94} />
							<S x={70} y={565} t={t} a={s(20) + 0.1} size={41} align="center">
								Trận chạm mốc <B c={GOLD}>100 bàn Bundesliga</B> — nhanh hơn kỷ lục cũ <B c={FCB}>31 trận</B>!
							</S>
							<Stat x={70} y={735} label="HARRY KANE (09/2026)" val="98 TRẬN" t={t} a={s(20) + 0.2} vc={FCB} bar={FCB} pct={98 / 136} />
							<Stat x={70} y={850} label="DIETER MÜLLER (KỶ LỤC 49 NĂM)" val="129 TRẬN" t={t} a={s(20) + 0.35} vc={NAVY} bar={NAVY} pct={129 / 136} />
							<Stat x={70} y={965} label="GERD MÜLLER (HUYỀN THOẠI)" val="136 TRẬN" t={t} a={s(20) + 0.45} vc={GRAY} bar={GRAY} pct={1} />
							<Fig src="hkn/hkn_kane.png" sizeKey="hkn_kane" x={540} y={1845} h={720} t={t} a={s(20) + 0.15} from="left" />
						</>
					)}

					{t >= s(21) && (
						<>
							<S x={70} y={205} t={t} a={s(21)} size={46} align="center">
								Đầu mùa 2026/27 (trước chấn thương): <B c={FCB}>16 trận</B> mà đóng góp…
							</S>
							<div style={{position: 'absolute', left: 70, top: 410, width: 940, display: 'flex', gap: 28, zIndex: 4}}>
								<div style={{flex: 1, background: FCB, color: '#fff', padding: '36px 20px', textAlign: 'center', boxShadow: '10px 12px 0 rgba(0,0,0,.25)'}}>
									<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 130, lineHeight: 0.95}}>10</div>
									<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 26, marginTop: 10, letterSpacing: 2}}>BÀN THẮNG</div>
								</div>
								<div style={{flex: 1, background: GOLD, color: INK, padding: '36px 20px', textAlign: 'center', boxShadow: '10px 12px 0 rgba(0,0,0,.25)'}}>
									<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 130, lineHeight: 0.95}}>10</div>
									<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 26, marginTop: 10, letterSpacing: 2}}>KIẾN TẠO</div>
								</div>
							</div>
							<Fig src="hkn/hkn_kane.png" sizeKey="hkn_kane" x={540} y={1845} h={870} t={t} a={s(21) + 0.1} from="right" />
						</>
					)}
					<Ground y={1845} t={t} a={s(19)} />
				</Scene>

				{/* SCENE 8 (lines 22–24): CÚ LẬT NGHIỆT NGÃ — Điểm gãy duy nhất + 20/11 Köln + Kompany 130 bàn */}
				<Scene t={t} start={s(22)} end={s(25)}>
					<ClubBadge x={70} y={88} t={t} a={s(22) + 0.05} name="CÚ LẬT · ĐIỂM GÃY DUY NHẤT" c={FCB_DK} crest size={19} />

					{t < s(23) && (
						<>
							<S x={70} y={205} t={t} a={s(22)} size={48} align="center">
								Chính sự <B c={GOLD}>quá toàn diện</B> biến Kane thành <B c={FCB_DK}>điểm gãy duy nhất</B>!
							</S>
							<TwoSidedCoin t={t} a={s(22) + 0.15} y={455} highlight="dark" />
							<DashArrow d="M 745 810 Q 740 1000 580 1120" t={t} a={s(22) + 0.35} c={FCB_DK} w={10} />
							<Fig src="hkn/hkn_kane_injured.png" sizeKey="hkn_kane_injured" x={540} y={1845} h={790} t={t} a={s(22) + 0.2} from="up" />
						</>
					)}

					{t >= s(23) && t < s(24) && (
						<>
							<S x={70} y={205} t={t} a={s(23)} size={44}>
								<B c={FCB}>20/11/2026 · Bayern 1–1 Köln</B>: mất cả số 9 cắm lẫn bộ óc số 10!
							</S>
							<Stamp x={75} y={405} t={t} a={s(23) + 0.25} text="PHẪU THUẬT · CHƯA RÕ NGÀY TRỞ LẠI" c={FCB_DK} rot={-2.5} size={25} />
							<Circle x={470} y={1395} r={280} c={FCB_DK} t={t} a={s(23) + 0.08} />
							<Fig src="hkn/hkn_kane_injured.png" sizeKey="hkn_kane_injured" x={470} y={1845} h={840} t={t} a={s(23) + 0.08} from="left" />
							<AnkleXray x={720} y={840} t={t} a={s(23) + 0.35} />
						</>
					)}

					{t >= s(24) && (
						<>
							<S x={70} y={205} t={t} a={s(24)} size={42}>
								HLV <B c={INK}>Vincent Kompany</B> buộc phải thừa nhận sự thật phũ phàng:
							</S>
							<Clip x={70} y={395} t={t} a={s(24) + 0.15} src="BUNDESLIGA.COM · 19/12/2026" border={FCB}>
								<span style={{fontStyle: 'italic', fontSize: 36, fontWeight: 700, color: FCB_DK}}>
									“Chúng tôi không có sẵn 130 bàn thắng trong đội hình để bù đắp!”
								</span>
							</Clip>
							<Circle x={540} y={1420} r={240} c={INK} t={t} a={s(24) + 0.1} />
							<Fig src="hkn/hkn_kompany.png" sizeKey="hkn_kompany" x={540} y={1845} h={910} t={t} a={s(24) + 0.1} from="right" />
						</>
					)}
					<Ground y={1845} t={t} a={s(22)} />
				</Scene>

				{/* SCENE 9 (lines 25–27): Chuỗi sảy chân, BXH Top 4, đại chiến Leverkusen 13/01 */}
				<Scene t={t} start={s(25)} end={s(28)}>
					<ClubBadge x={70} y={88} t={t} a={s(25) + 0.05} name="BAYERN THỜI HẬU CHẤN THƯƠNG" c={NAVY} crest size={19} />

					{t < s(26) && (
						<>
							<S x={70} y={205} t={t} a={s(25)} size={42}>
								Xoay quanh <B c={FCB}>Michael Olise</B> (#17), Bayern liên tiếp hụt hơi:
							</S>
							<div style={{position: 'absolute', left: 70, top: 380, width: 515, display: 'flex', flexDirection: 'column', gap: 16, zIndex: 4}}>
								{[
									{m: 'VS LILLE (C1)', r: 'THUA', c: FCB_DK},
									{m: '13/12 · HOFFENHEIM', r: 'THUA 1–3', c: FCB_DK},
									{m: 'VS HAMBURG (BL)', r: 'HÒA 0–0', c: GRAY},
									{m: '18/12 · WERDER BREMEN', r: 'THẮNG 2–0', c: GREEN},
								].map((it, idx) => (
									<div key={it.m} style={{background: '#faf8f2', borderLeft: `10px solid ${it.c}`, padding: '14px 20px', boxShadow: '6px 8px 0 rgba(0,0,0,.18)', opacity: E(t, s(25) + idx * 0.14, s(25) + 0.35 + idx * 0.14)}}>
										<div style={{fontFamily: MONO, fontSize: 17, color: '#555'}}>{it.m}</div>
										<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 34, color: it.c}}>{it.r}</div>
									</div>
								))}
							</div>
							<Circle x={810} y={1420} r={220} c={FCB} t={t} a={s(25) + 0.1} />
							<Fig src="hkn/hkn_olise.png" sizeKey="hkn_olise" x={810} y={1845} h={840} t={t} a={s(25) + 0.1} from="right" />
						</>
					)}

					{t >= s(26) && t < s(27) && (
						<>
							<BigNum t={t} a={s(26)} txt="#4" y={185} size={290} c={FCB} op={0.92} />
							<BundTable t={t} a={s(26) + 0.15} y={480} />
							<Fig src="hkn/hkn_kompany.png" sizeKey="hkn_kompany" x={540} y={1845} h={790} t={t} a={s(26) + 0.15} from="left" />
						</>
					)}

					{t >= s(27) && (
						<>
							<S x={70} y={205} t={t} a={s(27)} size={43} align="center">
								Trận cầu sinh tử ngay sau kỳ nghỉ đông:
							</S>
							<div style={{position: 'absolute', left: 70, top: 385, width: 940, background: INK, color: '#fff', padding: '32px 30px', textAlign: 'center', boxShadow: '10px 14px 0 rgba(0,0,0,.25)', zIndex: 4}}>
								<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 4, color: GOLD_LT}}>13/01/2027 · ALLIANZ ARENA</div>
								<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 58, marginTop: 12}}>
									Bayern <span style={{color: FCB}}>vs</span> Leverkusen
								</div>
								<div style={{fontFamily: MONO, fontSize: 20, color: '#D1D5DB', marginTop: 12}}>NGÀY TÁI XUẤT CỦA KANE: VẪN BỎ NGỎ</div>
							</div>
							<Fig src="hkn/hkn_kompany.png" sizeKey="hkn_kompany" x={295} y={1845} h={840} t={t} a={s(27) + 0.1} from="left" />
							<Fig src="hkn/hkn_olise.png" sizeKey="hkn_olise" x={765} y={1845} h={780} t={t} a={s(27) + 0.2} from="right" />
						</>
					)}
					<Ground y={1845} t={t} a={s(25)} />
				</Scene>

				{/* SCENE 10 (lines 28–29): The Guardian #1 2026 + Khép lại & Câu hỏi bình luận */}
				<Scene t={t} start={s(28)} end={D - 3.0}>
					<ClubBadge x={70} y={88} t={t} a={s(28) + 0.05} name="THE GUARDIAN TOP 100 · 2026" c={INK} tc={GOLD_LT} crest size={19} />

					{t < s(29) && (
						<>
							<S x={70} y={200} t={t} a={s(28)} size={41} align="center">
								Cầu thủ nam <B c={GOLD}>số 1 thế giới 2026</B> (24/12/2026):
							</S>
							<div style={{position: 'absolute', left: 70, top: 345, width: 940, background: '#faf8f2', border: `5px solid ${INK}`, boxShadow: '10px 12px 0 rgba(0,0,0,.2)', zIndex: 4}}>
								{[
									['#1', 'HARRY KANE (Bayern / Anh)', true],
									['#2', 'Lamine Yamal (Barcelona)', false],
									['#3', 'Kylian Mbappé (Real Madrid)', false],
									['#4', 'Erling Haaland (Man City)', false],
									['#5', 'Michael Olise (Bayern Munich)', false],
									['#9 / #60', 'Lionel Messi / Cristiano Ronaldo', false],
								].map(([rk, nm, hi]) => (
									<div key={String(rk)} style={{display: 'flex', justifyContent: 'space-between', padding: '12px 24px', background: hi ? FCB : 'transparent', color: hi ? '#fff' : INK, borderBottom: '2px solid rgba(0,0,0,0.08)', fontFamily: MONO, fontWeight: hi ? 700 : 400, fontSize: 22}}>
										<span>{rk}</span>
										<span>{nm}</span>
									</div>
								))}
							</div>
							<Fig src="hkn/hkn_kane.png" sizeKey="hkn_kane" x={290} y={1845} h={820} t={t} a={s(28) + 0.12} from="left" />
							<Fig src="yml/yml_haaland.png" sizeKey="yml_haaland" x={785} y={1845} h={790} t={t} a={s(28) + 0.25} from="right" dim={0.82} />
						</>
					)}

					{t >= s(29) && (
						<>
							<BigNum t={t} a={s(29)} txt="#1?" y={190} size={280} c={GOLD} op={0.35} />
							<S x={70} y={255} t={t} a={s(29) + 0.08} size={46} align="center">
								Canh bạc sang Đức đã <B c={FCB}>thành công rực rỡ</B>!
							</S>
							<div style={{position: 'absolute', left: 70, top: 475, width: 940, display: 'flex', gap: 26, zIndex: 4}}>
								<div style={{flex: 1, background: FCB, color: '#fff', padding: '22px 20px', textAlign: 'center', boxShadow: '8px 10px 0 rgba(0,0,0,.25)'}}>
									<div style={{fontFamily: MONO, fontSize: 18, letterSpacing: 2, color: '#FECACA'}}>LỰA CHỌN A</div>
									<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 40, marginTop: 6}}>Số 1 tuyệt đối</div>
								</div>
								<div style={{flex: 1, background: NAVY, color: '#fff', padding: '22px 20px', textAlign: 'center', boxShadow: '8px 10px 0 rgba(0,0,0,.25)'}}>
									<div style={{fontFamily: MONO, fontSize: 18, letterSpacing: 2, color: '#BFDBFE'}}>LỰA CHỌN B</div>
									<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 40, marginTop: 6}}>Còn tranh cãi</div>
								</div>
							</div>
							<div style={{position: 'absolute', left: 70, top: 690, width: 940, textAlign: 'center', fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 42, color: INK, zIndex: 4}}>
								Kane có xứng đáng #1 năm 2026? Bình luận nhé!
							</div>
							<Circle x={410} y={1425} r={245} c={FCB} t={t} a={s(29) + 0.1} />
							<Fig src="hkn/hkn_kane.png" sizeKey="hkn_kane" x={420} y={1845} h={890} t={t} a={s(29) + 0.1} from="up" />
							<Fig src="hkn/hkn_ballon_dor.png" sizeKey="hkn_ballon_dor" x={800} y={1620} h={420} t={t} a={s(29) + 0.25} from="right" />
						</>
					)}
					<Ground y={1845} t={t} a={s(28)} />
				</Scene>
			</Paper>

			<Img src={staticFile('mu/logo.png')} style={{position: 'absolute', right: 36, top: 30, width: 92, height: 92, borderRadius: '50%', opacity: 0.92 * (1 - E(t, D - 3.1, D - 2.8)), zIndex: 10}} />

			<div style={{position: 'absolute', right: 36, bottom: 50, fontFamily: MONO, fontSize: 15, color: '#666', opacity: E(t, D - 10, D - 9.5) * (1 - E(t, D - 3.1, D - 2.8)), zIndex: 10}}>
				hình minh hoạ · nguồn: The Guardian, Ballon d'Or, Bundesliga, FC Bayern, Wikipedia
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
						Đăng ký để không bỏ lỡ <b style={{fontStyle: 'italic', color: FCB}}>bên kia bảng tỷ số</b>
					</div>
				</Paper>
			</AbsoluteFill>

			<AbsoluteFill style={{opacity: 0.06, mixBlendMode: 'multiply', pointerEvents: 'none', zIndex: 14}}>
				<Img src={staticFile(`tex/noise${Math.floor(f / 3) % 4}.png`)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
			</AbsoluteFill>

			<AbsoluteFill style={{background: '#000', opacity: E(t, D - 0.5, D - 0.05), zIndex: 15, pointerEvents: 'none'}} />

			{/* VieNeu-TTS Hai Dang Voice (Natural 1.15x, PLAYBACK = 1.0) */}
			<Audio src={staticFile('hkn/voice.wav')} playbackRate={PLAYBACK} />
		</AbsoluteFill>
	);
};
