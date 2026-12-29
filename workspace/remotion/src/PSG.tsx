import React from 'react';
import {AbsoluteFill, Audio, Img, interpolate, staticFile, useCurrentFrame, Easing} from 'remotion';
import SIZES from './psg_sizes.json';
import '@fontsource/playfair-display/vietnamese-400.css';
import '@fontsource/playfair-display/latin-400.css';
import '@fontsource/playfair-display/vietnamese-700-italic.css';
import '@fontsource/playfair-display/latin-700-italic.css';
import '@fontsource/jetbrains-mono/vietnamese-400.css';
import '@fontsource/jetbrains-mono/latin-400.css';
import '@fontsource/jetbrains-mono/vietnamese-700.css';
import '@fontsource/jetbrains-mono/latin-700.css';

// 90+ · Tập 15: Mất cả Messi, Neymar, Mbappé — PSG vẫn vô địch C1 hai năm liền & quét 5 giải Globe Soccer 2026!
// Khung #6 "Đế chế: trỗi dậy & sụp đổ" (SOFA Zone) — xoay xa nhất (10 tập chưa lặp; lần cuối ở Tập 5 MU Pochettino)
// Thumbnail: tactical (Bảng Chiến Thuật Sân Cỏ) + accent #FF5C6C (Đỏ Paris tương phản cao trên nền xanh sân)
// QUY TẮC TỐC ĐỘ: KHÓA CỨNG PLAYBACK = 1.0 (SPD = 1.15x từ tts_build.py)
const PLAYBACK = 1.0;
const SPD = 1.15 * PLAYBACK;
const T0: [number, number][] = [
	[0.0, 7.276], [7.596, 12.984], [13.304, 17.666], [17.986, 23.472], [23.792, 30.543],
	[30.863, 38.268], [38.588, 43.987], [44.307, 52.408], [52.728, 59.61], [59.93, 66.795],
	[67.115, 72.3], [72.62, 77.391], [77.711, 83.178], [83.498, 90.159], [90.479, 97.184],
	[97.504, 104.239], [104.559, 112.631], [112.951, 120.373], [120.693, 131.666], [131.986, 137.189],
	[137.509, 145.136], [145.456, 151.173], [151.493, 156.766], [157.086, 161.619], [161.939, 171.087],
	[171.407, 177.96], [178.28, 185.29], [185.61, 193.284], [193.604, 200.574],
];
const T = T0.map(([a, b]) => [a / SPD, b / SPD]);
export const PSG_DUR = Math.round((200.574 / SPD + 3.29) * 30) / 30; // ~177.70s (160-180s Shorts, PLAYBACK=1.0!)

const W = 1080, H = 1920;
const SERIF = 'Playfair Display', MONO = 'JetBrains Mono';
const INK = '#141414';
const PSG_NAVY = '#0B1F44';
const PSG_RED = '#DA291C';
const PSG_RED_DK = '#991B1B';
const PSG_BLUE = '#1E4FA8';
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

const PsgCrest: React.FC<{size?: number}> = ({size = 38}) => (
	<svg width={size} height={size} viewBox="0 0 100 100" style={{display: 'inline-block', verticalAlign: 'middle', flexShrink: 0}}>
		<circle cx="50" cy="50" r="46" fill={PSG_NAVY} stroke="#fff" strokeWidth="5" />
		<circle cx="50" cy="50" r="35" fill="none" stroke={PSG_RED} strokeWidth="4" />
		{/* Eiffel Tower silhouette */}
		<path d="M50 20 L46 44 L36 74 L43 74 L47 58 L53 58 L57 74 L64 74 L54 44 Z" fill={PSG_RED} />
		<rect x="40" y="50" width="20" height="4" fill="#fff" opacity="0.9" />
		<circle cx="50" cy="70" r="4.5" fill="#FBBF24" />
	</svg>
);

const ClubBadge: React.FC<{x: number; y: number; t: number; a: number; name: string; c: string; tc?: string; rot?: number; size?: number; crest?: boolean}> = ({x, y, t, a, name, c, tc = '#f5f1e8', rot = -2.2, size = 20, crest = false}) => {
	const u = E(Math.floor(t * 12) / 12, a, a + 0.3, Easing.out(Easing.back(2.2)));
	return (
		<div style={{position: 'absolute', left: x, top: y, transform: `rotate(${rot}deg) scale(${u})`, transformOrigin: '0 50%', opacity: Math.min(1, u), zIndex: 5, background: c, padding: `${size * 0.28}px ${size * 0.56}px`, boxShadow: '7px 9px 0 rgba(0,0,0,.26)', overflow: 'hidden', display: 'flex', alignItems: 'center', gap: 10}}>
			<div style={{position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(0,0,0,.18) 1.2px, transparent 1.5px)', backgroundSize: '6px 6px'}} />
			{crest && <span style={{position: 'relative'}}><PsgCrest size={size * 1.45} /></span>}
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

const BigNum: React.FC<{t: number; a: number; txt: string; y?: number; x?: number; w?: number; size?: number; c?: string; op?: number}> = ({t, a, txt, y = 370, x = 0, w = W, size = 310, c = PSG_RED, op = 0.94}) => {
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
	const [w0, h0] = SIZE[sizeKey] ?? [540, 960];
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
const B: React.FC<{children: React.ReactNode; c?: string}> = ({children, c = PSG_RED}) => <b style={{fontWeight: 700, fontStyle: 'italic', color: c}}>{children}</b>;

const Stat: React.FC<{x: number; y: number; label: string; val: string; t: number; a: number; w?: number; vc?: string; bar?: string; pct?: number}> = ({x, y, label, val, t, a, w = 940, vc = PSG_RED, bar = PSG_RED, pct = 1}) => {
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

const Stamp: React.FC<{x: number; y: number; t: number; a: number; text: string; c?: string; rot?: number; size?: number}> = ({x, y, t, a, text, c = PSG_RED, rot = -6, size = 24}) => {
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

const DashArrow: React.FC<{d: string; t: number; a: number; dur?: number; c?: string; w?: number}> = ({d, t, a, dur = 0.7, c = PSG_RED, w = 8}) => {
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

// Biểu tượng trung tâm Khung #6: SÓNG ĐẾ CHẾ (Sụp đổ MNM → Trỗi dậy Enrique → Vết nứt 2026)
const EmpireArc: React.FC<{t: number; a: number; y?: number; highlight?: 'all' | 'fall' | 'rise' | 'crack'}> = ({t, a, y = 415, highlight = 'all'}) => {
	const u = E(t, a, a + 0.9, Easing.out(Easing.cubic));
	return (
		<div style={{position: 'absolute', left: 70, top: y, width: 940, height: 390, background: '#faf8f2', border: `6px solid ${INK}`, boxShadow: '10px 14px 0 rgba(0,0,0,.22)', opacity: E(t, a, a + 0.3), zIndex: 4, overflow: 'hidden'}}>
			<div style={{background: PSG_NAVY, color: '#fff', padding: '10px 22px', fontFamily: MONO, fontWeight: 700, fontSize: 17, letterSpacing: 2, display: 'flex', justifyContent: 'space-between'}}>
				<span>CHU KỲ ĐẾ CHẾ PSG · 2021–2026</span>
				<span style={{color: GOLD_LT}}>KHUNG #6</span>
			</div>
			<svg viewBox="0 0 940 330" width="940" height="330">
				<line x1="60" y1="265" x2="880" y2="265" stroke={INK} strokeWidth="3" strokeDasharray="8 8" opacity="0.25" />
				<line x1="60" y1="90" x2="880" y2="90" stroke={GREEN} strokeWidth="3" strokeDasharray="8 8" opacity="0.25" />
				{/* Empire curve */}
				<path
					d="M 90 120 Q 210 120 290 250 Q 370 285 450 220 Q 540 120 650 65 Q 740 42 840 92"
					fill="none"
					stroke={PSG_RED}
					strokeWidth="12"
					strokeLinecap="round"
					pathLength={100}
					style={{strokeDashoffset: (1 - u) * 100}}
				/>
				{/* Milestone nodes */}
				<circle cx="90" cy="120" r="14" fill={GOLD} stroke={INK} strokeWidth="4" opacity={highlight === 'rise' ? 0.35 : 1} />
				<text x="90" y="160" textAnchor="middle" fontFamily={MONO} fontWeight="700" fontSize="16" fill={INK}>MNM 2021</text>

				<circle cx="290" cy="250" r="18" fill={PSG_RED_DK} stroke={INK} strokeWidth="4" opacity={highlight === 'rise' ? 0.35 : 1} />
				<text x="290" y="298" textAnchor="middle" fontFamily={MONO} fontWeight="700" fontSize="16" fill={PSG_RED_DK}>2× VÒNG 1/8</text>

				<circle cx="650" cy="65" r="20" fill={GREEN} stroke={INK} strokeWidth="4" opacity={highlight === 'fall' ? 0.35 : 1} />
				<text x="650" y="112" textAnchor="middle" fontFamily={MONO} fontWeight="700" fontSize="17" fill={GREEN}>ĂN 6 + 2× C1</text>

				<circle cx="840" cy="92" r="16" fill={highlight === 'crack' ? PSG_RED : GOLD} stroke={INK} strokeWidth="4" />
				<text x="835" y="138" textAnchor="middle" fontFamily={MONO} fontWeight="700" fontSize="16" fill={highlight === 'crack' ? PSG_RED : INK}>ACL · 2026?</text>
			</svg>
		</div>
	);
};

// Sơ đồ chiến thuật 3D 4-3-3 PSG (minh hoạ)
const PsgTacticPitch: React.FC<{t: number; a: number; y?: number; pressMode?: boolean}> = ({t, a, y = 400, pressMode = false}) => {
	const u = E(t, a, a + 0.5);
	const pulse = 0.88 + 0.12 * Math.sin(t * 3.2);
	const nodes: [number, number, string, string][] = [
		[110, 235, 'GK', PSG_BLUE],
		[255, 95, 'MEN', PSG_NAVY],
		[235, 190, 'PAC', PSG_NAVY],
		[235, 285, 'MAR', PSG_NAVY],
		[395, 375, 'HAK', PSG_RED],
		[435, 235, 'VIT', GOLD],
		[520, 145, 'NEV', PSG_NAVY],
		[520, 325, 'FAB', PSG_NAVY],
		[690, 95, 'KVA', PSG_NAVY],
		[665, 235, 'DEM', PSG_RED],
		[720, 375, 'DOU', PSG_NAVY],
	];
	return (
		<div style={{position: 'absolute', left: 70, top: y, width: 940, height: 470, opacity: u, zIndex: 3, perspective: 1800}}>
			<div style={{width: '100%', height: '100%', background: '#0B241E', border: `6px solid ${INK}`, boxShadow: '12px 16px 0 rgba(0,0,0,.24)', transform: 'rotateX(16deg)', transformOrigin: '50% 60%', position: 'relative', overflow: 'hidden'}}>
				<svg viewBox="0 0 940 470" width="940" height="470">
					<rect x="34" y="30" width="872" height="410" fill="none" stroke="rgba(255,255,255,0.42)" strokeWidth="4" />
					<line x1="470" y1="30" x2="470" y2="440" stroke="rgba(255,255,255,0.42)" strokeWidth="4" />
					<circle cx="470" cy="235" r="72" fill="none" stroke="rgba(255,255,255,0.42)" strokeWidth="4" />
					<rect x="745" y="120" width="161" height="230" fill="none" stroke="rgba(255,255,255,0.42)" strokeWidth="4" />
					{/* Pressing zone when active */}
					{pressMode && (
						<>
							<rect x="540" y="30" width="366" height="410" fill={PSG_RED} opacity={0.18 * pulse} />
							<path d="M 665 235 L 785 205" stroke="#FBBF24" strokeWidth="6" strokeDasharray="14 10" />
							<path d="M 690 95 L 800 140" stroke="#FBBF24" strokeWidth="6" strokeDasharray="14 10" />
							<path d="M 720 375 L 810 315" stroke="#FBBF24" strokeWidth="6" strokeDasharray="14 10" />
						</>
					)}
					{/* Hakimi inverted arrow & Dembele false-9 arrow */}
					<path d="M 395 375 Q 490 350 570 285" fill="none" stroke={PSG_RED} strokeWidth="6" strokeDasharray="12 10" />
					<path d="M 665 235 Q 595 235 535 235" fill="none" stroke="#fff" strokeWidth="5" strokeDasharray="10 10" />
					{/* Nodes */}
					{nodes.map(([cx, cy, lbl, col]) => (
						<g key={lbl}>
							<circle cx={cx} cy={cy} r={lbl === 'VIT' || lbl === 'HAK' || lbl === 'DEM' ? 26 : 21} fill={col} stroke="#fff" strokeWidth="3.5" />
							<text x={cx} y={cy + 6} textAnchor="middle" fontFamily={MONO} fontWeight="700" fontSize="13" fill={col === GOLD ? INK : '#fff'}>{lbl}</text>
						</g>
					))}
					<text x="470" y="454" textAnchor="middle" fontFamily={MONO} fontSize="14" fill="rgba(255,255,255,0.78)" letterSpacing="2">
						{pressMode ? 'MINH HOẠ · 11/11 PRESSING ĐỒNG BỘ TẦM CAO' : 'SƠ ĐỒ MINH HOẠ · PSG 4-3-3 LUIS ENRIQUE'}
					</text>
				</svg>
			</div>
		</div>
	);
};

// Khung X-quang minh hoạ vùng đầu gối phải Kvaratskhelia (ACL)
const KneeXray: React.FC<{x: number; y: number; t: number; a: number}> = ({x, y, t, a}) => {
	const u = E(t, a, a + 0.45, Easing.out(Easing.back(1.4)));
	const blink = 0.55 + 0.45 * Math.sin(t * 7);
	return (
		<div style={{position: 'absolute', left: x, top: y, width: 278, height: 278, borderRadius: '50%', background: '#0B0D11', border: `7px solid ${PSG_RED}`, transform: `scale(${u})`, boxShadow: '10px 14px 0 rgba(0,0,0,.32)', zIndex: 6, overflow: 'hidden'}}>
			<svg viewBox="0 0 280 280" width="280" height="280">
				<path d="M98 30 L126 122 L156 126" fill="none" stroke="#F5F5F5" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" />
				<path d="M112 152 L162 156 L176 238" fill="none" stroke="#E5E7EB" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" />
				<ellipse cx="138" cy="138" rx="44" ry="44" fill="none" stroke={PSG_RED} strokeWidth="6" strokeDasharray="10 8" opacity={blink} />
				<line x1="122" y1="118" x2="152" y2="158" stroke="#EF4444" strokeWidth="8" strokeLinecap="round" opacity={blink} />
				<text x="140" y="256" textAnchor="middle" fontFamily={MONO} fontWeight="700" fontSize="13" fill="#FECACA" letterSpacing="1.2">ACL PHẢI (MINH HOẠ)</text>
			</svg>
		</div>
	);
};

// Lưới 5 giải Globe Soccer Awards 2026
const GlobeAwardsGrid: React.FC<{t: number; a: number; y?: number}> = ({t, a, y = 580}) => {
	const items = [
		['CLB NAM', 'PSG'],
		['HLV HAY NHẤT', 'L. ENRIQUE'],
		['TIỀN VỆ ×2', 'VITINHA'],
		['HẬU VỆ', 'A. HAKIMI'],
		['CHỦ TỊCH', 'AL-KHELAIFI'],
	];
	return (
		<div style={{position: 'absolute', left: 70, top: y, width: 940, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 14, zIndex: 4}}>
			{items.map(([k, v], i) => {
				const u = E(t, a + i * 0.08, a + 0.35 + i * 0.08, Easing.out(Easing.back(1.5)));
				return (
					<div key={k} style={{width: i < 3 ? 298 : 340, background: i % 2 === 0 ? PSG_NAVY : PSG_RED, color: '#fff', padding: '14px 16px', textAlign: 'center', border: `4px solid ${INK}`, boxShadow: '6px 8px 0 rgba(0,0,0,.2)', transform: `scale(${u})`, opacity: Math.min(1, u)}}>
						<div style={{fontFamily: MONO, fontSize: 15, letterSpacing: 1.5, color: '#FDE68A'}}>{k}</div>
						<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 30, marginTop: 2}}>{v}</div>
					</div>
				);
			})}
		</div>
	);
};

export const PSGVideo: React.FC = () => {
	const f = useCurrentFrame();
	const t = f / 30;
	const D = PSG_DUR;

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
				{/* SCENE 0 (lines 0–2): HOOK — 5 giải Globe Soccer, Mbappé/Ronaldo, 2 C1 liền */}
				<Scene t={t} start={0} end={s(3)}>
					<ClubBadge x={70} y={88} t={t} a={0.05} name="90+ · GLOBE SOCCER 2026" c={PSG_NAVY} crest size={20} />

					{t < s(1) && (
						<>
							<BigNum t={t} a={0.08} txt="5" y={185} size={340} c={PSG_RED} op={0.94} />
							<S x={70} y={505} t={t} a={0.16} size={41} align="center">
								Đêm 28/12 ở Dubai: <B c={PSG_NAVY}>PSG</B> quét sạch 5 giải lớn!
							</S>
							<GlobeAwardsGrid t={t} a={0.22} y={585} />
							<Circle x={315} y={1425} r={240} c={PSG_RED} t={t} a={0.12} />
							<Fig src="psg/psg_enrique.png" sizeKey="psg_enrique" x={315} y={1845} h={910} t={t} a={0.1} from="left" />
							<Fig src="psg/psg_trophy_ucl.png" sizeKey="psg_trophy_ucl" x={765} y={1810} h={520} t={t} a={0.3} from="right" />
						</>
					)}

					{t >= s(1) && t < s(2) && (
						<>
							<S x={70} y={205} t={t} a={s(1)} size={45} align="center">
								Cùng đêm đó, <B c={PSG_NAVY}>Mbappé</B> nhận giải Cầu thủ hay nhất năm từ tay <B c={GOLD}>Ronaldo</B>!
							</S>
							<Clip x={140} y={405} w={800} t={t} a={s(1) + 0.18} src="DUBAI · ATLANTIS THE PALM · 28/12/2026" border={GOLD}>
								<b>Kylian Mbappé</b>: Cầu thủ & Tiền đạo hay nhất năm · <b>CR7</b>: Giải The Greatest (cúp 992 pha lê).
							</Clip>
							<Circle x={285} y={1420} r={220} c={PSG_NAVY} t={t} a={s(1) + 0.1} />
							<Fig src="yml/yml_mbappe.png" sizeKey="yml_mbappe" x={285} y={1845} h={920} t={t} a={s(1) + 0.1} from="left" />
							<Circle x={790} y={1420} r={220} c={GOLD} t={t} a={s(1) + 0.22} />
							<Fig src="cr9/cr9_ronaldo_alnassr.png" sizeKey="cr9_ronaldo_alnassr" x={790} y={1845} h={910} t={t} a={s(1) + 0.22} from="right" />
							<DashArrow d="M 650 1180 Q 540 1070 420 1180" t={t} a={s(1) + 0.4} c={GOLD} w={9} />
						</>
					)}

					{t >= s(2) && (
						<>
							<BigNum t={t} a={s(2)} txt="2" y={215} size={380} c={PSG_NAVY} op={0.94} />
							<S x={70} y={605} t={t} a={s(2) + 0.12} size={46} align="center">
								Trớ trêu: đội bóng anh rời bỏ lại vừa vô địch <B c={PSG_RED}>Champions League 2 mùa liên tiếp</B>!
							</S>
							<Stamp x={210} y={845} t={t} a={s(2) + 0.32} text="2025 & 2026 · BACK-TO-BACK" c={PSG_RED} rot={-3} size={29} />
							<Circle x={540} y={1435} r={275} c={PSG_RED} t={t} a={s(2) + 0.12} />
							<Fig src="psg/psg_trophy_ucl.png" sizeKey="psg_trophy_ucl" x={540} y={1830} h={720} t={t} a={s(2) + 0.12} from="up" />
						</>
					)}
					<Ground y={1845} t={t} a={0.05} />
				</Scene>

				{/* SCENE 1 (line 3): HUB — Khung #6 Đế chế trỗi dậy & sụp đổ */}
				<Scene t={t} start={s(3)} end={s(4)}>
					<ClubBadge x={70} y={88} t={t} a={s(3) + 0.05} name="KHUNG #6 · ĐẾ CHẾ SỤP ĐỔ & TRỖI DẬY" c={INK} tc={GOLD_LT} crest size={18} />
					<S x={70} y={205} t={t} a={s(3)} size={47} align="center">
						Đế chế tỷ euro <B c={PSG_RED_DK}>sụp đổ</B> ra sao, để cỗ máy không cần số 10 <B c={GREEN}>thống trị châu Âu</B>?
					</S>
					<EmpireArc t={t} a={s(3) + 0.18} y={405} highlight="all" />
					<Fig src="yml/yml_mbappe.png" sizeKey="yml_mbappe" x={280} y={1845} h={840} t={t} a={s(3) + 0.2} from="left" dim={0.72} />
					<Fig src="psg/psg_enrique.png" sizeKey="psg_enrique" x={765} y={1845} h={920} t={t} a={s(3) + 0.25} from="right" />
					<Ground y={1845} t={t} a={s(3)} />
				</Scene>

				{/* SCENE 2 (lines 4–6): Kỷ nguyên MNM 2021–2023 (€222M + €180M + Messi, >€1,3B) */}
				<Scene t={t} start={s(4)} end={s(7)}>
					<ClubBadge x={70} y={88} t={t} a={s(4) + 0.05} name="GALÁCTICOS MNM · 2021–2023" c={GOLD} tc={INK} crest size={19} />

					{t < s(5) && (
						<>
							<S x={70} y={215} t={t} a={s(4)} size={48} align="center">
								Năm 2021: PSG gom đủ <B c={PSG_RED}>3 siêu sao</B> mạnh nhất hành tinh trên mặt giấy!
							</S>
							<Stamp x={285} y={430} t={t} a={s(4) + 0.3} text="BỘ BA M · N · M" c={PSG_NAVY} rot={-3} size={34} />
							<Circle x={540} y={1360} r={300} c={GOLD} t={t} a={s(4) + 0.1} />
							<Fig src="rph/rph_messi.png" sizeKey="rph_messi" x={210} y={1845} h={760} t={t} a={s(4) + 0.12} from="left" />
							<Fig src="rph/rph_neymar.png" sizeKey="rph_neymar" x={540} y={1845} h={840} t={t} a={s(4) + 0.2} from="up" />
							<Fig src="yml/yml_mbappe.png" sizeKey="yml_mbappe" x={870} y={1845} h={820} t={t} a={s(4) + 0.28} from="right" />
						</>
					)}

					{t >= s(5) && t < s(6) && (
						<>
							<BigNum t={t} a={s(5)} txt="402M" y={205} size={295} c={GOLD} op={0.94} />
							<S x={70} y={500} t={t} a={s(5) + 0.1} size={40} align="center">
								Triệu euro chỉ riêng phí mua <B c={PSG_RED}>Neymar + Mbappé</B>:
							</S>
							<Stat x={70} y={625} label="NEYMAR (KỶ LỤC THẾ GIỚI 2017)" val="€222M" t={t} a={s(5) + 0.15} vc={PSG_RED} bar={PSG_RED} pct={1} />
							<Stat x={70} y={745} label="KYLIAN MBAPPÉ (MONACO 2018)" val="€180M" t={t} a={s(5) + 0.3} vc={PSG_NAVY} bar={PSG_NAVY} pct={180 / 222} />
							<Stat x={70} y={865} label="LIONEL MESSI (TỰ DO 2021)" val="€0 PHÍ" t={t} a={s(5) + 0.45} vc={GREEN} bar={GREEN} pct={0.12} />
							<Fig src="rph/rph_neymar.png" sizeKey="rph_neymar" x={300} y={1845} h={790} t={t} a={s(5) + 0.15} from="left" />
							<Fig src="yml/yml_mbappe.png" sizeKey="yml_mbappe" x={780} y={1845} h={790} t={t} a={s(5) + 0.22} from="right" />
						</>
					)}

					{t >= s(6) && (
						<>
							<BigNum t={t} a={s(6)} txt="€1,3B" y={220} size={310} c={PSG_RED_DK} op={0.92} />
							<S x={70} y={540} t={t} a={s(6) + 0.12} size={45} align="center">
								Hơn một thập kỷ, giới chủ <B c={PSG_NAVY}>Qatar</B> bơm hơn 1,3 tỷ euro chỉ để săn 1 chiếc cúp tai voi!
							</S>
							<Clip x={70} y={760} t={t} a={s(6) + 0.3} src="OLÉ · GOAL.COM · THỐNG KÊ TỪ 2011" border={PSG_RED_DK}>
								Chi kỷ lục thế giới (<b>€1,3–1,8 tỷ euro</b>) nhưng vẫn mòn mỏi chờ chiếc cúp Champions League đầu tiên!
							</Clip>
							<Circle x={540} y={1440} r={240} c={PSG_NAVY} t={t} a={s(6) + 0.12} />
							<Fig src="psg/psg_trophy_ucl.png" sizeKey="psg_trophy_ucl" x={540} y={1820} h={640} t={t} a={s(6) + 0.12} from="up" dim={0.62} />
						</>
					)}
					<Ground y={1845} t={t} a={s(4)} />
				</Scene>

				{/* SCENE 3 (lines 7–10): Sụp đổ vòng 1/8 & cả 3 rời Paris */}
				<Scene t={t} start={s(7)} end={s(11)}>
					<ClubBadge x={70} y={88} t={t} a={s(7) + 0.05} name="THẢM HỌA CHAMPIONS LEAGUE" c={PSG_RED_DK} crest size={19} />

					{t < s(8) && (
						<>
							<S x={70} y={205} t={t} a={s(7)} size={46} align="center">
								Cả 2 mùa giải chung đội hình, bộ ba MNM đều dừng bước ngay <B c={PSG_RED_DK}>vòng 1/8</B>!
							</S>
							<div style={{position: 'absolute', left: 70, top: 410, width: 940, display: 'flex', gap: 26, zIndex: 4}}>
								<div style={{flex: 1, background: '#faf8f2', borderTop: `10px solid ${PSG_RED_DK}`, padding: '26px 22px', boxShadow: '9px 12px 0 rgba(0,0,0,.2)'}}>
									<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 20, color: PSG_RED_DK}}>MÙA 2021/22</div>
									<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 52, color: INK, marginTop: 8}}>Vòng 1/8</div>
									<div style={{fontFamily: MONO, fontSize: 20, color: '#555', marginTop: 8}}>Thua Real Madrid 2–3</div>
								</div>
								<div style={{flex: 1, background: '#faf8f2', borderTop: `10px solid ${PSG_RED_DK}`, padding: '26px 22px', boxShadow: '9px 12px 0 rgba(0,0,0,.2)'}}>
									<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 20, color: PSG_RED_DK}}>MÙA 2022/23</div>
									<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 52, color: INK, marginTop: 8}}>Vòng 1/8</div>
									<div style={{fontFamily: MONO, fontSize: 20, color: '#555', marginTop: 8}}>Thua Bayern Munich 0–3</div>
								</div>
							</div>
							<Stamp x={255} y={775} t={t} a={s(7) + 0.35} text="0 CÚP C1 · ĐẾ CHẾ RẠN NỨT" c={PSG_RED_DK} rot={-4} size={28} />
							<Fig src="rph/rph_messi.png" sizeKey="rph_messi" x={275} y={1845} h={800} t={t} a={s(7) + 0.15} from="left" dim={0.65} />
							<Fig src="rph/rph_neymar.png" sizeKey="rph_neymar" x={765} y={1845} h={830} t={t} a={s(7) + 0.25} from="right" dim={0.65} />
						</>
					)}

					{t >= s(8) && t < s(9) && (
						<>
							<BigNum t={t} a={s(8)} txt="17'" y={215} size={330} c={PSG_NAVY} op={0.92} />
							<S x={70} y={560} t={t} a={s(8) + 0.12} size={44} align="center">
								<B c={PSG_NAVY}>Real Madrid</B> ngược dòng nhờ hat-trick 17 phút của Benzema — năm sau đến lượt <B c={PSG_RED}>Bayern</B> tiễn PSG!
							</S>
							<Clip x={70} y={785} t={t} a={s(8) + 0.32} src="MAXI KITS · LỊCH SỬ C1 PSG" border={PSG_NAVY}>
								<b>2022:</b> Benzema 61', 76', 78' (thua 2–3 tại Bernabéu) · <b>2023:</b> Thua Bayern cả 2 lượt (0–1, 0–2).
							</Clip>
							<Fig src="hkn/hkn_kane.png" sizeKey="hkn_kane" x={540} y={1845} h={790} t={t} a={s(8) + 0.2} from="right" dim={0.55} />
						</>
					)}

					{t >= s(9) && t < s(10) && (
						<>
							<S x={70} y={210} t={t} a={s(9)} size={45} align="center">
								Hè 2023–2024: <B c={PSG_RED_DK}>ba cuộc chia tay liên tiếp</B> khép lại dự án siêu sao!
							</S>
							<div style={{position: 'absolute', left: 70, top: 410, width: 940, display: 'flex', flexDirection: 'column', gap: 18, zIndex: 4}}>
								{[
									['06/2023', 'LIONEL MESSI', '→ Inter Miami (MLS)', PSG_NAVY],
									['08/2023', 'NEYMAR JR', '→ Al-Hilal (~€90M)', GOLD],
									['06/2024', 'KYLIAN MBAPPÉ', '→ Real Madrid (tự do)', PSG_RED_DK],
								].map(([dt, nm, dst, col], idx) => (
									<div key={nm} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#faf8f2', borderLeft: `10px solid ${col}`, padding: '18px 24px', boxShadow: '7px 9px 0 rgba(0,0,0,.18)', opacity: E(t, s(9) + idx * 0.14, s(9) + 0.4 + idx * 0.14)}}>
										<div>
											<div style={{fontFamily: MONO, fontSize: 16, color: '#666'}}>{dt}</div>
											<div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 32, color: INK}}>{nm}</div>
										</div>
										<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, color: col}}>{dst}</div>
									</div>
								))}
							</div>
							<Fig src="yml/yml_mbappe.png" sizeKey="yml_mbappe" x={540} y={1845} h={820} t={t} a={s(9) + 0.2} from="right" />
						</>
					)}

					{t >= s(10) && (
						<>
							<S x={70} y={240} t={t} a={s(10)} size={50} align="center">
								Cả châu Âu cười nhạo:
							</S>
							<Clip x={90} y={445} w={900} t={t} a={s(10) + 0.16} src="ĐỊNH KIẾN DƯ LUẬN · HÈ 2024" border={PSG_RED_DK}>
								<i style={{fontSize: 38}}>“Mất sạch cả Messi, Neymar lẫn Mbappé — PSG chắc chắn chỉ còn là ông vua của riêng giải Pháp!”</i>
							</Clip>
							<Stamp x={240} y={760} t={t} a={s(10) + 0.42} text="NHẦM TO RỒI!" c={GREEN} rot={-5} size={42} />
							<Circle x={540} y={1425} r={250} c={PSG_NAVY} t={t} a={s(10) + 0.15} />
							<Fig src="psg/psg_enrique.png" sizeKey="psg_enrique" x={540} y={1845} h={920} t={t} a={s(10) + 0.15} from="up" />
						</>
					)}
					<Ground y={1845} t={t} a={s(7)} />
				</Scene>

				{/* SCENE 4 (lines 11–15): Trỗi dậy cỗ máy 4-3-3 Luis Enrique */}
				<Scene t={t} start={s(11)} end={s(16)}>
					<ClubBadge x={70} y={88} t={t} a={s(11) + 0.05} name="CỖ MÁY 4-3-3 · LUIS ENRIQUE" c={PSG_NAVY} crest size={19} />

					{t < s(12) && (
						<>
							<S x={70} y={200} t={t} a={s(11)} size={45} align="center">
								<B c={PSG_NAVY}>Luis Enrique</B> dựng lại triều đại hoàn toàn mới bằng sơ đồ <B c={PSG_RED}>4–3–3</B>!
							</S>
							<PsgTacticPitch t={t} a={s(11) + 0.15} y={385} pressMode={false} />
							<Circle x={540} y={1420} r={230} c={PSG_NAVY} t={t} a={s(11) + 0.18} />
							<Fig src="psg/psg_enrique.png" sizeKey="psg_enrique" x={540} y={1845} h={880} t={t} a={s(11) + 0.18} from="left" />
						</>
					)}

					{t >= s(12) && t < s(13) && (
						<>
							<S x={70} y={200} t={t} a={s(12)} size={43} align="center">
								Luật thép: <B c={PSG_RED}>11 người cùng pressing</B>, không ai được phép đứng ngoài hệ thống!
							</S>
							<PsgTacticPitch t={t} a={s(12) + 0.08} y={385} pressMode />
							<Stamp x={180} y={910} t={t} a={s(12) + 0.35} text="KHÔNG AI ĐỨNG ĐI BỘ!" c={PSG_RED} rot={-3} size={30} />
							<Fig src="psg/psg_enrique.png" sizeKey="psg_enrique" x={540} y={1845} h={820} t={t} a={s(12) + 0.15} from="up" />
						</>
					)}

					{t >= s(13) && t < s(14) && (
						<>
							<S x={70} y={200} t={t} a={s(13)} size={43} align="center">
								Trái tim tuyến giữa: <B c={GOLD}>Vitinha</B> – João Neves – Fabián Ruiz!
							</S>
							<Stat x={70} y={385} label="CHÍNH XÁC CHUYỀN BÓNG · VITINHA (2026/27)" val="92,99%" t={t} a={s(13) + 0.15} vc={GOLD} bar={GOLD} pct={0.93} />
							<div style={{position: 'absolute', left: 70, top: 530, width: 940, display: 'flex', justifyContent: 'space-between', gap: 14, zIndex: 4}}>
								{[
									['VITINHA', 'NHẠC TRƯỞNG', PSG_RED],
									['JOÃO NEVES', 'MÁY QUÉT', PSG_NAVY],
									['FABIÁN RUIZ', 'CÂN BẰNG', PSG_BLUE],
								].map(([nm, rl, col]) => (
									<div key={nm} style={{flex: 1, background: col, color: '#fff', padding: '16px 12px', textAlign: 'center', boxShadow: '6px 8px 0 rgba(0,0,0,.2)'}}>
										<div style={{fontFamily: MONO, fontSize: 15, color: '#FDE68A'}}>{rl}</div>
										<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 28, marginTop: 4}}>{nm}</div>
									</div>
								))}
							</div>
							<Circle x={540} y={1405} r={260} c={GOLD} t={t} a={s(13) + 0.1} />
							<Fig src="psg/psg_vitinha.png" sizeKey="psg_vitinha" x={540} y={1845} h={940} t={t} a={s(13) + 0.1} from="left" />
						</>
					)}

					{t >= s(14) && t < s(15) && (
						<>
							<S x={70} y={205} t={t} a={s(14)} size={43} align="center">
								<B c={PSG_RED}>Achraf Hakimi</B> bó vào trung lộ như tiền đạo cánh phụ!
							</S>
							<Stat x={70} y={395} label="ĐÓNG GÓP MÙA GIẢI 2025/26 (GOAL)" val="4G · 18A" t={t} a={s(14) + 0.15} vc={PSG_RED} bar={PSG_RED} pct={0.86} />
							<Stat x={70} y={530} label="CHÍNH XÁC CHUYỀN BÓNG LIGUE 1" val="92%" t={t} a={s(14) + 0.3} vc={PSG_NAVY} bar={PSG_NAVY} pct={0.92} />
							<Clip x={70} y={675} t={t} a={s(14) + 0.42} src="TOTAL FOOTBALL ANALYSIS · 2026" border={PSG_RED}>
								Từ hậu vệ biên đơn thuần, Hakimi trở thành vũ khí xâm nhập vòng cấm chết chóc nhất châu Âu!
							</Clip>
							<Circle x={540} y={1415} r={260} c={PSG_RED} t={t} a={s(14) + 0.1} />
							<Fig src="psg/psg_hakimi.png" sizeKey="psg_hakimi" x={540} y={1845} h={920} t={t} a={s(14) + 0.1} from="right" />
						</>
					)}

					{t >= s(15) && (
						<>
							<S x={70} y={205} t={t} a={s(15)} size={44} align="center">
								<B c={PSG_NAVY}>Ousmane Dembélé</B>: từ cầu thủ chạy cánh thành <B c={GOLD}>số 9 ảo & Quả bóng Vàng 2025</B>!
							</S>
							<Stamp x={180} y={445} t={t} a={s(15) + 0.3} text="QUẢ BÓNG VÀNG 2025" c={GOLD} rot={-4} size={31} />
							<Clip x={70} y={610} t={t} a={s(15) + 0.38} src="GAFFER FC · PHÂN TÍCH ENRIQUE" border={GOLD}>
								Lùi sâu nhận bóng, kéo giãn trung vệ và dẫn đầu đợt pressing tầm cao — ghi <b>25 bàn + 14 kiến tạo</b> mùa 2025/26!
							</Clip>
							<Circle x={540} y={1415} r={275} c={PSG_NAVY} t={t} a={s(15) + 0.12} />
							<Fig src="psg/psg_dembele.png" sizeKey="psg_dembele" x={540} y={1845} h={880} t={t} a={s(15) + 0.12} from="up" />
						</>
					)}
					<Ground y={1845} t={t} a={s(11)} />
				</Scene>

				{/* SCENE 5 (lines 16–17): Đỉnh cao 1 — Inter 5–0 & Cú ăn sáu lịch sử */}
				<Scene t={t} start={s(16)} end={s(18)}>
					<ClubBadge x={70} y={88} t={t} a={s(16) + 0.05} name="ĐỈNH CAO · MÙA GIẢI 2024/25" c={PSG_RED} crest size={19} />

					{t < s(17) && (
						<>
							<BigNum t={t} a={s(16)} txt="5–0" y={210} size={315} c={PSG_RED} op={0.95} />
							<S x={70} y={540} t={t} a={s(16) + 0.12} size={46} align="center">
								Hủy diệt <B c={PSG_NAVY}>Inter Milan</B> ở CK Champions League 2025 — cách biệt lớn nhất lịch sử!
							</S>
							<Stamp x={190} y={785} t={t} a={s(16) + 0.35} text="KỶ LỤC LỊCH SỬ CK C1" c={GOLD} rot={-3} size={29} />
							<Circle x={540} y={1435} r={265} c={PSG_NAVY} t={t} a={s(16) + 0.1} />
							<Fig src="psg/psg_trophy_ucl.png" sizeKey="psg_trophy_ucl" x={540} y={1830} h={690} t={t} a={s(16) + 0.1} from="up" />
						</>
					)}

					{t >= s(17) && (
						<>
							<S x={70} y={200} t={t} a={s(17)} size={45} align="center">
								<B c={GOLD}>Cú ăn sáu lịch sử</B> trong cùng một năm dương lịch!
							</S>
							<div style={{position: 'absolute', left: 70, top: 380, width: 940, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18, zIndex: 4}}>
								{['LIGUE 1 24/25', 'CÚP QG PHÁP', 'CHAMPIONS LEAGUE', 'SIÊU CÚP CHÂU ÂU', 'LIÊN LỤC ĐỊA FIFA', 'SIÊU CÚP PHÁP'].map((tr, i) => (
									<div key={tr} style={{background: i === 2 ? PSG_RED : PSG_NAVY, color: '#fff', padding: '16px 18px', fontFamily: MONO, fontWeight: 700, fontSize: 21, textAlign: 'center', border: `4px solid ${INK}`, boxShadow: '6px 8px 0 rgba(0,0,0,.2)', opacity: E(t, s(17) + i * 0.08, s(17) + 0.3 + i * 0.08)}}>
										✓ {tr}
									</div>
								))}
							</div>
							<Clip x={70} y={760} t={t} a={s(17) + 0.38} src="CLB THỨ 3 LỊCH SỬ BÓNG ĐÁ" border={GOLD}>
								<b>Barcelona (2009)</b> · <b>Bayern Munich (2020)</b> · <b>Paris Saint-Germain (2025)</b>!
							</Clip>
							<Fig src="psg/psg_dembele.png" sizeKey="psg_dembele" x={540} y={1845} h={790} t={t} a={s(17) + 0.2} from="up" />
						</>
					)}
					<Ground y={1845} t={t} a={s(16)} />
				</Scene>

				{/* SCENE 6 (lines 18–22): 2025/26 back-to-back, Enrique 77 trận, Budapest, Vitinha, Hakimi */}
				<Scene t={t} start={s(18)} end={s(23)}>
					<ClubBadge x={70} y={88} t={t} a={s(18) + 0.05} name="BẢO VỆ NGÔI VƯƠNG · 2025/26" c={PSG_NAVY} crest size={19} />

					{t < s(19) && (
						<>
							<S x={70} y={205} t={t} a={s(18)} size={43} align="center">
								Hành trình <B c={PSG_RED}>hạ cả Liverpool lẫn Bayern</B> để vào lại chung kết C1!
							</S>
							<div style={{position: 'absolute', left: 70, top: 410, width: 940, display: 'flex', gap: 24, zIndex: 4}}>
								<div style={{flex: 1, background: '#faf8f2', borderTop: `9px solid ${PSG_RED}`, padding: '22px 20px', boxShadow: '8px 10px 0 rgba(0,0,0,.2)'}}>
									<div style={{fontFamily: MONO, fontSize: 18, color: PSG_RED, fontWeight: 700}}>TỨ KẾT C1</div>
									<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 44, marginTop: 6}}>Liverpool 0–4</div>
								</div>
								<div style={{flex: 1, background: '#faf8f2', borderTop: `9px solid ${PSG_NAVY}`, padding: '22px 20px', boxShadow: '8px 10px 0 rgba(0,0,0,.2)'}}>
									<div style={{fontFamily: MONO, fontSize: 18, color: PSG_NAVY, fontWeight: 700}}>BÁN KẾT C1</div>
									<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 44, marginTop: 6}}>Bayern 5–6</div>
								</div>
							</div>
							<Fig src="psg/psg_enrique.png" sizeKey="psg_enrique" x={295} y={1845} h={910} t={t} a={s(18) + 0.12} from="left" />
							<Fig src="hkn/hkn_kane.png" sizeKey="hkn_kane" x={785} y={1845} h={840} t={t} a={s(18) + 0.22} from="right" dim={0.68} />
						</>
					)}

					{t >= s(19) && t < s(20) && (
						<>
							<BigNum t={t} a={s(19)} txt="77" y={210} size={350} c={PSG_NAVY} op={0.94} />
							<S x={70} y={565} t={t} a={s(19) + 0.1} size={44} align="center">
								Trận để <B c={PSG_RED}>Luis Enrique</B> chạm 50 chiến thắng C1 — phá kỷ lục của <B c={PSG_BLUE}>Pep Guardiola</B>!
							</S>
							<Stat x={70} y={765} label="LUIS ENRIQUE · NHANH NHẤT LỊCH SỬ (28/4/2026)" val="77 TRẬN" t={t} a={s(19) + 0.2} vc={PSG_RED} bar={PSG_RED} pct={77 / 80} />
							<Stat x={70} y={895} label="PEP GUARDIOLA (KỶ LỤC CŨ)" val="80 TRẬN" t={t} a={s(19) + 0.35} vc={GRAY} bar={GRAY} pct={1} />
							<Fig src="psg/psg_enrique.png" sizeKey="psg_enrique" x={540} y={1845} h={830} t={t} a={s(19) + 0.12} from="up" />
						</>
					)}

					{t >= s(20) && t < s(21) && (
						<>
							<S x={70} y={205} t={t} a={s(20)} size={43} align="center">
								30/5 tại <B c={PSG_NAVY}>Budapest</B>: PSG hạ <B c={PSG_RED}>Arsenal</B> trên loạt luân lưu định mệnh!
							</S>
							<div style={{position: 'absolute', left: 70, top: 410, width: 940, background: PSG_NAVY, color: '#fff', border: `6px solid ${INK}`, padding: '24px 28px', boxShadow: '10px 12px 0 rgba(0,0,0,.22)', textAlign: 'center', zIndex: 4}}>
								<div style={{fontFamily: MONO, fontSize: 18, color: GOLD_LT, letterSpacing: 2}}>CK CHAMPIONS LEAGUE · PUSKÁS ARÉNA</div>
								<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 58, marginTop: 10}}>PSG 1–1 Arsenal</div>
								<div style={{fontFamily: MONO, fontSize: 22, marginTop: 8, color: '#FECACA'}}>Havertz 6' · Dembélé 65' (pen) · PEN: 4–3 PSG</div>
							</div>
							<Stamp x={205} y={720} t={t} a={s(20) + 0.35} text="CLB THỨ 2 BẢO VỆ NGÔI VƯƠNG" c={GOLD} rot={-3} size={26} />
							<Fig src="ars/ars_gabriel.png" sizeKey="ars_gabriel" x={290} y={1845} h={760} t={t} a={s(20) + 0.15} from="left" dim={0.62} />
							<Fig src="psg/psg_trophy_ucl.png" sizeKey="psg_trophy_ucl" x={765} y={1820} h={640} t={t} a={s(20) + 0.25} from="right" />
						</>
					)}

					{t >= s(21) && t < s(22) && (
						<>
							<S x={70} y={205} t={t} a={s(21)} size={43} align="center">
								<B c={GOLD}>Vitinha</B> — bộ não không thể thay thế của đêm Budapest & Dubai!
							</S>
							<div style={{position: 'absolute', left: 70, top: 410, width: 940, display: 'flex', gap: 22, zIndex: 4}}>
								<div style={{flex: 1, background: GOLD, color: INK, padding: '20px', border: `5px solid ${INK}`, textAlign: 'center', boxShadow: '7px 9px 0 rgba(0,0,0,.2)'}}>
									<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 17}}>CK C1 2026</div>
									<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 34, marginTop: 4}}>MOTM Chung kết</div>
								</div>
								<div style={{flex: 1, background: PSG_NAVY, color: '#fff', padding: '20px', border: `5px solid ${INK}`, textAlign: 'center', boxShadow: '7px 9px 0 rgba(0,0,0,.2)'}}>
									<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 17, color: GOLD_LT}}>GLOBE SOCCER</div>
									<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 34, marginTop: 4}}>Tiền vệ #1 (×2)</div>
								</div>
							</div>
							<Circle x={540} y={1415} r={260} c={GOLD} t={t} a={s(21) + 0.1} />
							<Fig src="psg/psg_vitinha.png" sizeKey="psg_vitinha" x={540} y={1845} h={940} t={t} a={s(21) + 0.1} from="left" />
						</>
					)}

					{t >= s(22) && (
						<>
							<BigNum t={t} a={s(22)} txt="19" y={215} size={360} c={GOLD} op={0.94} />
							<S x={70} y={580} t={t} a={s(22) + 0.12} size={44} align="center">
								Danh hiệu lớn — <B c={PSG_RED}>Achraf Hakimi</B> là cầu thủ châu Phi giàu thành tích nhất lịch sử!
							</S>
							<Stamp x={200} y={825} t={t} a={s(22) + 0.35} text="KỶ LỤC BÓNG ĐÁ CHÂU PHI" c={PSG_NAVY} rot={-3} size={27} />
							<Circle x={540} y={1425} r={250} c={PSG_RED} t={t} a={s(22) + 0.12} />
							<Fig src="psg/psg_hakimi.png" sizeKey="psg_hakimi" x={540} y={1845} h={910} t={t} a={s(22) + 0.12} from="right" />
						</>
					)}
					<Ground y={1845} t={t} a={s(18)} />
				</Scene>

				{/* SCENE 7 (lines 23–26): CÚ LẬT — Vết nứt đế chế (ACL, Lens/Monaco, Vitinha ĐT BĐN) */}
				<Scene t={t} start={s(23)} end={s(27)}>
					<ClubBadge x={70} y={88} t={t} a={s(23) + 0.05} name="CÚ LẬT · VẾT NỨT CỦA ĐẾ CHẾ" c={PSG_RED_DK} crest size={19} />

					{t < s(24) && (
						<>
							<S x={70} y={205} t={t} a={s(23)} size={46} align="center">
								Đừng tưởng đế chế Paris hoàn hảo: <B c={PSG_RED_DK}>chính cường độ cao</B> đang bào mòn họ!
							</S>
							<EmpireArc t={t} a={s(23) + 0.12} y={405} highlight="crack" />
							<Fig src="psg/psg_kvaratskhelia.png" sizeKey="psg_kvaratskhelia" x={540} y={1845} h={760} t={t} a={s(23) + 0.18} from="up" dim={0.82} />
						</>
					)}

					{t >= s(24) && t < s(25) && (
						<>
							<S x={70} y={200} t={t} a={s(24)} size={41} align="center">
								Đêm thắng Barca 4–2 (20/10): <B c={PSG_RED_DK}>Kvaratskhelia đứt ACL</B>, Doué cũng chấn thương!
							</S>
							<Stamp x={95} y={405} t={t} a={s(24) + 0.25} text="ĐỨT DÂY CHẰNG CHÉO TRƯỚC" c={PSG_RED_DK} rot={-3} size={27} />
							<Circle x={470} y={1380} r={285} c={PSG_RED_DK} t={t} a={s(24) + 0.1} />
							<Fig src="psg/psg_kvaratskhelia.png" sizeKey="psg_kvaratskhelia" x={470} y={1845} h={840} t={t} a={s(24) + 0.1} from="left" />
							<KneeXray x={720} y={840} t={t} a={s(24) + 0.35} />
							<DashArrow d="M 735 1085 Q 570 1245 345 1410" t={t} a={s(24) + 0.45} c={PSG_RED} w={9} />
						</>
					)}

					{t >= s(25) && t < s(26) && (
						<>
							<S x={70} y={205} t={t} a={s(25)} size={42} align="center">
								Đầu mùa 2026/27: vẫn <B c={GREEN}>#1 Ligue 1</B>, nhưng đã lộ hai cú sẩy chân đau điếng!
							</S>
							<div style={{position: 'absolute', left: 70, top: 405, width: 940, background: PSG_NAVY, color: '#fff', padding: '20px 26px', border: `5px solid ${INK}`, boxShadow: '9px 11px 0 rgba(0,0,0,.2)', zIndex: 4}}>
								<div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontSize: 19, color: GOLD_LT}}>
									<span>LIGUE 1 · 14 VÒNG</span><span>28/12/2026</span>
								</div>
								<div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontWeight: 700, fontSize: 32, marginTop: 8}}>
									<span>#1 · PSG (11T-2H-1B)</span><span style={{color: GOLD_LT}}>35 ĐIỂM</span>
								</div>
								<div style={{fontFamily: MONO, fontSize: 19, color: '#D1D5DB', marginTop: 6}}>Hơn #2 Marseille tới 9 điểm (26đ)</div>
							</div>
							<div style={{position: 'absolute', left: 70, top: 625, width: 940, display: 'flex', gap: 22, zIndex: 4}}>
								<div style={{flex: 1, background: '#faf8f2', borderTop: `8px solid ${PSG_RED_DK}`, padding: '18px 20px', boxShadow: '8px 10px 0 rgba(0,0,0,.18)'}}>
									<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 17, color: PSG_RED_DK}}>✗ SIÊU CÚP PHÁP 16/08</div>
									<div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 36, marginTop: 4}}>Thua Lens 0–1</div>
								</div>
								<div style={{flex: 1, background: '#faf8f2', borderTop: `8px solid ${PSG_RED_DK}`, padding: '18px 20px', boxShadow: '8px 10px 0 rgba(0,0,0,.18)'}}>
									<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 17, color: PSG_RED_DK}}>✗ LIGUE 1 · 04/09</div>
									<div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 36, marginTop: 4}}>Thua Monaco 1–2</div>
								</div>
							</div>
							<Fig src="psg/psg_enrique.png" sizeKey="psg_enrique" x={540} y={1845} h={860} t={t} a={s(25) + 0.15} from="right" />
						</>
					)}

					{t >= s(26) && (
						<>
							<S x={70} y={205} t={t} a={s(26)} size={42} align="center">
								Nỗi lo phụ thuộc hệ thống: <B c={PSG_RED_DK}>Vitinha</B> rời Luis Enrique là tắt tiếng!
							</S>
							<Stat x={70} y={405} label="Ở PSG (HỆ THỐNG ENRIQUE)" val="2× MOTM" t={t} a={s(26) + 0.15} vc={GREEN} bar={GREEN} pct={1} />
							<Stat x={70} y={535} label="Ở ĐT BĐN · WORLD CUP 2026 (5 TRẬN)" val="0G · 0A" t={t} a={s(26) + 0.3} vc={PSG_RED_DK} bar={PSG_RED_DK} pct={0.08} />
							<Clip x={70} y={680} t={t} a={s(26) + 0.42} src="WIKIPEDIA · A BOLA · WORLD CUP 2026" border={PSG_RED_DK}>
								Bị thay ra cả <b>5/5 trận</b> dưới thời Roberto Martínez vì thiếu sự tự do chiến thuật như ở PSG!
							</Clip>
							<Circle x={540} y={1435} r={240} c={GRAY} t={t} a={s(26) + 0.12} />
							<Fig src="psg/psg_vitinha.png" sizeKey="psg_vitinha" x={540} y={1845} h={860} t={t} a={s(26) + 0.12} from="left" dim={0.62} />
						</>
					)}
					<Ground y={1845} t={t} a={s(23)} />
				</Scene>

				{/* SCENE 8 (lines 27–28): KẾT — Khóa khung 2030–2032 & Three-peat? */}
				<Scene t={t} start={s(27)} end={D - 2.95}>
					<ClubBadge x={70} y={88} t={t} a={s(27) + 0.05} name="GÓC NHÌN 90+ · CÚ ĂN BA C1?" c={PSG_NAVY} crest size={19} />

					{t < s(28) && (
						<>
							<S x={70} y={205} t={t} a={s(27)} size={45} align="center">
								PSG khóa chặt bộ khung tới <B c={PSG_RED}>2030–2032</B> để săn cú ăn ba C1 liên tiếp!
							</S>
							<div style={{position: 'absolute', left: 70, top: 410, width: 940, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18, zIndex: 4}}>
								{[
									['LUIS ENRIQUE', 'HĐ 2030', PSG_NAVY],
									['O. DEMBÉLÉ', 'HĐ 2030', PSG_RED],
									['KVARATSKHELIA', 'HĐ 2032', PSG_BLUE],
									['DÉSIRÉ DOUÉ', 'HĐ 2032', GOLD],
								].map(([nm, yr, col], i) => (
									<div key={nm} style={{background: '#faf8f2', borderTop: `8px solid ${col}`, padding: '18px 20px', boxShadow: '7px 9px 0 rgba(0,0,0,.2)', opacity: E(t, s(27) + i * 0.1, s(27) + 0.35 + i * 0.1)}}>
										<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 17, color: '#555'}}>{nm}</div>
										<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 44, color: col, marginTop: 4}}>{yr}</div>
									</div>
								))}
							</div>
							<Fig src="psg/psg_enrique.png" sizeKey="psg_enrique" x={315} y={1845} h={910} t={t} a={s(27) + 0.15} from="left" />
							<Fig src="psg/psg_trophy_ucl.png" sizeKey="psg_trophy_ucl" x={765} y={1820} h={580} t={t} a={s(27) + 0.25} from="right" />
						</>
					)}

					{t >= s(28) && (
						<>
							<BigNum t={t} a={s(28)} txt="3?" y={180} size={310} c={GOLD} op={0.34} />
							<S x={70} y={245} t={t} a={s(28) + 0.08} size={44} align="center">
								<B c={PSG_RED}>Tập thể</B> đã đánh bại <B c={PSG_NAVY}>siêu sao</B>!
							</S>
							<div style={{position: 'absolute', left: 70, top: 455, width: 940, display: 'flex', gap: 24, zIndex: 4}}>
								<div style={{flex: 1, background: PSG_RED, color: '#fff', padding: '22px 18px', textAlign: 'center', boxShadow: '8px 10px 0 rgba(0,0,0,.25)'}}>
									<div style={{fontFamily: MONO, fontSize: 18, letterSpacing: 2, color: '#FECACA'}}>LỰA CHỌN A</div>
									<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 38, marginTop: 6}}>Kịp 3 C1 liền!</div>
								</div>
								<div style={{flex: 1, background: PSG_NAVY, color: '#fff', padding: '22px 18px', textAlign: 'center', boxShadow: '8px 10px 0 rgba(0,0,0,.25)'}}>
									<div style={{fontFamily: MONO, fontSize: 18, letterSpacing: 2, color: '#BFDBFE'}}>LỰA CHỌN B</div>
									<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 38, marginTop: 6}}>Khó vì chấn thương</div>
								</div>
							</div>
							<div style={{position: 'absolute', left: 70, top: 685, width: 940, textAlign: 'center', fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 41, color: INK, zIndex: 4}}>
								PSG có bắt kịp kỷ lục 3 C1 liền của Real Madrid không?
							</div>
							<Circle x={365} y={1425} r={245} c={PSG_RED} t={t} a={s(28) + 0.1} />
							<Fig src="psg/psg_enrique.png" sizeKey="psg_enrique" x={365} y={1845} h={910} t={t} a={s(28) + 0.1} from="up" />
							<Fig src="psg/psg_trophy_ucl.png" sizeKey="psg_trophy_ucl" x={780} y={1820} h={560} t={t} a={s(28) + 0.25} from="right" />
						</>
					)}
					<Ground y={1845} t={t} a={s(27)} />
				</Scene>
			</Paper>

			<Img src={staticFile('mu/logo.png')} style={{position: 'absolute', right: 36, top: 30, width: 92, height: 92, borderRadius: '50%', opacity: 0.92 * (1 - E(t, D - 3.1, D - 2.8)), zIndex: 10}} />

			<div style={{position: 'absolute', right: 36, bottom: 50, fontFamily: MONO, fontSize: 14, color: '#666', opacity: E(t, D - 10, D - 9.5) * (1 - E(t, D - 3.1, D - 2.8)), zIndex: 10}}>
				hình minh hoạ · nguồn: PSG.fr, Goal.com, DAZN, Flashscore, Tuổi Trẻ, Wikipedia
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
						Đăng ký để không bỏ lỡ <b style={{fontStyle: 'italic', color: PSG_RED}}>bên kia bảng tỷ số</b>
					</div>
				</Paper>
			</AbsoluteFill>

			<AbsoluteFill style={{opacity: 0.06, mixBlendMode: 'multiply', pointerEvents: 'none', zIndex: 14}}>
				<Img src={staticFile(`tex/noise${Math.floor(f / 3) % 4}.png`)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
			</AbsoluteFill>

			<AbsoluteFill style={{background: '#000', opacity: E(t, D - 0.5, D - 0.05), zIndex: 15, pointerEvents: 'none'}} />

			{/* VieNeu-TTS Hai Dang Voice (Natural 1.15x, PLAYBACK = 1.0) */}
			<Audio src={staticFile('psg/voice.wav')} playbackRate={PLAYBACK} />
		</AbsoluteFill>
	);
};
