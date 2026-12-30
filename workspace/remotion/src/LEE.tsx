import React from 'react';
import {AbsoluteFill, Audio, Img, interpolate, staticFile, useCurrentFrame, Easing} from 'remotion';
import SIZES from './lee_sizes.json';
import '@fontsource/playfair-display/vietnamese-400.css';
import '@fontsource/playfair-display/latin-400.css';
import '@fontsource/playfair-display/vietnamese-700-italic.css';
import '@fontsource/playfair-display/latin-700-italic.css';
import '@fontsource/jetbrains-mono/vietnamese-400.css';
import '@fontsource/jetbrains-mono/latin-400.css';
import '@fontsource/jetbrains-mono/vietnamese-700.css';
import '@fontsource/jetbrains-mono/latin-700.css';

// 90+ · Tập 17: Hợp đồng £0, 17 bàn năm 2026 — Phiên bản nào mới là Calvert-Lewin thật?
// Khung #9 "Một người, nhiều phiên bản" (Michael MacKelvie) — xoay xa nhất (9 tập chưa lặp; lần cuối ở Tập 7 RPH)
// Thumbnail: navy (Poster Navy Halftone kinh điển — đúng vòng xoay navy→bignum→paper→tactical→versus→navy) + accent #D48806 (vàng Leeds)
// QUY TẮC TỐC ĐỘ: KHÓA CỨNG PLAYBACK = 1.0 (SPD = 1.15x từ tts_build.py)
const PLAYBACK = 1.0;
const SPD = 1.15 * PLAYBACK;
const T0: [number, number][] = [
	[0.0, 5.252], [5.572, 10.549], [10.869, 17.45], [17.77, 23.814], [24.134, 29.018],
	[29.338, 34.216], [34.536, 39.801], [40.121, 47.325], [47.645, 52.345], [52.665, 57.68],
	[58.0, 66.042], [66.362, 72.39], [72.71, 77.675], [77.995, 84.367], [84.687, 89.832],
	[90.152, 96.688], [97.008, 102.798], [103.118, 108.46], [108.78, 114.424], [114.744, 119.458],
	[119.778, 124.388], [124.708, 131.011], [131.331, 137.877], [138.197, 144.306], [144.626, 150.784],
	[151.104, 156.504], [156.824, 161.704], [162.024, 167.851], [168.171, 173.73], [174.05, 179.779],
	[180.099, 186.243], [186.563, 192.611],
];
const T = T0.map(([a, b]) => [a / SPD, b / SPD]);
export const LEE_DUR = Math.round((192.611 / SPD + 3.3) * 30) / 30; // ~170.80s (160-180s Shorts, PLAYBACK=1.0!)

const W = 1080, H = 1920;
const SERIF = 'Playfair Display', MONO = 'JetBrains Mono';
const INK = '#141414';
const LEEDS_BLUE = '#1D428A';
const LEEDS_GOLD = '#D48806';
const LEEDS_GOLD_LT = '#F5B700';
const EVERTON_BLUE = '#003399';
const HULL_AMBER = '#C97A00';
const SKY = '#1E6091';
const NAVY = '#12264A';
const RED = '#C62828';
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

const LeedsCrest: React.FC<{size?: number}> = ({size = 38}) => (
	<svg width={size} height={size} viewBox="0 0 100 100" style={{display: 'inline-block', verticalAlign: 'middle', flexShrink: 0}}>
		<path d="M50 6 L88 22 L84 62 Q50 94 50 94 Q16 62 12 22 Z" fill={LEEDS_GOLD_LT} stroke={LEEDS_BLUE} strokeWidth="6" />
		<path d="M50 18 L76 29 L73 58 Q50 82 50 82 Q27 58 24 29 Z" fill="#FFFFFF" stroke={LEEDS_BLUE} strokeWidth="3" />
		<text x="50" y="59" textAnchor="middle" fontFamily={MONO} fontWeight="700" fontSize="26" fill={LEEDS_BLUE}>LUFC</text>
	</svg>
);

const ClubBadge: React.FC<{x: number; y: number; t: number; a: number; name: string; c: string; tc?: string; rot?: number; size?: number; crest?: boolean}> = ({x, y, t, a, name, c, tc = '#f5f1e8', rot = -2.0, size = 20, crest = false}) => {
	const u = E(Math.floor(t * 12) / 12, a, a + 0.3, Easing.out(Easing.back(2.2)));
	return (
		<div style={{position: 'absolute', left: x, top: y, transform: `rotate(${rot}deg) scale(${u})`, transformOrigin: '0 50%', opacity: Math.min(1, u), zIndex: 6, background: c, padding: `${size * 0.28}px ${size * 0.56}px`, boxShadow: '7px 9px 0 rgba(0,0,0,.26)', overflow: 'hidden', display: 'flex', alignItems: 'center', gap: 10}}>
			<div style={{position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(0,0,0,.18) 1.2px, transparent 1.5px)', backgroundSize: '6px 6px'}} />
			{crest && <span style={{position: 'relative'}}><LeedsCrest size={size * 1.45} /></span>}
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

const BigNum: React.FC<{t: number; a: number; txt: string; y?: number; x?: number; w?: number; size?: number; c?: string; op?: number}> = ({t, a, txt, y = 340, x = 0, w = W, size = 340, c = LEEDS_GOLD_LT, op = 0.94}) => {
	const u = E(t, a, a + 0.45, Easing.out(Easing.back(1.2)));
	const drift = Math.sin(t * 0.9) * 8;
	const scale = lerp(1.12, 1.0, u) * (1 + Math.min(0.05, Math.max(0, t - a) * 0.005));
	return (
		<div style={{position: 'absolute', left: x, top: y, width: w, textAlign: 'center', zIndex: 1, opacity: u * op, transform: `translateY(${drift}px) scale(${scale})`, fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: size, lineHeight: 0.92, color: c, WebkitTextStroke: `4px ${INK}`, textShadow: '12px 16px 0 rgba(0,0,0,.14)'}}>
			{txt}
		</div>
	);
};

const Fig: React.FC<{src: string; sizeKey: string; x: number; y: number; h: number; t: number; a: number; from?: 'left' | 'right' | 'up' | 'none'; ghost?: boolean; dim?: number; z?: number}> = ({src, sizeKey, x, y, h, t, a, from = 'none', ghost = true, dim = 1, z = 2}) => {
	const [w0, h0] = SIZE[sizeKey] ?? [540, 1200];
	const w = (w0 / h0) * h;
	const u = E(t, a, a + 0.55, Easing.out(Easing.back(1.25)));
	const dx = (from === 'left' ? -680 * (1 - u) : from === 'right' ? 680 * (1 - u) : 0) + Math.sin(t * 0.8 + x * 0.01) * 7;
	const dy = from === 'up' ? -220 * (1 - u) : from === 'none' ? 40 * (1 - E(t, a, a + 0.45)) : 0;
	const gx = h * 0.019, gy = h * 0.003;
	const breathe = (1 + 0.01 * Math.sin(t * 1.4 + x)) * (1 + Math.min(0.035, Math.max(0, t - a) * 0.005));
	const im = (gh: boolean) => (
		<Img src={staticFile(src)} style={{position: 'absolute', left: gh ? -gx : 0, top: gh ? gy : 0, width: w, height: h, filter: gh ? 'grayscale(1) brightness(.3)' : dim < 1 ? `grayscale(${1 - dim}) brightness(${0.86 + 0.14 * dim})` : undefined, opacity: gh ? 0.35 : 1}} />
	);
	return (
		<div style={{position: 'absolute', left: x - w / 2 + dx, top: y - h + dy, width: w, height: h, zIndex: z, transformOrigin: '50% 100%', transform: `scale(${breathe})`, opacity: Math.min(1, u * 1.4)}}>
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
const B: React.FC<{children: React.ReactNode; c?: string}> = ({children, c = LEEDS_BLUE}) => <b style={{fontWeight: 700, fontStyle: 'italic', color: c}}>{children}</b>;

const Stat: React.FC<{x: number; y: number; label: string; val: string; t: number; a: number; w?: number; vc?: string; bar?: string; pct?: number}> = ({x, y, label, val, t, a, w = 940, vc = LEEDS_BLUE, bar = LEEDS_GOLD, pct = 1}) => {
	const u = E(t, a, a + 0.4);
	return (
		<div style={{position: 'absolute', left: x, top: y, width: w, opacity: u, transform: `translateX(${(1 - u) * -26}px)`, zIndex: 4}}>
			<div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', fontFamily: MONO, color: INK}}>
				<span style={{fontSize: 19, letterSpacing: 1.2, textTransform: 'uppercase', opacity: 0.88, maxWidth: w * 0.68}}>{label}</span>
				<span style={{fontSize: 40, fontWeight: 700, color: vc, whiteSpace: 'nowrap'}}>{val}</span>
			</div>
			<div style={{height: 12, background: 'rgba(0,0,0,0.1)', marginTop: 8, width: '100%'}}>
				<div style={{height: '100%', background: bar, width: `${E(t, a + 0.12, a + 0.65) * pct * 100}%`}} />
			</div>
		</div>
	);
};

const Stamp: React.FC<{x: number; y: number; t: number; a: number; text: string; c?: string; rot?: number; size?: number}> = ({x, y, t, a, text, c = RED, rot = -6, size = 26}) => {
	const u = E(Math.floor(t * 12) / 12, a, a + 0.25, Easing.out(Easing.back(2.2)));
	return (
		<div style={{position: 'absolute', left: x, top: y, transform: `rotate(${rot}deg) scale(${lerp(1.45, 1, u)})`, opacity: u, border: `6px solid ${c}`, color: c, fontFamily: MONO, fontWeight: 700, fontSize: size, padding: '8px 20px', letterSpacing: 2, zIndex: 6, background: 'rgba(233,233,231,.94)', whiteSpace: 'nowrap'}}>
			{text}
		</div>
	);
};

const Clip: React.FC<{x: number; y: number; w?: number; t: number; a: number; src: string; rot?: number; border?: string; children: React.ReactNode}> = ({x, y, w = 940, t, a, src, rot = -1, border = INK, children}) => {
	const u = E(Math.floor(t * 12) / 12, a, a + 0.3, Easing.out(Easing.back(1.7)));
	return (
		<div style={{position: 'absolute', left: x, top: y, width: w, transform: `scale(${u}) rotate(${rot}deg)`, transformOrigin: '0 0', opacity: Math.min(1, u), background: '#faf8f2', padding: '18px 24px', boxShadow: '10px 14px 0 rgba(0,0,0,.2)', borderTop: `8px solid ${border}`, zIndex: 4}}>
			<div style={{fontFamily: MONO, fontSize: 16, letterSpacing: 2, color: '#666', textTransform: 'uppercase', marginBottom: 8}}>{src}</div>
			<div style={{fontFamily: SERIF, fontSize: 30, lineHeight: 1.28, color: INK}}>{children}</div>
		</div>
	);
};

const DashArrow: React.FC<{d: string; t: number; a: number; dur?: number; c?: string; w?: number}> = ({d, t, a, dur = 0.7, c = LEEDS_GOLD, w = 8}) => {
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

const PitchSwitch: React.FC<{x: number; y: number; w: number; h: number; mode: '433' | '352' | '3421'; t: number; a: number; label: string}> = ({x, y, w, h, mode, t, a, label}) => {
	const u = E(t, a, a + 0.65, Easing.out(Easing.cubic));
	const p433: [number, number][] = [
		[50, 90], [18, 70], [38, 72], [62, 72], [82, 70],
		[30, 50], [50, 54], [70, 50],
		[16, 26], [50, 20], [84, 26],
	];
	const p352: [number, number][] = [
		[50, 90], [28, 74], [50, 76], [72, 74],
		[12, 48], [32, 54], [50, 58], [68, 54], [88, 48],
		[38, 22], [62, 22],
	];
	const p3421: [number, number][] = [
		[50, 90], [27, 74], [50, 76], [73, 74],
		[12, 52], [38, 54], [62, 54], [88, 52],
		[34, 34], [66, 34],
		[50, 18],
	];
	const pts = mode === '433' ? p433 : mode === '352' ? p352 : p3421;
	const accent = mode === '433' ? GRAY : LEEDS_BLUE;
	return (
		<div style={{position: 'absolute', left: x, top: y, width: w, height: h, background: '#0E2E24', border: `6px solid ${INK}`, boxShadow: '12px 15px 0 rgba(0,0,0,.22)', overflow: 'hidden', zIndex: 4}}>
			<svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.45}}>
				<rect x="4" y="4" width="92" height="92" fill="none" stroke="#FFFFFF" strokeWidth="1" />
				<line x1="4" y1="50" x2="96" y2="50" stroke="#FFFFFF" strokeWidth="1" />
				<circle cx="50" cy="50" r="12" fill="none" stroke="#FFFFFF" strokeWidth="1" />
				<rect x="26" y="4" width="48" height="16" fill="none" stroke="#FFFFFF" strokeWidth="1" />
				<rect x="26" y="80" width="48" height="16" fill="none" stroke="#FFFFFF" strokeWidth="1" />
				{mode !== '433' && (
					<>
						<line x1="34" y1="34" x2="50" y2="20" stroke={LEEDS_GOLD_LT} strokeWidth="1.8" strokeDasharray="3 2" />
						<line x1="66" y1="34" x2="50" y2="20" stroke={LEEDS_GOLD_LT} strokeWidth="1.8" strokeDasharray="3 2" />
					</>
				)}
			</svg>
			{pts.map(([px, py], i) => {
				const isStriker = mode === '433' ? i === 9 : mode === '352' ? i >= 9 : i >= 8;
				return (
					<div key={i} style={{position: 'absolute', left: `${px}%`, top: `${py}%`, width: isStriker ? 30 : 22, height: isStriker ? 30 : 22, borderRadius: '50%', transform: `translate(-50%, -50%) scale(${u})`, background: isStriker ? LEEDS_GOLD_LT : i === 0 ? RED : accent, border: '3px solid #FFFFFF', boxShadow: '0 4px 10px rgba(0,0,0,.45)'}} />
				);
			})}
			<div style={{position: 'absolute', left: 16, top: 12, background: 'rgba(0,0,0,0.68)', color: '#fff', fontFamily: MONO, fontWeight: 700, fontSize: 16, letterSpacing: 2, padding: '6px 12px'}}>
				{label}
			</div>
			<div style={{position: 'absolute', right: 16, bottom: 12, fontFamily: MONO, fontSize: 13, color: 'rgba(255,255,255,0.72)'}}>
				SƠ ĐỒ MINH HOẠ
			</div>
		</div>
	);
};

export const LEEVideo: React.FC = () => {
	const f = useCurrentFrame();
	const t = f / 30;
	const D = LEE_DUR;

	return (
		<AbsoluteFill style={{background: '#e9e9e7', overflow: 'hidden', fontVariantNumeric: 'lining-nums'}}>
			<svg width={0} height={0} style={{position: 'absolute'}}>
				<defs>
					<filter id="rough">
						<feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="7" result="n" />
						<feDisplacementMap in="SourceGraphic" in2="n" scale="9" />
					</filter>
				</defs>
			</svg>

			<Paper>
				{/* SCENE 0 (lines 0–6): HOOK — Hull 0-5 Leeds, £0, 17 vs legends, 17 vs 17, Hub 3 versions */}
				<Scene t={t} start={0} end={s(6, 1)}>
					<ClubBadge x={70} y={88} t={t} a={0.05} name="LEEDS UNITED · MW18" c={LEEDS_BLUE} tc="#FFFFFF" crest size={20} />

					{t < s(1) && (
						<>
							<S x={70} y={198} t={t} a={s(0)} size={42} align="center">
								Tối 29/12, pháo đài bất bại của Hull City bị <B c={LEEDS_BLUE}>Leeds United</B> vùi dập ngay sân nhà!
							</S>
							<BigNum t={t} a={s(0) + 0.12} txt="0–5" y={380} size={350} c={LEEDS_GOLD_LT} op={0.95} />
							<Stamp x={255} y={770} t={t} a={s(0) + 0.35} text="PHÁO ĐÀI MKM SỤP ĐỔ!" c={RED} rot={-5} size={28} />
							<Circle x={285} y={1450} r={215} c={HULL_AMBER} t={t} a={s(0) + 0.16} />
							<Fig src="hul/hul_tzolakis.png" sizeKey="hul_tzolakis" x={285} y={1845} h={820} t={t} a={s(0) + 0.16} from="left" dim={0.62} />
							<Circle x={775} y={1435} r={245} c={LEEDS_BLUE} t={t} a={s(0) + 0.22} />
							<Fig src="lee/lee_dcl.png" sizeKey="lee_dcl" x={775} y={1845} h={920} t={t} a={s(0) + 0.22} from="right" />
						</>
					)}

					{t >= s(1) && t < s(2) && (
						<>
							<S x={70} y={198} t={t} a={s(1)} size={42} align="center">
								Người mở tỷ số phút thứ 5 là bản hợp đồng <B c={LEEDS_GOLD}>0 đồng</B>, từng bị coi là hết thời!
							</S>
							<BigNum t={t} a={s(1) + 0.1} txt="£0" y={365} size={420} c={LEEDS_GOLD_LT} op={0.95} />
							<Stamp x={75} y={795} t={t} a={s(1) + 0.35} text="PEN PHÚT 04:35" c={LEEDS_BLUE} rot={-6} size={28} />
							<Circle x={540} y={1395} r={300} c={LEEDS_GOLD_LT} t={t} a={s(1) + 0.12} />
							<Fig src="lee/lee_dcl.png" sizeKey="lee_dcl" x={540} y={1845} h={990} t={t} a={s(1) + 0.12} from="up" />
						</>
					)}

					{t >= s(2) && t < s(3) && (
						<>
							<S x={70} y={195} t={t} a={s(2)} size={40} align="center">
								Vua phá lưới <B c={LEEDS_BLUE}>Ngoại hạng Anh 2026</B> (năm dương lịch)
							</S>
							<div style={{position: 'absolute', left: 70, top: 370, width: 940, background: '#faf8f2', border: `6px solid ${INK}`, boxShadow: '10px 14px 0 rgba(0,0,0,.22)', padding: '24px 28px', zIndex: 4}}>
								{[
									['ERLING HAALAND', 'Man City', '24', 1.0, SKY],
									['JOÃO PEDRO', 'Chelsea · +1 vs IPS', '18', 18 / 24, EVERTON_BLUE],
									['CALVERT-LEWIN', 'Leeds United (£0)', '17', 17 / 24, LEEDS_GOLD],
								].map(([nm, clb, val, pct, col], idx) => (
									<div key={nm as string} style={{marginBottom: idx < 2 ? 24 : 0}}>
										<div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', fontFamily: MONO}}>
											<div>
												<span style={{fontWeight: 700, fontSize: 24, color: INK}}>{nm}</span>
												<span style={{fontSize: 16, color: '#666', marginLeft: 12}}>{clb}</span>
											</div>
											<span style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 46, color: col as string}}>{val}</span>
										</div>
										<div style={{height: 18, background: 'rgba(0,0,0,0.08)', marginTop: 8}}>
											<div style={{height: '100%', background: col as string, width: `${E(t, s(2) + 0.1 + idx * 0.12, s(2) + 0.75 + idx * 0.12) * (pct as number) * 100}%`}} />
										</div>
									</div>
								))}
							</div>
							<Fig src="mci/mci_haaland.png" sizeKey="mci_haaland" x={275} y={1845} h={840} t={t} a={s(2) + 0.18} from="left" dim={0.8} />
							<Fig src="lee/lee_dcl.png" sizeKey="lee_dcl" x={785} y={1845} h={860} t={t} a={s(2) + 0.25} from="right" />
						</>
					)}

					{t >= s(3) && t < s(4) && (
						<>
							<S x={70} y={195} t={t} a={s(3)} size={40} align="center">
								Kỷ lục ghi bàn <B c={LEEDS_BLUE}>1 năm dương lịch</B> của Leeds tại PL
							</S>
							<div style={{position: 'absolute', left: 70, top: 360, width: 940, background: '#faf8f2', border: `6px solid ${INK}`, boxShadow: '10px 14px 0 rgba(0,0,0,.22)', padding: '20px 28px', zIndex: 4}}>
								{[
									['#1', 'TONY YEBOAH', '1995', '22', 1.0, NAVY],
									['#2', 'J. F. HASSELBAINK', '1998', '20', 20 / 22, NAVY],
									['#3', 'MARK VIDUKA', '2003', '19', 19 / 22, NAVY],
									['#4', 'CALVERT-LEWIN', '2026 (£0)', '17', 17 / 22, LEEDS_GOLD],
								].map(([rk, nm, yr, val, pct, col], idx) => (
									<div key={nm as string} style={{marginBottom: idx < 3 ? 18 : 0, opacity: E(t, s(3) + idx * 0.08, s(3) + 0.35 + idx * 0.08)}}>
										<div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', fontFamily: MONO}}>
											<div>
												<span style={{fontWeight: 700, fontSize: 22, color: col as string, marginRight: 12}}>{rk}</span>
												<span style={{fontWeight: 700, fontSize: 22, color: INK}}>{nm}</span>
												<span style={{fontSize: 16, color: '#666', marginLeft: 10}}>{yr}</span>
											</div>
											<span style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 42, color: col as string}}>{val}</span>
										</div>
										<div style={{height: 14, background: 'rgba(0,0,0,0.08)', marginTop: 6}}>
											<div style={{height: '100%', background: col as string, width: `${E(t, s(3) + 0.1 + idx * 0.1, s(3) + 0.65 + idx * 0.1) * (pct as number) * 100}%`}} />
										</div>
									</div>
								))}
							</div>
							<Fig src="lee/lee_dcl.png" sizeKey="lee_dcl" x={540} y={1845} h={860} t={t} a={s(3) + 0.14} from="up" />
						</>
					)}

					{t >= s(4) && t < s(5) && (
						<>
							<S x={70} y={195} t={t} a={s(4)} size={42} align="center">
								Nghịch lý điên rồ: <B c={RED}>4 mùa ở Everton</B> = <B c={LEEDS_BLUE}>1 năm ở Leeds</B>!
							</S>
							<div style={{position: 'absolute', left: 70, top: 385, width: 940, display: 'flex', gap: 22, zIndex: 4}}>
								<div style={{flex: 1, background: '#faf8f2', borderTop: `10px solid ${EVERTON_BLUE}`, padding: '26px 18px', boxShadow: '9px 12px 0 rgba(0,0,0,.22)', textAlign: 'center'}}>
									<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 18, color: EVERTON_BLUE}}>EVERTON · 2021–2025</div>
									<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 112, color: INK, lineHeight: 1.0}}>17</div>
									<div style={{fontFamily: MONO, fontSize: 18, color: '#555', marginTop: 6}}>SAU 92 TRẬN · 4 MÙA</div>
								</div>
								<div style={{flex: 1, background: '#faf8f2', borderTop: `10px solid ${LEEDS_GOLD}`, padding: '26px 18px', boxShadow: '9px 12px 0 rgba(0,0,0,.22)', textAlign: 'center'}}>
									<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 18, color: LEEDS_GOLD}}>LEEDS · CHỈ NĂM 2026</div>
									<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 112, color: LEEDS_BLUE, lineHeight: 1.0}}>17</div>
									<div style={{fontFamily: MONO, fontSize: 18, color: '#555', marginTop: 6}}>TRONG 1 NĂM DƯƠNG LỊCH</div>
								</div>
							</div>
							<Fig src="lee/lee_dcl_everton.png" sizeKey="lee_dcl_everton" x={285} y={1845} h={840} t={t} a={s(4) + 0.14} from="left" dim={0.65} />
							<Fig src="lee/lee_dcl.png" sizeKey="lee_dcl" x={795} y={1845} h={880} t={t} a={s(4) + 0.22} from="right" />
						</>
					)}

					{t >= s(5) && t < s(6) && (
						<>
							<BigNum t={t} a={s(5)} txt="?" y={300} size={460} c={LEEDS_GOLD_LT} op={0.5} />
							<S x={70} y={280} t={t} a={s(5) + 0.08} size={50} align="center">
								Cùng một tiền đạo, cùng một giải đấu. Vì sao <B c={LEEDS_BLUE}>1 năm ở Leeds</B> lại bằng đúng <B c={EVERTON_BLUE}>4 năm ở Goodison Park</B>?
							</S>
							<DashArrow d="M 320 1120 Q 540 940 760 1120" t={t} a={s(5) + 0.3} c={RED} w={10} />
							<Fig src="lee/lee_dcl_everton.png" sizeKey="lee_dcl_everton" x={280} y={1845} h={780} t={t} a={s(5) + 0.12} from="left" dim={0.7} />
							<Fig src="lee/lee_dcl.png" sizeKey="lee_dcl" x={790} y={1845} h={810} t={t} a={s(5) + 0.18} from="right" />
						</>
					)}

					{t >= s(6) && (
						<>
							<S x={70} y={195} t={t} a={s(6)} size={42} align="center">
								Giải mã <B c={LEEDS_BLUE}>nhiều phiên bản</B> của Calvert-Lewin & <B c={LEEDS_GOLD}>Daniel Farke</B>
							</S>
							<div style={{position: 'absolute', left: 70, top: 385, width: 940, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16, zIndex: 4}}>
								{[
									['BẢN 01', '2020–21', '16 bàn PL\nĐỉnh Ancelotti', EVERTON_BLUE],
									['BẢN 02', '2021–25', '17 bàn / 4 mùa\nChấn thương', RED],
									['BẢN 03', '2025–26', '25 bàn PL\nHồi sinh Leeds', LEEDS_GOLD],
								].map(([tag, yr, desc, col], idx) => (
									<div key={tag} style={{background: '#faf8f2', borderTop: `10px solid ${col}`, padding: '20px 14px', textAlign: 'center', boxShadow: '8px 10px 0 rgba(0,0,0,.22)', opacity: E(t, s(6) + idx * 0.1, s(6) + 0.4 + idx * 0.1)}}>
										<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 17, color: col}}>{tag}</div>
										<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 38, color: INK, marginTop: 6}}>{yr}</div>
										<div style={{fontFamily: MONO, fontSize: 15, color: '#555', marginTop: 8, whiteSpace: 'pre-line', lineHeight: 1.35}}>{desc}</div>
									</div>
								))}
							</div>
							<Fig src="lee/lee_dcl.png" sizeKey="lee_dcl" x={300} y={1845} h={870} t={t} a={s(6) + 0.15} from="left" />
							<Fig src="lee/lee_farke.png" sizeKey="lee_farke" x={770} y={1845} h={870} t={t} a={s(6) + 0.22} from="right" />
						</>
					)}
					<Ground y={1845} t={t} a={0.1} />
				</Scene>

				{/* SCENE 1 (lines 7–11): PHIÊN BẢN 01 & 02 — Everton đỉnh cao → bóng tối */}
				<Scene t={t} start={s(7)} end={s(11, 1)}>
					<ClubBadge x={70} y={88} t={t} a={s(7) + 0.04} name="PHIÊN BẢN 01 & 02 · EVERTON" c={EVERTON_BLUE} tc="#FFFFFF" size={20} />

					{t < s(8) && (
						<>
							<S x={70} y={195} t={t} a={s(7)} size={42} align="center">
								<B c={EVERTON_BLUE}>Mùa 2020–21</B>: dưới tay Carlo Ancelotti, anh là số 9 đáng sợ bậc nhất!
							</S>
							<BigNum t={t} a={s(7) + 0.12} txt="16" y={360} size={390} c={EVERTON_BLUE} op={0.32} />
							<Stat x={70} y={515} label="BÀN NGOẠI HẠNG ANH (33 TRẬN)" val="16 BÀN" t={t} a={s(7) + 0.16} vc={EVERTON_BLUE} bar={EVERTON_BLUE} pct={16 / 21} />
							<Stat x={70} y={645} label="TỔNG MỌI ĐẤU TRƯỜNG (39 TRẬN)" val="21 BÀN" t={t} a={s(7) + 0.28} vc={INK} bar={LEEDS_GOLD} pct={1.0} />
							<Circle x={540} y={1415} r={275} c={EVERTON_BLUE} t={t} a={s(7) + 0.14} />
							<Fig src="lee/lee_dcl_everton.png" sizeKey="lee_dcl_everton" x={540} y={1845} h={910} t={t} a={s(7) + 0.14} from="up" />
						</>
					)}

					{t >= s(8) && t < s(9) && (
						<>
							<S x={70} y={195} t={t} a={s(8)} size={42} align="center">
								Từ 9/2019 đến 5/2021, chỉ đúng <B c={RED}>Harry Kane</B> ghi nhiều bàn hơn anh tại Anh!
							</S>
							<Clip x={70} y={405} t={t} a={s(8) + 0.16} src="PREMIERLEAGUE.COM · THỐNG KÊ" border={EVERTON_BLUE}>
								&ldquo;Ở tuổi 24, Calvert-Lewin đứng trên đỉnh cao: <b>Cầu thủ xuất sắc nhất Everton</b> và góp mặt tại <b>chung kết Euro 2020</b> cùng tuyển Anh.&rdquo;
							</Clip>
							<Stamp x={280} y={760} t={t} a={s(8) + 0.35} text="Á QUÂN EURO 2020" c={EVERTON_BLUE} rot={-4} size={30} />
							<Fig src="lee/lee_dcl_everton.png" sizeKey="lee_dcl_everton" x={540} y={1845} h={880} t={t} a={s(8) + 0.16} from="left" />
						</>
					)}

					{t >= s(9) && t < s(10) && (
						<>
							<S x={70} y={195} t={t} a={s(9)} size={40} align="center">
								<B c={RED}>Phiên bản 02</B>: 4 mùa bóng tối của chấn thương liên miên
							</S>
							<div style={{position: 'absolute', left: 70, top: 365, width: 940, background: '#faf8f2', border: `6px solid ${INK}`, boxShadow: '10px 14px 0 rgba(0,0,0,.22)', padding: '24px 26px', zIndex: 4}}>
								<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 17, color: RED, marginBottom: 18}}>BÀN THẮNG NGOẠI HẠNG ANH · 4 MÙA CUỐI EVERTON</div>
								{[
									['2021–22', '5 bàn · 17 trận (ngón chân, cơ đùi)', 5 / 16],
									['2022–23', '2 bàn · 17 trận (gối, gân kheo)', 2 / 16],
									['2023–24', '7 bàn · 32 trận', 7 / 16],
									['2024–25', '3 bàn · 26 trận (tịt 16 trận)', 3 / 16],
								].map(([yr, note, pct], i) => (
									<div key={yr as string} style={{marginBottom: i < 3 ? 18 : 0}}>
										<div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontSize: 18, color: INK}}>
											<span style={{fontWeight: 700}}>{yr}</span>
											<span style={{color: '#555'}}>{note}</span>
										</div>
										<div style={{height: 16, background: 'rgba(0,0,0,0.08)', marginTop: 6}}>
											<div style={{height: '100%', background: RED, width: `${E(t, s(9) + i * 0.1, s(9) + 0.55 + i * 0.1) * (pct as number) * 100}%`}} />
										</div>
									</div>
								))}
							</div>
							<Fig src="lee/lee_dcl_everton.png" sizeKey="lee_dcl_everton" x={540} y={1845} h={840} t={t} a={s(9) + 0.14} from="up" dim={0.48} />
						</>
					)}

					{t >= s(10) && t < s(11) && (
						<>
							<S x={70} y={195} t={t} a={s(10)} size={42} align="center">
								Từ 2022 đến 2025: <B c={RED}>âm gần 14 bàn kỳ vọng</B> — tệ nhất giải!
							</S>
							<div style={{position: 'absolute', left: 70, top: 410, width: 940, zIndex: 4}}>
								<Stat x={0} y={0} label="BÀN THẮNG KỲ VỌNG (xG · 3 MÙA)" val="25,7" t={t} a={s(10) + 0.12} vc={INK} bar={GRAY} pct={1.0} />
								<Stat x={0} y={140} label="BÀN THẮNG THỰC TẾ (PL)" val="12" t={t} a={s(10) + 0.25} vc={RED} bar={RED} pct={12 / 25.7} />
							</div>
							<Stamp x={205} y={760} t={t} a={s(10) + 0.38} text="HỤT -13,7 BÀN SO VỚI xG!" c={RED} rot={-5} size={30} />
							<Fig src="lee/lee_dcl_everton.png" sizeKey="lee_dcl_everton" x={540} y={1845} h={860} t={t} a={s(10) + 0.18} from="left" dim={0.42} />
						</>
					)}

					{t >= s(11) && (
						<>
							<S x={70} y={195} t={t} a={s(11)} size={42} align="center">
								Hè 2025: Everton để anh rời đi <B c={RED}>miễn phí (£0)</B> sau tròn 9 năm!
							</S>
							<div style={{position: 'absolute', left: 90, top: 420, width: 900, background: '#faf8f2', border: `6px solid ${INK}`, boxShadow: '12px 15px 0 rgba(0,0,0,.22)', padding: '28px 30px', textAlign: 'center', zIndex: 4}}>
								<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 19, color: GRAY}}>29/06/2025 · HẾT HỢP ĐỒNG</div>
								<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 58, color: INK, marginTop: 10}}>EVERTON → LEEDS</div>
								<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 28, color: RED, marginTop: 8}}>PHÍ CHUYỂN NHƯỢNG: £0</div>
							</div>
							<DashArrow d="M 330 1180 Q 540 990 740 1180" t={t} a={s(11) + 0.28} c={EVERTON_BLUE} w={10} />
							<Fig src="moy/moy_moyes.png" sizeKey="moy_moyes" x={270} y={1845} h={850} t={t} a={s(11) + 0.14} from="left" />
							<Fig src="lee/lee_dcl_everton.png" sizeKey="lee_dcl_everton" x={770} y={1845} h={830} t={t} a={s(11) + 0.2} from="right" dim={0.6} />
						</>
					)}
					<Ground y={1845} t={t} a={s(7)} />
				</Scene>

				{/* SCENE 2 (lines 12–15): PHIÊN BẢN 03 (KHỞI ĐẦU) & FARKE BÊN BỜ VỰC */}
				<Scene t={t} start={s(12)} end={s(15, 1)}>
					<ClubBadge x={70} y={88} t={t} a={s(12) + 0.04} name="THÁNG 8–11/2025 · KHỦNG HOẢNG" c={RED} tc="#FFFFFF" size={20} />

					{t < s(13) && (
						<>
							<S x={70} y={195} t={t} a={s(12)} size={42} align="center">
								Đổi áo tưởng đổi vận — nhưng <B c={RED}>10 trận đầu ở Leeds</B> chỉ có đúng 1 bàn!
							</S>
							<BigNum t={t} a={s(12) + 0.12} txt="1/10" y={365} size={350} c={GRAY} op={0.85} />
							<Stamp x={235} y={785} t={t} a={s(12) + 0.35} text="MẤT SUẤT ĐÁ CHÍNH" c={RED} rot={-5} size={30} />
							<Fig src="lee/lee_dcl.png" sizeKey="lee_dcl" x={540} y={1845} h={880} t={t} a={s(12) + 0.16} from="up" dim={0.5} />
						</>
					)}

					{t >= s(13) && t < s(14) && (
						<>
							<S x={70} y={195} t={t} a={s(13)} size={42} align="center">
								Thua 4 trận liền, <B c={LEEDS_BLUE}>Daniel Farke</B> đứng sát mép vực sa thải!
							</S>
							<Clip x={70} y={395} t={t} a={s(13) + 0.14} src="BBC SPORT · THÁNG 11/2025" border={RED}>
								&ldquo;Sau chuỗi 4 thất bại liên tiếp tại Ngoại hạng Anh, ban lãnh đạo Leeds <b>đã bắt đầu tìm ứng viên thay thế</b> Daniel Farke.&rdquo;
							</Clip>
							<Stamp x={260} y={760} t={t} a={s(13) + 0.32} text="BỜ VỰC SA THẢI" c={RED} rot={4} size={30} />
							<Circle x={540} y={1425} r={260} c={RED} t={t} a={s(13) + 0.18} />
							<Fig src="lee/lee_farke.png" sizeKey="lee_farke" x={540} y={1845} h={910} t={t} a={s(13) + 0.18} from="left" />
						</>
					)}

					{t >= s(14) && t < s(15) && (
						<>
							<S x={70} y={195} t={t} a={s(14)} size={42} align="center">
								Ám ảnh cũ ở <B c={LEEDS_GOLD}>Norwich</B>: 2 lần xuống hạng, kỷ lục thua liền!
							</S>
							<BigNum t={t} a={s(14) + 0.1} txt="15" y={355} size={390} c={RED} op={0.9} />
							<div style={{position: 'absolute', left: 100, top: 750, width: 880, background: '#faf8f2', borderLeft: `12px solid ${RED}`, padding: '20px 26px', boxShadow: '8px 10px 0 rgba(0,0,0,.2)', zIndex: 4}}>
								<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 19, color: RED}}>NORWICH CITY · 2019–2021</div>
								<div style={{fontFamily: SERIF, fontSize: 32, color: INK, marginTop: 6}}>
									<b>15 trận thua PL liên tiếp</b> — bị sa thải ngày 06/11/2021 dù vừa thắng Brentford 2–1!
								</div>
							</div>
							<Fig src="lee/lee_farke.png" sizeKey="lee_farke" x={540} y={1845} h={840} t={t} a={s(14) + 0.18} from="right" dim={0.62} />
						</>
					)}

					{t >= s(15) && (
						<>
							<S x={70} y={220} t={t} a={s(15)} size={45} align="center">
								Biến số nào <B c={LEEDS_GOLD}>bẻ ngoặt cả hai số phận</B>?
							</S>
							<div style={{position: 'absolute', left: 85, top: 445, width: 910, background: NAVY, color: '#FFFFFF', border: `8px solid ${LEEDS_GOLD_LT}`, boxShadow: '12px 16px 0 rgba(0,0,0,.28)', padding: '38px 30px', textAlign: 'center', zIndex: 4}}>
								<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 4, color: LEEDS_GOLD_LT}}>GIỜ NGHỈ GIỮA HIỆP · 29/11/2025</div>
								<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 78, marginTop: 14}}>MCI 2–0 LEE</div>
								<div style={{fontFamily: MONO, fontSize: 20, color: '#DBEAFE', marginTop: 12}}>Khoảnh khắc cứu cả mùa giải tại Etihad</div>
							</div>
							<Circle x={540} y={1425} r={255} c={LEEDS_BLUE} t={t} a={s(15) + 0.16} />
							<Fig src="lee/lee_farke.png" sizeKey="lee_farke" x={540} y={1845} h={890} t={t} a={s(15) + 0.16} from="up" />
						</>
					)}
					<Ground y={1845} t={t} a={s(12)} />
				</Scene>

				{/* SCENE 3 (lines 16–22): TÁCH BIẾN SỐ — 4-3-3 → 3-5-2, tuyển Anh & Bùng nổ dữ liệu */}
				<Scene t={t} start={s(16)} end={s(22, 1)}>
					<ClubBadge x={70} y={88} t={t} a={s(16) + 0.04} name="TÁCH BIẾN SỐ · CHIẾN THUẬT" c={LEEDS_BLUE} tc="#FFFFFF" crest size={20} />

					{t < s(17) && (
						<>
							<S x={70} y={195} t={t} a={s(16)} size={42} align="center">
								Farke đập bỏ <B c={GRAY}>4-3-3 kiểm soát</B>, xoay sang <B c={LEEDS_BLUE}>3-5-2 trực diện</B>!
							</S>
							<PitchSwitch x={70} y={365} w={445} h={560} mode="433" t={t} a={s(16) + 0.1} label="CŨ · 4-3-3 (CÔ LẬP)" />
							<PitchSwitch x={565} y={365} w={445} h={560} mode="352" t={t} a={s(16) + 0.35} label="MỚI · 3-5-2 (CẶP CÔNG)" />
							<Fig src="lee/lee_farke.png" sizeKey="lee_farke" x={540} y={1845} h={850} t={t} a={s(16) + 0.2} from="up" />
						</>
					)}

					{t >= s(17) && t < s(18) && (
						<>
							<S x={70} y={195} t={t} a={s(17)} size={42} align="center">
								Ghi bàn sau <B c={LEEDS_GOLD}>4 phút</B> — mở mạch <B c={GREEN}>5 trận nổ súng liên tiếp</B>!
							</S>
							<div style={{position: 'absolute', left: 70, top: 385, width: 940, display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 14, zIndex: 4}}>
								{[
									['MCI', '1 BÀN'],
									['CHE', '1 BÀN'],
									['LIV', '1 BÀN'],
									['BRE', '1 BÀN'],
									['CRY', '2 BÀN'],
								].map(([opp, g], idx) => (
									<div key={opp} style={{background: GREEN, color: '#fff', padding: '20px 8px', textAlign: 'center', boxShadow: '6px 8px 0 rgba(0,0,0,.22)', opacity: E(t, s(17) + idx * 0.08, s(17) + 0.3 + idx * 0.08)}}>
										<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 22}}>{opp}</div>
										<div style={{fontFamily: SERIF, fontStyle: 'italic', fontSize: 24, marginTop: 6, color: '#FEF08A'}}>{g}</div>
									</div>
								))}
							</div>
							<Stamp x={185} y={620} t={t} a={s(17) + 0.38} text="CẦU THỦ THÁNG 12/2025" c={LEEDS_GOLD} rot={-4} size={28} />
							<div style={{position: 'absolute', left: 70, top: 735, width: 940, textAlign: 'center', fontFamily: MONO, fontSize: 18, color: '#444', zIndex: 4}}>
								Cầu thủ Leeds đầu tiên nhận giải kể từ Rio Ferdinand (10/2001)
							</div>
							<Circle x={540} y={1405} r={280} c={LEEDS_GOLD_LT} t={t} a={s(17) + 0.14} />
							<Fig src="lee/lee_dcl.png" sizeKey="lee_dcl" x={540} y={1845} h={940} t={t} a={s(17) + 0.14} from="right" />
						</>
					)}

					{t >= s(18) && t < s(19) && (
						<>
							<S x={70} y={195} t={t} a={s(18)} size={42} align="center">
								Tháng 3/2026: <B c={RED}>Thomas Tuchel</B> gọi anh trở lại <B c={NAVY}>tuyển Anh</B>!
							</S>
							<BigNum t={t} a={s(18) + 0.12} txt="5" y={345} size={400} c={RED} op={0.28} />
							<div style={{position: 'absolute', left: 85, top: 430, width: 910, background: '#faf8f2', borderTop: `10px solid ${RED}`, padding: '26px 28px', boxShadow: '10px 14px 0 rgba(0,0,0,.22)', textAlign: 'center', zIndex: 4}}>
								<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 19, color: RED}}>SAU 5 NĂM VẮNG BÓNG (2021 → 2026)</div>
								<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 48, color: INK, marginTop: 10}}>Trở lại Tam Sư!</div>
								<div style={{fontFamily: MONO, fontSize: 19, color: '#555', marginTop: 8}}>Tháng 11/2026: Leeds gia hạn hợp đồng tới 2029</div>
							</div>
							<Circle x={540} y={1405} r={275} c={LEEDS_BLUE} t={t} a={s(18) + 0.16} />
							<Fig src="lee/lee_dcl.png" sizeKey="lee_dcl" x={540} y={1845} h={940} t={t} a={s(18) + 0.16} from="left" />
						</>
					)}

					{t >= s(19) && t < s(20) && (
						<>
							<S x={70} y={195} t={t} a={s(19)} size={42} align="center">
								Anh không phải sát thủ độc lập — mà sống nhờ <B c={LEEDS_BLUE}>vệ tinh áp sát</B>!
							</S>
							<Clip x={70} y={395} t={t} a={s(19) + 0.14} src="CALVERT-LEWIN · SKY SPORTS" border={LEEDS_BLUE}>
								&ldquo;Tôi thích có <b>đồng đội ở ngay quanh mình</b>. Đứng một mình trên đỉnh rất cô đơn — có người phối hợp, mọi thứ đều sáng hơn.&rdquo;
							</Clip>
							<PitchSwitch x={190} y={705} w={700} h={430} mode="3421" t={t} a={s(19) + 0.25} label="HỆ SINH THÁI QUANH SỐ 9" />
							<Fig src="lee/lee_dcl.png" sizeKey="lee_dcl" x={540} y={1845} h={660} t={t} a={s(19) + 0.22} from="up" />
						</>
					)}

					{t >= s(20) && t < s(21) && (
						<>
							<S x={70} y={195} t={t} a={s(20)} size={42} align="center">
								Tỷ lệ chạm bóng trong vòng cấm: <B c={LEEDS_GOLD}>14% → 25%</B>!
							</S>
							<div style={{position: 'absolute', left: 70, top: 410, width: 940, zIndex: 4}}>
								<Stat x={0} y={0} label="TRƯỚC ĐỔI SƠ ĐỒ (4-3-3)" val="14%" t={t} a={s(20) + 0.1} vc={GRAY} bar={GRAY} pct={14 / 30} />
								<Stat x={0} y={150} label="SAU ĐỔI SƠ ĐỒ (3-5-2 / 2 TIỀN ĐẠO)" val="25%" t={t} a={s(20) + 0.26} vc={LEEDS_BLUE} bar={LEEDS_GOLD} pct={25 / 30} />
							</div>
							<Stamp x={255} y={765} t={t} a={s(20) + 0.4} text="TĂNG +79% TRONG VÒNG CẤM!" c={GREEN} rot={-3} size={26} />
							<Fig src="lee/lee_dcl.png" sizeKey="lee_dcl" x={540} y={1845} h={870} t={t} a={s(20) + 0.18} from="left" />
						</>
					)}

					{t >= s(21) && t < s(22) && (
						<>
							<S x={70} y={195} t={t} a={s(21)} size={42} align="center">
								Và đây là cú nhảy <B c={GREEN}>không tưởng</B> ở chất lượng dứt điểm!
							</S>
							<div style={{position: 'absolute', left: 70, top: 390, width: 940, display: 'flex', gap: 22, zIndex: 4}}>
								<div style={{flex: 1, background: '#faf8f2', borderTop: `10px solid ${LEEDS_BLUE}`, padding: '26px 18px', boxShadow: '9px 12px 0 rgba(0,0,0,.22)', textAlign: 'center'}}>
									<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 18, color: LEEDS_BLUE}}>CƠ HỘI LỚN / 90&rsquo;</div>
									<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 66, color: INK, marginTop: 10}}>0,9 → 1,6</div>
								</div>
								<div style={{flex: 1, background: '#faf8f2', borderTop: `10px solid ${GREEN}`, padding: '26px 18px', boxShadow: '9px 12px 0 rgba(0,0,0,.22)', textAlign: 'center'}}>
									<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 18, color: GREEN}}>CHUYỂN HÓA CƠ HỘI</div>
									<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 66, color: GREEN, marginTop: 10}}>5% → 43%</div>
								</div>
							</div>
							<div style={{position: 'absolute', left: 70, top: 695, width: 940, textAlign: 'center', fontFamily: MONO, fontSize: 17, color: '#555', zIndex: 4}}>
								Nguồn: PremierLeague.com (Dan Edwards & Ben Bloom)
							</div>
							<Fig src="lee/lee_dcl.png" sizeKey="lee_dcl" x={540} y={1845} h={900} t={t} a={s(21) + 0.16} from="right" />
						</>
					)}

					{t >= s(22) && (
						<>
							<S x={70} y={195} t={t} a={s(22)} size={42} align="center">
								<B c={RED}>CÚ LẬT 2026–27:</B> Leeds không mua thêm sao công — mà vá thẳng hàng thủ!
							</S>
							<BigNum t={t} a={s(22) + 0.12} txt="14" y={365} size={410} c={LEEDS_BLUE} op={0.9} />
							<Stamp x={235} y={795} t={t} a={s(22) + 0.35} text="CHỈ 14 BÀN THUA / 18 VÒNG" c={GREEN} rot={-4} size={27} />
							<Fig src="lee/lee_farke.png" sizeKey="lee_farke" x={540} y={1845} h={880} t={t} a={s(22) + 0.18} from="up" />
						</>
					)}
					<Ground y={1845} t={t} a={s(16)} />
				</Scene>

				{/* SCENE 4 (lines 23–28): LEEDS 2.0 — Trafford, Elvedi, 14 bàn thua, Stach, Top 5 & Farke */}
				<Scene t={t} start={s(23)} end={s(28, 1)}>
					<ClubBadge x={70} y={88} t={t} a={s(23) + 0.04} name="LEEDS 2.0 · MÙA 2026–27" c={LEEDS_BLUE} tc="#FFFFFF" crest size={20} />

					{t < s(24) && (
						<>
							<S x={70} y={195} t={t} a={s(23)} size={40} align="center">
								Kỷ lục CLB <B c={RED}>Trafford (£40M)</B> + <B c={LEEDS_BLUE}>Elvedi (£8,5M)</B> trong khối 3-4-2-1!
							</S>
							<div style={{position: 'absolute', left: 70, top: 370, width: 940, display: 'flex', gap: 20, zIndex: 4}}>
								<div style={{flex: 1, background: '#faf8f2', borderTop: `10px solid ${RED}`, padding: '22px 16px', boxShadow: '8px 10px 0 rgba(0,0,0,.22)', textAlign: 'center'}}>
									<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 17, color: RED}}>THỦ MÔN · TỪ MAN CITY</div>
									<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 40, color: INK, marginTop: 6}}>James Trafford</div>
									<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 30, color: RED, marginTop: 6}}>£40M (KỶ LỤC)</div>
								</div>
								<div style={{flex: 1, background: '#faf8f2', borderTop: `10px solid ${LEEDS_BLUE}`, padding: '22px 16px', boxShadow: '8px 10px 0 rgba(0,0,0,.22)', textAlign: 'center'}}>
									<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 17, color: LEEDS_BLUE}}>TRUNG VỆ · THỤY SĨ</div>
									<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 40, color: INK, marginTop: 6}}>Nico Elvedi</div>
									<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 30, color: LEEDS_BLUE, marginTop: 6}}>£8,5M</div>
								</div>
							</div>
							<Circle x={540} y={1405} r={270} c={RED} t={t} a={s(23) + 0.14} />
							<Fig src="lee/lee_trafford.png" sizeKey="lee_trafford" x={540} y={1845} h={940} t={t} a={s(23) + 0.14} from="left" />
						</>
					)}

					{t >= s(24) && t < s(25) && (
						<>
							<S x={70} y={195} t={t} a={s(24)} size={42} align="center">
								Cùng sau <B c={INK}>18 vòng đấu</B>: lột xác đến khó tin!
							</S>
							<div style={{position: 'absolute', left: 70, top: 385, width: 940, display: 'flex', gap: 22, zIndex: 4}}>
								<div style={{flex: 1, background: '#faf8f2', borderTop: `10px solid ${RED}`, padding: '26px 18px', boxShadow: '9px 12px 0 rgba(0,0,0,.22)', textAlign: 'center'}}>
									<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 18, color: RED}}>2025–26 · HẠNG 16</div>
									<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 102, color: RED, lineHeight: 1.0}}>32</div>
									<div style={{fontFamily: MONO, fontSize: 18, color: '#555', marginTop: 6}}>BÀN THUA · 20 ĐIỂM</div>
								</div>
								<div style={{flex: 1, background: '#faf8f2', borderTop: `10px solid ${GREEN}`, padding: '26px 18px', boxShadow: '9px 12px 0 rgba(0,0,0,.22)', textAlign: 'center'}}>
									<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 18, color: GREEN}}>2026–27 · HẠNG 5</div>
									<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 102, color: GREEN, lineHeight: 1.0}}>14</div>
									<div style={{fontFamily: MONO, fontSize: 18, color: '#555', marginTop: 6}}>BÀN THUA · 30 ĐIỂM (+10)</div>
								</div>
							</div>
							<Stamp x={180} y={760} t={t} a={s(24) + 0.36} text="GIẢM 18 BÀN THUA · KỶ LỤC CLB!" c={GREEN} rot={-3} size={27} />
							<Fig src="lee/lee_trafford.png" sizeKey="lee_trafford" x={540} y={1845} h={870} t={t} a={s(24) + 0.16} from="right" />
						</>
					)}

					{t >= s(25) && t < s(26) && (
						<>
							<S x={70} y={195} t={t} a={s(25)} size={42} align="center">
								Hull chỉ có <B c={RED}>2 cú sút</B> — còn <B c={LEEDS_BLUE}>Anton Stach</B> lập cú đúp từ ghế dự bị!
							</S>
							<div style={{position: 'absolute', left: 70, top: 385, width: 940, zIndex: 4}}>
								<Stat x={0} y={0} label="CÚ SÚT · HULL VS LEEDS" val="2 vs 15" t={t} a={s(25) + 0.1} vc={LEEDS_BLUE} bar={LEEDS_GOLD} pct={15 / 16} />
								<Stat x={0} y={130} label="BÀN KỲ VỌNG (xG) · HULL VS LEEDS" val="0,13 vs 2,36" t={t} a={s(25) + 0.24} vc={GREEN} bar={GREEN} pct={2.36 / 2.6} />
							</div>
							<Circle x={540} y={1405} r={275} c={LEEDS_GOLD_LT} t={t} a={s(25) + 0.14} />
							<Fig src="lee/lee_stach.png" sizeKey="lee_stach" x={540} y={1845} h={910} t={t} a={s(25) + 0.14} from="right" />
						</>
					)}

					{t >= s(26) && t < s(27) && (
						<>
							<S x={70} y={195} t={t} a={s(26)} size={42} align="center">
								<B c={LEEDS_BLUE}>Anton Stach</B>: vua sút xa số 1 toàn Ngoại hạng Anh!
							</S>
							<BigNum t={t} a={s(26) + 0.1} txt="6" y={345} size={420} c={LEEDS_GOLD_LT} op={0.95} />
							<Stamp x={180} y={775} t={t} a={s(26) + 0.34} text="6 BÀN NGOÀI VÒNG CẤM (#1 PL)" c={LEEDS_BLUE} rot={-4} size={26} />
							<Fig src="lee/lee_stach.png" sizeKey="lee_stach" x={540} y={1845} h={920} t={t} a={s(26) + 0.14} from="left" />
						</>
					)}

					{t >= s(27) && t < s(28) && (
						<>
							<S x={70} y={190} t={t} a={s(27)} size={40} align="center">
								Khép 2026 ở <B c={LEEDS_BLUE}>hạng 5</B> — mơ trời Âu sau <B c={LEEDS_GOLD}>24 năm</B>!
							</S>
							<div style={{position: 'absolute', left: 70, top: 345, width: 940, background: '#faf8f2', border: `6px solid ${INK}`, boxShadow: '10px 14px 0 rgba(0,0,0,.22)', padding: '18px 24px', zIndex: 4}}>
								{[
									['#1', 'ARSENAL', '41 điểm', RED],
									['#2', 'MAN CITY', '35 điểm', SKY],
									['#3', 'BRIGHTON', '34 điểm', EVERTON_BLUE],
									['#4', 'LIVERPOOL', '33 điểm', RED],
									['#5', 'LEEDS UNITED', '30 điểm (+13)', LEEDS_GOLD],
								].map(([rk, nm, pts, col], i) => (
									<div key={rk} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 10px', borderBottom: i < 4 ? '2px dashed rgba(0,0,0,0.14)' : 'none', background: i === 4 ? 'rgba(245,183,0,0.22)' : 'transparent', opacity: E(t, s(27) + i * 0.08, s(27) + 0.35 + i * 0.08)}}>
										<div style={{display: 'flex', alignItems: 'center', gap: 16}}>
											<span style={{fontFamily: MONO, fontWeight: 700, fontSize: 26, color: col, width: 46}}>{rk}</span>
											<span style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 32, color: INK}}>{nm}</span>
										</div>
										<span style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, color: i === 4 ? LEEDS_BLUE : '#444'}}>{pts}</span>
									</div>
								))}
							</div>
							<div style={{position: 'absolute', left: 70, top: 755, width: 940, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 18, color: LEEDS_BLUE, zIndex: 4}}>
								Tạm hạng 4 ngày 29/12 · Lần cuối châu Âu: 12/2002 (24 năm!)
							</div>
							<Fig src="lee/lee_dcl.png" sizeKey="lee_dcl" x={280} y={1845} h={860} t={t} a={s(27) + 0.14} from="left" />
							<Fig src="lee/lee_stach.png" sizeKey="lee_stach" x={765} y={1845} h={640} t={t} a={s(27) + 0.22} from="right" />
						</>
					)}

					{t >= s(28) && (
						<>
							<S x={70} y={195} t={t} a={s(28)} size={42} align="center">
								Khán đài mơ châu Âu — nhưng <B c={LEEDS_BLUE}>Farke</B> vẫn giữ đôi chân trên mặt đất!
							</S>
							<Clip x={70} y={395} t={t} a={s(28) + 0.12} src="DANIEL FARKE · SKY SPORTS (29/12/2026)" border={LEEDS_BLUE}>
								&ldquo;Chúng tôi đang có <b>30 điểm</b>. Mục tiêu trước mắt vẫn là chạm <b>40 điểm để trụ hạng</b> — toàn đội phải khiêm tốn.&rdquo;
							</Clip>
							<Stamp x={205} y={760} t={t} a={s(28) + 0.34} text="MỤC TIÊU: 40 ĐIỂM!" c={GREEN} rot={-4} size={30} />
							<Circle x={540} y={1425} r={255} c={LEEDS_BLUE} t={t} a={s(28) + 0.16} />
							<Fig src="lee/lee_farke.png" sizeKey="lee_farke" x={540} y={1845} h={890} t={t} a={s(28) + 0.16} from="up" />
						</>
					)}
					<Ground y={1845} t={t} a={s(23)} />
				</Scene>

				{/* SCENE 5 (lines 29–31): GIỚI HẠN, NHẬN ĐỊNH 90+ & TÁI NGỘ EVERTON */}
				<Scene t={t} start={s(29)} end={D - 2.95}>
					<ClubBadge x={70} y={88} t={t} a={s(29) + 0.04} name="NHẬN ĐỊNH CỦA 90+" c={INK} tc={LEEDS_GOLD_LT} crest size={20} />

					{t < s(30) && (
						<>
							<S x={70} y={195} t={t} a={s(29)} size={42} align="center">
								Giới hạn phía trước: <B c={RED}>chiều sâu tháng 1</B> & lịch đấu tử thần!
							</S>
							<Clip x={70} y={380} t={t} a={s(29) + 0.12} src="LEE HENDRIE · BBC RADIO 5 LIVE" border={RED}>
								&ldquo;Leeds đang quá ấn tượng — nhưng câu hỏi lớn nhất tháng 1 là <b>họ có đủ chiều sâu đội hình</b> để giữ đà này không?&rdquo;
							</Clip>
							<div style={{position: 'absolute', left: 70, top: 650, width: 940, display: 'flex', gap: 20, zIndex: 4}}>
								<div style={{flex: 1, background: EVERTON_BLUE, color: '#fff', padding: '18px 16px', textAlign: 'center', boxShadow: '8px 10px 0 rgba(0,0,0,.22)'}}>
									<div style={{fontFamily: MONO, fontSize: 17, color: '#BFDBFE'}}>01/01/2027 · SÂN NHÀ</div>
									<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 36, marginTop: 4}}>VS EVERTON</div>
								</div>
								<div style={{flex: 1, background: SKY, color: '#fff', padding: '18px 16px', textAlign: 'center', boxShadow: '8px 10px 0 rgba(0,0,0,.22)'}}>
									<div style={{fontFamily: MONO, fontSize: 17, color: '#BAE6FD'}}>06/01/2027 · SÂN NHÀ</div>
									<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 36, marginTop: 4}}>VS MAN CITY</div>
								</div>
							</div>
							<Fig src="lee/lee_farke.png" sizeKey="lee_farke" x={540} y={1845} h={860} t={t} a={s(29) + 0.18} from="up" />
						</>
					)}

					{t >= s(30) && t < s(31) && (
						<>
							<BigNum t={t} a={s(30)} txt="£0" y={180} size={320} c={LEEDS_GOLD_LT} op={0.32} />
							<S x={70} y={220} t={t} a={s(30) + 0.08} size={42} align="center">
								Đừng vội gắn mác hết thời — đặt đúng <B c={LEEDS_BLUE}>hệ thống & thể trạng</B>, hàng £0 vẫn hóa vàng!
							</S>
							<div style={{position: 'absolute', left: 70, top: 470, width: 940, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16, zIndex: 4}}>
								{[
									['PHÍ MUA DCL', '£0', LEEDS_GOLD],
									['BÀN NĂM 2026', '17 BÀN', LEEDS_BLUE],
									['BÀN THUA / 18T', '14 BÀN', GREEN],
								].map(([k, v, c]) => (
									<div key={k} style={{background: '#faf8f2', borderTop: `8px solid ${c}`, padding: '18px 14px', textAlign: 'center', boxShadow: '8px 10px 0 rgba(0,0,0,.2)'}}>
										<div style={{fontFamily: MONO, fontSize: 16, color: '#666'}}>{k}</div>
										<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 40, color: c, marginTop: 4}}>{v}</div>
									</div>
								))}
							</div>
							<Circle x={315} y={1425} r={220} c={LEEDS_GOLD_LT} t={t} a={s(30) + 0.14} />
							<Fig src="lee/lee_dcl.png" sizeKey="lee_dcl" x={315} y={1845} h={910} t={t} a={s(30) + 0.14} from="left" />
							<Circle x={775} y={1425} r={215} c={LEEDS_BLUE} t={t} a={s(30) + 0.22} />
							<Fig src="lee/lee_farke.png" sizeKey="lee_farke" x={775} y={1845} h={900} t={t} a={s(30) + 0.22} from="right" />
						</>
					)}

					{t >= s(31) && (
						<>
							<S x={70} y={205} t={t} a={s(31)} size={43} align="center">
								Ngày đầu năm mới tái ngộ <B c={EVERTON_BLUE}>Everton</B> — anh em nghĩ sao?
							</S>
							<div style={{position: 'absolute', left: 70, top: 410, width: 940, display: 'flex', gap: 24, zIndex: 4}}>
								<div style={{flex: 1, background: LEEDS_BLUE, color: '#fff', padding: '24px 18px', textAlign: 'center', boxShadow: '8px 10px 0 rgba(0,0,0,.24)'}}>
									<div style={{fontFamily: MONO, fontSize: 18, letterSpacing: 2, color: '#BFDBFE'}}>LỰA CHỌN A</div>
									<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 38, marginTop: 6}}>Kỳ tích hồi sinh</div>
								</div>
								<div style={{flex: 1, background: LEEDS_GOLD_LT, color: '#111', padding: '24px 18px', textAlign: 'center', boxShadow: '8px 10px 0 rgba(0,0,0,.24)'}}>
									<div style={{fontFamily: MONO, fontSize: 18, letterSpacing: 2, color: '#451A03'}}>LỰA CHỌN B</div>
									<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 38, marginTop: 6}}>Chỉ nhất thời</div>
								</div>
							</div>
							<div style={{position: 'absolute', left: 70, top: 640, width: 940, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 22, color: INK, zIndex: 4}}>
								01/01/2027 · ELLAND ROAD · LEEDS VS EVERTON
							</div>
							<Circle x={315} y={1425} r={225} c={LEEDS_GOLD_LT} t={t} a={s(31) + 0.1} />
							<Fig src="lee/lee_dcl.png" sizeKey="lee_dcl" x={315} y={1845} h={910} t={t} a={s(31) + 0.1} from="left" />
							<Circle x={785} y={1425} r={215} c={EVERTON_BLUE} t={t} a={s(31) + 0.18} />
							<Fig src="moy/moy_moyes.png" sizeKey="moy_moyes" x={785} y={1845} h={880} t={t} a={s(31) + 0.18} from="right" />
						</>
					)}
					<Ground y={1845} t={t} a={s(29)} />
				</Scene>
			</Paper>

			<Img src={staticFile('mu/logo.png')} style={{position: 'absolute', right: 36, top: 30, width: 92, height: 92, borderRadius: '50%', opacity: 0.92 * (1 - E(t, D - 3.1, D - 2.8)), zIndex: 10}} />

			<div style={{position: 'absolute', right: 36, bottom: 50, fontFamily: MONO, fontSize: 14, color: '#666', opacity: E(t, D - 10, D - 9.5) * (1 - E(t, D - 3.1, D - 2.8)), zIndex: 10}}>
				hình minh hoạ · nguồn: PremierLeague.com, Sky Sports, BBC, AS.com, Wikipedia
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
						Đăng ký để không bỏ lỡ <b style={{fontStyle: 'italic', color: LEEDS_BLUE}}>bên kia bảng tỷ số</b>
					</div>
				</Paper>
			</AbsoluteFill>

			<AbsoluteFill style={{opacity: 0.06, mixBlendMode: 'multiply', pointerEvents: 'none', zIndex: 14}}>
				<Img src={staticFile(`tex/noise${Math.floor(f / 3) % 4}.png`)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
			</AbsoluteFill>

			<AbsoluteFill style={{background: '#000', opacity: E(t, D - 0.5, D - 0.05), zIndex: 15, pointerEvents: 'none'}} />

			{/* VieNeu-TTS Hai Dang Voice (Natural 1.15x, PLAYBACK = 1.0) */}
			<Audio src={staticFile('lee/voice.wav')} playbackRate={PLAYBACK} />
		</AbsoluteFill>
	);
};
